// Shared engine and cast. A video defines scene(t, l, h) and returns SVG.
let L=[],T=0;const NV="#1f2440",PK="#f4a493";
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,p)=>a+(b-a)*p,rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v)};
function setup(lines){let s=0;L=lines.map(l=>{const o={...l,s,e:s+l.dur};s+=l.dur;return o});return T=s}
const at=id=>L.find(l=>l.id==id),prog=(id,t,d,off=0)=>ease((t-at(id).s-off)/d),after=(id,t)=>t>=at(id).s;
const CAST={
 mochi:{f:"#fff6ee",d:"#ecd9d0",b:"#ffffff",i:"#f7b2b2",c:"#5b9bd5",cap:"#2f6ea8"},
 fern:{f:"#7cc36a",d:"#5aa24c",b:"#dff2c4",i:"#5aa24c",c:"#f6c33c",cap:"#3c7a30"},
 tango:{f:"#ec8440",d:"#c9642a",b:"#fff1df",i:"#5b3425",c:"#2fa39a",cap:"#b9531b"},
 olive:{f:"#9a7fb8",d:"#7a5f9b",b:"#efe3f5",i:"#7a5f9b",c:"#e8b04a",cap:"#6a4c8f"},
 bo:{f:"#a87450",d:"#85583a",b:"#f2d9b8",i:"#e0a98a",c:"#6fa8dc",cap:"#7a4a2b"},
 pip:{f:"#c9a184",d:"#a87f62",b:"#fbeedd",i:"#f2b3a6",c:"#58b08c",cap:"#8a4f2c"},
 suki:{f:"#f7e6cf",d:"#e29a4e",b:"#fffaf2",i:"#f4b6a8",c:"#4bab7c",cap:"#2f7f59"},
 blink:{cap:"#a87400"},drizzle:{cap:"#1f5f86"}};
