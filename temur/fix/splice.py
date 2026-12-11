import json, subprocess, numpy as np, sys
SR=44100
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True)
    return np.frombuffer(r.stdout,np.int16).astype(np.float32)
def save(a,f):
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ac','1','-ar',str(SR),'-i','-','-b:a','192k',f],input=np.clip(a,-32768,32767).astype(np.int16).tobytes(),check=True)
def quiet(a,t,lo,hi):
    w=int(.03*SR); best=None
    for x in np.arange(t+lo,t+hi,.01):
        i=int(x*SR); e=np.sqrt(np.mean(a[i:i+w]**2)) if i+w<len(a) else 1e9
        if best is None or e<best[0]: best=(e,x+.015)
    return best[1]
def onset(a,t):
    w=int(.02*SR); x=t-.2
    while x<t+.15:
        i=int(x*SR)
        if 20*np.log10(np.sqrt(np.mean(a[i:i+w]**2))/32768+1e-9)>-50: return x-.03
        x+=.01
    raise SystemExit('no onset %s'%t)
def trim(c):
    thr=10**(-45/20)*32768; w=int(.01*SR)
    env=np.array([np.sqrt(np.mean(c[i:i+w]**2)) for i in range(0,len(c)-w,w)])
    idx=np.where(env>thr)[0]; s=idx[0]*w; e=(idx[-1]+1)*w
    return c[s:e], s/SR
J=json.load(open('parts.orig.json'))
# part: [(old_start, old_end, clip, {oldcap: (clipword_start)} ), ...], text replacements
CFG={
 'p1':([(19.78,24.12,'A',{21.64:2.68})],{"«Temurni bezovta qilmang...":"«Amir Temurni bezovta qilmang..."}),
 'p2':([(7.80,11.86,'B',{}),(47.18,51.54,'C',{})],{"Demak, «Temur oqsoq edi» degan rivoyat rost chiqdi.":"Demak, «Amir Temur oqsoq edi» degan rivoyat rost chiqdi.","Temurning suyaklari esa hamon o'z qabridan uzoqda yotardi...":"Amir Temurning suyaklari esa hamon o'z qabridan uzoqda yotardi..."}),
 'p3':([(8.82,12.34,'D',{}),(41.18,47.16,'E',{44.0:4.16})],{"Ko'p o'tmay, Temurning suyaklari Samarqandga qaytariladi.":"Ko'p o'tmay, Amir Temurning suyaklari Samarqandga qaytariladi.","Temurni bezovta qilgan kuni dunyo titradi...":"Amir Temurni bezovta qilgan kuni dunyo titradi..."}),
}
PAD=.18
for p,(reps,txt) in CFG.items():
    a=load(f'fix/{p}.orig.mp3'); out=[]; pos=0.0; segs=[]; special={}
    for os_,oe,cl,sp in reps:
        s=onset(a,os_); e=onset(a,oe)
        out.append(a[int(pos*SR):int(s*SR)])
        c,lead=trim(load(f'fix/{cl}.mp3'))
        ns=sum(len(x) for x in out)/SR
        out.append(np.zeros(int(PAD*SR))); out.append(c*1.0); out.append(np.zeros(int(PAD*SR)))
        ne=sum(len(x) for x in out)/SR
        segs.append((s,e,ns,ne))
        for oc,ws in sp.items(): special[oc]=ns+PAD+ws-lead
        pos=e
        print(p,cl,'cut %.2f-%.2f -> %.2f-%.2f'%(s,e,ns,ne))
    out.append(a[int(pos*SR):]); save(np.concatenate(out),f'{p}.mp3')
    def f(t):
        d=0
        for s,e,ns,ne in segs:
            if t<s: return t+d
            if t<e: return ns+PAD if t-s<.3 else ns+(t-s)*(ne-ns)/(e-s)
            d=ne-e
        return t+d
    P=J[p]
    P['imgs']=[[round(f(t),2),n] for t,n in P['imgs']]
    P['caps']=[[round(special.get(t,f(t)),2),txt.get(c,c)] for t,c in P['caps']]
    if 'card' in P: P['card']=[round(f(P['card'][0]),2),P['card'][1]]
json.dump(J,open('parts.json','w'),ensure_ascii=False)
