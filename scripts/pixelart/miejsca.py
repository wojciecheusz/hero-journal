"""Uniwersalne miejsca: rzut izometryczny 2:1, siatka 64x80."""
from przedmioty import *
def bryla(c,I,x0,x1,y0,y1,z0,z1,ramp='stone',top=5,bw=6,bh=3,lo=1,hi=5,plain=False):
    """Prostopadłościan: ściana lewa w świetle, prawa w cieniu"""
    a=I.left(x0,x1,y1,z0,z1); b=I.right(x1,y0,y1,z0,z1); t=I.poly((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1))
    if plain: c.tone(a,ramp,np.full((c.h,c.w),.7),lo,hi,.4); c.tone(b,ramp,np.full((c.h,c.w),.25),lo,hi,.4)
    else: I.mur(a,'l',ramp,lo,hi,bw,bh); I.mur(b,'r',ramp,lo,hi,bw,bh)
    c.put(t,ramp,top); c.edge(a|b|t,ramp,0); return a,b,t
def blanki(c,I,x0,x1,y0,y1,z,ramp='stone',k=4,h=3):
    for x in np.arange(x0,x1-1,k): bryla(c,I,x,x+k/2,y1-2,y1,z,z+h,ramp,5,plain=True)
    for y in np.arange(y1-2,y0,-k): bryla(c,I,x1-2,x1,y-k/2,y,z,z+h,ramp,5,plain=True)
def stozek(c,x,y,r,h,ramp='roof'):
    m=c.poly([(x-r,y),(x,y-h),(x+r,y)])|(c.ell(x,y,r,r/2)&(c.y>=y)); c.tone(m,ramp,np.clip(.95-(c.x-x+r)/(2*r),0,1),1,5,.5); c.add(m&((c.y+((c.x-x)/r)**2*2).astype(int)%4==0),-1); c.edge(m,ramp,0)
