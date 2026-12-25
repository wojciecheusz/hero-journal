"""Uniwersalne przedmioty: przezroczyste tło, siatka 64x80."""
from sceny import *
def br(c,m,ramp,lo=1,hi=6,R=4,**k): cien(c,m,ramp); c.round(m,ramp,lo,hi,R,out=None,**k); return m
def kier(a,b):
    a,b=np.array(a,float),np.array(b,float); u=(b-a)/np.hypot(*(b-a)); n=np.array([-u[1],u[0]]); return a,b,u,n
def drzewce(c,a,b,w=4,ramp='wood'):
    m=c.line(a,b,w=w); br(c,m,ramp,1,5,3); return m
def owijka(c,a,b,k=4,ramp='red',w=5):
    a,b,u,n=kier(a,b); L_=int(np.hypot(*(b-a)))
    for i in range(0,L_,k): p=a+u*i; c.put(c.line(tuple(p-n*w/2),tuple(p+n*w/2+u*1.5)),ramp,4 if i%(2*k)==0 else 2)
def blysk(c,x,y):
    c.dots('biale',6,(x,y),(x-1,y),(x+1,y),(x,y-1),(x,y+1)); c.dots('biale',4,(x-2,y),(x+2,y),(x,y-2),(x,y+2))

def miecz_():
    c=Cv(); a,b,u,n=kier((14,70),(54,6)); g=a+u*17
    bl=c.poly([g-n*4,g+n*4,b-u*8+n*3,b,b-u*8-n*3]); cien(c,bl,'steel'); c.put(bl,'steel',3); q=(c.x-a[0])*n[0]+(c.y-a[1])*n[1]; c.put(bl&(q<-.6),'steel',5); c.put(bl&(q>1.2),'steel',2); c.put(c.line(tuple(g),tuple(b-u*20)),'steel',1); c.put(c.line(tuple(g+u*6-n*3),tuple(g+u*30-n*3)),'steel',6)
    drzewce(c,tuple(a+u*3),tuple(g),5,'wood'); owijka(c,a+u*4,g-u*2,3,'gold',4)
    j=c.line(tuple(g-n*13-u*2),tuple(g),tuple(g+n*13-u*2),w=5); br(c,j,'gold',1,6,3); 
    for s in (-13,13): p=g+n*s-u*2; br(c,c.ell(p[0],p[1],3,3),'gold')
    br(c,c.ell(g[0],g[1],3.6,3.6),'red',2,6,3); br(c,c.ell(a[0],a[1],4.6,4.6),'gold'); br(c,c.ell(a[0],a[1],1.8,1.8),'red',2,6,2); blysk(c,50,13); return c
def sztylet():
    c=Cv(); a,b,u,n=kier((46,68),(20,10)); g=a+u*22
    bl=c.blob([g-n*5,g+n*5,g+u*18+n*4.5,b,g+u*18-n*4]); cien(c,bl,'steel'); c.round(bl,'steel',2,6,4,out=None); c.put(c.line(tuple(g+u*2),tuple(b-u*7)),'steel',1); q=(c.x-a[0])*n[0]+(c.y-a[1])*n[1]; c.add(bl&(q>1),-1)
    drzewce(c,tuple(a+u*4),tuple(g),6,'cloak'); owijka(c,a+u*5,g-u*2,4,'steel',5)
    br(c,c.blob([g-n*12+u*5,g-n*6-u*2,g+n*6-u*2,g+n*12+u*5,g+n*7+u*2,g-n*7+u*2]),'steel',1,6,3); br(c,c.ell(a[0],a[1],5,5),'steel'); br(c,c.ell(a[0],a[1],2.3,2.3),'glow',2,6,2)
    # kropla trucizny
    p=c.blob([(17,14),(20,19),(17,22),(14,19)]); br(c,p,'glow',3,6,2); return c
def topor():
    c=Cv(); drzewce(c,(16,74),(42,8),5); owijka(c,(17,71),(23,56),4,'fur',5); br(c,c.ell(15.5,75,3,3),'steel')
    a,b,u,n=kier((16,74),(42,8)); h=b-u*13
    for s in (1,-1):
        bl=c.blob([h+n*s*1.5-u*4,h+n*s*9-u*8,h+n*s*19-u*14,h+n*s*21.5,h+n*s*19+u*13,h+n*s*9+u*7,h+n*s*1.5+u*4]); cien(c,bl,'steel'); c.round(bl,'steel',1,5,8,out=None); q=((c.x-h[0])*n[0]+(c.y-h[1])*n[1])*s; c.put(bl&(q>16.5),'steel',6 if s<0 or True else 5); c.put(bl&(q>15.3)&(q<=16.5),'steel',1)
    br(c,c.line(tuple(h-u*6),tuple(h+u*6),w=8),'steel',1,5,3); c.put(c.line(tuple(h-u*3),tuple(h+u*3)),'gold',4); br(c,c.ell(h[0],h[1],2.4,2.4),'red',2,6,2); br(c,c.ell(b[0],b[1],2.5,2.5),'steel'); return c
