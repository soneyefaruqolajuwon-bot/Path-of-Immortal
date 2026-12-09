# Fallback aligner (no pocketsphinx in the sandbox): match script phrases to the take's pauses. Needs /tmp/take/take.mp3 + /tmp/take/sil.txt (ffmpeg silencedetect noise=-38dB:d=0.12).
import re, json, math, sys
P=[l.strip() for l in open('/home/claude/path-of-immortal/videos/rich-long/tools/script.txt') if l.strip()]
sys.path.insert(0,'/home/claude/path-of-immortal/videos/rich-long/tools'); from script_lines import spoken
sil=[tuple(map(float,l.split())) for l in open('/tmp/take/sil.txt')]
TOT=306.44
# phrases: split each paragraph at sentence ends and ellipses (strong)
phr=[]  # (para, text, strong_after)
for pi,p in enumerate(P):
    parts=re.split(r'(?<!St\.)(?<=[.?!…])\s+',p)
    for k,t in enumerate(parts):
        phr.append((pi,t,k==len(parts)-1))
def nchar(t): return len(re.sub(r"[^a-z]","",spoken(t).lower()))+3
C=[nchar(t) for _,t,_ in phr]
speech=TOT-sum(e-s for s,e in sil)-0.3
rate=speech/sum(C)
# candidate boundary points: silences (start,end); boundary k after phrase k at silence j
S=len(sil); N=len(phr)
INF=1e18
start0=sil[0][1] if sil[0][0]<0.05 else 0.0
pts=[(s,e) for s,e in sil if s>0.05]
S=len(pts)
def speech_between(a_end,b_start):
    # speech time between a and b excluding silences inside
    t=b_start-a_end
    for s,e in pts:
        if s>=a_end-1e-6 and e<=b_start+1e-6: t-=(e-s)
    return t
import functools
# dp[k][j]: phrase k ends at silence j
dp=[[INF]*S for _ in range(N)]; bk=[[-1]*S for _ in range(N)]
pre=[0.0]
for j in range(S): pass
def cost(dur,c,para_end,sil_len):
    exp=c*rate
    v=(math.log(max(dur,0.05)/exp))**2*4
    if para_end: v+=max(0,0.45-sil_len)*6
    return v
for j in range(S):
    d=speech_between(start0,pts[j][0]); dp[0][j]=cost(d,C[0],phr[0][2],pts[j][1]-pts[j][0])
for k in range(1,N-1):
    for j in range(k,S):
        best=INF;bi=-1
        for i in range(max(0,j-12),j):
            if dp[k-1][i]>=INF: continue
            d=speech_between(pts[i][1],pts[j][0])
            v=dp[k-1][i]+cost(d,C[k],phr[k][2],pts[j][1]-pts[j][0])
            if v<best: best,bi=v,i
        dp[k][j]=best;bk[k][j]=bi
# last phrase ends at TOT
best=INF;bi=-1
for i in range(S):
    if dp[N-2][i]>=INF: continue
    d=speech_between(pts[i][1],TOT); v=dp[N-2][i]+cost(d,C[N-1],True,1)
    if v<best: best,bi=v,i
ends=[None]*N; ends[N-2]=bi
for k in range(N-2,0,-1): ends[k-1]=bk[k][ends[k]]
# phrase segments
seg=[];prev=start0
for k in range(N):
    if k<N-1: s,e=pts[ends[k]]; seg.append((prev,s)); prev=e
    else: seg.append((prev,TOT-0.05))
json.dump({'phr':phr,'seg':seg},open('/tmp/align/phr.json','w'))
print('rate',round(rate,4),'cost',round(best,2))
for (pi,t,st),(a,b) in zip(phr,seg):
    r=(b-a)/nchar(t)/rate
    if st or r<0.7 or r>1.4: print(pi+1, f"{a:6.2f}-{b:6.2f} r={r:.2f}", t[:50])
