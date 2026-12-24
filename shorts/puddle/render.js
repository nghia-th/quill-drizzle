// node render.js <out.mp4|dir-for-stills> [audio.wav] [--stills]
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const [out,audio]=process.argv.slice(2).filter(a=>!a.startsWith('--')),stills=process.argv.includes('--stills');
const lines=JSON.parse(fs.readFileSync(process.env.TIMING||path.join(__dirname,'script.json')));const FPS=30,W=4;
(async()=>{const b=await chromium.launch();
 const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(__dirname,'scene.html'));p.T=await p.evaluate(l=>{const T=setup(l);draw(0);return document.fonts.load('600 80px F').then(()=>T)},lines);return p};
 if(stills){const p=await open();let s=0;for(const l of lines){await p.evaluate(t=>draw(t),s+l.dur*.7);await p.screenshot({path:`${out}/${String(lines.indexOf(l)).padStart(2,'0')}.png`});s+=l.dur}await b.close();return}
 const pages=await Promise.all([...Array(W)].map(open)),N=Math.round(pages[0].T*FPS);
 const segs=await Promise.all(pages.map(async(p,w)=>{const a=Math.floor(N*w/W),z=Math.floor(N*(w+1)/W),f=`${out}.${w}.mp4`;
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-r',FPS,f]);ff.stderr.pipe(process.stderr);
  for(let i=a;i<z;i++){await p.evaluate(t=>draw(t),i/FPS);if(!ff.stdin.write(await p.screenshot({type:'jpeg',quality:95})))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));return f}));
 await b.close();fs.writeFileSync(out+'.txt',segs.map(s=>`file '${path.resolve(s)}'`).join('\n'));
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',out+'.txt',...(audio?['-i',audio,'-c:a','aac','-b:a','192k']:[]),'-c:v','copy','-movflags','+faststart',out]);
 segs.concat(out+'.txt').forEach(f=>fs.unlinkSync(f));console.log('frames',N)})();