def mlot():
    c=Cv(); drzewce(c,(32,26),(32,74),5); owijka(c,(32,54),(32,71),4,'red',5); br(c,c.ell(32,75.5,4,3),'gold')
    m=c.rect(12,10,52,28); cien(c,m,'steel'); c.tone(m,'steel',np.clip(1-(c.y-10)/22-(c.x-12)/110,0,1),1,5,.5)
    for x0,x1 in ((8,15),(49,56)): k=c.rect(x0,7,x1,31); cien(c,k,'steel'); c.tone(k,'steel',np.clip(1.1-(c.y-7)/26,0,1),1,6,.3)
    b=c.rect(26,8,38,30); cien(c,b,'gold'); c.tone(b,'gold',np.clip(1-(c.y-8)/26,0,1),1,5,.4); 
    for q in ([(32,12),(32,26)],[(28,15),(32,12),(36,15)],[(28,23),(32,19),(36,23)]): c.put(c.line(*q),'fire',5)
    for x in (18,22,42,46): c.dots('steel',1,(x,14),(x,24)); c.dots('steel',6,(x-1,13),(x-1,23))
    return c
def luk():
    c=Cv(); P=c.line((40,4),(24,10),(14,22),(11,32),(15,40),(11,48),(14,58),(24,70),(40,76),w=4); br(c,P,'wood',1,6,2)
    for q in ((42,4),(42,76)): br(c,c.ell(q[0]-1,q[1],3,2.4),'gold')
    c.put(c.line((41,5),(41,75)),'biale',5); br(c,c.line((12,34),(14,40),(12,46),w=6),'red',1,5,3); 
    for y in (36,40,44): c.put(c.line((10,y),(17,y)),'gold',4)
    # strzała
    s=c.line((8,40),(52,40),w=2); cien(c,s,'wood'); c.put(s,'wood',5); br(c,c.poly([(4,40),(11,35),(9,40),(11,45)]),'steel',2,6,2)
    for sg in (-1,1): f=c.poly([(46,40),(50,40+sg*5),(59,40+sg*5),(55,40)]); cien(c,f,'red'); c.put(f,'red',4 if sg<0 else 3); c.put(f&(c.x%3==0),'red',2)
    return c
def kostur():
    c=Cv(); br(c,c.line((30,76),(31,52),(29,38),(32,28),w=4),'wood',1,6,2); 
    for q in ([(31,30),(22,24),(20,14),(26,6)],[(32,30),(42,25),(44,15),(38,6)],[(31,30),(32,24)]): br(c,c.line(*q,w=3),'wood',1,5,2)
    d=np.hypot(c.x-32,c.y-15); g=(d<15)&(c.r=='')&(1-d/15+c.bay*.8>.35); c.put(g,'blue',4); br(c,c.ell(32,15,7,7.6),'blue',2,6,6); c.put(c.ell(29.5,12,1.8,1.8),'blue',6)
    for y in (42,46,58): c.put(c.rect(27,y,34,y+1)&(c.r=='wood'),'gold',4)
    c.put(c.line((34,40),(40,50),(38,56)),'red',3); br(c,c.blob([(38,54),(41,60),(39,66),(36,60)]),'red',2,5,2); br(c,c.ell(30,76,3,2),'steel'); return c
def rozdzka():
    c=Cv(); a,b,u,n=kier((14,68),(46,20)); m=c.poly([a-n*3,a+n*3,b+n*1.4,b-n*1.4]); br(c,m,'wood',1,6,3)
    for i in (4,9,14): p=a+u*i; c.put(c.line(tuple(p-n*3),tuple(p+n*3)),'gold',5)
    for i in range(20,54,7): p=a+u*i; c.put(c.line(tuple(p-n*2),tuple(p+n*2+u*3)),'gold',4)
    br(c,c.ell(a[0],a[1],4,4),'gold'); d=np.hypot(c.x-48,c.y-17); c.put((d<14)&(c.r=='')&(1-d/14+c.bay*.8>.4),'fire',4)
    for t in range(8): r=13 if t%2==0 else 6; an=t*np.pi/4; q=c.line((48,17),(48+r*np.cos(an),17+r*np.sin(an)),w=1); c.put(q,'fire',5)
    c.put(c.ell(48,17,4.5,4.5),'fire',5); c.put(c.ell(48,17,2.6,2.6),'fire',6)
    for x,y in ((26,18),(34,8),(58,38),(22,34),(52,46)): blysk(c,x,y)
    return c