function eyes(x,y,g,r,t,off,white){const b=((t+off)%3.7)<.13?.1:1;return [-g,g].map(d=>`<g transform="translate(${x+d} ${y}) scale(1 ${b})">${white?`<circle r="${r*1.9}" fill="#fff"/>`:""}<ellipse rx="${r}" ry="${r*1.2}" fill="${NV}"/><circle cx="${r*.3}" cy="${-r*.4}" r="${r*.34}" fill="#fff"/></g>`).join("")}
function mouth(x,y,w,talk,t){const o=talk?.3+.7*Math.abs(Math.sin(t*11)*Math.cos(t*4.3)):.22;return `<path d="M${x-w} ${y} Q${x} ${y+w*.3} ${x+w} ${y} Q${x} ${y+w*(.6+2*o)} ${x-w} ${y}Z" fill="#a8323a"/>`}
const pair=(f)=>[-1,1].map(f).join("");
function animal(n,x,y,k,t,o={}){const C=CAST[n],talk=o.talk,ph=n.charCodeAt(0),hop=o.hop||0,bob=Math.sin(t*2.3+ph)*4-(talk?Math.abs(Math.sin(t*7))*8:0),w=Math.sin(t*2.6+ph),lk=(o.look||0)*14;
 const tail={mochi:`<circle cx="-92" cy="-70" r="34" fill="#fff"/>`,
  tango:`<g transform="translate(-60 -60) rotate(${-8+w*7})"><path d="M0 20 C-90 40 -190 -20 -170 -150 C-150 -210 -100 -170 -90 -120 C-80 -60 -30 -60 10 -40Z" fill="${C.f}"/><path d="M-170 -150 C-150 -210 -100 -170 -90 -120 C-120 -100 -150 -110 -170 -150Z" fill="${C.b}"/></g>`,
  pip:`<circle cx="-92" cy="-66" r="32" fill="${C.b}"/>`,
  suki:`<path d="M-60 -40 C-170 -20 -150 -150 ${-165+w*22} -215" fill="none" stroke="${C.d}" stroke-width="34" stroke-linecap="round"/>`}[n]||"";
 const ears={mochi:pair(s=>`<g transform="translate(${s*52} -350) rotate(${s*(9+w*4)})"><ellipse cy="-80" rx="33" ry="105" fill="${C.f}"/><ellipse cy="-76" rx="17" ry="78" fill="${C.i}"/></g>`),
  fern:pair(s=>`<circle cx="${s*72}" cy="-362" r="50" fill="${C.f}"/>`),
  tango:pair(s=>`<path d="M${s*128} -300 L${s*118} ${-440+w*3} L${s*28} -368Z" fill="${C.f}" stroke="${C.f}" stroke-width="16" stroke-linejoin="round"/><path d="M${s*112} -335 L${s*108} -412 L${s*58} -368Z" fill="${C.i}"/>`),
  olive:pair(s=>`<path d="M${s*125} -310 L${s*128} ${-425+w*3} L${s*38} -368Z" fill="${C.d}" stroke="${C.d}" stroke-width="14" stroke-linejoin="round"/>`),
  bo:pair(s=>`<circle cx="${s*98}" cy="-358" r="46" fill="${C.f}"/><circle cx="${s*98}" cy="-356" r="26" fill="${C.i}"/>`),
  pip:`<g transform="translate(-52 -350) rotate(${-10+w*4})"><ellipse cy="-76" rx="34" ry="104" fill="${C.f}"/><ellipse cy="-72" rx="17" ry="76" fill="${C.i}"/></g><g transform="translate(56 -350) rotate(${14+w*4})"><ellipse cy="-42" rx="33" ry="66" fill="${C.f}"/><g transform="translate(6 -84) rotate(118)"><ellipse cy="-44" rx="30" ry="66" fill="${C.f}"/><ellipse cy="-42" rx="14" ry="44" fill="${C.i}"/></g></g>`,
  suki:pair(s=>`<path d="M${s*124} -300 L${s*116} ${-425+w*2} L${s*34} -368Z" fill="${s<0?C.d:C.f}" stroke="${s<0?C.d:C.f}" stroke-width="16" stroke-linejoin="round"/><path d="M${s*108} -340 L${s*104} -400 L${s*62} -368Z" fill="${C.i}"/>`)}[n];
 const clothes={mochi:`<path d="M-90 -112 H90 Q100 -12 0 -10 Q-100 -12 -90 -112Z" fill="${C.c}"/><rect x="-62" y="-160" width="22" height="60" rx="9" fill="${C.c}"/><rect x="40" y="-160" width="22" height="60" rx="9" fill="${C.c}"/><circle cx="-51" cy="-108" r="9" fill="#ffe08a"/><circle cx="51" cy="-108" r="9" fill="#ffe08a"/>`,
  fern:`<ellipse cy="-102" rx="100" ry="96" fill="${C.c}"/><path d="M0 -190V-10" stroke="#dba423" stroke-width="6"/><circle cx="18" cy="-118" r="9" fill="#fff7dc"/><circle cx="18" cy="-72" r="9" fill="#fff7dc"/>`,
  tango:`<ellipse cy="-90" rx="60" ry="70" fill="${C.b}"/><rect x="-86" y="-178" width="172" height="36" rx="18" fill="${C.c}"/><rect x="34" y="-168" width="38" height="86" rx="12" fill="#23857d"/>`,
  olive:`<ellipse cy="-90" rx="66" ry="74" fill="${C.b}"/>${[0,1,2].map(r=>[-1,0,1].slice(r==2?1:0,r==2?2:3).map(q=>`<path d="M${q*34-12} ${-122+r*32} q12 16 24 0" fill="none" stroke="${C.f}" stroke-width="6" stroke-linecap="round"/>`).join("")).join("")}`,
  bo:`<ellipse cy="-102" rx="98" ry="95" fill="${C.c}"/>${[[-50,-120],[42,-140],[0,-80],[56,-60],[-44,-50]].map(p=>`<path transform="translate(${p}) scale(1.4)" d="M0 -9L3 -3L9 -2L4 2L6 9L0 5L-6 9L-4 2L-9 -2L-3 -3Z" fill="#fff3b8"/>`).join("")}`,
  pip:`<ellipse cy="-102" rx="97" ry="94" fill="${C.c}"/><path d="M-88 -132 H88 M-97 -92 H97 M-88 -52 H88" stroke="#d9f2e3" stroke-width="13"/>`,
  suki:`<ellipse cy="-88" rx="58" ry="70" fill="${C.b}"/><rect x="-80" y="-172" width="160" height="26" rx="13" fill="${C.c}"/><circle cy="-142" r="18" fill="#f7c64b"/><circle cy="-138" r="4" fill="${NV}"/>`}[n];
 const sleeve={fern:C.c,bo:C.c,pip:C.c}[n]||C.f,hand=n=="olive"?C.d:n=="fern"?C.f:C.b;
 const arm=(s,a)=>n=="olive"?`<g transform="translate(${s*84} -160) rotate(${a})"><ellipse cy="52" rx="30" ry="72" fill="${C.d}"/></g>`:`<g transform="translate(${s*82} -152) rotate(${a})"><rect x="-19" y="-8" width="38" height="88" rx="19" fill="${sleeve}"/><circle cy="86" r="25" fill="${hand}"/></g>`;
 const cheeks=pair(s=>`<ellipse cx="${s*88+lk}" cy="-236" rx="24" ry="16" fill="${PK}" opacity=".75"/>`);
 const nose=(c,y=-250)=>`<ellipse cx="${lk}" cy="${y}" rx="15" ry="11" fill="${c}"/>`;
 const face={mochi:cheeks+eyes(lk,-280,50,17,t,ph)+nose("#e98b96")+mouth(lk,-228,19,talk,t),
  fern:eyes(lk*.6,-364,72,17,t,ph,1)+cheeks+mouth(lk,-262,46,talk,t),
  tango:`<path d="M-134 -262 Q-70 -270 ${lk} -232 Q70 -270 134 -262 Q120 -150 0 -147 Q-120 -150 -134 -262Z" fill="${C.b}"/>`+cheeks+eyes(lk,-288,52,17,t,ph)+nose(NV,-242)+mouth(lk,-218,20,talk,t),
  olive:pair(s=>`<circle cx="${s*52+lk}" cy="-280" r="56" fill="${C.b}"/><circle cx="${s*52+lk}" cy="-280" r="56" fill="none" stroke="${C.c}" stroke-width="8"/>`)+eyes(lk,-280,52,22,t,ph)+`<path d="M${lk-20} -252 Q${lk} -266 ${lk+20} -252 L${lk} -222Z" fill="${C.c}"/>`+(talk?`<path d="M${lk-13} -232 L${lk+13} -232 L${lk} ${-212+10*Math.abs(Math.sin(t*11))}Z" fill="#c98a2a"/>`:"")+cheeks,
  bo:`<ellipse cx="${lk}" cy="-228" rx="62" ry="48" fill="${C.b}"/>`+cheeks+eyes(lk,-288,52,16,t,ph)+nose(NV,-252)+mouth(lk,-228,21,talk,t),
  pip:cheeks+eyes(lk,-282,48,18,t,ph)+nose("#d9776f",-248)+mouth(lk,-226,18,talk,t),
  suki:`<path d="M-130 -290 Q-120 -372 -30 -382 Q-20 -320 -70 -290 Q-100 -270 -130 -290Z" fill="${C.d}"/>`+cheeks+pair(s=>[0,1].map(q=>`<path d="M${s*104+lk} ${-246+q*18} L${s*160+lk} ${-256+q*32}" stroke="${NV}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`).join(""))+eyes(lk,-282,50,17,t,ph)+nose("#e98b7c",-250)+mouth(lk,-228,19,talk,t)}[n];
 const foot={fern:"#e2606c",olive:C.c}[n]||C.d;
 return `${o.noshadow?"":`<ellipse cx="${x}" cy="${y+4}" rx="${125*k*(1-hop/500)}" ry="${18*k}" fill="#10243a" opacity=".25"/>`}<g transform="translate(${x} ${y-hop}) scale(${k*(o.flip?-1:1)} ${k})"><g transform="translate(0 ${bob})">${tail}</g>${pair(s=>`<ellipse cx="${s*46}" cy="-10" rx="42" ry="20" fill="${foot}"/>`)}<g transform="translate(0 ${bob})"><ellipse cy="-102" rx="92" ry="94" fill="${C.f}"/>${clothes}${ears}<ellipse cy="-265" rx="137" ry="118" fill="${C.f}"/>${face}${arm(-1,(o.la??22)+w*3)}${arm(1,(o.ra??-22)-w*3)}</g></g>`}
