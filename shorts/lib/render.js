// node lib/render.js <video-dir> <timing.json> <out.mp4> <audio.wav>   or   ... <stills-dir> --stills
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const stills=process.argv.includes('--stills'),[dir,timing,out,audio]=process.argv.slice(2).filter(a=>!a.startsWith('--')),FPS=30,W=+process.env.WORKERS||2;
const j=JSON.parse(fs.readFileSync(timing)),lines=j.lines||j;
(async()=>{const b=await chromium.launch();
 const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.resolve(dir,'scene.html'));p.T=await p.evaluate(l=>{const T=setup(l);draw(0);return document.fonts.load('600 80px F').then(()=>T)},lines);return p};
 if(stills){fs.mkdirSync(out,{recursive:true});const p=await open();let s=0,i=0;for(const l of lines){await p.evaluate(t=>draw(t),s+l.dur*.72);await p.screenshot({path:`${out}/${String(i++).padStart(2,'0')}.png`});s+=l.dur}return b.close()}
 const pages=await Promise.all([...Array(W)].map(open)),N=Math.round(pages[0].T*FPS);
 const segs=await Promise.all(pages.map(async(p,w)=>{const f=`${out}.${w}.mp4`,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r',FPS,f]);ff.stderr.pipe(process.stderr);
  for(let i=Math.floor(N*w/W);i<Math.floor(N*(w+1)/W);i++){await p.evaluate(t=>draw(t),i/FPS);if(!ff.stdin.write(await p.screenshot({type:'jpeg',quality:95})))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));return f}));
 await b.close();fs.writeFileSync(out+'.txt',segs.map(s=>`file '${path.resolve(s)}'`).join('\n'));
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',out+'.txt','-i',audio,'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out]);
 segs.concat(out+'.txt').forEach(f=>fs.unlinkSync(f));console.log(out,'frames',N)})();
