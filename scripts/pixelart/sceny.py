from px import *
def halo(c,cx,cy,r,lo=1,hi=4,ramp='sky',base=True):
    """Tło: rozproszona poświata gasnąca ku brzegom"""
    d=np.hypot(c.x-cx,(c.y-cy)); 
    if base: c.tone(np.ones_like(c.r,bool),ramp,np.clip(1-d/r,0,1)**1.3,lo,hi,.95)
def moon(c,cx,cy,r):
    m=c.ell(cx,cy,r,r); lum=np.clip(.8-((c.x-cx)*.5+(c.y-cy)*.6)/(2.2*r),0,1); c.tone(m,'moon',lum,2,5,.6)
    for x,y,q in ((-.35,.1,.22),(.3,-.35,.15),(.25,.4,.18),(-.1,-.55,.1)): c.add(m&c.ell(cx+x*r,cy+y*r,q*r,q*r*.8),-1)
def stars(c,pts):
    for x,y,b in pts:
        c.dots('sky',6,(x,y))
        if b: c.dots('sky',5,(x-1,y),(x+1,y),(x,y-1),(x,y+1)); c.dots('moon',6,(x,y))

def khoro():
    c=Cv(); halo(c,32,30,50,0,2); moon(c,32,30,29.6); d=c.ell(32,30,29.6,29.6); c.add(d,-1); c.add(d&(c.y>40)&((c.y-40)/22+c.bay*.8>.5),-1)
    c.round(c.blob([(-2,82),(3,66),(15,58),(32,56),(49,58),(61,66),(66,82)]),'cloak',1,4,12)
    # kaptur z uszami
    hood=c.blob([(16,60),(11,48),(10,34),(11,22),(8,6),(20,13),(32,9),(44,13),(56,6),(53,22),(54,34),(53,48),(48,60),(32,66)])
    c.round(hood,'cloak',1,5,11)
    c.put(c.poly([(11,11),(17,16),(13,21)]),'cloak',1); c.put(c.poly([(53,11),(47,16),(51,21)]),'cloak',1)
    hole=c.blob([(17,40),(19,26),(32,17),(45,26),(47,40),(42,53),(32,59),(22,53)]); c.put(hole,'cloak',0)
    face=c.blob([(20,38),(22,27),(32,22),(42,27),(44,38),(40,48),(32,54),(24,48)]); c.round(face,'fur',1,5,10,out=None)
    c.add(face&(c.y<29),-1); c.add(face&(c.y<26),-1); c.add(face&(c.x>40),-1)
    # pręgi, pysk, uszy cienia
    for p in ([(32,22),(32,29)],[(28,24),(29,29)],[(36,24),(35,29)],[(21,40),(25,41)],[(22,44),(26,44)],[(43,40),(39,41)],[(42,44),(38,44)]): c.put(c.line(*p),'fur',1)
    c.round(c.blob([(26,42),(29,40),(35,40),(38,42),(38,48),(32,52),(26,48)]),'pale',2,5,6,out=None)
    K={'k':('ink',0),'d':('fur',0),'a':('fire',3),'A':('fire',4),'w':('fire',6),'o':('fire',2),'n':('red',3),'N':('red',4),'m':('fur',1),'.':('',0)}
    K.pop('.')
    c.art(22,32,["ddd.....","dAAddd..","daAkAAd.",".oAkAwd.","..oooo.."],K); c.art(34,32,[".....ddd","..dddAAd",".dAAkAad",".dwAkAo.","..oooo.."],K)
    c.art(30,40,["nNNNn",".nnn.","..d..",".d.d.","d...d"],K); 
    for p in ([(25,45),(14,43)],[(25,47),(15,49)],[(39,45),(50,43)],[(39,47),(49,49)]): c.put(c.line(*p),'pale',4)
    # brzeg kaptura w świetle księżyca
    rim=nd.binary_dilation(hole)&~hole&hood; c.put(rim,'cloak',5); c.put(rim&(c.x>34),'cloak',4); c.put(rim&(c.y>52),'cloak',3)
    # klamra i pióro
    c.round(c.ell(32,64,3.2,3.2),'gold',1,6,3)
    f=c.blob([(34,66),(39,67),(43,73),(43,80),(39,76),(36,71)]); c.round(f,'red',1,5,4); c.put(c.line((34,67),(43,79)),'gold',4)
    for p in ([(26,60),(18,80)],[(41,62),(50,80)],[(12,66),(8,80)]): c.put(c.line(*p),'cloak',1)
    return c