def zbroja():
    c=Cv()
    for sg in (-1,1): br(c,c.blob([(32+sg*12,16),(32+sg*22,14),(32+sg*28,22),(32+sg*28,33),(32+sg*20,34),(32+sg*15,28)]),'steel',1,6,7)
    b=c.blob([(20,14),(26,18),(32,20),(38,18),(44,14),(48,24),(49,40),(45,54),(32,58),(19,54),(15,40),(16,24)]); br(c,b,'steel',1,6,12); c.put(c.rect(32,20,32,56),'steel',1); c.put(c.rect(31,22,31,52),'steel',6)
    c.put(c.line((18,40),(25,44),(31,43)),'steel',1); c.put(c.line((33,43),(39,44),(46,40)),'steel',1); c.put(c.line((18,39),(25,43),(31,42)),'steel',5)
    k=c.blob([(23,12),(32,17),(41,12),(42,16),(32,22),(22,16)]); br(c,k,'gold',1,6,3)
    for i,y in enumerate((55,61,67)): m=c.blob([(17-i,y),(32,y+3),(47+i,y),(48+i,y+6),(32,y+9),(16-i,y+6)]); br(c,m,'steel',1,5,4)
    br(c,c.rect(17,52,47,56),'wood',1,5,3); br(c,c.rect(28,51,36,57),'gold',1,6,3)
    for sg in (-1,1):
        for y in (18,24,30): c.put(c.line((32+sg*17,y+3),(32+sg*27,y+3)),'steel',1)
    return c
def helm():
    c=Cv(); p=c.blob([(32,16),(30,6),(38,3),(48,6),(56,16),(58,30),(54,42),(51,28),(44,18)]); br(c,p,'red',1,6,5)
    for q in ([(36,8),(47,12),(54,28)],[(35,12),(44,15),(51,26)]): c.put(c.line(*q),'red',1)
    h=c.blob([(32,14),(44,18),(50,30),(50,50),(45,66),(34,72),(22,68),(15,56),(13,40),(16,26),(23,17)]); br(c,h,'steel',1,6,12)
    c.put(c.blob([(14,40),(22,37),(30,39),(30,43),(22,43),(14,44)]),'ink',0); c.put(c.blob([(34,39),(43,37),(50,40),(50,44),(43,43),(34,43)]),'ink',0)
    br(c,c.poly([(30,18),(34,18),(34,70),(31,70)]),'gold',1,6,2); br(c,c.blob([(13,33),(22,30),(32,32),(43,30),(51,33),(51,37),(43,34),(32,36),(22,34),(13,37)]),'gold',1,6,2)
    for x in (20,24,28,38,42,46): 
        for y in (50,55,60): c.put(c.rect(x,y,x,y+2)&(c.r=='steel'),'ink',0)
    return c
def tarcza_():
    c=Cv(); s=c.blob([(9,12),(20,12),(32,8),(44,12),(55,12),(56,30),(52,50),(43,64),(32,74),(21,64),(12,50),(8,30)]); inn=pole(c,s,'blue',1,5,'steel',4); c.add(inn&(c.x>32),-1); 
    x=c.rect(30,14,34,68)&inn|(c.rect(12,30,52,34)&inn); cien(c,x,'biale'); c.put(x,'biale',5); c.put(x&((c.x>32)|(c.y>32)),'biale',4); br(c,c.ell(32,32,7,7),'gold'); br(c,c.ell(32,32,3,3),'red',2,6,2)
    nity(c,((13,17),(51,17),(10,34),(54,34),(17,55),(47,55),(32,71)),'steel'); return c
def zwoj():
    c=Cv(); m=c.poly([(14,14),(50,14),(48,40),(50,66),(14,66),(16,40)]); cien(c,m,'bone'); c.tone(m,'bone',np.clip(.95-(c.x-14)/90,0,1),2,6,.6)
    for y in (12,66): 
        r=c.rect(10,y-4,54,y+4); br(c,r,'bone',2,6,5); 
        for x in (7,57): br(c,c.rect(x-2,y-3,x+2,y+3),'wood',1,5,3); br(c,c.ell(x-3 if x<30 else x+3,y,2,2),'gold')
    rng=np.random.RandomState(3)
    for y in range(22,58,5):
        x=19
        while x<44: w=rng.randint(2,6); y<46 and c.put(c.rect(x,y,min(x+w,45),y),'red' if y==22 else 'fur',2); x+=w+2
    c.put(c.ell(27,51,6,5)&~c.ell(27,51,4.6,3.7),'blue',3); c.put(c.line((23,51),(31,51)),'blue',3); c.put(c.line((27,47),(27,55)),'blue',3); br(c,c.ell(42,56,5,5),'red',1,6,4); c.dots('red',1,(41,56),(42,55),(43,56),(42,57)); return c
