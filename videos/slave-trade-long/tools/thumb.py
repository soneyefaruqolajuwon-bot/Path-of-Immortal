import json, re, math, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','out')
src=open(os.path.join(HERE,'..','..','beach-short','src','geo_data.js')).read()
GEO=json.loads(src[src.index('{'):src.rindex('}')+1])
S=2; W,H=1280*S,720*S
L0,L1,B0,B1=-104,46,-37,47            # lon/lat window
def P(lon,lat): return ((lon-L0)/(L1-L0)*W, (B1-lat)/(B1-B0)*H)
# background: deep night gradient
bg=Image.new('RGB',(W,H)); d=ImageDraw.Draw(bg)
for y in range(H):
    t=y/H; d.line([(0,y),(W,y)],fill=(int(6+8*t),int(18+14*t),int(30+16*t)))
land=Image.new('L',(W,H),0); ld=ImageDraw.Draw(land)
for poly in GEO['wide']:
    pts=[P(poly[i],poly[i+1]) for i in range(0,len(poly),2)]
    if len(pts)>2: ld.polygon(pts,fill=255)
edge=ImageChops.subtract(land.filter(ImageFilter.MaxFilter(7)),land)
landc=Image.new('RGB',(W,H),(40,42,32)); bg.paste(landc,(0,0),land)
bg.paste(Image.new('RGB',(W,H),(96,96,70)),(0,0),edge.filter(ImageFilter.GaussianBlur(2)))
def bez(a,c,b,n=80): return [((1-t)**2*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)**2*a[1]+2*(1-t)*t*c[1]+t*t*b[1]) for t in [i/n for i in range(n+1)]]
def stroke(dr,pts,w,fill):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        n=max(1,int(math.dist((x0,y0),(x1,y1))/3))
        for k in range(n+1):
            x=x0+(x1-x0)*k/n; y=y0+(y1-y0)*k/n; dr.ellipse([x-w/2,y-w/2,x+w/2,y+w/2],fill=fill)
def arrow(dr,a,c,b,w,head,fill):
    pts=bez(P(*a),P(*c),P(*b)); end=pts[-1]; pre=pts[-6]
    ang=math.atan2(end[1]-pre[1],end[0]-pre[0]); cut=head*0.8
    body=[p for p in pts if math.dist(p,end)>cut]
    stroke(dr,body,w,fill)
    tip=end; l=(tip[0]-head*math.cos(ang),tip[1]-head*math.sin(ang))
    nx,ny=-math.sin(ang),math.cos(ang); hw=head*0.75
    dr.polygon([tip,(l[0]+nx*hw,l[1]+ny*hw),(l[0]-nx*hw,l[1]-ny*hw)],fill=fill)
AF=(5,5)                                # Bight of Benin coast
arrows=[  # (from, control, to, width, head, core colour, glow colour)
 ((7,1),(-13,-8),(-35,-5),100*S,130*S,(255,120,30),(255,60,10)),        # Brazil ~4.9M
 (AF,(-30,24),(-63,17),34*S,78*S,(255,150,50),(255,90,20)),              # Caribbean ~4M
 (AF,(-36,44),(-77,33.5),7*S,30*S,(235,235,225),(200,220,255)),          # USA 388k
]
glow=Image.new('RGB',(W,H)); gd=ImageDraw.Draw(glow)
core=Image.new('RGBA',(W,H),(0,0,0,0)); cd=ImageDraw.Draw(core)
for a,c,b,w,hd,col,gc in arrows:
    arrow(gd,a,c,b,w*1.5,hd*1.25,gc); arrow(cd,a,c,b,w,hd,col+(255,))
glow=glow.filter(ImageFilter.GaussianBlur(28*S))
bg=ImageChops.add(bg,glow)
# hot inner streak on the big arrows
hot=Image.new('RGBA',(W,H),(0,0,0,0)); hd_=ImageDraw.Draw(hot)
for a,c,b,w,hd,col,gc in arrows[:2]:
    pts=bez(P(*a),P(*c),P(*b)); body=[p for p in pts if math.dist(p,pts[-1])>hd]
    stroke(hd_,body[3:],w*0.26,(255,225,150,200))
core.alpha_composite(hot.filter(ImageFilter.GaussianBlur(6*S)))
bg=bg.convert('RGBA'); bg.alpha_composite(core)
# vignette
v=Image.new('L',(W,H),0); vd=ImageDraw.Draw(v); vd.ellipse([-W*0.15,-H*0.25,W*1.15,H*1.25],fill=255)
v=v.filter(ImageFilter.GaussianBlur(120*S)); dark=Image.new('RGBA',(W,H),(0,0,0,255))
bg=Image.composite(bg,dark,v.point(lambda x:int(70+185*x/255)))
d=ImageDraw.Draw(bg)
F=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf',170*S)
t='ONLY 4%?'; tw=d.textlength(t,font=F); d.text((W-tw-34*S,505*S),t,font=F,fill=(255,214,30),stroke_width=14*S,stroke_fill=(0,0,0))
G=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf',64*S)
ux,uy=P(-79,33.5); d.text((ux-20*S,uy+18*S),'USA',font=G,fill=(255,255,255),stroke_width=7*S,stroke_fill=(0,0,0),anchor='ma')
img=bg.convert('RGB').resize((1280,720),Image.LANCZOS)
img.save(os.path.join(OUT,'thumbnail.png')); img.resize((320,180),Image.LANCZOS).save('/tmp/thumb_small.png')
