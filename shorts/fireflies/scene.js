function scene(t,l,talk){const id=l.id,zoom=id=="glow";
 let o=`<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="#232a5c"/><stop offset=".65" stop-color="#4c4f94"/><stop offset="1" stop-color="#8571a8"/></linearGradient><radialGradient id="ff"><stop stop-color="#fff59a" stop-opacity=".95"/><stop offset=".4" stop-color="#ffe95e" stop-opacity=".4"/><stop offset="1" stop-color="#ffe95e" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#k)"/>`;
 for(let i=0;i<46;i++)o+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+80)*1050}" r="${2.5+rnd(i+7)*4}" fill="#fff8dc" opacity="${.45+.45*Math.sin(t*1.6+i)}"/>`;
 o+=`<circle cx="190" cy="640" r="150" fill="#fff3c4" opacity=".14"/><circle cx="190" cy="640" r="98" fill="#fdf0c2"/><circle cx="165" cy="610" r="17" fill="#ecdba4"/><circle cx="222" cy="668" r="24" fill="#ecdba4"/>`;
 o+=`<path d="M0 1200 Q260 1060 600 1170 T1080 1110 V1920 H0Z" fill="#37497e"/>`;
 [[70,1190,1],[960,1150,1.15],[810,1160,.75]].forEach(([x,y,k])=>o+=`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-16" y="-60" width="32" height="90" fill="#3a3358"/><circle cy="-140" r="100" fill="#2c3d6d"/><circle cx="-60" cy="-90" r="66" fill="#2c3d6d"/><circle cx="60" cy="-90" r="66" fill="#2c3d6d"/></g>`);
 o+=`<path d="M0 1300 Q540 1180 1080 1290 V1920 H0Z" fill="#2c5a68"/><path d="M0 1710 Q540 1630 1080 1720 V1920 H0Z" fill="#234a58"/>`;
 for(let i=0;i<30;i++){const x=i*38+rnd(i)*20,y=1330+rnd(i+4)*60;o+=`<path transform="translate(${x} ${y}) rotate(${Math.sin(t*1.3+i)*5})" d="M-10 0L-14 -46L0 -8L6 -64L14 0Z" fill="#3a7078"/>`}
 // little lights in the meadow; the others answer once Blink has said hello
 for(let i=0;i<20;i++){const x=80+rnd(i+20)*920+Math.sin(t*.7+i)*26,y=1080+rnd(i+33)*360+Math.cos(t*.9+i*2)*22,sync=id=="back"||id=="gentle",v=sync?Math.max(0,Math.sin((t-l.s)*4.2+(i%3)*.35)):Math.max(0,Math.sin(t*1.9+i*1.7)),q=id=="here"?v*.25:v;o+=`<circle cx="${x}" cy="${y}" r="58" fill="url(#ff)" opacity="${q}"/><circle cx="${x}" cy="${y}" r="9" fill="${q>.3?"#fff9b8":"#8b8a62"}"/>`}
 const inn=after("hi",t)?prog("hi",t,.8):0,out=id=="gentle"?ease((t-l.s-2.2)/2):0;
 o+=animal("tango",275,1680,1.0,t,{talk:talk("tango"),ra:id=="stars"?-120:id=="back"?-140:id=="hot"?-95:-22,la:id=="stars"||id=="back"?125:22,look:.8,hop:id=="back"?Math.abs(Math.sin((t-l.s)*6))*46:0});
 o+=animal("olive",815,1680,.98,t,{talk:talk("olive"),la:id=="closer"||id=="gentle"||zoom?100:18,ra:-18,look:-.7});
 if(inn){const say=id=="here"?((t-l.s)*2.2%1<.5?1:.08):zoom?.7+.3*Math.sin(t*6):.55+.25*Math.sin(t*3),z=zoom?prog("glow",t,.5):after("here",t)?1-prog("here",t,.5):0;
  const x=mix(mix(1250,560,inn),1250,out)+Math.sin(t*1.6)*22,y=mix(mix(700,960,inn),560,out)+Math.sin(t*2.7)*18-z*60,k=1.05+z*.65;
  o+=firefly(x,y,k,t,talk("blink"),say);
  if(z>.5)for(let i=0;i<9;i++){const a=t*1.8+i*.7,r=(8+22*rnd(i))*k;o+=`<circle cx="${x+Math.cos(a)*r}" cy="${y+64*k+Math.sin(a*1.3)*r}" r="9" fill="${i%2?"#ff9d5c":"#8fe0ff"}"/>`}
  if(id=="cool")o+=[0,1,2].map(i=>star5(x+(i-1)*190,y-170+Math.abs(i-1)*70+Math.sin(t*4+i)*10,24,"#bfeaff",ease((t-l.s-i*.2)/.3))).join("")}
 return o}