function firefly(x,y,k,t,talk,glow){const fl=Math.sin(t*40)*14;return `<circle cx="${x}" cy="${y+50*k}" r="${230*k}" fill="url(#ff)" opacity="${glow}"/><g transform="translate(${x} ${y}) scale(${k})">${pair(s=>`<ellipse cx="${s*62}" cy="4" rx="58" ry="26" fill="#dff3ff" opacity=".7" transform="rotate(${s*(-28+fl)})"/>`)}<ellipse cy="62" rx="44" ry="58" fill="${glow>.5?"#fff27a":"#d9b84a"}"/><path d="M-42 48 Q0 62 42 48 M-40 76 Q0 90 40 76" fill="none" stroke="#c99a2a" stroke-width="5" opacity=".6"/><ellipse cy="14" rx="44" ry="34" fill="#a8483c"/>${pair(s=>`<path d="M${s*20} -92 Q${s*30} -130 ${s*52} -132" fill="none" stroke="#3b2f4a" stroke-width="7" stroke-linecap="round"/><circle cx="${s*52}" cy="-132" r="9" fill="#f7c64b"/>`)}<circle cy="-44" r="60" fill="#6b5577"/><ellipse cy="-36" rx="48" ry="44" fill="#fbe3c6"/>${eyes(0,-46,21,10,t,1)}${pair(s=>`<ellipse cx="${s*34}" cy="-26" rx="10" ry="7" fill="${PK}"/>`)}${mouth(0,-24,11,talk,t)}</g>`}
function driz(x,y,k,t,talk){y+=Math.sin(t*1.7)*12;return `<g transform="translate(${x} ${y}) scale(${k})"><g fill="#d5e6ee" transform="translate(0 12)"><circle cx="-88" cy="22" r="62"/><circle cx="88" cy="24" r="60"/><rect x="-100" y="10" width="200" height="74" rx="37"/></g><path d="M8 -92 Q12 -150 48 -140 Q66 -122 42 -116" fill="none" stroke="#fffdf6" stroke-width="20" stroke-linecap="round"/><g fill="#fffdf6"><circle cx="-88" cy="20" r="62"/><circle cx="88" cy="22" r="60"/><circle cx="-34" cy="-34" r="72"/><circle cx="44" cy="-30" r="66"/><rect x="-100" y="0" width="200" height="82" rx="41"/></g>${pair(s=>`<ellipse cx="${s*66}" cy="30" rx="20" ry="13" fill="${PK}" opacity=".75"/>`)}${eyes(0,4,38,14,t,1.4)}${mouth(0,30,17,talk,t)}</g>`}
function caption(l,t){const rows=[""];for(const w of (l.cap||l.text).split(" ")){if((rows.at(-1)+" "+w).length>20&&rows.at(-1))rows.push(w);else rows[rows.length-1]=(rows.at(-1)+" "+w).trim()}
 const p=ease((t-l.s)/.2),h=94,y=330-(rows.length-1)*h/2;return `<g opacity="${p}" transform="translate(540 ${y+14*(1-p)})">${rows.map((r,i)=>`<text y="${i*h}" font-size="84" fill="${CAST[l.who].cap}" stroke="#fffdf6" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${r}</text>`).join("")}</g>`}
