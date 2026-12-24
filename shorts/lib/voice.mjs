// node voice.mjs <models-dir> <out-root> <script.json>...   Run a copy that sits next to node_modules with kokoro-js.
// For each video writes <out-root>/<video>/<id>.wav (48 kHz mono) and timing.json.
import {KokoroTTS} from 'kokoro-js';import {env} from '@huggingface/transformers';
import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
const [models,root,...scripts]=process.argv.slice(2);env.localModelPath=path.resolve(models)+'/';env.allowRemoteModels=false;
const V={mochi:['af_heart',.93,1.2],fern:['am_puck',.93,1.16],drizzle:['af_bella',.88,1.26],tango:['am_michael',.88,1.14],olive:['bf_emma',.9,1.03],blink:['af_sky',.9,1.26],bo:['am_fenrir',.9,1.02],suki:['bf_isabella',.93,1.12],pip:['af_nova',.9,1.36]};
const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'cpu'});
for(const s of scripts){const out=path.join(root,path.basename(path.dirname(path.resolve(s))));fs.mkdirSync(out,{recursive:true});const j=JSON.parse(fs.readFileSync(s));
 for(const l of j.lines){const [voice,speed,pitch]=V[l.who],raw=`${out}/${l.id}.raw.wav`,f=`${out}/${l.id}.wav`,trim='silenceremove=start_periods=1:start_threshold=-45dB,areverse';
  await (await tts.generate(l.text,{voice,speed})).save(raw);
  execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-af',`asetrate=${24000*pitch},aresample=48000,atempo=${1/pitch},${trim},${trim},loudnorm=I=-17:TP=-2,aresample=48000`,'-ac','1','-c:a','pcm_s16le',f]);fs.unlinkSync(raw);
  l.vd=+(+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f])).toFixed(2);l.dur=+Math.max(l.dur,l.vd+.65).toFixed(2)}
 fs.writeFileSync(out+'/timing.json',JSON.stringify(j,null,1));console.log(out,j.lines.reduce((a,l)=>a+l.dur,0).toFixed(1)+'s',j.lines.map(l=>l.vd).join(' '))}
