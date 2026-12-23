"""Crea assets/brand/splash-tall.png (1296x2808): cielo dorato, icona al centro, titolo e paesaggio in basso.
Uso: python3 tools/crea-splash.py  (serve Pillow, numpy, opencv-python e il font Anton)."""
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1296,2808
A='assets/brand/'
ANTON='/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
stops=[(0.0,(150,84,84)),(0.22,(206,132,96)),(0.46,(246,204,128)),(0.80,(250,222,160)),(1.0,(238,204,140))]
t=yy/H; col=np.zeros((H,W,3),np.float32)
for (t0,c0),(t1,c1) in zip(stops,stops[1:]):
    m=((t>=t0)&(t<=t1))[...,None]; f=((t-t0)/(t1-t0))[...,None]
    col=np.where(m,np.array(c0,np.float32)*(1-f)+np.array(c1,np.float32)*f,col)
cx,cy=W/2,0.45*H
ang=np.arctan2(xx-cx,-(yy-cy)); dist=np.hypot(xx-cx,yy-cy)
ray=cv2.GaussianBlur(np.clip(np.sin(ang*20)*0.9+0.15,0,1),(0,0),5)
glow=np.clip(1-dist/1100,0,1)**1.5
col=col+((ray*np.clip(1-dist/1700,0,1)**1.2*0.20)[...,None]*np.array([255,236,170],np.float32)*0.6)
col=col+(glow[...,None]*np.array([30,24,10],np.float32))
img=Image.fromarray(np.clip(col,0,255).astype(np.uint8)).convert('RGBA')
d=ImageDraw.Draw(img,'RGBA'); rng=np.random.default_rng(11)
for _ in range(140):
    x=rng.uniform(0,W); y=rng.uniform(30,1700); r=rng.choice([2,3,4,5])
    d.ellipse((x-r,y-r,x+r,y+r),fill=(255,232,170,int(rng.uniform(80,200))))
for _ in range(16):
    x=rng.uniform(60,W-60); y=rng.uniform(100,1300); r=rng.uniform(14,28)
    d.polygon([(x,y-r),(x+r*.2,y-r*.2),(x+r,y),(x+r*.2,y+r*.2),(x,y+r),(x-r*.2,y+r*.2),(x-r,y),(x-r*.2,y-r*.2)],fill=(255,238,180,210))
sp=Image.open(A+'splash.png').convert('RGB'); strip=sp.crop((0,1290,1296,1728))
sc=1.35; strip=strip.resize((int(1296*sc),int(428*sc)),Image.LANCZOS)
l=(strip.width-W)//2; strip=strip.crop((l,0,l+W,strip.height)).convert('RGBA')
sh=strip.height; m=np.clip(np.linspace(0,1,sh,dtype=np.float32)*4.5,0,1)[:,None]
strip.putalpha(Image.fromarray((np.repeat(m,W,1)*255).astype(np.uint8)))
img.alpha_composite(strip,(0,H-sh))
isz=560; ic=Image.open(A+'icon.png').convert('RGBA').resize((isz,isz),Image.LANCZOS)
mk=Image.new('L',(isz,isz),0); ImageDraw.Draw(mk).rounded_rectangle((0,0,isz-1,isz-1),int(isz*.225),fill=255); ic.putalpha(mk)
ix=(W-isz)//2; iy=int(0.45*H-isz/2)
pad=120; big=Image.new('L',(isz+2*pad,isz+2*pad),0); big.paste(mk.point(lambda v:int(v*.45)),(pad,pad)); big=big.filter(ImageFilter.GaussianBlur(26))
shd=Image.new('RGBA',big.size,(0,0,0,0)); shd.putalpha(big)
img.alpha_composite(shd,(ix-pad,iy-pad+22)); img.alpha_composite(ic,(ix,iy))
f=ImageFont.truetype(ANTON,230)
while f.getlength('CHRONICLE HOUND')>1010: f=ImageFont.truetype(ANTON,f.size-4)
tx=(W-f.getlength('CHRONICLE HOUND'))/2; ty=iy+isz+90
lay=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(lay).text((tx,ty),'CHRONICLE HOUND',font=f,fill=(63,31,42,255))
gl=lay.filter(ImageFilter.GaussianBlur(18)); g=Image.new('RGBA',(W,H),(255,240,200,0)); g.putalpha(gl.split()[3].point(lambda a:int(a*0.9)))
img.alpha_composite(g); img.alpha_composite(lay)
img.convert('RGB').save(A+'splash-tall.png')