def ksiega():
    c=Cv(); b=c.poly([(10,18),(44,10),(54,14),(54,66),(20,74),(10,68)]); c.put(b,'wood',0)
    k=c.poly([(20,72),(53,64),(53,16),(20,23)]); br(c,c.poly([(12,19),(44,11),(53,15),(20,23)]),'bone',3,6,3); c.put(c.line((14,20),(47,13)),'bone',3)
    g=c.poly([(11,19),(19,23),(19,72),(11,67)]); br(c,g,'red',1,3,4); br(c,k,'red',2,5,14); 
    for y in (30,44,58): c.put(c.line((11,y-3),(19,y)),'gold',4)
    fr=nd.binary_erosion(k,iterations=3); c.put(fr&~nd.binary_erosion(fr),'gold',4)
    for x,y in ((23,25),(50,19),(50,61),(23,68)): br(c,c.ell(x,y,2.4,2.4),'gold')
    e=c.ell(36.5,44,8.5,10); br(c,e,'gold'); br(c,c.ell(36.5,44,6,7.4),'blue',1,5,6); c.put(c.ell(36.5,44,2,5),'fire',5); c.put(c.rect(36,41,36,47),'ink',0)
    br(c,c.poly([(47,38),(55,36),(55,42),(47,44)]),'gold',1,6,3); return c
def mikstura():
    c=Cv(); d=np.hypot(c.x-32,c.y-52); br(c,c.rect(27,4,37,13),'wood',2,5,4); 
    b=c.blob([(27,14),(37,14),(37,28),(48,38),(53,52),(48,66),(38,73),(26,73),(16,66),(11,52),(16,38),(27,28)]); cien(c,b,'steel'); c.round(b,'steel',1,4,10,out=None)
    l=nd.binary_erosion(b,iterations=2)&(c.y>43); c.round(l,'red',1,5,12,out=None); c.put(l&(c.y==44),'red',6); c.put(l&(c.y==45),'red',5)
    for x,y,r in ((25,58,2),(37,52,1.6),(41,62,2.2),(31,66,1.4),(33,49,1)): c.put(c.ell(x,y,r,r),'red',5); c.dots('red',6,(int(x-1),int(y-1)))
    c.put(c.line((19,41),(15,51),(18,60)),'biale',6); c.put(c.line((20,42),(17,50)),'biale',5); br(c,c.rect(25,12,39,16),'steel',2,6,2); c.put(c.rect(29,18,29,28),'biale',5)
    c.put(c.line((26,24),(38,24)),'wood',4); br(c,c.poly([(38,24),(47,21),(50,29),(41,32)]),'bone',3,6,3); c.put(c.line((42,27),(47,25)),'red',3); return c
def pierscien():
    c=Cv(); o=c.ell(32,50,20,22)&~c.ell(32,50,13.5,15.5); br(c,o,'gold',1,6,4)
    for t in np.linspace(.5,2.6,9): c.dots('gold',1,(int(32+16.7*np.cos(t)),int(50+18.7*np.sin(t))))
    br(c,c.poly([(20,28),(44,28),(40,35),(24,35)]),'gold',1,6,3); g=c.poly([(23,28),(17,18),(23,9),(41,9),(47,18),(41,28)]); cien(c,g,'red'); c.put(g,'red',3); c.put(c.poly([(23,9),(41,9),(37,14),(27,14)]),'red',5); c.put(c.poly([(17,18),(23,9),(27,14),(24,20)]),'red',4); c.put(c.poly([(27,14),(37,14),(40,20),(24,20)]),'red',6); c.put(c.poly([(27,14),(37,14),(40,20),(24,20)])&(c.x>30),'red',5); c.put(c.poly([(40,20),(37,14),(41,9),(47,18)]),'red',3); c.put(c.poly([(24,20),(40,20),(32,28)]),'red',3); c.put(c.poly([(40,20),(47,18),(41,28),(33,28)]),'red',2); blysk(c,50,10); return c