def malakor():
    c=Cv(); halo(c,32,36,40,0,3,'sky')
    c.tone(np.hypot(c.x-32,c.y-36)<31,'glow',np.clip(1-np.hypot(c.x-32,c.y-36)/31,0,1)*.9,0,2,1.0)
    c.round(c.blob([(-2,82),(4,66),(17,57),(32,55),(47,57),(60,66),(66,82)]),'cloak',1,4,12)
    shroud=c.blob([(14,62),(9,46),(12,30),(20,20),(32,17),(44,20),(52,30),(55,46),(50,62),(32,68)]); c.round(shroud,'cloak',1,4,10)
    c.put(c.blob([(17,44),(19,30),(32,22),(45,30),(47,44),(42,58),(32,62),(22,58)]),'ink',0)
    # korona z cierni
    for a,b,w in (((18,27),(9,8),2),((23,23),(19,3),2),((28,21),(27,8),2),((32,21),(33,1),2),((37,21),(39,8),2),((42,23),(46,4),2),((46,27),(55,9),2)):
        m=c.poly([(a[0]-2,a[1]),(a[0]+2,a[1]),b]); c.round(m,'wood',1,5,3,out=0)
    for p in ([(12,14),(7,15)],[(21,12),(16,9)],[(33,9),(37,5)],[(44,12),(49,11)],[(52,15),(57,17)],[(27,13),(24,10)]): c.put(c.line(*p),'wood',3)
    skull=c.blob([(19,36),(21,27),(32,23),(43,27),(45,36),(43,44),(39,47),(38,52),(32,53),(26,52),(25,47),(21,44)]); c.round(skull,'bone',1,6,10)
    band=c.blob([(17,30),(24,25),(32,24),(40,25),(47,30),(46,34),(40,30),(32,29),(24,30),(18,34)]); c.round(band,'gold',1,5,3); c.dots('red',5,(32,26)); c.dots('red',4,(31,27),(32,27),(33,27),(32,28)); c.dots('red',3,(24,28),(40,28))
    for cx in (26,38):
        c.put(c.ell(cx,38,4.6,4.2),'ink',0); c.put(c.ell(cx,38.5,2.2,2.2),'glow',2); c.dots('glow',4,(cx,38),(cx-1,38),(cx,39),(cx+1,38)); c.dots('glow',6,(cx,38))
    c.put(c.poly([(32,41),(30,45),(34,45)]),'ink',0); c.dots('bone',4,(32,44))
    c.put(c.line((23,43),(26,45)),'bone',2); c.put(c.line((41,43),(38,45)),'bone',1); c.put(c.line((34,27+4),(36,34),(35,36)),'bone',1)
    # zęby i żuchwa
    jaw=c.blob([(24,50),(28,51),(36,51),(40,50),(39,57),(35,60),(29,60),(25,57)]); c.round(jaw,'bone',1,4,5)
    c.put(c.rect(26,49,38,54),'ink',0)
    for x in range(26,39,2): c.put(c.rect(x,49,x,51),'bone',5 if x<33 else 4); c.put(c.rect(x,53,x,54),'bone',4 if x<33 else 3)
    c.round(c.poly([(27,66),(32,62),(37,66),(32,73)]),'gold',1,5,4); c.put(c.ell(32,67,1.6,1.8),'glow',4); c.dots('glow',6,(31,66))
    for p in ([(24,64),(17,80)],[(41,64),(49,80)],[(10,68),(6,80)],[(54,68),(58,80)]): c.put(c.line(*p),'cloak',1)
    return c

