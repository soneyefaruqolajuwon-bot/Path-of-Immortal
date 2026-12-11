import math, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
random.seed(7); S=2; W,H=1280*S,720*S
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out')
HZ=505*S                                   # horizon / waterline
# sky: black-navy top -> deep ember red at horizon
sky=Image.new('RGB',(W,H)); d=ImageDraw.Draw(sky)
for y in range(HZ):
    t=(y/HZ)**2.2; d.line([(0,y),(W,y)],fill=(int(8+120*t),int(10+28*t),int(22+10*t)))
for y in range(HZ,H):
    t=(y-HZ)/(H-HZ); d.line([(0,y),(W,y)],fill=(int(18-10*t),int(14-8*t),int(20-8*t)))
img=sky
# far tree line (river bank) silhouette
bank=ImageDraw.Draw(img)
bank.rectangle([0,HZ-22*S,W,HZ],fill=(10,8,10))
for _ in range(140):
    x=random.uniform(0,W); r=random.uniform(18,48)*S; y=HZ-random.uniform(10,40)*S
    bank.ellipse([x-r,y-r,x+r,y+r*1.4],fill=(10,8,10))
# ---- ship silhouette (schooner) ----
ship=Image.new('L',(W,H),0); sd=ImageDraw.Draw(ship)
X0,X1=150*S,820*S; DECK=HZ-48*S
hull=[(X0,DECK-6*S),(X1-60*S,DECK-4*S),(X1+20*S,DECK-34*S),(X1-30*S,HZ+8*S),(X0+40*S,HZ+10*S),(X0-10*S,DECK+10*S)]
sd.polygon(hull,fill=255)
masts=[(370*S,95*S),(590*S,120*S)]
for mx,top in masts:
    sd.polygon([(mx-7*S,DECK),(mx+7*S,DECK),(mx+3*S,top),(mx-3*S,top)],fill=255)
    sd.line([(mx-150*S,top+70*S),(mx+20*S,top+40*S)],fill=255,width=6*S)      # gaff
    sd.line([(mx-170*S,DECK-40*S),(mx,DECK-40*S)],fill=255,width=7*S)          # boom
sd.line([(X1+10*S,DECK-30*S),(X1+170*S,DECK-90*S)],fill=255,width=8*S)          # bowsprit
for a,b in [((370*S,95*S),(X0+10*S,DECK)),((590*S,120*S),(X1+165*S,DECK-88*S)),((370*S,95*S),(590*S,120*S)),((590*S,120*S),(X1-40*S,DECK))]:
    sd.line([a,b],fill=255,width=3*S)
# tattered burnt sail fragments
for mx,top in masts:
    poly=[(mx-8*S,top+50*S),(mx-140*S,top+80*S),(mx-150*S,top+170*S),(mx-110*S,top+190*S),(mx-120*S,top+250*S),(mx-60*S,top+230*S),(mx-8*S,top+260*S)]
    sd.polygon(poly,fill=255)
# ---- fire ----
fire=Image.new('RGB',(W,H),(0,0,0)); fd=ImageDraw.Draw(fire)
def tongue(cx,base,h,w,col):
    pts=[]; n=24
    for i in range(n+1):
        t=i/n; y=base-h*t; ww=w*(1-t)**0.8*(0.7+0.3*math.sin(t*9+cx))
        pts.append((cx+ww+math.sin(t*6+cx*0.01)*w*0.35*t,y))
    for i in range(n,-1,-1):
        t=i/n; y=base-h*t; ww=w*(1-t)**0.8*(0.7+0.3*math.cos(t*8+cx))
        pts.append((cx-ww+math.sin(t*6+cx*0.01)*w*0.35*t,y))
    fd.polygon(pts,fill=col)
layers=[((200,30,5),1.0,1.0),((255,95,10),0.78,0.75),((255,170,40),0.55,0.55),((255,235,170),0.3,0.35)]
spots=[(random.gauss(470*S,120*S),random.uniform(0.55,1.0)) for _ in range(24)]
spots+=[(mx+random.uniform(-90,30)*S,1.35) for mx,_ in masts for _ in range(6)]
for col,hs,ws in layers:
    for cx,k in spots:
        h=random.uniform(150,330)*S*k*hs; w=random.uniform(26,48)*S*ws
        tongue(cx,DECK+6*S,h,w,col)
glow=fire.filter(ImageFilter.GaussianBlur(70*S)); glow2=fire.filter(ImageFilter.GaussianBlur(18*S))
img=ImageChops.add(img,glow); img=ImageChops.add(img,glow2)
# ship silhouette over glow, fire over ship partly (flames in front)
img.paste((6,4,6),(0,0),ship)
fm=fire.convert('L').point(lambda v:255 if v>8 else 0).filter(ImageFilter.GaussianBlur(2*S))
front=fire.filter(ImageFilter.GaussianBlur(1.5*S))
img=Image.composite(front,img,fm.point(lambda v:int(v*0.92)))
img=ImageChops.add(img,fire.filter(ImageFilter.GaussianBlur(6*S)).point(lambda v:int(v*0.5)))
# smoke plume
sm=Image.new('L',(W,H),0); smd=ImageDraw.Draw(sm)
for i in range(60):
    t=i/60; x=480*S+t*520*S+random.uniform(-40,40)*S; y=HZ-330*S-t*260*S; r=(50+t*130)*S
    smd.ellipse([x-r,y-r,x+r,y+r],fill=int(120*(1-t*0.6)))
sm=sm.filter(ImageFilter.GaussianBlur(30*S)); img=Image.composite(Image.new('RGB',(W,H),(20,12,14)),img,sm)
# embers
ed=ImageDraw.Draw(img)
for _ in range(260):
    x=random.uniform(X0,X1+150*S); y=random.uniform(30*S,DECK); r=random.uniform(1.5,4.5)*S
    c=random.choice([(255,200,90),(255,150,40),(255,230,150)]); ed.ellipse([x-r,y-r,x+r,y+r],fill=c)
# reflection on water
top=img.crop((0,HZ-(H-HZ),W,HZ)).transpose(Image.FLIP_TOP_BOTTOM)
refl=Image.new('RGB',top.size)
for y in range(top.size[1]):
    off=int(math.sin(y*0.09)*6*S+math.sin(y*0.31)*3*S); refl.paste(top.crop((0,y,W,y+1)),(off,y))
refl=refl.filter(ImageFilter.GaussianBlur(5*S)).point(lambda v:int(v*0.55))
img.paste(ImageChops.add(img.crop((0,HZ,W,H)),refl),(0,HZ))
# vignette
v=Image.new('L',(W,H),0); ImageDraw.Draw(v).ellipse([-W*0.2,-H*0.3,W*1.2,H*1.3],fill=255)
v=v.filter(ImageFilter.GaussianBlur(140*S)); img=Image.composite(img,Image.new('RGB',(W,H)),v.point(lambda x:int(60+195*x/255)))
# text
d=ImageDraw.Draw(img); F=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf',178*S)
for t,yy in (('THE',22),('LAST',232),('ONE',442)):
    tw=d.textlength(t,font=F); d.text((W-tw-40*S,yy*S),t,font=F,fill=(255,214,30),stroke_width=15*S,stroke_fill=(0,0,0))
img=img.resize((1280,720),Image.LANCZOS); img.save(os.path.join(OUT,'thumbnail_fire.png'))
