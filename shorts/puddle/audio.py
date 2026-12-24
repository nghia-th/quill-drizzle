"""python3 audio.py out.wav [voice_dir]: music box and effects; mixes voice_dir/<id>.wav (48 kHz mono) if given."""
import json,os,sys,wave
import numpy as np
SR=48000;here=os.path.dirname(os.path.abspath(__file__))
L=json.load(open(os.environ.get("TIMING",os.path.join(here,"script.json"))))
at={};s=0
for l in L: at[l["id"]]=s;s+=l["dur"]
N=int(s*SR);music=np.zeros(N+SR*3);fx=np.zeros_like(music);voice=np.zeros_like(music)
def add(b,t,x):
    i=int(t*SR);n=min(len(x),len(b)-i);b[i:i+n]+=x[:n]
def f(m):return 440*2**((m-69)/12)
def bell(m,v,d=1.6):
    t=np.arange(int(d*SR))/SR
    return v*np.minimum(t/.004,1)*(np.sin(2*np.pi*f(m)*t)*np.exp(-3*t)+.25*np.sin(4*np.pi*f(m)*t)*np.exp(-5*t)+.08*np.sin(2*np.pi*f(m)*5.4*t)*np.exp(-14*t))
def pad(m,v,d):
    t=np.arange(int(d*SR))/SR
    return v*np.sin(2*np.pi*f(m)*t)*np.minimum(1,np.minimum(t/.4,(d-t)/.5))
def drop(v=.3,a=500,b=1300,d=.11):
    t=np.arange(int(d*SR))/SR;return v*np.sin(2*np.pi*np.cumsum(a+(b-a)*(t/d)**2)/SR)*np.sin(np.pi*t/d)
beat=60/100;ch=[(60,64,67),(57,60,64),(65,69,72),(55,59,62)];mel=[79,None,76,74,72,None,74,76,76,None,72,69,72,None,None,None,77,None,76,72,69,None,72,74,74,None,71,74,79,None,None,None]
t=0;k=0
while t<s:
    c=ch[(k//8)%4]
    if k%8==0:
        for m in c: add(music,t,pad(m-12,.045,beat*4.4))
    if k%2==0: add(music,t,bell(c[(k//2)%3],.07))
    m=mel[k%32]
    if m: add(music,t,bell(m,.12))
    t+=beat/2;k+=1
for i in range(5): add(fx,at["before"]+.6*(i+1)-.02,drop(.32,900,350,.16))
r=np.random.default_rng(1)
for i in range(16): add(fx,at["rise"]+.27*i,drop(.09,500+r.random()*300,1300+r.random()*500))
for i in range(11): add(fx,at["word"]+.5+.09*i,bell(72+[0,2,4,7,9,12,14,16,19,21,24][i],.07,.7))
add(fx,at["chalk"]+.1,drop(.28,400,1000,.25));add(fx,at["likeme"]+.05,drop(.28,500,1500,.25))
vd=sys.argv[2] if len(sys.argv)>2 else None
if vd:
    for l in L:
        w=wave.open(f"{vd}/{l['id']}.wav");assert w.getframerate()==SR and w.getnchannels()==1
        add(voice,at[l["id"]]+.12,np.frombuffer(w.readframes(w.getnframes()),"<i2")/32768)
x=music*(.45 if vd else 1)+fx*(.5 if vd else 1)+voice
x=x[:N];x[-SR:]*=np.linspace(1,0,SR);x*=.8/np.abs(x).max()
with wave.open(sys.argv[1],"wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype("<i2").tobytes())
