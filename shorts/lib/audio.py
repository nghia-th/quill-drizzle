"""python3 audio.py <voice-dir> <out.wav>: original music, effects and voices for one video."""
import json,sys,wave
import numpy as np
SR=48000;vd=sys.argv[1];J=json.load(open(vd+"/timing.json"));L=J["lines"];at={};s=0
for l in L: at[l["id"]]=s;s+=l["dur"]
N=int(s*SR);B={k:np.zeros(N+SR*4) for k in("music","fx","voice")}
def add(k,t,x):
    b=B[k];i=int(t*SR);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]
f=lambda m:440*2**((m-69)/12);T=lambda d:np.arange(int(d*SR))/SR
def bell(m,v,d=1.6):
    t=T(d);w=2*np.pi*f(m)*t;return v*np.minimum(t/.004,1)*(np.sin(w)*np.exp(-3*t)+.25*np.sin(2*w)*np.exp(-5*t)+.08*np.sin(5.4*w)*np.exp(-14*t))
def pad(m,v,d):
    t=T(d);return v*np.sin(2*np.pi*f(m)*t)*np.minimum(1,np.minimum(t/.4,(d-t)/.5))
def slide(a,b,d,v):
    t=T(d);return v*np.sin(2*np.pi*np.cumsum(a+(b-a)*(t/d)**1.5)/SR)*np.sin(np.pi*t/d)
key,beat=J["key"],60/J["bpm"];ch=[(60,64,67),(57,60,64),(65,69,72),(55,59,62)];t=0;k=0
while t<s:
    c=ch[(k//8)%4]
    if k%8==0:
        for m in c: add("music",t,pad(m-12+key,.045,beat*4.4))
    if k%2==0: add("music",t,bell(c[(k//2)%3]+key,.07))
    m=J["mel"][k%32]
    if m: add("music",t,bell(m+key,.11))
    t+=beat/2;k+=1
r=np.random.default_rng(1);sc=[72,74,76,79,81,84,86,88]
for i,off,kind in J["cues"]:
    a=at[i]+off;end=next(l["dur"] for l in L if l["id"]==i)
    if kind=="sweep": [add("fx",a+j*.05,bell(sc[j]+key,.09,.9)) for j in range(8)]
    elif kind=="twinkle": [add("fx",a+j*.13,bell(sc[(j*5)%8]+12+key,.06,.8)) for j in range(6)]
    elif kind=="scale": [add("fx",a+j*.3,bell(sc[j]+key,.09,.9)) for j in range(6)]
    elif kind=="blink": [add("fx",a+j*.45,bell(88+key,.08,.5)) for j in range(4)]
    elif kind=="rain": [add("fx",a+x,slide(700+r.random()*500,1500,.06,.07)) for x in np.sort(r.random(26)*end)]
    elif kind=="low": [add("fx",a+j*.35,bell(m+key,.2,1)) for j,m in enumerate((48,51,48))]
    elif kind=="grow": add("fx",a,slide(250,800,.9,.16))
    elif kind=="shrink": add("fx",a,slide(900,300,1.6,.13))
    else: raise SystemExit("unknown cue "+kind)
for l in L:
    w=wave.open(f"{vd}/{l['id']}.wav");assert w.getframerate()==SR and w.getnchannels()==1
    add("voice",at[l["id"]]+.12,np.frombuffer(w.readframes(w.getnframes()),"<i2")/32768)
x=(B["music"]*.42+B["fx"]*.5+B["voice"])[:N];x[-SR:]*=np.linspace(1,0,SR)
x=np.tanh(x*2.1)/1.05;x*=min(1,.8/np.abs(x).max())
with wave.open(sys.argv[2],"wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype("<i2").tobytes())