def amulet():
    c=Cv(); 
    for t in np.linspace(np.pi*1.02,np.pi*1.98,21): x,y=32+23*np.cos(t),30+26*np.sin(t); br(c,c.ell(x,y,1.7,1.7),'gold',2,6,2)
    for sg in (-1,1):
        for k in range(5): br(c,c.ell(32+sg*(22-k*4.2),32+k*2.6,1.7,1.7),'gold',2,6,2)
    s=c.ell(32,56,17,18); br(c,s,'gold',1,6,5); br(c,c.ell(32,56,11.5,12.5),'glow',1,5,9)
    for t in np.linspace(0,2*np.pi,9)[:-1]: br(c,c.ell(32+14.2*np.cos(t),56+15.2*np.sin(t),1.4,1.4),'red',3,6,2)
    c.put(c.line((32,47),(32,65)),'glow',6); c.put(c.line((32,51),(26,47)),'glow',6); c.put(c.line((32,51),(38,47)),'glow',6); c.put(c.line((32,58),(27,62)),'glow',6); c.put(c.line((32,58),(37,62)),'glow',6); return c
def klucz():
    c=Cv(); br(c,c.rect(29,32,35,72),'gold',1,6,3); 
    for y,w in ((58,13),(66,16)): br(c,c.rect(35,y,35+w-4,y+4),'gold',1,6,2)
    c.put(c.rect(41,62,43,65)&(c.r==''),'gold',0) if 0 else None
    r=(c.ell(24,18,9.5,9.5)&~c.ell(24,18,5,5))|(c.ell(40,18,9.5,9.5)&~c.ell(40,18,5,5))|(c.ell(32,10,8,7.5)&~c.ell(32,10,4,3.6)); br(c,r,'gold',1,6,3); br(c,c.ell(32,20,3.6,3.6),'red',2,6,3)
    for y in (32,37): br(c,c.rect(26,y,38,y+2),'gold',1,6,2)
    c.put(c.rect(30,42,30,70),'gold',6); return c
def plecak():
    c=Cv(); br(c,c.rect(9,8,55,18),'red',1,5,6); 
    for x in (9,55): br(c,c.ell(x,13,3,5.4),'red',2,5,4); c.dots('red',1,(x,13),(x,11),(x,15))
    b=c.blob([(13,24),(32,20),(51,24),(55,46),(52,70),(32,74),(12,70),(9,46)]); br(c,b,'fur',1,5,12)
    f=c.blob([(12,22),(32,18),(52,22),(53,38),(44,46),(32,48),(20,46),(11,38)]); br(c,f,'fur',2,6,8); e=nd.binary_erosion(f,iterations=2); c.put(e&~nd.binary_erosion(e)&((c.x+c.y)%2==0)&(c.y>32),'fur',6)
    p=c.blob([(20,54),(44,54),(45,68),(32,71),(19,68)]); br(c,p,'fur',2,5,5)
    for x in (20,44): c.put(c.rect(x-2,9,x+1,56),'wood',1); c.put(c.rect(x-1,9,x,56),'wood',3); br(c,c.rect(x-3,44,x+2,49),'gold',2,6,2); c.put(c.rect(x-1,46,x,47),'wood',1)
    br(c,c.ell(32,57,2.4,2.4),'gold'); return c
def sakiewka():
    c=Cv(); b=c.blob([(26,24),(38,24),(50,38),(55,54),(49,66),(32,70),(15,66),(9,54),(14,38)]); br(c,b,'wood',1,5,13)
    br(c,c.blob([(20,10),(27,14),(32,9),(37,14),(45,10),(41,24),(23,24)]),'wood',2,6,5); br(c,c.rect(22,22,42,26),'red',2,6,2); c.put(c.line((40,25),(48,32),(46,38)),'red',4); c.put(c.line((41,25),(52,29)),'red',3)
    for q in ([(24,30),(18,46)],[(33,29),(34,44)],[(40,30),(46,44)]): c.put(c.line(*q),'wood',1)
    for x,y in ((14,72),(24,74),(48,72),(39,74),(55,66),(8,66),(31,70)): e=c.ell(x,y,5.4,3.2)|c.ell(x,y+2,5.4,3.2); cien(c,e,'gold'); c.put(e,'gold',2); c.put(c.ell(x,y,5.2,3),'gold',5); c.put(c.ell(x,y,3,1.6),'gold',4); c.dots('gold',6,(x-3,y-1),(x-2,y-1))
    return c
