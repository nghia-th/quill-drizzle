const RB=["#ee6a5f","#f59b4b","#f8d35a","#79c77a","#5aa9e0","#9a7bd0"];
function bow(p,op,lit=9){return `<g opacity="${op}" fill="none" stroke-width="42" stroke-linecap="butt">${RB.map((c,i)=>{const r=560-i*41,len=Math.PI*r;return `<path d="M${540-r} 1330 A${r} ${r} 0 0 1 ${540+r} 1330" stroke="${c}" stroke-dasharray="${len*p} ${len*2}" opacity="${i<=lit?1:.18}"/>`}).join("")}</g>`}
function scene(t,l,talk){const id=l.id;let o=`<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="#9ccbe6"/><stop offset="1" stop-color="#eef3dc"/></linearGradient><linearGradient id="k2" x2="0" y2="1"><stop stop-color="#5f86b5"/><stop offset="1" stop-color="#a9c8de"/></linearGradient></defs>`;
 if(id=="bend"){ // close-up of one raindrop: in, bounce off the back, out in colours
  const a=ease((t-l.s-.3)/.7),b=ease((t-l.s-.9)/.5),c=ease((t-l.s-1.3)/.5),d=ease((t-l.s-1.7)/.9);
  o+=`<rect width="1080" height="1920" fill="url(#k2)"/>`;for(let i=0;i<26;i++){const x=rnd(i)*1080,y=(rnd(i+50)*1920+t*260)%2000;o+=`<path transform="translate(${x} ${y}) scale(${.6+rnd(i+9)*.6})" d="M0 -26 Q18 2 0 14 Q-18 2 0 -26Z" fill="#cfe8f6" opacity=".45"/>`}
  o+=`<circle cx="680" cy="1010" r="292" fill="#bfe3f4" opacity=".55"/><circle cx="680" cy="1010" r="292" fill="none" stroke="#fff" stroke-width="12"/><path d="M500 860 Q560 770 660 762" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".8"/>`;
  const ln=(x1,y1,x2,y2,p,w,col)=>`<path d="M${x1} ${y1} L${mix(x1,x2,p)} ${mix(y1,y2,p)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${p>0?1:0}"/>`;
  o+=ln(-20,780,500,780,a,46,"#fffbe0")+ln(500,780,962,950,b,40,"#fffbe0");
  RB.slice().reverse().forEach((col,i)=>{const y=1206+i*10,x=466+i*9;o+=ln(962,950+i*3,x,y,c,13,col)+ln(x,y,-40+i*12,1390+i*68,d,30+4*d,col)});
  return o+driz(890,650,.8,t,talk("drizzle"))}
 o+=`<rect width="1080" height="1920" fill="url(#k)"/>`;
 const rain=id=="drops"||id=="hiding"?1:0,rise=prog("painted",t,1.3),fade=id=="drops"?mix(1,.25,prog("drops",t,.5)):id=="hiding"?.25:1;
 const lit=id=="colors"?Math.floor((t-l.s-.12)/((l.vd||3.6)/6)):9;
 o+=bow(rise,fade,lit);
 o+=`<path d="M0 1240 Q300 1100 640 1220 T1080 1180 V1920 H0Z" fill="#9fd3a0"/><path d="M0 1330 Q540 1210 1080 1330 V1920 H0Z" fill="#62b07c"/><path d="M0 1700 Q540 1620 1080 1710 V1920 H0Z" fill="#4f9c6c"/>`;
 [[80,1500,"#fff2dc"],[1010,1480,"#ffd0d6"],[540,1500,"#fff2dc"],[180,1810,"#ffd0d6"],[610,1800,"#fff2dc"],[930,1830,"#ffd0d6"]].forEach((p,i)=>o+=flower(p[0],p[1],t,i,p[2]));
 if(rain)for(let i=0;i<60;i++){const x=rnd(i)*1080,y=(rnd(i+70)*1000+t*900)%1000+800;o+=`<path transform="translate(${x} ${y})" d="M0 -30 Q13 2 0 12 Q-13 2 0 -30Z" fill="#5fa8d8" opacity=".7"/>`}
 if(id=="hiding"){const p=ease((t-l.s-.2)/.5),q=ease((t-l.s-1.6)/.8);o+=`<g transform="translate(540 990) scale(${p})"><circle r="205" fill="#fffdf0" opacity=".55"/><circle r="160" fill="#fffdf0"/>${RB.map((c,i)=>{const a=t*.9+i*Math.PI/3;return `<circle cx="${Math.cos(a)*(60+q*165)}" cy="${Math.sin(a)*(60+q*165)}" r="${44*q}" fill="${c}"/>`}).join("")}${eyes(0,-10,42,14,t,1)}${mouth(0,22,22,false,t)}</g>`}
 const jump=id=="colors"?Math.abs(Math.sin((t-l.s)*5.4))*60:0,turn=id=="painted";
 o+=animal("mochi",285,1660,.98,t,{talk:talk("mochi"),ra:turn||id=="colors"?-150:id=="how"?-100:-22,la:id=="colors"?150:22,hop:jump,look:.8});
 o+=animal("fern",790,1670,1.0,t,{talk:talk("fern"),la:id=="nobody"||id=="look"?135:22,ra:id=="hiding"?-120:-22,look:-.6,hop:id=="look"?Math.abs(Math.sin((t-l.s)*4))*22:0});
 o+=driz(mix(1300,id=="hiding"?870:760,after("drops",t)?prog("drops",t,.5):0),id=="hiding"||id=="drops"?680:730,1.05,t,talk("drizzle"));
 return o}