def cegly(c,m,ramp,lum,lo,hi,off=0,bw=5,bh=3):
    c.tone(m,ramp,lum,lo,hi,.5); row=(c.y+off)//bh
    joint=((c.y+off)%bh==0)|(((c.x+(row%2)*(bw//2+1))%bw==0)); rng=np.random.RandomState(3); keep=rng.rand(c.h,c.w)<.72
    c.add(m&joint&keep,-1)
def dom(c,x,y,w,h,rh,lit=(),side=1,ramp='roof'):
    c.tone(c.rect(x,y,x+w,y+h),'pale',np.clip(.55-(c.x-x)/(w*2.2),0,1),0,3,.6); c.edge(c.rect(x,y,x+w,y+h),'wood',0)
    m=c.poly([(x-2,y),(x+w//2,y-rh),(x+w+2,y)]); c.tone(m,ramp,np.clip(.75-(c.x-x)/(w*1.3),0,1),1,4,.4); c.add(m&(c.y%3==0),-1); c.edge(m,ramp,0)
    c.put(c.line((x-1,y-1),(x+w//2,y-rh)),ramp,5)
    for wx,wy in lit: okno(c,wx,wy,1,2)
def okno(c,x,y,w,h):
    c.put(c.rect(x-1,y-1,x+w+1,y+h+1),'wood',0); c.tone(c.rect(x,y,x+w,y+h),'fire',np.clip(1-(c.y-y)/(h+1.5),0,1),3,5,.2)

def wieza():
    c=Cv(); c.tone(np.ones_like(c.r,bool),'sky',np.clip((c.y-4)/60,0,1),0,4,1.0)
    moon(c,49,15,8); stars(c,[(6,8,0),(14,18,1),(21,5,0),(59,34,0),(9,31,0),(56,3,0),(38,6,0),(4,44,0),(22,26,0)])
    # chmury
    for pts,l in (([(34,24),(44,20),(54,22),(64,19),(68,26),(52,28),(40,27)],3),([(-3,22),(6,20),(14,23),(20,27),(8,29),(-3,28)],2)): m=c.blob(pts); c.tone(m,'sky',np.clip(1-(c.y-19)/9,0,1),l-1,l+1,.8)
    # góry
    m=c.poly([(0,52),(7,42),(14,48),(22,39),(32,50),(43,40),(52,47),(59,38),(63,44),(63,64),(0,64)]); c.put(m,'stone',1); c.add(m&(c.bay>.1)&(c.y>48),1)
    # wieża
    t=c.poly([(25,58),(27,25),(38,25),(40,58)]); cegly(c,t,'stone',np.clip(1.02-(c.x-25)/14,0,1),1,5); c.edge(t,'stone',0)
    k=c.poly([(23,25),(24,17),(41,17),(42,25),(39,28),(26,28)]); cegly(c,k,'stone',np.clip(1.05-(c.x-23)/17,0,1),1,5,1); c.edge(k,'stone',0)
    for x in (24,29,34,39): c.put(c.rect(x,14,x+2,17),'stone',4 if x<33 else 2); c.edge(c.rect(x,14,x+2,17),'stone',0); c.dots('stone',5 if x<33 else 3,(x+1,15),(x+1,16))
    for x,h in ((24,5),(41,6)): c.round(c.poly([(x-2,16),(x+2,16),(x,h)]),'roof',1,5,3)
    c.round(c.poly([(28,15),(37,15),(32,1)]),'roof',1,5,5); c.put(c.line((32,0),(32,2)),'gold',5)
    okno(c,31,20,2,4); okno(c,31,35,1,3); okno(c,33,46,1,3)
    # domy
    dom(c,1,56,12,9,9,[(4,59),(9,59)]); dom(c,48,55,13,10,10,[(52,58),(57,58)]); dom(c,14,60,12,8,9,[(19,63)]); dom(c,38,61,12,8,9,[(41,64),(46,64)])
    # mur i brama
    w=c.rect(0,69,63,79); cegly(c,w,'stone',np.clip(.75-(c.x)/110,0,1),1,4); c.put(c.rect(0,68,63,68),'stone',0)
    for x in range(0,64,6): c.put(c.rect(x,65,x+3,69),'stone',3 if x<32 else 2); c.put(c.rect(x,65,x+3,65),'stone',5 if x<32 else 4); c.put(c.rect(x+3,66,x+3,68),'stone',1)
    g=c.rect(25,60,39,79); cegly(c,g,'stone',np.clip(1-(c.x-25)/16,0,1),2,5); c.edge(g,'stone',0)
    for x in (25,31,37): c.put(c.rect(x,57,x+2,60),'stone',4 if x<37 else 2); c.edge(c.rect(x,57,x+2,60),'stone',0); c.dots('stone',5,(x+1,58))
    a=c.ell(32,72,4.4,5)|c.rect(28,72,36,79); c.put(a,'ink',0); c.tone(a&nd.binary_erosion(a),'fire',np.clip((c.y-68)/14,0,1),0,4,.7)
    for x in (30,32,34): c.put(c.rect(x,67,x,75)&a,'ink',0)
    for x in (26,38): c.dots('fire',5,(x,69)); c.dots('fire',3,(x,70)); c.dots('fire',6,(x,68))
    return c

def karczma():
    c=Cv(); c.tone(np.ones_like(c.r,bool),'sky',np.clip((c.y-2)/52,0,1),0,5,1.0); stars(c,[(8,7,1),(18,15,0),(30,5,0),(57,9,0),(4,22,0),(25,12,0)])
    m=c.blob([(-4,52),(4,40),(13,44),(20,38),(28,46),(44,42),(56,36),(68,44),(68,60),(-4,60)]); c.put(m,'green',1); c.add(m&(c.bay>.15),1)
    for x,y in ((3,34),(8,38),(60,30),(55,35)): 
        for i in range(3): t=c.poly([(x,y+i*5),(x-3-i,y+7+i*5),(x+3+i,y+7+i*5)]); c.put(t,'green',1); c.put(t&(c.x<x),'green',2)
    g=c.y>=62; c.tone(g,'green',np.clip(.8-(c.y-62)/22,0,1),0,4,.9)
    p=c.poly([(27,64),(35,64),(50,80),(16,80)]); c.tone(p,'wood',np.clip(1-(c.y-64)/20,0,1),1,5,.9)
    # komin i dym
    k=c.rect(42,14,47,30); cegly(c,k,'stone',np.clip(1-(c.x-42)/6,0,1),1,5,0,4,3); c.edge(k,'stone',0); c.put(c.rect(41,13,48,14),'stone',4)
    for x,y,r in ((45,10,2.6),(48,6,3.2),(53,3,3.4)): c.tone(c.ell(x,y,r,r*.8),'stone',np.clip(.8-(c.x-x)/8-(c.y-y)/8,0,1),2,4,.5)
    # parter kamienny
    s=c.rect(9,49,53,65); cegly(c,s,'stone',np.clip(.95-(c.x-9)/60,0,1),1,5,0,6,4); c.edge(s,'stone',0)
    # piętro: mur pruski
    f=c.rect(7,33,55,49); c.tone(f,'pale',np.clip(.9-(c.x-7)/70,0,1),1,4,.5)
    for x0,y0,x1,y1 in ((7,33,55,34),(7,48,55,50),(7,33,8,49),(54,33,55,49),(20,33,21,49),(41,33,42,49)): c.put(c.rect(x0,y0,x1,y1),'wood',2); c.put(c.rect(x0,y0,x1 if x1-x0>3 else x0,y0 if x1-x0>3 else y1),'wood',4)
    for q in ([(9,47),(19,35)],[(53,47),(43,35)]): c.put(c.line(*q,w=2),'wood',2)
    c.put(c.rect(7,51,55,51),'ink',0)
    # dach
    r=c.poly([(3,34),(13,17),(49,17),(59,34)]); lum=np.clip(.95-(c.x-3)/70-(c.y-17)/60,0,1); c.tone(r,'roof',lum,1,5,.4)
    row=(c.y-17)//3; c.add(r&((c.y-17)%3==2),-1); c.add(r&((c.x+row*2)%5==0)&((c.y-17)%3!=2),-1); c.edge(r,'roof',0); c.put(c.line((14,18),(48,18)),'roof',5)
    # facjatka
    c.put(c.poly([(24,34),(31,19),(38,34)]),'pale',2); d=c.poly([(22,33),(31,17),(40,33),(37,33),(31,22),(25,33)]); c.put(d,'roof',3); c.edge(d,'roof',0); c.put(c.line((23,32),(31,18)),'roof',5); okno(c,30,27,2,4)
    for x in (12,28,47): okno(c,x,38,4,5); c.put(c.rect(x+2,38,x+2,43),'wood',1); c.put(c.rect(x,40,x+4,40),'wood',1); c.put(c.rect(x-1,45,x+5,45),'wood',4)
    for x in (13,43): okno(c,x,54,6,5); c.put(c.rect(x+3,54,x+3,59),'wood',1); c.put(c.rect(x,56,x+6,56),'wood',1); c.put(c.rect(x-1,60,x+7,60),'stone',5)
    # drzwi
    a=c.ell(31,55,5.4,5)|c.rect(26,55,36,65); c.put(a,'stone',5); b=c.ell(31,55,4.2,4)|c.rect(27,55,35,65); c.tone(b,'wood',np.clip(1-(c.x-27)/9,0,1),1,4,.2); c.put(b&((c.x-27)%3==2),'wood',1); c.edge(b,'wood',0); c.dots('gold',5,(34,60))
    # szyld i latarnia
    c.put(c.rect(55,51,62,51),'wood',3); c.put(c.rect(56,53,62,59),'wood',3); c.edge(c.rect(56,53,62,59),'wood',0); c.art(57,54,["yyyh","yyy.h"[:4],"yyyh","yyy."],{'y':('gold',4),'h':('gold',5)})
    c.put(c.rect(38,53,40,56),'fire',5); c.dots('fire',6,(39,54)); c.edge(c.rect(38,52,40,56),'ink',1); c.dots('fire',6,(39,54),(39,55),(39,53))
    # beczki
    for x,y in ((1,58),(10,60)):
        b=c.rect(x+1,y,x+7,y+11)|c.rect(x,y+2,x+8,y+9); c.tone(b,'wood',np.clip(.95-(c.x-x)/9,0,1),1,5,.2); c.put(b&((c.x-x)%3==0),'wood',1); c.put(b&((c.y==y+2)|(c.y==y+9)),'steel',2); c.dots('steel',4,(x+2,y+2),(x+2,y+9)); c.put(c.rect(x+1,y,x+7,y),'wood',5); c.edge(b,'wood',0); c.put(c.rect(x+2,y,x+6,y),'wood',4)
    # światło z okien na ziemi
    for x0 in (13,43): m=c.poly([(x0,66),(x0+6,66),(x0+9,73),(x0-3,73)]); c.put(m&(c.bay>.05),'green',4)
    m=c.poly([(28,66),(35,66),(39,76),(24,76)]); c.put(m&(c.bay>.12),'wood',6)
    return c

def rapier():
    c=Cv(26,80); X=13
    bl=c.poly([(X-1,27),(X+1,27),(X+1,72),(X,78),(X-1,72)]); c.put(bl,'steel',4); c.put(bl&(c.x<X),'steel',5); c.put(bl&(c.x>X),'steel',2); c.put(c.rect(X,30,X,58),'steel',1); c.dots('steel',6,(X-1,40),(X-1,41),(X-1,55),(X,74),(X,75)); c.dots('steel',5,(X,77),(X,78))
    c.round(c.ell(X,3.5,3.4,3.4),'gold',1,6,3); c.dots('red',4,(X,3),(X-1,3)); c.dots('red',6,(X-1,2)); c.dots('red',2,(X,4),(X+1,4),(X+1,3))
    g=c.blob([(X-2,8),(X+2,8),(X+2.6,14),(X+2,20),(X-2,20),(X-2.6,14)]); c.round(g,'wood',2,4,3)
    for y in range(8,21,2): c.put(g&(c.y==y),'gold',4); c.dots('gold',5,(X-1,y)); c.dots('gold',2,(X+2,y))
    # kosz i jelec
    for pts,l in (([(X+2,6),(X+7,9),(X+9,14),(X+8,20),(X+3,23)],4),([(X-2,22),(X-7,20),(X-10,22),(X-11,25)],5),([(X+2,22),(X+7,24),(X+10,23),(X+11,20)],3)):
        P=c.line(*pts,w=2); c.put(nd.binary_dilation(P)&(c.r==''),'gold',0); c.put(P,'gold',l)
    c.round(c.ell(2.5,25,1.9,1.9),'gold',1,6,2,out=None); c.round(c.ell(23.5,20,1.9,1.9),'gold',1,5,2,out=None)
    e=c.ell(X,24,7,3.6); c.round(e,'gold',1,5,4); c.put(c.ell(X,24,4.6,1.7),'gold',1); c.put(c.rect(X-1,22,X+1,28),'gold',4); c.dots('gold',6,(X-1,22),(X-1,23)); c.dots('gold',2,(X+1,25),(X+1,26),(X+1,27))
    out=(c.r=='')&nd.binary_dilation(c.r!=''); c.put(out&(c.y<30),'gold',0); c.put(out&(c.y>=28),'steel',0)
    return c

def kot():
    c=Cv(); halo(c,32,40,44,0,2); q=np.clip(1-np.hypot(c.x-51,c.y-43)/40,0,1)**1.5+c.bay*.16; c.put(q>.2,'wood',1); c.put(q>.4,'wood',2); c.put(q>.62,'wood',3); c.put(q>.8,'wood',4)
    # stół
    t=c.y>=69; c.tone(t,'wood',np.clip(1-abs(c.x-38)/50-(c.y-69)/20,0,1),1,4,.8); c.put(c.y==69,'wood',5); c.put((c.y==75),'wood',1)
    # świeca
    c.put(c.ell(51,70,7,2.4),'gold',2); c.put(c.ell(51,69,6,1.6),'gold',4); cd=c.rect(48,50,54,69); c.tone(cd,'bone',np.clip(1-(c.x-48)/8,0,1),2,6,.2); c.put(c.rect(49,51,50,56),'bone',6); c.dots('bone',5,(47,56),(47,57),(55,54),(55,55),(55,56)); c.put(c.rect(51,47,51,50),'ink',2)
    fl=c.blob([(51,35),(54,42),(54,46),(51,49),(48,46),(48,42)]); c.put(fl,'fire',3); c.put(c.blob([(51,39),(53,44),(51,48),(49,44)]),'fire',5); c.put(c.rect(51,44,51,46),'fire',6)
    # podstawka
    b=c.ell(24,68,17,4.5); c.round(b,'wood',1,4,5); c.put(c.ell(24,66.5,16,3.4),'wood',4); c.edge(c.ell(24,66.5,16,3.4),'wood',2)
    # ogon, tułów, łapy
    c.round(c.blob([(33,58),(39,60),(41,65),(36,68),(24,68),(24,65),(34,64),(35,62)]),'wood',1,5,4)
    body=c.blob([(17,38),(24,34),(31,38),(35,48),(37,60),(34,67),(14,67),(12,58),(13,47)]); c.round(body,'wood',1,5,11)
    for x in (18,25): l=c.blob([(x-2,50),(x+3,50),(x+4,62),(x+4,67),(x-3,67),(x-2,60)]); c.round(l,'wood',2,6,4,out=None); c.put(l&nd.binary_dilation(~l)&(c.x>x+1),'wood',1); c.dots('wood',1,(x-1,66),(x+1,66),(x+3,66))
    c.put(c.line((22,52),(22,66)),'wood',0)
    # głowa
    for p in ([(13,27),(12,13),(21,21)],[(35,27),(36,13),(27,21)]): m=c.poly(p); c.round(m,'wood',2,5,4)
    c.put(c.poly([(15,22),(14,17),(18,21)]),'red',2); c.put(c.poly([(33,22),(34,17),(30,21)]),'red',2)
    hd=c.blob([(12,30),(15,22),(24,19),(33,22),(36,30),(32,38),(24,41),(16,38)]); c.round(hd,'wood',2,6,9)
    K={'k':('ink',0),'g':('glow',3),'G':('glow',5),'d':('wood',0),'r':('red',3),'h':('wood',6)}
    c.art(15,27,[".dddd.","dgGkgd",".dgkd."],K); c.art(27,27,[".dddd.","dgkGgd",".dkgd."],K); c.art(22,33,["rrrrr",".rrr.","..d..","dd.dd"],K)
    # słoje drewna i nacięcia
    for p in ([(24,20),(24,25)],[(21,21),(21,24)],[(27,21),(27,24)],[(31,44),(33,54)],[(33,57),(33,62)],[(15,46),(14,54)],[(29,42),(31,47)]): c.put(c.line(*p),'wood',2)
    for p in ([(18,34),(9,32)],[(18,36),(10,38)],[(30,34),(39,32)],[(30,36),(38,38)]): c.put(c.line(*p),'gold',4)
    # ciepłe światło świecy na prawym boku
    b=body|hd; s=b&~np.roll(b,-1,1)&(c.x>24)&(c.y>22)&(c.y<66); c.put(s,'fire',3)
    # obroża
    c.put(c.line((16,40),(20,42),(28,42),(32,40),w=2),'red',3); c.put(c.line((16,40),(20,41)),'red',4); c.round(c.ell(24,44,2.2,2.2),'gold',2,6,2)
    return c

def tarcza(c):
    return c.blob([(9,10),(20,12),(32,7),(44,12),(55,10),(56,30),(52,50),(43,63),(32,73),(21,63),(12,50),(8,30)])
def zakon():
    """Zakon: lazurowa tarcza, otwarta księga i płomień wiedzy"""
    c=Cv(); s=tarcza(c); c.round(s,'gold',1,6,4)
    inn=nd.binary_erosion(s,iterations=4); c.put(nd.binary_dilation(inn),'gold',0); c.round(inn,'blue',1,4,22,dith=.8,out=None); c.add(inn&(c.x>32),-1)
    # promienie
    a=np.arctan2(c.y-34,c.x-32); d=np.hypot(c.x-32,c.y-34); c.add(inn&(np.floor(a/np.pi*8)%2==0)&(d>9),1)
    # płomień
    f=c.blob([(32,14),(37,23),(39,31),(36,38),(32,40),(28,38),(25,31),(28,25),(30,21)]); c.put(nd.binary_dilation(f),'blue',0); c.put(f,'fire',2); c.put(c.blob([(32,20),(36,29),(35,36),(32,39),(29,36),(28,30)]),'fire',4); c.put(c.blob([(32,28),(34,33),(32,38),(30,33)]),'fire',6)
    # księga
    for sg in (-1,1):
        m=c.poly([(32,44),(32+sg*6,41),(32+sg*15,42),(32+sg*15,56),(32+sg*6,55),(32,58)]); c.put(nd.binary_dilation(m,iterations=1),'red',1); c.tone(m,'pale',np.clip(.9-(sg*(c.x-32))/40-(.2 if sg>0 else 0)-(np.abs(c.x-32)<3)*.35,0,1),2,5,.4)
        for y in (46,49,52): c.put(c.line((32+sg*4,y-1),(32+sg*8,y-2),(32+sg*12,y-1)),'pale',1)
    c.put(c.rect(32,44,32,59),'red',2); c.put(c.rect(31,58,33,63),'red',3); c.dots('red',4,(31,58),(31,59)); c.dots('red',0,(32,63))
    for x,y in ((13,17),(51,17),(32,69),(14,46),(50,46)): c.round(c.ell(x,y,1.7,1.7),'gold',2,6,2)
    return c
def gildia():
    """Gildia z cienia: czarna dłoń i sztylet na podartym proporcu"""
    c=Cv(); 
    c.round(c.rect(5,4,58,7),'wood',1,5,2); c.round(c.ell(5,5.5,3,3),'gold',1,6,3); c.round(c.ell(58,5.5,3,3),'gold',1,6,3)
    fl=c.poly([(9,8),(54,8),(55,30),(53,52),(54,66),(49,62),(46,72),(41,65),(36,69),(32,78),(27,68),(22,73),(18,64),(12,69),(9,60),(10,40)])
    fold=.5+.32*np.sin((c.x+c.y*.12)/4.1)-(c.x-32)/140; c.tone(fl,'red',np.clip(fold,0,1),1,4,.55); c.edge(fl,'red',0)
    c.put(fl&(c.y<=10),'red',1); 
    for x in range(12,54,8): c.put(c.rect(x,6,x+2,10),'gold',3); c.put(c.rect(x,6,x,10),'gold',5)
    tr=nd.binary_erosion(fl,iterations=3); c.put(tr&~nd.binary_erosion(tr)&(c.y<60)&(c.y>12),'gold',3)
    # sztylet pionowo za dłonią
    bl=c.poly([(30,40),(34,40),(34,58),(32,66),(30,58)]); c.put(nd.binary_dilation(bl),'red',0); c.put(bl,'steel',3); c.put(bl&(c.x<32),'steel',5); c.put(bl&(c.x>33),'steel',2)
    # dłoń
    h=c.blob([(23,36),(23,30),(32,28),(41,30),(41,36),(38,43),(32,45),(26,43)])
    for a,b in (((25,32),(20,18)),((29,30),(27,14)),((33,30),(34,13)),((37,31),(41,16)),((39,38),(47,29))): h|=c.line(a,b,w=5)&(c.x>0); h|=c.ell(b[0],b[1],2.2,2.4)
    c.put(nd.binary_dilation(h),'red',0); c.round(h,'hand',0,3,5,out=None); 
    c.put(c.ell(32,36,5.4,3.6),'pale',3); c.edge(c.ell(32,36,5.4,3.6),'ink',0); c.put(c.ell(32,36,2.4,2.8),'fire',3); c.put(c.rect(32,34,32,38),'ink',0); c.dots('fire',6,(31,35))
    g=c.rect(26,45,38,47); c.round(g,'gold',1,6,2)
    return c

def dab():
    c=Cv(); halo(c,32,30,46,0,4)
    c.tone(np.hypot(c.x-32,c.y-34)<20,'moon',np.clip(1-np.hypot(c.x-32,c.y-34)/20,0,1),1,5,1.1); m=(c.r=='moon')&(c.v<=1); c.put(m,'sky',4)
    c.tone(c.blob([(-4,68),(14,63),(32,61),(50,63),(68,68),(68,84),(-4,84)]),'green',np.clip(.9-(c.y-62)/16-abs(c.x-32)/70,0,1),0,4,.9)
    def lisc(cx,cy,rx,ry): 
        rng=np.random.RandomState(int(cx*7+cy)); K=[]
        for i in range(int(rx*ry*.62)):
            t=rng.rand()*2*np.pi; d=np.sqrt(rng.rand()); K.append((cy+ry*d*np.sin(t),cx+rx*d*np.cos(t)))
        for y,x in sorted(K,reverse=True):
            l=2.3-(y-cy)/ry*1.4-(x-cx)/rx*.8+rng.rand()*1.1; X,Y=int(x),int(y)
            c.dots('pale',max(0,int(l-1.6)),(X-1,Y+2),(X,Y+2),(X+1,Y+2),(X+2,Y+1),(X-2,Y+1)); c.dots('pale',int(np.clip(l,0,5)),(X-1,Y),(X,Y),(X+1,Y),(X,Y+1),(X-1,Y+1)); c.dots('pale',int(np.clip(l+1.3,1,6)),(X-1,Y-1),(X,Y-1))
    lisc(32,14,17,9)
    tr=c.blob([(28,64),(29,52),(28,40),(26,30),(30,30),(32,36),(35,28),(38,30),(36,42),(36,52),(37,64),(43,70),(36,68),(32,71),(28,68),(20,70)]); 
    for q in ([(29,38),(20,30),(13,27)],[(35,38),(44,30),(52,26)],[(31,34),(31,18)],[(24,33),(23,24)],[(41,32),(42,22)]): tr|=c.line(*q,w=3)
    c.round(tr,'bone',1,6,6)
    for p in ([(31,42),(30,56)],[(34,44),(34,60)],[(32,58),(31,66)]): c.put(c.line(*p),'bone',1)
    for a in ((13,22,12,8),(51,22,12,8),(24,13,10,7),(41,12,10,7)): lisc(*a)
    c.put(c.ell(32,49,1.8,3),'ink',0); c.put(c.ell(32,49,.9,2),'fire',4)
    for x,y in ((8,36),(17,42),(48,40),(56,37),(43,50),(21,54),(11,51),(53,52)): c.dots('pale',5,(x,y)); c.dots('pale',3,(x+1,y+1))
    # stojące kamienie
    for x,y,h in ((6,72,12),(15,69,8),(50,69,9),(58,72,13)): m=c.poly([(x-3,y),(x-2,y-h),(x+1,y-h-1),(x+3,y)]); c.round(m,'stone',1,5,4); c.dots('glow',4,(x,y-h+3),(x,y-h+5),(x-1,y-h+4))
    return c
SC=dict(khoro=khoro,malakor=malakor,turndorf=wieza,karczma=karczma,dab=dab,kot=kot,rapier=rapier,zakon=zakon,gildia=gildia)
if __name__=='__main__':
    import sys,os
    os.makedirs('out',exist_ok=True)
    for s in PAL:
        for n,f in SC.items(): f().img(PAL[s]).save(f'out/{n}-{s}.png',optimize=True)