function word(s,x,y,size,step,t,t0,c){return [...s].map((q,i)=>{const p=ease((t-t0-i*.09)/.3);return `<text x="${x+(i-(s.length-1)/2)*step}" y="${y-50*p+Math.sin(t*3+i*.6)*8}" font-size="${size}" opacity="${p}" fill="${c}" stroke="#fffdf6" stroke-width="24" stroke-linejoin="round" paint-order="stroke">${q}</text>`}).join("")}
const flower=(x,y,t,i,c="#fff2dc")=>`<g transform="translate(${x} ${y}) rotate(${Math.sin(t*1.5+i)*5})"><rect x="-4" y="-44" width="8" height="46" fill="#2c6a55"/>${[0,72,144,216,288].map(r=>`<circle cy="-14" r="13" fill="${c}" transform="translate(0 -52) rotate(${r})"/>`).join("")}<circle cy="-52" r="10" fill="#f2b233"/></g>`;
const star5=(x,y,r,f,op=1)=>`<path transform="translate(${x} ${y}) scale(${r/9})" d="M0 -9L3 -3L9 -2L4 2L6 9L0 5L-6 9L-4 2L-9 -2L-3 -3Z" fill="${f}" opacity="${op}"/>`;
function draw(t){const l=L.find(l=>t<l.e)||L.at(-1),talk=w=>l.who==w&&t>l.s+.1&&t<l.s+.12+(l.vd||l.dur-.6);document.getElementById("s").innerHTML=scene(t,l,talk)+caption(l,t)}