def skrzynia():
    c=Cv(); I=Iso(c,34,34); W,D=26,18; g=c.blob([(6,56),(32,42),(60,54),(34,72)]); 
    a=I.left(0,W,D,0,17); b=I.right(W,0,D,0,17); cien(c,a|b,'wood'); c.put(a,'wood',4); c.put(b,'wood',2); v=np.floor(c.y-I.oy-(c.x-I.ox)*.5).astype(int); c.add(a&(v%5==0),-2); v=np.floor(c.y-I.oy+(c.x-I.ox)*.5).astype(int); c.add(b&(v%5==0),-1)
    # wieko otwarte do tyłu
    lid=I.poly((0,0,17),(W,0,17),(W,-6,34),(0,-6,34)); cien(c,lid,'wood'); c.put(lid,'wood',1); c.put(nd.binary_erosion(lid,iterations=2),'red',2); top=I.poly((0,-6,34),(W,-6,34),(W,-11,30),(0,-11,30)); cien(c,top,'wood'); c.put(top,'wood',5)
    t=I.poly((0,0,17),(W,0,17),(W,D,17),(0,D,17)); c.put(t,'gold',1); rng=np.random.RandomState(4)
    P=[(rng.rand()*(W-6)+3,rng.rand()*(D-5)+2.5,17+rng.rand()*5) for _ in range(30)]
    for q in sorted(P,key=lambda q:q[0]+q[1]): x,y=I.p(*q); e=c.ell(x,y,3,1.8); cien(c,e&t|e,'gold'); c.put(e,'gold',5); c.dots('gold',6,(int(x)-1,int(y)))
    for (x,y,z),r in (((8,9,22),'red'),((18,8,22),'blue'),((14,14,20),'glow')): X_,Y_=I.p(x,y,z); br(c,c.poly([(X_-3,Y_),(X_,Y_-3),(X_+3,Y_),(X_,Y_+3)]),r,3,6,2)
    for m in (I.left(0,2.5,D,0,17),I.left(W-2.5,W,D,0,17),I.left(0,W,D,14.5,17),I.left(0,W,D,0,2)): c.put(m,'gold',4)
    for m in (I.right(W,0,2.5,0,17),I.right(W,D-2.5,D,0,17),I.right(W,0,D,14.5,17),I.right(W,0,D,0,2)): c.put(m,'gold',2)
    x,y=I.p(W/2,D,11); br(c,c.rect(int(x)-3,int(y)-4,int(x)+3,int(y)+4),'steel',2,6,3); c.put(c.rect(int(x),int(y)-1,int(x),int(y)+2),'ink',0); return c
def narzedzia():
    c=Cv(); 
    m=c.line((12,72),(44,18),w=5); br(c,m,'wood',1,5,3); br(c,c.poly([(30,8),(35,4),(58,18),(54,26),(48,24),(36,17)]),'steel',1,6,4); c.put(c.line((35,6),(55,18)),'steel',6)
    k=c.line((52,72),(26,28),w=5); br(c,k,'steel',1,5,3); r=c.ell(20,18,11,11)&~c.poly([(14,2),(24,2),(23,18),(16,20)]); br(c,r,'steel',1,6,4)
    br(c,c.ell(52,72,4,4),'steel'); c.dots('ink',0,(52,72)); br(c,c.ell(12,72,3.4,3.4),'gold'); 
    o=c.ell(32,60,10,10); 
    for t in np.linspace(0,2*np.pi,9)[:-1]: o|=c.ell(32+10.5*np.cos(t),60+10.5*np.sin(t),2.6,2.6)
    br(c,o,'gold',1,6,5); h=c.ell(32,60,4.4,4.4); c.put(h,'gold',0); c.put(c.ell(32,60,3.4,3.4),'ink',0); return c
def klejnot():
    c=Cv(); P=dict(a=(18,22),b=(46,22),l=(6,38),r=(58,38),d=(32,72),m=(24,38),n=(40,38),t=(32,22))
    F=[('a','l','m',4),('a','m','t',6),('t','m','n',5),('t','n','b',4),('b','n','r',3),('l','m','d',3),('m','n','d',4),('n','r','d',1)]
    s=c.poly([P[k] for k in 'a b r d l'.split()]); cien(c,s,'blue')
    for i,j,k,v in F: q=c.poly([P[i],P[j],P[k]]); c.put(q,'blue',v)
    for i,j in (('a','m'),('m','t'),('t','n'),('n','b'),('l','r'),('m','d'),('n','d')): c.put(c.line(P[i],P[j]),'blue',5)
    c.add(c.poly([P['l'],P['m'],P['d']])&(c.bay>.15),1); blysk(c,18,14); blysk(c,53,58); blysk(c,50,11); return c
