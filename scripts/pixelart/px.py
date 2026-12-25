"""Pixel art HeroJournala: siatka 64x80, rampy barw z palety stylu, światło z lewej u góry. Bez generatora obrazów."""
import numpy as np, colorsys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
B4=(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16-.5
L=np.array([-.55,-.62,.56])
class Cv:
    def __init__(s,w=64,h=80):
        s.w,s.h=w,h; s.r=np.full((h,w),'',object); s.v=np.zeros((h,w),int)
        s.y,s.x=np.mgrid[0:h,0:w]; s.bay=np.tile(B4,(h//4+1,w//4+1))[:h,:w]
    # ── maski
    def poly(s,pts):
        im=Image.new('1',(s.w,s.h)); ImageDraw.Draw(im).polygon([tuple(p) for p in pts],fill=1,outline=1); return np.array(im)
    def blob(s,pts,n=8):
        P=np.array(pts,float); k=len(P); out=[]
        for i in range(k):
            a,b,c,d=P[i-1],P[i],P[(i+1)%k],P[(i+2)%k]
            for t in np.arange(n)/n: out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        im=Image.new('L',(s.w*4,s.h*4)); ImageDraw.Draw(im).polygon([(x*4+2,y*4+2) for x,y in out],fill=255)
        return np.array(im.resize((s.w,s.h),Image.BOX))>127
    def ell(s,cx,cy,rx,ry): return ((s.x-cx)/rx)**2+((s.y-cy)/ry)**2<=1
    def rect(s,x0,y0,x1,y1): return (s.x>=x0)&(s.x<=x1)&(s.y>=y0)&(s.y<=y1)
    def line(s,*pts,w=1):
        im=Image.new('1',(s.w,s.h)); ImageDraw.Draw(im).line([tuple(p) for p in pts],fill=1,width=w); return np.array(im)
    # ── malowanie
    def put(s,m,ramp,lv): s.r[m]=ramp; s.v[m]=np.broadcast_to(lv,(s.h,s.w))[m] if not np.isscalar(lv) else lv
    def tone(s,m,ramp,lum,lo=1,hi=5,dith=.7):
        """lum 0..1 na poziomy lo..hi z rozproszeniem 4x4"""
        q=lo+lum*(hi-lo)+s.bay*dith; s.put(m,ramp,np.clip(np.rint(q),lo,hi).astype(int))
    def round(s,m,ramp,lo=1,hi=5,R=9,dith=.45,out=0,flat=.0):
        """Bryła: wysokość z odległości od brzegu, cień z kierunku światła, obrys najciemniejszy"""
        d=nd.distance_transform_edt(np.pad(m,1))[1:-1,1:-1]; t=np.clip(d/R,0,1); hgt=R*np.sqrt(1-(1-t)**2)
        hgt=nd.gaussian_filter(hgt,1.1); gy,gx=np.gradient(hgt); n=np.stack([-gx,-gy,np.ones_like(gx)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
        lum=np.clip((n@L)*.86+.14,0,1)*(1-flat)+flat*.55
        s.tone(m,ramp,lum,lo,hi,dith)
        if out is not None: s.edge(m,ramp,out)
        return lum
    def edge(s,m,ramp,lv=0):
        e=m&~nd.binary_erosion(m,border_value=1); s.put(e,ramp,lv)
    def add(s,m,k): s.v[m]=np.clip(s.v[m]+k,0,6)
    def dots(s,ramp,lv,*pts):
        for x,y in pts:
            if 0<=x<s.w and 0<=y<s.h: s.r[y,x]=ramp; s.v[y,x]=lv
    def art(s,x,y,rows,key):
        """Rysunek z liter: key litera -> (rampa, poziom), spacja/kropka = nic, '~' = przezroczyste"""
        for j,row in enumerate(rows):
            for i,c in enumerate(row):
                if c in key and 0<=x+i<s.w and 0<=y+j<s.h: s.r[y+j,x+i],s.v[y+j,x+i]=key[c]
    def img(s,pal):
        out=np.zeros((s.h,s.w,4),np.uint8)
        for n in set(s.r.ravel())-{''}:
            m=s.r==n; ramp=pal[n]; idx=np.clip(s.v[m],0,len(ramp)-1); out[m]=np.array([[int(c[i:i+2],16) for i in (1,3,5)]+[255] for c in ramp])[idx]
        return Image.fromarray(out)

# Rampy: 0 obrys … 5 blask, 6 iskra
R=lambda s:['#'+c for c in s.split()]
MROCZNE=dict(
 sky=R('0b0a0e 14121a 1f1a24 2e2430 45303a 6b4442 9a6a50'), moon=R('4a3a38 6e5548 94755a b89a72 d6bf93 eadcb8 fff6dc'),
 cloak=R('08080b 131218 1e1d26 2c2b37 403f4d 5b5a68 82818c'), fur=R('17100d 2b1d17 46301f 6b4a2b 936c3e bd9759 e3c78c'),
 pale=R('2a221e 4b3f36 75675a a19380 c8bba3 e6dcc6 fff8e6'), bone=R('1b1714 3a3229 625643 8d7f63 b7a987 dbd0b0 f8f1d8'),
 wood=R('120c09 26180f 3f2817 5f3e22 855a31 ad7f49 d6ab6e'), stone=R('0d0d11 1c1c22 2f2f37 46464f 62626a 83827f aaa69a'),
 roof=R('100a0c 23131a 3c1e22 5a2c2a 7d4236 a05f47 c78a66'), steel=R('0f1115 252a31 434b54 6a757d 97a3a7 c8d0cc f8faf0'),
 gold=R('1e1408 412b10 6d4a1b 9c712b c99a45 eac777 fff0bd'), red=R('16070a 340d10 5c1617 8a2420 b5402f d86f4e f6b07f'),
 fire=R('5a1c0c 95330f cf5a16 ee8a2a fbb84e ffe08a fffbe0'), glow=R('10261a 1c4a2c 2f7a43 55ab5a 8fd57f cbf3ad f7ffe2'),
 green=R('0a100c 141f16 223322 35492d 50653b 74854f a2ab71'), blue=R('0a0e18 141e30 21334d 34506f 517699 80a2bd bcd2da'), ink=R('000000 0a0a0a 141414 222222 333333 555555 888888'))
def shift(p,**k): q=dict(p); q.update({a:R(b) for a,b in k.items()}); return q
# Iluminacja: ochra, lazur, cynober, złoto; niebo z barwionego pergaminu, obrys sepiowy
MANUSKRYPT=dict(
 sky=R('2a3350 34457a 4a63a0 7189b8 a3afc0 cdc7ad e7dcba'), moon=R('8a5a1c a97420 c9942f e0b24a efcd74 f8e4a4 fff7d8'),
 cloak=R('17162a 20234a 2b3269 3b4785 5868a3 8b99c4 c8cfe0'), fur=R('2e1b10 553016 804b1f ab6f2f cd9650 e6bd80 f7e2b8'),
 pale=R('4a2c1c 7d5238 ab7d58 d0a67e e8caa3 f6e5c8 fffaec'), bone=R('3a2817 6b5030 97794c bfa272 dcc79a f0e3c1 fffbea'),
 wood=R('2c180c 4f2c14 77461f a0662f c48b4b dfb279 f3d9ab'), stone=R('33291f 5a4a38 7f6c52 a28e6e c0ae8b dacdac f1e8cf'),
 roof=R('3a120c 6b1f14 97301d bb4a2d d36f49 e59a72 f4c7a4'), steel=R('262a38 454e66 6b7993 95a4b6 bcc8cf e0e6e0 fffef4'),
 gold=R('4a2c08 7d4f10 ae781c d09c2e e6bd4e f5da84 fff4c4'), red=R('3a0a0a 6e1512 9c2219 c03826 d65f44 e8917a f6c5b0'),
 fire=R('7a2208 b03c0c dc6616 f0942e f9be58 fee293 fffbe0'), glow=R('123524 1f5a37 35834b 5fa965 93c98a c8e6b5 f5fde6'),
 green=R('17260f 2b431b 456329 668339 8ba354 b3c17e dadfb0'), blue=R('10183c 1c2c66 2c4490 4664b0 728dc8 a5b6da dbe0ea'), ink=R('1c100a 1c100a 2a1a10 3c281a 553d2a 7a604a a88f74'))
# Obserwatorium: indygo, srebro, blade złoto; ciepło tylko w ogniu
GWIAZDY=dict(
 sky=R('070a24 0d1238 161d52 242c70 3b4392 6067b6 9a9fdc'), moon=R('4b4f94 6f75b6 959bd0 bbc0e4 d9dcf2 eff0fb ffffff'),
 cloak=R('060820 10143a 1c2256 2d3578 474f9a 6d75bc a3a9de'), fur=R('120f2c 251f4c 40376e 625690 897cb0 b4a9cf e2dbee'),
 pale=R('231f48 453f72 6f6a9c 9c98c0 c6c3dc e6e4f1 ffffff'), bone=R('1c1c42 3c3d6c 64669a 9093bd babdd9 dee0ee ffffff'),
 wood=R('130f2a 281f46 433562 645080 8a729c b39cb9 dccbd8'), stone=R('0b0e2c 191e48 2b3264 424b84 616ba3 8c95c1 c0c7e0'),
 roof=R('120c30 24184e 3b276e 563b8e 7757ab a07fc7 cdb0e2'), steel=R('0f1436 27305c 465386 7381ae a6b2d1 d5dcec ffffff'),
 gold=R('2a2140 544260 866c70 b89a78 dcc48c f3e4b2 fffbe6'), red=R('1c0a30 3a1450 601f6c 8c3385 b5529b d984b2 f5c0d2'),
 fire=R('5a2450 964058 cf6e58 f0a062 fbcb80 fee9b4 ffffff'), glow=R('0a2844 104a66 1c7a8c 40abb0 7fd4cc bff0e2 f4fffa'),
 green=R('08182e 0f2a44 1a4358 2b616b 48847f 77a998 afd0ba'), blue=R('0a1040 16206a 263494 3e52bc 667ddc 9db0f0 d8e2ff'), ink=R('04061a 04061a 0b0f2c 161b42 252c5c 454d84 7a82b4'))
PAL=dict(mroczne=MROCZNE,manuskrypt=MANUSKRYPT,gwiazdy=GWIAZDY)

for k,h in dict(mroczne='08080b 131218 1e1d26 2c2b37 403f4d',manuskrypt='140d0a 231813 35261d 4c382b 6a5140',gwiazdy='04061a 0b0f2c 161b42 252c5c 3a4378').items(): PAL[k]['hand']=R(h)
# włosy Elary i skóra
for k,h,s in (('mroczne','07060a 121016 211c28 352d3e 54485c 7d6d80 ab99a6','2e1c1e 5c3a38 8c6459 b88f7c d9b9a2 efdcc8 fff7ea'),('manuskrypt','160a10 2a141c 44222c 653944 8a5a60 b58a86 dcc0b0','4a241a 84503a b67f5c d9ab84 edcdaa f8e6cc fffaf0'),('gwiazdy','080624 130f3a 221b58 372d7c 5548a4 8074c8 b6ace6','2b1c50 54407e 806ca6 ab9bc8 cdc2e0 e8e1f2 ffffff')): PAL[k]['wlos']=R(h); PAL[k]['skora']=R(s)
for k in PAL: PAL[k]['biale']=PAL[k]['pale']
MANUSKRYPT['biale']=R('3a3634 6b6764 99958f c0bcb2 dedacf f2eee4 ffffff')

# śniada i ciemna skóra uniwersalnych postaci
for k,a,b in (('mroczne','1c0f0c 3c2017 623827 8a563c b17a57 cf9f7c ecc9a8','120a0a 281614 422720 613c2f 825642 a67861 c9a088'),('manuskrypt','2c140a 5a2e18 84492a ab6c42 c98f62 dfb48c f3d9ba','200e08 3f2012 623621 855036 a87050 c59373 dfbb9e'),('gwiazdy','1c1238 3a2658 5c4076 806096 a586b4 c8afd0 e8d8ea','140c30 2a1a48 443060 624a7c 836a98 a58fb6 c8b8d4')): PAL[k]['sniada']=R(a); PAL[k]['ciemna']=R(b)
