function scene(t,l,talk){const id=l.id;
 let o=`<defs><linearGradient id="w" x2="1" y2="0"><stop stop-color="#7d6aa6"/><stop offset="1" stop-color="#6a5a96"/></linearGradient><radialGradient id="g"><stop stop-color="#fff2b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe89a" stop-opacity="0"/></radialGradient><filter id="sil" color-interpolation-filters="sRGB" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .14 0 0 0 0 .34 0 0 0 1 0"/></filter></defs><rect width="1080" height="1920" fill="url(#w)"/>`;
 for(let i=0;i<30;i++)o+=star5(60+(i%5)*240+(Math.floor(i/5)%2)*120,80+Math.floor(i/5)*210,13,"#9a88c2",.6);
 // light on the wall, then the shadow. Nearer the lamp = bigger shadow.
 let near=1;if(id=="word")near=mix(1,.6,prog("word",t,.5));else if(id=="big")near=mix(.6,1,prog("big",t,.9));else if(id=="small")near=1-ease((t-l.s-.3)/1.6);else if(id=="you")near=mix(0,.45,prog("you",t,.7));
 const came=after("me",t)?1:0,mx=mix(610,395,near),sk=mix(.6,1.36,near),wave=id=="me"||id=="giant"?Math.sin(t*7)*22:0,la=id=="big"||id=="me"?140:30,ra=-(id=="big"||id=="me"||id=="giant"||id=="word"?135:30)+wave;
 o+=`<ellipse cx="700" cy="860" rx="470" ry="480" fill="#ffe9a8" opacity=".9"/><ellipse cx="700" cy="860" rx="400" ry="410" fill="#fff3c9"/>`;
 o+=`<path d="M205 1080 L1080 470 V1235 H205Z" fill="#fff2b0" opacity=".2"/>`;
 o+=`<g filter="url(#sil)" opacity=".72">${animal("pip",mix(740,690,near),1235,sk,t,{la,ra,noshadow:1,hop:id=="you"?Math.abs(Math.sin(t*4))*20:0})}</g>`;
 // shelf, lamp and Pip
 o+=`<rect y="1235" width="1080" height="26" fill="#d9b48a"/><rect y="1261" width="1080" height="80" fill="#b98d63"/><rect y="1341" width="1080" height="579" fill="#5a4a80"/><path d="M0 1660 H1080 V1920 H0Z" fill="#c99b72"/><ellipse cx="540" cy="1790" rx="500" ry="96" fill="#e88f86"/><ellipse cx="540" cy="1790" rx="410" ry="70" fill="#f3b3a4"/>`;
 [["#e2606c",930],["#5b9bd5",985],["#f2b233",1036]].forEach(([c,x],i)=>o+=`<rect x="${x-22}" y="${1112+i*14}" width="44" height="${123-i*14}" rx="6" fill="${c}"/><rect x="${x-22}" y="${1140+i*14}" width="44" height="10" fill="#fff" opacity=".6"/>`);
 o+=`<circle cx="190" cy="1120" r="190" fill="url(#g)"/><rect x="72" y="1215" width="110" height="22" rx="11" fill="#3f7f86"/><path d="M125 1220 L95 1130 L150 1090" fill="none" stroke="#3f7f86" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 1062 L212 1040 L236 1165 L150 1140Z" fill="#4fa3ab" stroke="#4fa3ab" stroke-width="14" stroke-linejoin="round"/><ellipse cx="226" cy="1103" rx="17" ry="62" fill="#fffbe0" transform="rotate(-10 226 1103)"/>`;
 const peek=came?prog("me",t,.45):0;
 o+=`<g opacity="${id=="giant"||id=="ears"?0:1}">${animal("pip",mx,1240+(1-peek)*20,.44*(.6+.4*peek),t,{talk:talk("pip"),la,ra,look:id=="how"||id=="block"?.4:0,hop:id=="me"?Math.abs(Math.sin((t-l.s)*6))*30:id=="you"?Math.abs(Math.sin(t*4))*10:0})}</g>`;
 // a pillow in front of the shelf hides Pip until she says hello
 {const f=came?ease((t-at("me").s)/.45):0;if(f<1)o+=`<g opacity="${1-f}" transform="translate(${400-f*40} ${1140+f*260}) rotate(${-f*30})"><g transform="translate(-30 -118) rotate(${-8+Math.sin(t*3)*4})"><ellipse cy="-20" rx="16" ry="50" fill="#c9a184"/><ellipse cy="-18" rx="8" ry="36" fill="#f2b3a6"/></g><path d="M-125 -105 Q0 -82 125 -105 Q104 0 125 105 Q0 84 -125 105 Q-104 0 -125 -105Z" fill="#e98fa5" stroke="#e98fa5" stroke-width="20" stroke-linejoin="round"/>${star5(0,0,42,"#fff3c4")}</g>`}
 if(id=="block"){const p=ease((t-l.s-.4)/.6);o+=[-46,0,46].map((d,i)=>`<path d="M250 ${1110+d*.6} L${mix(250,mx-62,p)} ${1130+d}" stroke="#ffd84a" stroke-width="13" stroke-linecap="round" stroke-dasharray="26 22" stroke-dashoffset="${-t*90}"/>`).join("")}
 if(id=="big"||id=="small")o+=`<path d="M${mix(590,420,near)} 1295 H${240}" stroke="#fff3c4" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 24"/>`;
 const arms=id=="you";
 o+=animal("bo",275,1800,1.05,t,{talk:talk("bo"),ra:id=="giant"?-140:id=="how"?-115:arms?-150:-22,la:id=="giant"?140:arms?150:22,look:.7,hop:arms?Math.abs(Math.sin((t-l.s)*5))*34:0});
 o+=animal("suki",815,1800,1.0,t,{talk:talk("suki"),la:id=="ears"?150:id=="block"?115:arms?150:22,ra:id=="ears"||arms?-150:-22,look:-.6,hop:arms?Math.abs(Math.cos((t-l.s)*5))*34:0});
 if(id=="word")o+=word("shadow",540,535,160,112,t,l.s+.5,"#6a4c8f");
 return o}