def mapa():
    c=Cv(); s=c.poly([(6,18),(20,12),(34,18),(46,11),(58,17),(58,64),(46,59),(34,66),(20,60),(6,66)]); cien(c,s,'bone'); c.put(s,'bone',5); 
    for x0,x1,v in ((20,34,4),(46,59,4)): c.put(s&(c.x>=x0)&(c.x<x1),'bone',v)
    c.add(s&(c.bay>.3),-1); w=c.blob([(6,46),(18,44),(26,50),(30,60),(20,61),(6,67)])&nd.binary_erosion(s); c.put(w,'blue',4); c.put(w&(c.y%4==0)&(c.x%5<3),'blue',5)
    for x,y in ((14,28),(20,25),(25,30),(18,33)): t=c.poly([(x-4,y+4),(x,y-4),(x+4,y+4)]); c.put(t,'fur',3); c.put(t&(c.x>x),'fur',2); c.dots('biale',6,(x,y-3),(x,y-2))
    for x,y in ((38,24),(43,22),(41,28),(47,26),(36,29)): c.put(c.poly([(x-2,y+3),(x,y-3),(x+2,y+3)]),'green',3); c.dots('green',4,(x-1,y+1))
    for i,(x,y) in enumerate(((28,38),(31,40),(34,43),(38,44),(41,47),(45,48),(48,51))): c.put(c.rect(x,y,x+1,y),'red',4)
    c.put(c.line((50,50),(55,56),w=2),'red',4); c.put(c.line((55,50),(50,56),w=2),'red',4); br(c,c.ell(38,56,4.6,4.6),'bone',4,6,3); c.put(c.poly([(38,51),(39,56),(37,56)]),'red',4); c.put(c.poly([(38,61),(39,56),(37,56)]),'ink',2); return c
def list_():
    c=Cv(); s=c.poly([(6,24),(58,24),(58,62),(6,62)]); cien(c,s,'bone'); c.tone(s,'bone',np.clip(1-(c.y-24)/60-(c.x-6)/160,0,1),3,6,.5); c.put(c.line((6,62),(28,43)),'bone',3); c.put(c.line((58,62),(36,43)),'bone',3)
    f=c.poly([(6,24),(58,24),(32,48)]); cien(c,f,'bone'); c.tone(f,'bone',np.clip(1.1-(c.y-24)/50,0,1),4,6,.5); 
    w=c.blob([(32,38),(38,40),(41,46),(38,52),(32,54),(26,52),(23,46),(26,40)]); br(c,w,'red',1,6,5); c.put(c.ell(32,46,4,4)&~c.ell(32,46,3,3),'red',2); c.put(c.line((32,43),(32,49)),'red',6); c.put(c.line((30,46),(34,46)),'red',6)
    # pióro
    p=c.blob([(48,4),(58,3),(56,16),(48,28),(42,33),(43,20)]); br(c,p,'biale',3,6,4); c.put(c.line((56,5),(38,40)),'fur',2)
    for i in range(5): c.put(c.line((50-i*1.6,14+i*4),(54-i*1.6,11+i*4)),'biale',3)
    return c
def lutnia():
    c=Cv(); b=c.blob([(26,34),(36,40),(38,54),(32,66),(20,72),(9,68),(5,56),(9,44),(17,36)]); br(c,b,'wood',2,6,10); c.put(nd.binary_erosion(b,iterations=2)&~nd.binary_erosion(b,iterations=3),'wood',2)
    a,z,u,n=kier((24,46),(48,12)); br(c,c.poly([a-n*3,a+n*3,z+n*2.4,z-n*2.4]),'wood',1,4,3); h=c.poly([(46,14),(52,16),(60,8),(56,3)]); br(c,h,'wood',1,5,3)
    for q in ((50,4),(54,1),(56,15),(60,12)): br(c,c.ell(q[0],q[1]+1,1.7,1.7),'gold')
    br(c,c.ell(21,52,6,6),'gold',1,5,2); c.put(c.ell(21,52,4.6,4.6),'ink',0)
    for k in (-1.6,0,1.6): c.put(c.line(tuple(np.array((12,64))+n*k),tuple(z+n*k*.7)),'biale',5)
    br(c,c.line((8,60),(16,68),w=3),'wood',1,3,2); 
    for i in range(5): p=a+u*(6+i*6); c.put(c.line(tuple(p-n*2.5),tuple(p+n*2.5)),'gold',3)
    for x,y in ((44,46),(52,38)): c.put(c.ell(x,y,2.6,2),'gold',5); c.put(c.rect(x+2,y-10,x+2,y),'gold',5); c.put(c.line((x+2,y-10),(x+6,y-7)),'gold',5)
    return c
