import json, re, subprocess, os, sys
sys.path.insert(0,'/home/claude/path-of-immortal/videos/rich-long/tools'); from script_lines import spoken
D=json.load(open('/tmp/align/phr.json')); phr=D['phr']; seg=D['seg']
sil=[tuple(map(float,l.split())) for l in open('/tmp/take/sil.txt')]
TAKE='/tmp/take/take.mp3'; VO='/home/claude/path-of-immortal/videos/rich-long/vo'; RAW=VO+'/raw'; os.makedirs(RAW,exist_ok=True)
T=1.2
words=[]  # (para, word, start, end) absolute raw
for (pi,t,_),(a,b) in zip(phr,seg):
    ws=[w.strip("'").lower() for w in re.findall(r"[A-Za-z']+", spoken(t))]
    # speech intervals inside [a,b]
    iv=[];cur=a
    for s,e in sil:
        if s>a+0.01 and e<b-0.01: iv.append((cur,s)); cur=e
    iv.append((cur,b))
    L=sum(y-x for x,y in iv); wl=[len(w)+1.2 for w in ws]; tot=sum(wl)
    def at(f):  # fraction of speech -> absolute time
        r=f*L
        for x,y in iv:
            if r<=y-x+1e-9: return x+r
            r-=y-x
        return b
    c=0
    for w,l in zip(ws,wl):
        words.append((pi,w,at(c/tot),at((c+l)/tot))); c+=l
rng={}
for pi,w,s,e in words: rng.setdefault(pi,[s,e]); rng[pi][1]=e
n=len(rng); total=306.44
tr,tf={},{}
for i in range(n):
    s,e=rng[i]; lo=0.0 if i==0 else (rng[i-1][1]+s)/2; hi=total if i==n-1 else (e+rng[i+1][0])/2
    cs,ce=max(lo,s-0.06),min(hi,e+0.15); key=f"{i+1:02d}"
    subprocess.run(["ffmpeg","-v","error","-y","-ss",f"{cs:.3f}","-to",f"{ce:.3f}","-i",TAKE,"-af","afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse","-c:a","libmp3lame","-b:a","192k",f"{RAW}/{key}.mp3"],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{RAW}/{key}.mp3","-af",f"atempo={T}","-c:a","libmp3lame","-b:a","192k",f"{VO}/{key}.mp3"],check=True)
    ws=[[w,round(s0-cs,3),round(e0-cs,3)] for p,w,s0,e0 in words if p==i]
    tr[key]=ws; tf[key]=[[w,round(a/T,3),round(b/T,3)] for w,a,b in ws]
    print(key, f"{(ce-cs)/T:6.2f}s", ' '.join(w for w,*_ in ws[:5]))
json.dump(tr,open(f"{RAW}/timing.json","w"),indent=0); json.dump(tf,open(f"{VO}/timing.json","w"),indent=0)
