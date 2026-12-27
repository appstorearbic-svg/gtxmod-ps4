import math,wave,struct,sys,random
SR=24000;BPM=132;B=60.0/BPM;random.seed(7);cache={}
def get(k,fn):
    if k not in cache:cache[k]=fn()
    return cache[k]
def bell(f,d):
    def mk():
        n=int(SR*d);a=[0.0]*n
        for i in range(n):
            t=i/SR
            a[i]=(math.sin(6.283185*f*t)*math.exp(-t*3.0)
                 +.42*math.sin(6.283185*f*2.01*t)*math.exp(-t*5.2)
                 +.20*math.sin(6.283185*f*3.03*t)*math.exp(-t*7.4)
                 +.10*math.sin(6.283185*f*4.68*t)*math.exp(-t*9.5))*min(1.0,t/.005)
        return a
    return get(('b',round(f,2),round(d,3)),mk)
def pad(f,d):
    def mk():
        n=int(SR*d);a=[0.0]*n
        for i in range(n):
            t=i/SR;e=min(1.0,t/.15)*min(1.0,max(0.0,(d-t)/.3))
            a[i]=(math.sin(6.283185*f*t)+.45*math.sin(6.283185*f*2*t)+.22*math.sin(6.283185*f*3*t))*e*.33
        return a
    return get(('p',round(f,2),round(d,3)),mk)
def bass(f,d):
    def mk():
        n=int(SR*d);a=[0.0]*n
        for i in range(n):
            t=i/SR;a[i]=(math.sin(6.283185*f*t)+.3*math.sin(6.283185*f*2*t))*math.exp(-t*2.2)*min(1.0,t/.01)
        return a
    return get(('s',round(f,2),round(d,3)),mk)
def sleigh():
    n=int(SR*.17);a=[0.0]*n
    for i in range(n):
        t=i/SR;a[i]=(random.uniform(-1,1)*.6+math.sin(6.283185*5200*t)*.4)*math.exp(-t*26)
    return a
SL=sleigh()
N={'C4':261.63,'D4':293.66,'E4':329.63,'F4':349.23,'G4':392.0,'A4':440.0,'B4':493.88,'C5':523.25,'G3':196.0,'C3':130.81,'F3':174.61,'A3':220.0,'D3':146.83,'E3':164.81}
verse=[('G4',1),('E4',1),('D4',1),('C4',1),('G4',3),('G4',1),('E4',1),('D4',1),('C4',1),('A4',3),
       ('A4',1),('F4',1),('E4',1),('D4',1),('B4',3),('G4',1),('G4',1),('F4',1),('D4',1),('E4',3)]
chor1=[('E4',1),('E4',1),('E4',2),('E4',1),('E4',1),('E4',2),('E4',1),('G4',1),('C4',1),('D4',1),('E4',4),
       ('F4',1),('F4',1),('F4',1),('F4',1),('F4',1),('E4',1),('E4',1),('E4',.5),('E4',.5),('E4',1),('D4',1),('D4',1),('E4',1),('D4',2),('G4',2)]
chor2=chor1[:-4]+[('G4',1),('G4',1),('F4',1),('D4',1),('C4',4)]
mel=verse+chor1+chor2
tot=sum(b for _,b in mel)*B+1.2
buf=[0.0]*int(SR*tot)
def add(at,s,g):
    o=int(at*SR)
    for i,v in enumerate(s):
        j=o+i
        if 0<=j<len(buf):buf[j]+=v*g
t=0.0
for n,b in mel:
    d=b*B;add(t,bell(N[n],min(d*1.9,2.2)),.55);t+=d
bars=int(math.ceil(t/(4*B)))
CH=[('C3','C4'),('C3','C4'),('F3','F4'),('C3','C4'),('F3','F4'),('C3','C4'),('G3','G4'),('C3','C4')]
for i in range(bars):
    bt=i*4*B;root,hi=CH[i%8]
    add(bt,pad(N[hi],4*B),.30)
    add(bt,bass(N[root],1.6*B),.42)
    add(bt+2*B,bass(N[root],1.4*B),.34)
    for k in range(8):
        add(bt+k*B/2,SL,.16 if k%2 else .24)
peak=max(abs(x) for x in buf) or 1.0
g=.89/peak
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
frames=bytearray()
fade=int(SR*.6)
for i,x in enumerate(buf):
    v=math.tanh(x*g*1.05)
    if i<fade:v*=i/fade
    if i>len(buf)-fade:v*=max(0.0,(len(buf)-i)/fade)
    frames+=struct.pack('<h',int(max(-1,min(1,v))*32000))
w.writeframes(bytes(frames));w.close()
print("WAV",round(len(buf)/SR,1),"s")