def pochodnia():
    c=Cv(); d=np.hypot(c.x-32,(c.y-22)*.9); c.put((d<27)&(1-d/27+c.bay*.8>.42),'fire',1); m=c.poly([(28,38),(36,38),(34,77),(30,77)]); br(c,m,'wood',1,6,4)
    for y in (58,63,68): c.put(m&(c.y==y),'wood',1)
    br(c,c.poly([(23,32),(41,32),(37,44),(27,44)]),'steel',1,6,4); c.put(c.line((24,36),(40,36)),'steel',1)
    f=c.blob([(23,32),(20,23),(24,15),(26,20),(30,9),(33,2),(35,12),(39,17),(41,12),(44,23),(41,32),(32,35)]); cien(c,f,'fire'); c.put(f,'fire',2); c.put(c.blob([(25,32),(24,24),(28,20),(32,10),(35,19),(40,23),(39,31),(32,34)]),'fire',4); c.put(c.blob([(28,32),(28,26),(32,18),(35,25),(36,31),(32,34)]),'fire',5); c.put(c.ell(32,29,2,4),'fire',6)
    for x,y in ((16,14),(48,10),(50,24),(14,28),(40,4)): c.dots('fire',4,(x,y))
    return c
def plaszcz():
    c=Cv(); s=c.blob([(32,14),(42,16),(50,30),(56,54),(58,74),(44,71),(32,75),(20,71),(6,74),(8,54),(14,30),(22,16)]); cien(c,s,'blue'); f=.55+.32*np.sin((c.x-32)/(2.2+c.y/22))-(c.x-32)/130; c.tone(s,'blue',np.clip(f,0,1),1,5,.4)
    inn=c.poly([(32,26),(38,40),(40,73),(24,73),(26,40)]); c.put(inn&s,'ink',0); c.tone(inn&s&(c.x>32),'red',np.clip(.7-(c.y-30)/70,0,1),1,3,.6)
    h=c.blob([(32,4),(42,9),(46,20),(40,30),(32,33),(24,30),(18,20),(22,9)]); br(c,h,'blue',1,5,8); c.put(c.blob([(32,10),(38,14),(39,22),(32,29),(25,22),(26,14)]),'ink',0); e=nd.binary_erosion(s,iterations=2)&(c.y>60); c.put(e&~nd.binary_erosion(e,iterations=1)&(c.y>66),'gold',4)
    br(c,c.ell(32,32,3.6,3.6),'gold'); br(c,c.ell(32,32,1.5,1.5),'red',3,6,1); return c
def buty():
    c=Cv()
    for dx,dy,lo in ((14,-6,0),(0,4,1)):
        m=c.blob([(12+dx,14+dy),(28+dx,12+dy),(28+dx,34+dy),(30+dx,50+dy),(42+dx,56+dy),(46+dx,64+dy),(42+dx,67+dy),(12+dx,67+dy),(11+dx,50+dy),(13+dx,34+dy)]); br(c,m,'fur',lo,4+lo,8); br(c,c.rect(10+dx,65+dy,46+dx,69+dy),'wood',0,3,2); br(c,c.blob([(10+dx,11+dy),(20+dx,9+dy),(30+dx,10+dy),(31+dx,20+dy),(20+dx,22+dy),(9+dx,20+dy)]),'fur',2,5+lo,5)
        for y in (32,42): c.put(c.rect(12+dx,y+dy,29+dx,y+1+dy),'wood',1); br(c,c.rect(18+dx,y-1+dy,22+dx,y+2+dy),'gold',2,6,2)
    return c
def kufel():
    c=Cv(); h=c.blob([(44,32),(57,32),(60,46),(56,60),(44,62)])&~c.blob([(44,38),(52,38),(54,46),(51,55),(44,56)]); br(c,h,'wood',1,5,3); b=c.poly([(12,24),(46,24),(48,72),(10,72)]); cien(c,b,'wood'); c.tone(b,'wood',np.clip(1-(c.x-10)/42,0,1),1,5,.5); c.add(b&((c.x-10)%7==0),-2)
    for y in (30,64): m=c.rect(10,y,48,y+4)&nd.binary_dilation(b); cien(c,m,'steel'); c.tone(m,'steel',np.clip(1.05-(c.x-10)/40,0,1),1,6,.3)
    for x,y,r in ((16,20,6),(24,16,7),(34,17,7),(42,21,6),(30,22,7),(20,24,5),(39,26,5),(14,28,4)): m=c.ell(x,y,r,r*.8); c.round(m,'biale',3,6,5,out=None)
    c.edge(nd.binary_opening((c.r=='biale')),'biale',3); return c
P_=dict(miecz=miecz_,sztylet=sztylet,topor=topor,mlot=mlot,luk=luk,kostur=kostur,rozdzka=rozdzka,zbroja=zbroja,helm=helm,tarcza=tarcza_,plaszcz=plaszcz,buty=buty,zwoj=zwoj,ksiega=ksiega,mikstura=mikstura,pierscien=pierscien,amulet=amulet,klejnot=klejnot,klucz=klucz,plecak=plecak,sakiewka=sakiewka,skrzynia=skrzynia,narzedzia=narzedzia,mapa=mapa,list=list_,lutnia=lutnia,pochodnia=pochodnia,kufel=kufel)
