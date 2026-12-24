// node voice.mjs <models-dir> <out-dir>   (needs: npm i kokoro-js; NODE_PATH is not used by ESM, so run a copy next to node_modules)
// Writes <id>.wav (48 kHz mono) per line and timing.json with each scene fitted to its voice.
import {KokoroTTS} from 'kokoro-js';import {env} from '@huggingface/transformers';
import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
const [models,out,script='script.json']=process.argv.slice(2);env.localModelPath=path.resolve(models)+'/';env.allowRemoteModels=false;
const V={quill:{voice:'af_heart',speed:.92,pitch:1.13},drizzle:{voice:'af_bella',speed:.88,pitch:1.26}};
const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'cpu'});
fs.mkdirSync(out,{recursive:true});const lines=JSON.parse(fs.readFileSync(script));
for(const l of lines){const v=V[l.who],raw=`${out}/${l.id}.raw.wav`,f=`${out}/${l.id}.wav`;
 await (await tts.generate(l.text,{voice:v.voice,speed:v.speed})).save(raw);
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',raw,'-af',`asetrate=${24000*v.pitch},aresample=48000,atempo=${1/v.pitch},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-17:TP=-2,aresample=48000`,'-ac','1','-c:a','pcm_s16le',f]);
 fs.unlinkSync(raw);const d=+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]);
 l.dur=+Math.max(l.dur*.85,d+.6).toFixed(2);console.log(l.id,d.toFixed(2),'->',l.dur)}
fs.writeFileSync(out+'/timing.json',JSON.stringify(lines,null,1));