def woda(c,m,seed=1):
    c.tone(m,'blue',np.clip(.75-(c.y-20)/90,0,1),1,4,.9); r=np.random.RandomState(seed); ys,xs=np.where(m)
    for i in r.choice(len(xs),min(len(xs),max(1,len(xs)//40)),replace=False): c.put(c.rect(xs[i]-2,ys[i],xs[i]+2,ys[i])&m,'blue',5)
def droga(c,*pts,w=5,ramp='wood'):
    m=c.line(*pts,w=w); c.tone(m,ramp,np.full((c.h,c.w),.6),2,4,.9); return m
def kamien(c,x,y,r=3): m=c.ell(x,y,r,r*.7); c.round(m,'stone',1,5,r)
def swiatlo(c,x,y,r,ramp='fire'):
    d=np.hypot(c.x-x,(c.y-y)*2)/r; m=(d<1)&(1-d+c.bay*.8>.35); c.put(m&np.isin(c.r,['green','stone','wood','pale','cloak']),'wood',4); c.put((d<.5)&(.5-d+c.bay*.6>.15),ramp,4)
def ognisko(c,x,y):
    for a,b in (((-4,1),(4,-1)),((-4,-1),(4,2))): c.put(c.line((x+a[0],y+a[1]),(x+b[0],y+b[1]),w=2),'wood',3)
    f=c.blob([(x-3,y),(x-3,y-4),(x-1,y-6),(x,y-11),(x+2,y-6),(x+3,y-3),(x+2,y)]); cien(c,f,'fire'); c.put(f,'fire',3); c.put(c.blob([(x-1.5,y),(x-1.5,y-3),(x,y-7),(x+1.5,y-3),(x+1,y)]),'fire',5)
def drzewo_l(c,x,y,r=6):
    c.put(c.rect(x-1,y-4,x,y),'wood',2); m=c.ell(x,y-4-r*.8,r,r*.9); c.round(m,'green',1,5,r); g=np.random.RandomState(int(x*3+y)); ys,xs=np.where(nd.binary_erosion(m))
    for i in g.choice(len(xs),len(xs)//6,replace=False): c.add((c.x==xs[i])&(c.y==ys[i]),1 if g.rand()<.5 else -1)

def wioska():
    c=Cv(); teren(c,32,50,r=62)
    droga(c,(30,80),(32,62),(24,50),(34,38),(48,28),w=6); droga(c,(32,60),(54,66),w=4)
    for x,y in ((6,26),(13,20),(24,17),(38,15),(55,19),(61,26),(3,38)): drzewko(c,x,y)
    isodom(c,18,37,10,8,7,6,'wood'); isodom(c,49,44,10,8,7,6); isodom(c,33,28,8,7,6,5,'wood')
    # studnia, pole, płot
    p=c.poly([(4,56),(16,50),(28,56),(16,62)]); c.put(p,'gold',2); c.put(p&((c.x+2*c.y)%5<2),'gold',4); c.edge(p,'wood',1)
    baszta(c,36,55,4,4); c.put(c.rect(32,43,32,51),'wood',3); c.put(c.rect(40,43,40,51),'wood',2); r=c.poly([(30,45),(36,40),(42,45)]); c.put(r,'roof',4); c.edge(r,'roof',0)
    isodom(c,16,74,11,9,8,6); isodom(c,51,75,11,9,8,6,'wood'); drzewo_l(c,60,58,5); drzewo_l(c,4,76,5); return c
def miasto():
    c=Cv(); teren(c,32,46,r=60); g=c.poly([(32,14),(64,30),(64,68),(32,84),(0,68),(0,30)]); c.tone(g,'stone',np.full((c.h,c.w),.4),1,4,1.0); c.add(g&(((c.x+2*c.y)%10==0)|((2*c.y-c.x)%10==0)),-1)
    P=[(32,20,'roof'),(18,27,'blue'),(47,27,'wood'),(6,34,'wood'),(59,34,'roof'),(20,42,'roof'),(8,50,'blue'),(57,50,'wood'),(46,57,'roof'),(20,60,'wood'),(8,67,'roof'),(58,67,'blue'),(33,73,'roof')]
    for i,(x,y,r) in enumerate(P):
        if i==5: isodom(c,x,y,9,8,9,6,r); I=Iso(c,38,36); bryla(c,I,0,10,0,10,0,26); I.okno('l',3,10,17,22); I.okno('r',3,10,17,22); x0,y0=I.p(5,5,26); stozek(c,x0,y0+1,8,19,'blue'); c.put(c.rect(int(x0),int(y0)-22,int(x0),int(y0)-17),'gold',5); c.put(c.poly([(x0,y0-22),(x0+6,y0-20),(x0,y0-18)]),'red',4)
        else: isodom(c,x,y,9,8,8+(i%3)*2,6,r)
    for x,y in ((32,54),(30,52)): pass
    baszta(c,32,55,4,2); c.put(c.ell(32,53,3,1.2),'blue',5); return c
def zamek():
    c=Cv(); teren(c,32,58,r=60); 
    for x,y in ((5,28),(12,22),(56,23),(62,30),(3,72),(61,74)): drzewko(c,x,y,12)
    I=Iso(c,32,30); f=c.poly([(32,24),(66,42),(32,66),(-2,42)]) 
    bryla(c,I,2,28,0,3,0,12); bryla(c,I,0,3,2,28,0,12)
    baszta(c,32,30,5,26); stozek(c,32,5,6.5,0,'blue') if 0 else None
    # donżon
    J=Iso(c,32,33); bryla(c,J,0,14,0,14,0,28); blanki(c,J,0,14,0,14,28); J.okno('l',5,14,16,21); J.okno('r',5,14,16,21); J.okno('l',5,14,6,10)
    x,y=J.p(7,7,28); c.put(c.rect(int(x),int(y)-17,int(x),int(y)),'wood',4); c.put(c.poly([(x+1,y-17),(x+11,y-14),(x+1,y-10)]),'red',4)
    bryla(c,I,3,28,25,28,0,11); blanki(c,I,3,28,25,28,11); bryla(c,I,25,28,3,25,0,11); blanki(c,I,25,28,3,25,11)
    for x,y in ((4,45),(60,45),(32,61)): baszta(c,x,y,5,20); stozek(c,x,y-20,6.4,12)
    a=I.left(9,17,28,0,8); c.put(a,'wood',1); c.put(a&(c.x%2==0),'wood',3); c.edge(a,'ink',0); return c
def wieza():
    c=Cv(); halo(c,32,24,46,0,3); stars(c,((6,8,0),(14,20,1),(54,12,1),(60,28,0),(46,6,0),(8,36,0),(57,42,0))); moon(c,52,24,7)
    m=c.blob([(-6,86),(4,72),(16,66),(24,58),(40,57),(48,64),(58,68),(70,86)]); c.round(m,'stone',1,4,18); e=c.blob([(14,66),(24,58),(40,57),(50,65),(40,69),(24,69)]); c.put(e,'green',3); c.add(e&(c.bay>.1),1)
    baszta(c,32,63,7.4,40); baszta(c,32,28,9.4,8); 
    for x,y in ((29,50),(34,41),(30,34)): c.put(c.rect(x-1,y-1,x+2,y+4),'ink',0); c.put(c.rect(x,y,x+1,y+3),'fire',4)
    for x in (26,32,38): c.put(c.rect(x-1,22,x+1,28),'ink',0); c.put(c.rect(x,23,x,27),'fire',5)
    stozek(c,32,20,11.4,19,'blue'); br(c,c.ell(32,2.5,2,2),'gold'); 
    q=c.poly([(40,46),(47,46),(40,54)]); c.put(q,'stone',2); c.edge(q,'stone',0); baszta(c,43,45,3.6,10); stozek(c,43,35,5,9,'blue'); c.put(c.rect(42,38,43,41),'fire',4)
    q=c.rect(29,60,34,67)|c.ell(31.5,60,2.7,3); c.put(nd.binary_dilation(q),'stone',5); c.put(q,'wood',2); c.dots('gold',6,(33,64))
    for i in range(6): c.put(c.rect(28+i*(1 if i%2 else 2)-i,69+i*2,37+i*(1 if i%2 else 2)-i,69+i*2),'stone',5)
    return c
def swiatynia():
    c=Cv(); teren(c,32,54,r=58); 
    for x,y in ((5,30),(59,32),(4,66),(60,70)): drzewo_l(c,x,y,5)
    I=Iso(c,33,31); 
    for i in range(3): bryla(c,I,-4+i*2,30-i*2,-4+i*2,24-i*2,i*2.5-2,i*2.5,'stone',5,plain=True)
    z=5; bryla(c,I,6,20,4,14,z,z+15,'stone',4); a=I.left(10,16,14,z,z+10); c.put(a,'fire',3); c.put(a&(c.bay>0),'fire',5); c.edge(a,'ink',0)
    def kol(x,y):
        X,Y=I.p(x,y,z); m=c.rect(int(X)-1,int(Y)-16,int(X)+2,int(Y)); cien(c,m,'stone'); c.put(m,'biale',5); c.put(m&(c.x>X),'biale',3); c.put(c.rect(int(X)-2,int(Y)-17,int(X)+3,int(Y)-16),'biale',6); c.put(c.rect(int(X)-2,int(Y),int(X)+3,int(Y)+1),'biale',4)
    for y in (1,7,13): kol(24,y)
    for x in (2,9,16,24): kol(x,18)
    zt=z+16; bryla(c,I,0,26,-1,20,zt,zt+3,'biale',5,plain=True); 
    fr=I.poly((-1,20,zt+3),(27,20,zt+3),(13,20,zt+13)); c.put(fr,'biale',5); c.edge(fr,'gold',4); S=I.poly((13,21,zt+13),(13,-2,zt+13),(27,-2,zt+3),(27,21,zt+3)); c.tone(S,'gold',np.full((c.h,c.w),.45),1,5,.4); c.add(S&((c.x-2*c.y)%5==0),-1); c.edge(S,'gold',0)
    x,y=I.p(13,20,zt+7); br(c,c.ell(x,y,2.6,2.6),'gold',2,6,2); return c
def sklep():
    c=Cv(); teren(c,32,60,'stone',r=54); I=Iso(c,30,44); W,D=24,20
    a,b,_=bryla(c,I,0,W,0,D,0,18,'pale',4,plain=True,lo=1,hi=4)
    for x in (0,8,16,W): c.put(c.line(I.p(x,D,0),I.p(x,D,18),w=2),'wood',2)
    for y in (0,10,D): c.put(c.line(I.p(W,y,0),I.p(W,y,18),w=2),'wood',1)
    g=I.poly((0,D,18),(W,D,18),(W/2,D,31)); c.put(g,'pale',3); c.edge(g,'wood',1); S=I.poly((W/2,D+2,32),(W/2,-2,32),(W+2,-2,17),(W+2,D+2,17)); c.tone(S,'blue',np.full((c.h,c.w),.55),1,5,.5); yy=np.floor((c.y-I.oy)+.5*(c.x-I.ox)).astype(int); c.add(S&(yy%4==0),-1); c.edge(S,'blue',0); c.put(c.line(I.p(-2,D+2,17),I.p(W/2,D+2,32),w=2),'blue',5); c.put(c.line(I.p(W/2,D+2,32),I.p(W/2,-2,32)),'blue',6)
    # witryna i markiza w pasy
    w=I.left(2,14,D,5,13); c.put(w,'fire',3); c.put(w&(c.bay>0),'fire',5); c.edge(w,'wood',0); M=I.poly((1,D,15),(16,D,15),(16,D+7,10),(1,D+7,10)); k=np.floor((c.x-I.ox+D)/2.6).astype(int); u=(c.x-I.ox+c.y*0); c.put(M,'red',4); c.put(M&((c.x)%6<3),'biale',5); c.edge(M,'red',0)
    d=I.left(17,22.5,D,0,11); c.put(d,'wood',3); c.edge(d,'wood',0); x,y=I.p(21,D,5); c.dots('gold',6,(int(x),int(y))); I.okno('r',4,W,6,12); I.okno('r',12.5,W,6,12); I.okno('l',10,D,20,24)
    # szyld z mieszkiem i skrzynie
    x,y=map(int,I.p(W,D,17)); c.put(c.line((x,y+1),(x+9,y+1)),'steel',3); s=c.ell(x+7,y+7,4.6,4.6); br(c,s,'wood',1,5,3); c.put(c.ell(x+7,y+7,2.4,2.4),'gold',5); c.put(c.rect(x+7,y+1,x+7,y+2),'steel',4)
    for bx,by,r in ((4,D+9,'red'),(12,D+10,'green')): J=Iso(c,*I.p(bx,by)); bryla(c,J,0,6,0,5,0,4,'wood',2,plain=True); X,Y=J.p(3,2.5,4); [c.put(c.ell(X+dx,Y+dy,1.6,1.5),r,4+(dx<0)) for dx,dy in ((-3,0),(0,-1),(3,0),(0,1.5))]
    return c
def dom():
    c=Cv(); teren(c,32,58,r=58)
    for x,y in ((5,30),(12,24),(60,30)): drzewko(c,x,y)
    droga(c,(26,80),(24,68),w=5,ramp='stone'); I=Iso(c,30,42); W,D=26,20
    a,b,_=bryla(c,I,0,W,0,D,0,14,'wood',4,plain=True); v=np.floor(c.y-I.oy-(c.x-I.ox)*.5).astype(int); c.add(a&(v%4==0),-2); v=np.floor(c.y-I.oy+(c.x-I.ox)*.5).astype(int); c.add(b&(v%4==0),-1)
    g=I.poly((0,D,14),(W,D,14),(W/2,D,29)); c.put(g,'wood',4); c.edge(g,'wood',0); S=I.poly((W/2,D+2,30),(W/2,-2,30),(W+2.5,-2,12.5),(W+2.5,D+2,12.5)); c.tone(S,'gold',np.full((c.h,c.w),.35),1,4,1.0); yy=np.floor((c.y-I.oy)+.5*(c.x-I.ox)).astype(int); c.add(S&(yy%5==0),-1); c.edge(S,'wood',0); c.put(c.line(I.p(-2,D+2,12.5),I.p(W/2,D+2,30),w=2),'gold',4)
    K=Iso(c,*I.p(18,4,0)); bryla(c,K,0,5,0,4,20,34,'stone',5,4); x,y=K.p(2,2,34)
    for i,r in enumerate((1.8,2.6,3.2)): c.tone(c.ell(x+i*3,y-4-i*4,r,r*.8),'stone',np.full((c.h,c.w),.3),3,5,.6)
    I.okno('l',3,D,5,10); I.okno('r',4,W,5,10); I.okno('r',12.5,W,5,10); d=I.left(12,18,D,0,11); c.put(nd.binary_dilation(d),'wood',1); c.put(d,'red',3); x,y=I.p(16.5,D,5); c.dots('gold',6,(int(x),int(y))); br(c,c.ell(*I.p(W/2,D,21),2,2),'fire',3,6,2)
    for i in range(7): x,y=I.p(-6+i*0,24+i*3); 
    for i in range(6): x,y=map(int,(38+i*4,72-i*2)); c.put(c.rect(x,y-6,x+1,y),'wood',4); c.put(c.line((x,y-4),(x+4,y-6)),'wood',3)
    drzewo_l(c,8,62,7); return c
def loch():
    c=Cv(); c.put(np.ones_like(c.r,bool),'ink',0); I=Iso(c,32,42); N=31
    f=I.poly((0,0,0),(N,0,0),(N,N,0),(0,N,0)); d=np.hypot(c.x-32,(c.y-60)*1.6); c.tone(f,'stone',np.clip(1-d/46,0,1),1,5,.7); u=(c.x-I.ox)+2*(c.y-I.oy); w=2*(c.y-I.oy)-(c.x-I.ox); c.add(f&((u%12<2)|(w%12<2)),-2)
    L_=I.poly((0,0,0),(0,N,0),(0,N,36),(0,0,36)); Rr=I.poly((0,0,0),(N,0,0),(N,0,36),(0,0,36)); I.mur(L_,'r','stone',0,4,8,4); I.mur(Rr,'l','stone',0,3,8,4)
    for m in (I.poly((0,0,36),(0,N,36),(-2,N,36),(-2,-2,36)),I.poly((0,0,36),(N,0,36),(N,-2,36),(-2,-2,36))): c.put(m,'stone',5); c.edge(m,'stone',0)
    c.edge(f,'stone',0)
    # brama z kratą po prawej, pochodnie
    a=I.poly((9,0,0),(21,0,0),(21,0,22),(15,0,27),(9,0,22)); c.put(nd.binary_dilation(a),'stone',5); c.put(a,'ink',0); c.put(a&(c.x%3==0),'steel',3); c.put(a&(c.y%5==0),'steel',2)
    for x,y in ((I.p(0,8,20)),(I.p(0,22,20)),(I.p(26,0,20))):
        g=np.hypot(c.x-x,c.y-y)/12; m=(g<1)&(1-g+c.bay>.5)&(c.r=='stone'); c.put(m,'wood',4); c.put(c.rect(int(x),int(y),int(x)+1,int(y)+5),'wood',3); fl=c.blob([(x-1.5,y),(x-1,y-3),(x+.5,y-7),(x+2.5,y-3),(x+2.5,y)]); c.put(fl,'fire',3); c.dots('fire',6,(int(x),int(y)-1),(int(x)+1,int(y)-2))
    # sarkofag i schody w dół
    J=Iso(c,*I.p(5,12)); bryla(c,J,0,8,0,14,0,6,'stone',4,plain=True); X,Y=J.p(4,7,6); c.put(c.line(J.p(4,2,6),J.p(4,12,6)),'gold',5); c.put(c.line(J.p(2,5,6),J.p(6,5,6)),'gold',5)
    s=I.poly((18,14,0),(26,14,0),(26,26,0),(18,26,0)); c.put(s,'ink',0); 
    for i in range(5): q=I.poly((18.5,14+i*2.4,-i*1.4),(25.5,14+i*2.4,-i*1.4),(25.5,15.6+i*2.4,-i*1.4),(18.5,15.6+i*2.4,-i*1.4)); c.put(q&s,'stone',max(1,5-i))
    c.edge(s,'stone',5); c.art(40,64,[".bb.","bkkb","bbbb",".b.b"],{'b':('bone',5),'k':('ink',0)}); return c
def jaskinia():
    c=Cv(); teren(c,32,66,r=52); 
    for x,y in ((4,36),(60,34),(56,28),(8,29)): drzewko(c,x,y,13)
    m=c.blob([(2,62),(5,46),(12,36),(17,24),(27,12),(36,10),(46,20),(53,32),(60,44),(63,60),(52,68),(32,71),(12,69)]); c.round(m,'stone',1,5,24)
    r=np.random.RandomState(5)
    for q in ([(17,24),(22,34),(16,46),(20,56)],[(36,11),(41,22),(38,30)],[(53,33),(48,42),(54,54)],[(27,13),(26,22)],[(10,40),(8,54)]): c.put(c.line(*q),'stone',1); c.put(c.line(*[(x-1,y) for x,y in q]),'stone',5)
    h=c.blob([(20,68),(20,52),(25,40),(32,35),(40,40),(45,52),(45,67),(32,71)]); c.put(nd.binary_dilation(h),'stone',0); c.put(h,'ink',0); d=np.hypot(c.x-33,c.y-66)/24; c.put(h&(1-d+c.bay*.7>.35),'fire',0); c.put(h&(1-d+c.bay*.7>.6),'fire',1); c.put(h&(1-d+c.bay*.6>.85),'fire',2)
    for x,l in ((25,6),(29,9),(34,6),(38,10),(42,5)): t=c.poly([(x-1.6,39 if 27<x<39 else 43),(x+1.6,39 if 27<x<39 else 43),(x,(39 if 27<x<39 else 43)+l)])&h; c.put(t,'stone',2); c.put(t&(c.x<x),'stone',4)
    for x,y in ((27,54),(30,54),(37,58),(39,58)): c.dots('fire',6,(x,y))
    droga(c,(33,70),(30,80),w=9,ramp='wood'); kamien(c,14,71,5); kamien(c,51,71,6); kamien(c,58,75,3); kamien(c,8,75,3)
    for x,y in ((12,42),(48,30),(24,20)): c.put(c.ell(x,y,3,1.3),'green',3); c.dots('green',5,(x-1,y))
    return c
def las():
    c=Cv(); teren(c,32,54,r=64); p=droga(c,(26,80),(34,66),(28,54),(34,42),(32,34),w=5); r=np.random.RandomState(8); T=[]
    for x,y,k in ((8,24,1),(20,19,0),(32,17,1),(44,19,0),(57,24,1),(2,36,0),(14,33,1),(26,29,0),(41,30,1),(52,35,0),(62,38,1),(6,49,1),(17,46,0),(46,47,1),(57,51,0),(3,64,0),(15,61,1),(48,63,0),(60,67,1),(8,77,1),(44,79,1),(57,82,0)): T.append((y,x,k))
    for y,x,k in sorted(T):
        c.add(c.ell(x+3,y,6,2)&(c.r=='green'),-2)
        if k:
            for i in range(4): t=c.poly([(x,y-22+i*5),(x-3-i*1.4,y-13+i*4.4),(x+3+i*1.4,y-13+i*4.4)]); c.put(nd.binary_dilation(t)&(c.y<=y-2),'green',0); c.put(t,'green',2); c.put(t&(c.x<x),'green',3); c.dots('green',5,(x-1,y-19+i*5),(x-2,y-17+i*5))
            c.put(c.rect(x,y-2,x+1,y),'wood',2)
        else: drzewo_l(c,x,y,7)
    for x,y in ((30,60),(22,72),(37,72)): c.put(c.ell(x,y-2,2,1.4),'red',4); c.dots('biale',6,(x,y-2)); c.put(c.rect(x,y-1,x,y),'bone',5)
    return c
def gory():
    c=Cv(); c.tone(np.ones_like(c.r,bool),'sky',np.clip(1-(c.y)/60,0,1)*.6,0,4,1.0); moon(c,50,12,6)
    def szczyt(x,y,w,h,lo):
        rng=np.random.RandomState(int(x)); L_=[(x-w+i*w/6+rng.randint(-1,2),y-h*i/6+rng.randint(-2,2)) for i in range(6)]; Rr=[(x+i*w/6+rng.randint(-1,2),y-h+h*i/6+rng.randint(-2,2)) for i in range(1,7)]; m=c.poly(L_+[(x,y-h)]+Rr); g=[(x,y-h),(x+3,y-h*.72),(x-2,y-h*.5),(x+4,y-h*.25),(x,y)]
        d=c.poly(g+Rr[::-1]); c.tone(m,'stone',np.full((c.h,c.w),.7),1,5-lo,.8); c.tone(m&d,'stone',np.full((c.h,c.w),.2),1,5-lo,.8); sn=m&(c.y<y-h*.62+3*np.sin(c.x*1.3)); c.put(sn,'biale',5-lo); c.put(sn&d,'steel',4-lo); c.edge(m,'stone',0)
        for q in ([(x-w*.4,y-h*.35),(x-w*.55,y-h*.1)],[(x-w*.2,y-h*.4),(x-w*.25,y-h*.12)],[(x+w*.4,y-h*.4),(x+w*.45,y-h*.1)]): c.put(c.line(*q)&m,'stone',1)
    szczyt(14,46,18,30,1); szczyt(53,48,18,28,1); szczyt(33,56,26,50,0); szczyt(9,64,16,24,0); szczyt(56,66,16,26,0)
    g=c.y>58+3*np.sin(c.x/7); g&=(c.r!='x'); m=c.blob([(-4,84),(-4,66),(12,62),(28,60),(46,64),(68,62),(68,84)]); c.tone(m,'green',np.clip(1-(c.y-60)/26,0,1),1,4,1.0); droga(c,(20,80),(38,73),(26,67),(36,61),(32,54),(36,48),w=3,ramp='bone')
    for x,y in ((6,68),(12,72),(50,68),(57,72),(45,73),(4,79),(61,80),(52,79)): drzewko(c,x,y,10)
    return c
def ruiny():
    c=Cv(); teren(c,32,54,r=60); I=Iso(c,32,34); f=I.poly((0,0,0),(30,0,0),(30,30,0),(0,30,0)); c.tone(f,'stone',np.clip(1.1-np.hypot(c.x-32,2*(c.y-50))/60,0,1),1,4,1.0); c.add(f&(((c.x+2*c.y)%10<2)|((2*c.y-c.x)%10<2)),-1); r=np.random.RandomState(3); c.put(f&(r.rand(80,64)<.16),'green',3)
    # wyszczerbione ściany tylne
    for m,s in ((I.poly((0,0,0),(0,28,0),(0,28,5),(0,22,8),(0,19,17),(0,13,14),(0,9,24),(0,0,28)),'r'),(I.poly((0,0,0),(28,0,0),(28,0,7),(23,0,9),(20,0,18),(12,0,22),(6,0,20),(0,0,28)),'l')): I.mur(m,s,'stone',1,5 if s=='l' else 4,6,3); c.edge(m,'stone',0)
    q=I.poly((8,0,3),(15,0,3),(15,0,12),(11.5,0,17),(8,0,12)); c.put(q,'ink',0); c.edge(q,'stone',5)
    def kol(x,y,h,cap=False):
        X,Y=I.p(x,y); X,Y=int(X),int(Y); m=c.rect(X-2,Y-h,X+2,Y)|c.ell(X,Y,2.6,1.3); c.tone(m,'biale',np.clip(1-(c.x-X+2)/5,0,1),2,5,.3); c.edge(m,'stone',0); c.put(c.ell(X,Y-h,2.4,1),'stone',5)
        if cap: b=c.rect(X-3,Y-h-3,X+3,Y-h); c.put(b,'biale',5); c.edge(b,'stone',0)
    kol(8,8,22,1); kol(8,24,9); kol(24,8,14); kol(24,24,18,1)
    # przewrócona kolumna i bluszcz
    t=c.poly([(24,60),(44,68),(42,73),(22,65)]); br(c,t,'stone',1,5,3); [c.put(c.line((28+i*5,61+i*2),(26+i*5,66+i*2)),'stone',1) for i in range(4)]; br(c,c.ell(43,70.5,2.4,3),'stone',3,6,3)
    for q in ([(32,9),(30,20),(33,30)],[(20,22),(22,32),(19,40)],[(46,20),(44,30)]):
        for x,y in q: c.put(c.ell(x,y,2.4,3),'green',2); c.dots('green',4,(x-1,y-1),(x,y+1))
        c.put(c.line(*q),'green',3)
    kamien(c,10,66,4); kamien(c,54,64,4); kamien(c,50,73,3); drzewo_l(c,58,46,5); return c
def cmentarz():
    c=Cv(); teren(c,32,54,r=60); moon(c,12,12,7); droga(c,(30,80),(34,60),(40,46),w=5,ramp='stone')
    I=Iso(c,42,26); bryla(c,I,0,14,0,14,0,14); g=I.poly((0,14,14),(14,14,14),(7,14,21)); c.put(g,'stone',4); c.edge(g,'stone',0); S=I.poly((7,15,22),(7,-1,22),(15,-1,13),(15,15,13)); c.tone(S,'roof',np.full((c.h,c.w),.4),1,4,.5); c.edge(S,'roof',0); d=I.left(4,10,14,0,10); c.put(d,'ink',0); c.put(d&(c.x%2==0),'steel',2); c.put(c.line(I.p(7,15,22),I.p(7,15,28)),'stone',5); c.put(c.line(I.p(5.5,15,26),I.p(8.5,15,26)),'stone',5)
    def nagr(x,y,k):
        c.add(c.ell(x+3,y+1,5,1.8)&(c.r=='green'),-2)
        if k==0: a=c.rect(x-3,y-7,x+2,y)|c.ell(x-.5,y-7,2.8,3)
        elif k==1: a=c.rect(x-1,y-11,x,y)|c.rect(x-4,y-9,x+3,y-8)
        else: a=c.poly([(x-3,y),(x-2,y-9),(x+3,y-8),(x+2,y)])
        b=np.roll(a,1,1)|np.roll(a,2,1); cien(c,a|b,'stone'); c.put(b,'stone',2); c.put(a,'stone',4); k==0 and c.put(c.rect(x-2,y-6,x,y-6)|c.rect(x-2,y-4,x+1,y-4),'stone',2); c.dots('green',4,(x-3,y),(x+3,y+1))
    for x,y,k in ((14,36,0),(25,31,1),(6,46,2),(18,48,1),(28,45,0),(10,60,0),(22,62,2),(48,58,1),(58,54,0),(44,70,0),(56,68,2),(14,74,1)): nagr(x,y,k)
    for q in ([(6,34),(7,22),(3,14)],[(7,24),(12,16),(11,9)],[(6,28),(1,21)],[(11,17),(16,13)]): c.put(nd.binary_dilation(c.line(*q))&(c.r!='wood'),'ink',0); c.put(c.line(*q,w=2),'wood',2)
    m=(c.y>50)&(np.sin(c.x/6+c.y/3)+c.bay*2>1.25)&(c.r=='green'); c.put(m,'steel',2); x,y=52,46; c.dots('glow',5,(24,26),(38,64),(8,40)); return c
def port():
    c=Cv(); woda(c,np.ones_like(c.r,bool),2); 
    l=c.poly([(0,20),(32,4),(64,20),(64,28),(24,48),(0,36)]); c.tone(l,'stone',np.full((c.h,c.w),.5),1,4,.9); c.add(l&(((c.x+2*c.y)%10==0)|((2*c.y-c.x)%10==0)),-1); w=c.poly([(0,36),(24,48),(64,28),(64,33),(24,53),(0,41)]); c.tone(w,'stone',np.full((c.h,c.w),.2),1,4,.5); c.edge(w,'stone',0)
    isodom(c,13,21,10,8,9,6); isodom(c,31,15,10,8,9,6,'blue'); isodom(c,50,19,10,8,8,6,'wood'); 
    # żuraw i skrzynie
    c.put(c.rect(39,12,40,34),'wood',3); c.put(c.line((40,13),(54,8),w=2),'wood',4); c.put(c.rect(53,9,53,20),'bone',4); J=Iso(c,53,21); bryla(c,J,0,5,0,5,0,4,'wood',4,plain=True)
    for x,y in ((20,38),(27,36)): J=Iso(c,x,y); bryla(c,J,0,5,0,5,0,5,'wood',5,plain=True)
    # pomost
    p=c.poly([(8,42),(14,39),(30,62),(24,65)]) if 0 else None
    # statek
    k=c.blob([(14,58),(24,64),(40,65),(56,56),(62,48),(60,60),(50,72),(34,77),(20,72),(14,65)]); br(c,k,'wood',1,5,9); c.put(c.line((16,62),(26,68),(42,69),(58,58)),'gold',4); c.put(c.line((18,66),(28,72),(42,73),(56,63)),'wood',1)
    dk=c.blob([(16,58),(26,63),(40,64),(56,55),(48,55),(30,57)]); c.put(dk,'wood',4); c.edge(dk,'wood',1)
    for x,y0,y1 in ((30,28,61),(45,32,59)): c.put(c.rect(x,y0,x+1,y1),'wood',2); 
    for pts in ([(20,33),(31,31),(41,36),(40,52),(30,50),(19,51)],[(40,37),(47,35),(55,38),(54,53),(46,51),(39,53)]): s=c.blob(pts); c.round(s,'biale',2,6,8,out=0); 
    c.put(c.line((30,33),(30,49)),'biale',3); br(c,c.ell(30,42,4,4),'red',2,5,3); c.put(c.poly([(32,28),(40,25),(32,23)]),'red',4)
    for x in range(12,60,4): c.dots('biale',5,(x,int(75+2*np.sin(x)))); 
    return c
def oboz():
    c=Cv(); teren(c,32,56,r=58); swiatlo(c,31,60,24)
    for x,y in ((4,28),(11,22),(20,18),(31,16),(43,17),(54,21),(61,28),(2,40),(63,42)): drzewko(c,x,y,13)
    def namiot(x,y,ramp,w=13,h=17):
        S=c.poly([(x+2,y-h),(x+2+w*.9,y-h+w*.1),(x+w*1.5,y-4),(x+w*.6,y+3)]); c.tone(S,ramp,np.full((c.h,c.w),.3),1,5,.6); c.edge(S,ramp,0)
        F=c.poly([(x-w*.7,y-3),(x+2,y-h),(x+w*.6,y+3)]); c.tone(F,ramp,np.full((c.h,c.w),.8),1,5,.5); c.edge(F,ramp,0); o=c.poly([(x-1,y-.5),(x+1.6,y-h+5),(x+4,y+1.6)]); c.put(o,'ink',0); c.put(c.line((x+2,y-h-3),(x+2,y-h)),'wood',4)
    namiot(14,42,'red'); namiot(43,40,'blue'); 
    a=c.line((16,62),(24,66),w=5); br(c,a,'wood',1,5,3); b=c.line((40,68),(49,63),w=5); br(c,b,'wood',1,5,3); ognisko(c,31,63)
    for t in np.linspace(0,2*np.pi,11)[:-1]: x,y=31+7*np.cos(t),63+3.5*np.sin(t); c.put(c.ell(x,y,1.4,1),'stone',4)
    for x,y in ((31,44),(34,40),(29,37),(36,34)): c.dots('fire',4,(x,y))
    J=Iso(c,12,70); bryla(c,J,0,7,0,5,0,5,'wood',4,plain=True); c.put(c.line((53,76),(56,58)),'wood',4); br(c,c.ell(56,70,5,5.6),'steel',1,5,4); br(c,c.ell(56,70,2,2),'red',2,6,2); return c
def bagno():
    c=Cv(); teren(c,32,54,r=62); w=c.blob([(4,56),(16,44),(34,46),(48,38),(62,46),(66,62),(48,70),(36,82),(14,80),(0,70)]); c.tone(w,'glow',np.clip(.6-np.hypot(c.x-32,2*(c.y-60))/90,0,1),0,2,1.0); c.edge(w,'green',0)
    def trup(pts,x,y): 
        for q in pts: q=[(x+a,y+b) for a,b in q]; m=c.line(*q,w=3 if q[0]==(x,y) else 1); cien(c,m,'wood'); c.put(m,'wood',3); c.put(m&~np.roll(m,1,1),'wood',5)
    trup(([(0,0),(1,-14),(-3,-26)],[(1,-14),(9,-24),(8,-32)],[(-1,-18),(-9,-26)],[(6,-20),(14,-24)],[(-3,-24),(-6,-34)]),14,46); trup(([(0,0),(-2,-14),(2,-26)],[(-2,-12),(-9,-21)],[(0,-20),(7,-27)]),52,42)
    for x,y in ((14,24),(8,22),(21,21),(48,23),(57,18)): 
        for k in range(3): c.put(c.rect(x-2+k*2,y,x-2+k*2,y+4+(k*5+x)%5),'green',3)
    for x,y in ((26,60),(38,56),(20,70),(44,64),(30,73)): e=c.ell(x,y,3.6,1.7); c.put(e,'green',4); c.put(e&(c.y>y),'green',2); c.dots('green',0,(x+2,y))
    c.dots('red',5,(38,55)); c.dots('biale',6,(39,54))
    for x,y in ((6,64),(58,62),(52,72),(8,78),(34,46)): 
        for d in (-2,0,2): c.put(c.line((x+d,y),(x+d*1.6,y-9+abs(d))),'green',4); 
        c.put(c.rect(x,y-12,x,y-8),'wood',4)
    for x,y in ((30,50),(48,52),(24,66),(40,68)): d=np.hypot(c.x-x,c.y-y); c.put((d<4)&(1-d/4+c.bay>.6),'glow',3); c.dots('glow',6,(x,y))
    m=(np.sin(c.x/7-c.y/2.5)+c.bay*2>1.2)&(c.y>34)&(c.y<58)&np.isin(c.r,['green','glow']); c.put(m,'steel',2); return c
def pomnik():
    c=Cv(); teren(c,32,60,r=54); halo_=np.hypot(c.x-32,c.y-22); c.put((halo_<24)&(1-halo_/24+c.bay*.9>.4)&(c.y<44),'sky',3); I=Iso(c,32,46)
    for i in range(3): J=Iso(c,32,48-i*0); k=17-i*4; bryla(c,J,-k/2-4,k/2+4,-k/2-4,k/2+4,i*3-2,i*3+1,'stone',5,plain=True)
    a=c.poly([(25,45),(27,11),(32,14),(32,49)]); b=c.poly([(32,49),(32,14),(37,11),(39,45)]); t=c.poly([(27,11),(32,3),(37,11),(32,14)]); c.put(a,'stone',4); c.put(b,'stone',2); c.put(t,'gold',5); c.put(t&(c.x>32),'gold',3); c.add(a&(c.bay>.25),1); c.edge(a|b|t,'stone',0)
    for i,y in enumerate((18,25,32,39)): c.put(c.rect(28,y,30,y)|c.rect(29,y-1,29,y+2),'glow',5); c.put(c.rect(34,y,36,y+1),'glow',2)
    for x,y in ((8,46),(56,46),(14,66),(50,66)): 
        J=Iso(c,x,y); a_,b_,t_=bryla(c,J,0,4,0,4,0,11,'stone',5,plain=True); c.dots('glow',5,(x-2,y-3),(x-2,y-5))
    for x,y in ((6,30),(58,30),(3,70),(61,72)): drzewko(c,x,y)
    return c
def pustynia():
    c=Cv(); c.tone(np.ones_like(c.r,bool),'sky',np.clip(1-c.y/40,0,1),1,4,1.0); br_=c.ell(48,13,6.5,6.5); c.put(br_,'fire',5); c.put(c.ell(47,12,4,4),'fire',6)
    for pts,lo in (([(-4,34),(12,28),(30,34),(48,27),(68,33),(68,84),(-4,84)],0),([(-4,48),(14,44),(36,52),(56,43),(68,46),(68,84),(-4,84)],0),([(-4,64),(18,68),(40,60),(68,66),(68,84),(-4,84)],1)):
        m=c.blob(pts); e=m&~np.roll(m,3,0); c.tone(m,'gold',np.clip(.8-(c.y-26)/110+np.sin(c.x/8+c.y/5)*.12,0,1),1,5,.9); c.put(m&~np.roll(m,1,0),'gold',6)
    def pir(x,y,w): a=c.poly([(x-w,y),(x,y-w),(x+w*.25,y+w*.35)]); b=c.poly([(x,y-w),(x+w,y),(x+w*.25,y+w*.35)]); c.put(a,'gold',4); c.put(b,'gold',2); c.add((a|b)&(c.y%3==0),-1); c.edge(a|b,'wood',0)
    pir(20,34,15); pir(38,33,9)
    for x,y in ((52,60),(8,62)): m=c.rect(x-1,y-13,x+1,y)|c.rect(x-5,y-9,x-4,y-5)|c.rect(x-4,y-6,x-1,y-5)|c.rect(x+4,y-11,x+5,y-7)|c.rect(x+1,y-8,x+5,y-7); br(c,m,'green',2,5,2)
    c.art(24,68,["..bb...","bbbbbb.","bkbkbbb","bbbbbb.",".b.b..."],{'b':('bone',5),'k':('ink',0)}); return c
def most():
    c=Cv(); teren(c,32,40,r=62); w=c.poly([(0,34),(14,27),(64,52),(64,72),(50,80),(30,80),(0,64)]); woda(c,w,4); c.edge(w,'green',0)
    for x,y in ((6,22),(14,17),(26,16),(40,20),(52,26),(61,34),(5,76),(14,80)): drzewko(c,x,y,12)
    # kamienny most łukowy w osi y
    I=Iso(c,46,24); 
    top=lambda t: 5+9*np.sin(np.pi*t); T=np.linspace(0,1,17); Lg=40
    side=c.poly([I.p(9,t*Lg,top(t)) for t in T]+[I.p(9,Lg,-3),I.p(9,0,-3)]); I.mur(side,'r','stone',1,5,6,3); 
    for a,b,h in ((.12,.44,9),(.56,.88,9)): q=c.poly([I.p(9,(a+(b-a)*s)*Lg,-3+h*np.sin(np.pi*s)**.6) for s in np.linspace(0,1,13)]); c.put(q,'ink',0); c.edge(q,'stone',5)
    dk=c.poly([I.p(0,t*Lg,top(t)) for t in T]+[I.p(9,t*Lg,top(t)) for t in T[::-1]]); c.tone(dk,'stone',np.full((c.h,c.w),.8),2,5,.7); c.edge(dk,'stone',0)
    for x in (0,9): P=[I.p(x,t*Lg,top(t)+3) for t in T]; Q=[I.p(x,t*Lg,top(t)) for t in T[::-1]]; m=c.poly(P+Q); c.put(m,'stone',4); c.edge(m,'stone',0); c.put(c.line(*P),'stone',6)
    droga(c,(6,66),(0,72),w=8,ramp='wood') if 0 else None
    for y in (0,Lg): 
        for x in (0,9): X,Y=map(int,I.p(x,y,5)); m=c.rect(X-2,Y-7,X+1,Y+3); c.tone(m,'stone',np.full((c.h,c.w),.7),2,5,.4); c.edge(m,'stone',0); c.dots('fire',5,(X-1,Y-9),(X,Y-9)); c.dots('fire',6,(X,Y-10))
    return c
M_=dict(wioska=wioska,miasto=miasto,zamek=zamek,wieza=wieza,swiatynia=swiatynia,sklep=sklep,dom=dom,loch=loch,jaskinia=jaskinia,las=las,gory=gory,ruiny=ruiny,cmentarz=cmentarz,port=port,oboz=oboz,bagno=bagno,pomnik=pomnik,pustynia=pustynia,most=most)
