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

# ══ Postacie w półprofilu jak na rycinach, miejsca w rzucie izometrycznym 2:1 ══
def szata(c,pts,ramp='cloak',lo=1,hi=4):
    c.round(c.blob(pts),ramp,lo,hi,12)
def oko(c,x,y,rows,ramp,brow='fur'):
    c.art(x,y,rows,{'d':(brow,0),'m':(brow,1),'a':(ramp,3),'A':(ramp,4),'w':(ramp,6),'k':('ink',0),'o':(ramp,2),'s':('skora',5),'W':('skora',6)})

def khoro():
    c=Cv(); halo(c,32,30,50,0,2); moon(c,33,32,29.6); d=c.ell(33,32,29.6,29.6); c.add(d,-1); c.add(d&(c.y>42)&((c.y-42)/22+c.bay*.8>.5),-1)
    szata(c,[(-3,84),(-2,70),(8,63),(16,58),(33,57),(51,58),(60,65),(67,71),(67,84)])
    # komin kaptura (szyja), potem kaptur w półprofilu: otwór patrzy w lewo
    c.round(c.blob([(15,50),(51,48),(53,58),(50,64),(33,67),(18,64),(14,58)]),'cloak',1,4,7)
    hood=c.blob([(17,56),(12,46),(11,37),(14,27),(19,18),(17.5,7),(26,12.5),(33,10),(41,13),(50.5,7),(51,19),(55,29),(55,41),(52,51),(44,58),(30,61)])
    c.round(hood,'cloak',1,5,12)
    c.put(c.poly([(19,9),(23,13),(20,17)]),'cloak',2); c.put(c.poly([(49,9),(45,14),(49,19)]),'cloak',1)
    hole=c.blob([(30,13),(35,20),(39,31),(41,41),(35,51),(25,55),(16,49),(12.5,39),(15,29),(21,20)]); c.put(hole,'cloak',0)
    # głowa zwrócona w lewo: czoło, policzek, wysunięty pysk
    face=c.blob([(17,28),(23,21),(31,20),(36,28),(38,39),(33,47),(24,51),(16,47),(14,39),(15,33)]); face&=hole; c.round(face,'fur',1,5,10,out=None)
    c.add(face&(c.y<25),-1); c.add(face&(c.x>33),-1)
    for q in ([(24,21),(22,28)],[(28,20),(26,27)],[(20,24),(19,28)],[(31,23),(31,27)],[(37,36),(32,38)],[(37,41),(32,42)],[(35,45),(31,45)],[(35,31),(33,31)]): c.put(c.line(*q)&face,'fur',1)
    muz=c.blob([(17,39),(23,37),(29,39),(31,44),(28,49),(22,51),(16,48),(15,43)]); c.round(muz,'pale',2,5,7,out=None); c.add(muz&(c.y>47),-1)
    c.put(c.blob([(20,30),(25,29),(26,37),(19,38)]),'fur',4); c.put(c.line((20,31),(19,37)),'fur',5); c.put(c.line((26,30),(26,37)),'fur',2)
    # oczy: bliższe większe
    oko(c,14,31,["ddd..","dAAdd","AkAAd","dAkAo",".ooo."],'fire'); oko(c,27,30,[".....ddd","..dddAAd",".dAAkAAd","dwAAkAo.",".oooao.."],'fire')
    c.art(17,38,[".nNNn.","nnNnnn",".nnnn.","..dd.."],{'n':('red',2),'N':('red',4),'d':('fur',0)}); c.put(c.line((20,42),(20,44)),'fur',0); c.put(c.line((20,45),(16,46)),'fur',0); c.put(c.line((20,45),(25,47),(28,45)),'fur',0)
    for q in ([(16,43),(5,40)],[(16,45),(6,46)],[(28,43),(36,41)],[(28,45),(36,46)]): c.put(c.line(*q),'pale',4)
    # brzeg kaptura: gruba krawędź bliższego boku
    rim=nd.binary_dilation(hole,iterations=2)&~hole&hood; c.put(rim,'cloak',4); c.put(rim&nd.binary_dilation(hole)&(c.x>28),'cloak',5); c.put(rim&(c.x<20),'cloak',5); c.put(rim&(c.y>50),'cloak',3); e=nd.binary_dilation(rim)&~rim&~hole&hood&(c.x>30); c.put(e,'cloak',1)
    for q in ([(37,14),(45,30),(46,42)],[(49,24),(51,38)],[(17,61),(34,64),(50,60)],[(10,68),(6,80)],[(24,66),(20,80)],[(54,67),(58,80)]): c.put(c.line(*q),'cloak',1)
    f=c.blob([(35,55),(40,60),(43.5,68),(42,73),(38,68),(35,61)]); c.put(nd.binary_dilation(f),'cloak',0); c.round(f,'red',1,5,4); c.put(c.line((36,57),(42,73)),'gold',5); c.round(c.ell(42.5,74,1.6,1.6),'gold',2,6,2)
    return c

def malakor():
    c=Cv(); halo(c,34,36,42,0,3); d=np.hypot(c.x-34,c.y-36); c.tone(d<31,'glow',np.clip(1-d/31,0,1)*.9,0,2,1.0)
    szata(c,[(-3,84),(-2,71),(8,64),(17,60),(32,59),(48,60),(58,65),(67,72),(67,84)])
    # kaptur: tył głowy po lewej, twarz patrzy w prawo
    hood=c.blob([(16,60),(9,51),(7,41),(9,32),(17,25),(30,20),(42,24),(47,31),(51,41),(49,51),(45,60),(30,63)]); c.round(hood,'cloak',1,4,11)
    c.put(c.blob([(18,31),(26,25),(40,25),(46,32),(49,42),(46,52),(40,58),(30,58),(22,51),(18,42)]),'ink',0)
    for q in ([(13,31),(12,42),(17,54)],[(16,29),(16,42),(21,54)]): c.put(c.line(*q),'cloak',1)
    skull=c.blob([(20,36),(22,29),(30,25),(39,26),(44,32),(44.5,38),(43,42),(40,45),(40,48),(32,49),(29,46),(24,45),(21,41)]); c.round(skull,'bone',1,6,11)
    c.add(skull&(c.x<25)&(c.y>36),-1)
    # korona z cierni w skrócie
    for a,b in (((19,31),(12.5,14)),((22,29),(18.5,15)),((27,28),(24.5,13)),((32,27),(30,18)),((37,27),(37,17)),((41,28),(43.5,14)),((43.5,30),(48,15))): c.round(c.poly([(a[0]-1.6,a[1]),(a[0]+1.8,a[1]),b]),'wood',1,5,3,out=0)
    for q in ([(15,21),(18,18)],[(20,20),(16.5,17)],[(26,20),(28,16)],[(31,22),(33,20)],[(37,21),(34,18)],[(43,19),(40,16)],[(46,22),(50,19)],[(47,18),(51,15)]): c.put(c.line(*q),'wood',4)
    band=c.blob([(17,31),(24,27.5),(33,26),(41,27),(46,30.5),(45,33.5),(40,30.5),(33,29.5),(25,31),(18,35)]); c.round(band,'gold',1,5,3); c.dots('red',5,(36,27)); c.dots('red',3,(35,28),(36,28),(37,28),(36,29)); c.dots('red',3,(26,29),(43,30))
    c.put(c.blob([(28,35.5),(32,34.5),(35.5,37),(35,41),(31,42.5),(27.5,40)]),'ink',0); c.put(c.blob([(39,35.5),(42,35),(43.5,38),(42.5,41),(40,41),(38.5,38.5)]),'ink',0)
    for x,y in ((32,38),(41,38)): c.put(c.ell(x,y,1.9,1.9),'glow',2); c.dots('glow',4,(x,y-1),(x-1,y),(x+1,y),(x,y+1)); c.dots('glow',6,(x,y))
    c.put(c.poly([(37,41),(35.5,45),(38.5,45)]),'ink',0); c.put(c.line((24,43),(29,45),(33,46)),'bone',5); c.put(c.line((24,45),(29,47)),'bone',1); c.put(c.line((24,33),(26,36),(25,38)),'bone',2)
    jaw=c.blob([(26,47),(29,49),(36,51),(41,50),(41,54),(38,57),(31,56.5),(27,53)]); c.round(jaw,'bone',1,5,5); c.put(c.rect(31,47,40,51),'ink',0)
    for x in range(31,41,2): c.put(c.rect(x,47,x,49),'bone',5 if x>33 else 4); c.put(c.rect(x,51,x,52),'bone',4)
    # zwoje chusty
    for pts in ([(10,60),(22,62),(34,64),(46,62),(54,60),(55,65),(46,69),(32,71),(17,69),(9,65)],[(14,56),(24,58),(34,60),(44,58),(50,56),(51,61),(43,65),(33,66),(21,64),(13,61)]): c.round(c.blob(pts),'cloak',1,5,4)
    c.round(c.poly([(35,64),(39,60),(43,64),(39,70)]),'gold',1,5,4); c.put(c.ell(39,65,1.5,1.7),'glow',4); c.dots('glow',6,(38,64))
    for q in ([(10,70),(6,80)],[(24,72),(20,80)],[(44,71),(50,80)]): c.put(c.line(*q),'cloak',1)
    return c

def twarz(c,pts,flip=1):
    m=c.blob(pts); c.round(m,'skora',2,5,11,out=None); return m
def elara():
    c=Cv(); halo(c,30,34,50,0,3); moon(c,11,12,9)
    # tył włosów, uszy, suknia
    c.round(c.blob([(12,16),(18,8),(28,5),(39,6),(47,15),(51,28),(53,42),(52,57),(48,72),(40,78),(20,78),(11,64),(9,50),(10,32)]),'wlos',0,3,12)
    c.round(c.blob([(-2,84),(2,72),(12,65),(24,62),(42,62),(54,68),(58,76),(60,84)]),'red',0,3,9)
    neck=c.poly([(25,44),(38,46),(39,55),(44,62),(34,69),(22,62),(25,55)]); c.tone(neck,'skora',np.clip(.75-(c.x-24)/40-(c.y<56)*.35,0,1),1,4,.5)
    # twarz w półprofilu w prawo: czoło, nos wychodzi poza policzek
    f=c.blob([(26,20),(33,15),(41,17),(44.5,24),(44,30),(45,35),(43.5,40),(42,46),(38,51.5),(34,52),(28,46),(24.5,38),(24,28)]); c.round(f,'skora',2,5,12,out=None)
    c.add(f&(c.x<27)&(c.y>28),-1); c.put(f&(c.y>=49)&(c.x<36),'skora',2); c.put(f&~nd.binary_erosion(f)&(c.y>40),'skora',1)
    # brwi, oczy, nos, usta
    c.put(c.line((26,28),(30,27),(34,29)),'wlos',0); c.put(c.line((39,29),(42,27),(44,28)),'wlos',0)
    K={'d':('wlos',0),'W':('skora',6),'r':('red',4),'k':('ink',0),'s':('skora',2)}
    c.art(27,30,[".dddddd","dWWrkWd",".WWrrWs","..ssss."],K); c.art(38,30,["dddddd",".WrkWd",".Wrr W".replace(' ','.'),".ssss."],K)
    c.put(c.line((37,30),(38,34),(39,37)),'skora',6); c.put(c.line((36,31),(36,37)),'skora',3); c.put(c.line((35,38),(35,39)),'skora',2); c.dots('skora',1,(36,40),(37,40),(39,39)); c.dots('skora',5,(37,38),(38,38),(39,38)); c.put(c.line((26,37),(29,40),(31,45)),'skora',3)
    c.art(33,43,["..r.rr.","rrrrrrr".replace('r','R'),".rrrrr.","..sss.."],{'r':('red',4),'R':('red',1),'s':('skora',2)}); c.dots('red',5,(37,45)); 
    # włosy z przodu: przedziałek i dwa pasma
    c.round(c.blob([(34,7),(28,14),(25,22),(23,32),(22,44),(23,58),(26,72),(24,79),(17,78),(12,66),(9,50),(10,32),(13,17),(22,7)]),'wlos',1,5,8)
    c.round(c.blob([(33,7),(41,13),(45,22),(46,34),(47,46),(46,60),(44,74),(49,72),(53,58),(54,42),(52,27),(47,14),(40,6)]),'wlos',1,4,6)
    for q in ([(30,9),(22,18),(18,34),(17,54),(20,74)],[(25,8),(16,20),(13,36),(13,56)],[(32,10),(25,20),(21,34),(20,50)],[(42,10),(49,26),(50,44),(48,64)]): c.put(c.line(*q),'wlos',1)
    for q in ([(28,9),(19,19),(15,34)],[(16,40),(16,56)],[(40,9),(47,20)]): c.put(c.line(*q),'wlos',5)
    e=c.poly([(3,20),(14,27),(14,33),(11,32)]); c.round(e,'skora',2,5,3,out=1); e=c.poly([(56,20),(50,25),(51,30)]); c.round(e,'skora',1,4,3,out=1)
    # wisior i kielich z krwią
    c.put(c.line((27,63),(33,67),(41,62)),'gold',3); c.round(c.poly([(33,66),(36,70),(33,75),(30,70)]),'red',1,6,3)
    g=c.blob([(49,57),(60,57),(60,63),(57,68),(52,68),(49,63)]); c.put(nd.binary_dilation(g),'gold',0); c.round(g,'gold',1,6,4); c.put(c.ell(54.5,57.5,5,1.7),'red',2); c.put(c.rect(51,57,56,57),'red',4); c.put(c.rect(54,68,55,74),'gold',4); c.put(c.rect(56,68,56,74),'gold',1); c.round(c.ell(54.5,75.5,5,1.9),'gold',1,5,2)
    c.dots('gold',6,(51,60),(51,61),(52,63)); return c

def alistair():
    c=Cv(); halo(c,31,32,46,1,3); a=np.arctan2(c.y-32,c.x-31); d=np.hypot(c.x-31,c.y-32)
    ray=(np.floor((a/np.pi+1)*16)%2==0); c.tone(d<31,'gold',np.clip(1-d/40,0,1),0,3,.8); c.add((d<31)&ray,1); c.put((d>=29.8)&(d<31),'gold',4)
    c.round(c.blob([(16,20),(21,11),(30,8),(41,10),(49,20),(52,32),(53,45),(51,60),(44,72),(20,72),(12,60),(11,44),(13,30)]),'biale',0,3,12)
    c.round(c.blob([(-2,84),(3,72),(12,64),(24,60),(44,60),(56,65),(63,73),(66,84)]),'blue',0,3,10)
    c.tone(c.poly([(25,46),(38,44),(41,60),(24,60)]),'skora',np.clip(.7-(c.x-24)/30-(c.y<54)*.3,0,1),1,4,.5)
    # twarz w półprofilu w lewo
    f=c.blob([(19,26),(22,20),(30,17),(37,21),(41,30),(41,40),(37,47),(31,53),(26.5,53),(23,49),(21,43),(19,36),(18,31)]); c.round(f,'skora',3,5,12,out=None); c.add(f&(c.x>37),-1); c.put(f&~nd.binary_erosion(f)&(c.y>40),'skora',1)
    # opaska na oczach
    b=c.blob([(17,30),(24,31),(33,29.5),(42,28),(43,34),(34,36.5),(25,37.5),(17,36)]); c.round(b,'blue',2,6,4); 
    for q in ([(20,34),(28,34)],[(31,33),(40,31)]): c.put(c.line(*q),'blue',2)
    c.put(c.line((24,31),(23,35)),'blue',5)
    # nos, usta
    c.put(c.poly([(22,37),(20,42),(24,43),(25,37)]),'skora',5); c.put(c.line((26,38),(26,42)),'skora',2); c.dots('skora',1,(21,43),(22,43),(24,43)); c.dots('skora',6,(21,41),(22,40))
    c.put(c.line((23,46),(29,46)),'red',1); c.put(c.line((24,47),(28,47)),'red',3); c.put(c.line((24,49),(27,49)),'skora',2); c.put(c.line((34,41),(32,46)),'skora',3)
    # białe włosy: przedziałek nad czołem, pasma po bokach
    c.round(c.blob([(27,9),(23,17),(20,25),(19,32),(18.5,44),(19,56),(21,70),(19,78),(15,76),(12,62),(10.5,46),(13,30),(17,17)]),'biale',2,6,6)
    c.round(c.blob([(27,9),(34,16),(39,25),(41,36),(41,48),(40,60),(37,72),(39,78),(45,70),(51,59),(53,44),(51,28),(46,15),(37,8)]),'biale',2,6,8)
    for q in ([(24,12),(17,24),(14,42),(15,62)],[(31,10),(40,22),(45,38),(44,58)],[(36,9),(46,22),(49,40),(48,58)],[(34,13),(42,28),(43,46),(41,66)]): c.put(c.line(*q),'biale',2)
    for q in ([(22,16),(16,30),(13,46)],[(34,10),(43,22),(47,40)]): c.put(c.line(*q),'biale',6)
    # chusta i pierścień
    c.round(c.blob([(21,59),(31,62),(42,59),(43,64),(32,68),(20,64)]),'blue',1,5,4)
    r=c.ell(29,72,4.6,4.6)&~c.ell(29,72,2.2,2.2); c.put(nd.binary_dilation(c.ell(29,72,4.6,4.6)),'blue',0); c.put(c.ell(29,72,2.2,2.2),'steel',4); c.dots('steel',6,(28,71)); c.put(r,'gold',4); c.put(r&(c.x+c.y>102),'gold',2); c.put(r&(c.x+c.y<98),'gold',6)
    return c

# ── rzut izometryczny 2:1: x w prawo w dół, y w lewo w dół, z w górę
class Iso:
    def __init__(s,c,ox,oy): s.c,s.ox,s.oy=c,ox,oy
    def p(s,x,y,z=0): return (s.ox+x-y, s.oy+(x+y)/2-z)
    def poly(s,*q): return s.c.poly([s.p(*a) for a in q])
    def left(s,x0,x1,y,z0,z1): return s.poly((x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1))      # ściana lewa (w świetle)
    def right(s,x,y0,y1,z0,z1): return s.poly((x,y0,z0),(x,y1,z0),(x,y1,z1),(x,y0,z1))    # ściana prawa (w cieniu)
    def mur(s,m,side,ramp,lo,hi,bw=6,bh=3):
        c=s.c; u=(c.x-s.ox); v=np.floor(c.y-s.oy+(-u if side=='l' else u)*.5).astype(int); lum=np.full((c.h,c.w),.62 if side=='l' else .2)
        c.tone(m,ramp,lum,lo,hi,.55); row=v//bh; rng=np.random.RandomState(5); k=rng.rand(c.h,c.w)<.7; c.add(m&k&((v%bh==0)|((u.astype(int)+(row%2)*(bw//2))%bw==0)),-1)
    def okno(s,side,a,b,z0,z1):
        """a = położenie wzdłuż ściany, b = stała współrzędna ściany"""
        c=s.c; f=(lambda w,g:s.left(a-g,a+w+g,b,z0-g,z1+g)) if side=='l' else (lambda w,g:s.right(b,a-g,a+w+g,z0-g,z1+g)); w=3.4
        c.put(f(w,1),'wood',0); m=f(w,0); c.tone(m,'fire',np.full((c.h,c.w),.75 if side=='l' else .45),2,6,.5)
def isodom(c,cx,cy,w,d,h,r,ramp='roof',lit=True):
    """Mały domek: szczyt na lewej ścianie, połać po prawej"""
    I=Iso(c,cx-(w-d)/2,cy-(w+d)/4); L=I.left(0,w,d,0,h)|I.poly((0,d,h),(w,d,h),(w/2,d,h+r)); Rr=I.right(w,0,d,0,h)
    c.tone(L,'pale',np.full((c.h,c.w),.9),1,4,.3); c.tone(Rr,'pale',np.full((c.h,c.w),.5),1,3,.3); 
    S=I.poly((w/2,d+1,h+r),(w/2,-1,h+r),(w+1.2,-1,h-1),(w+1.2,d+1,h-1)); c.tone(S,ramp,np.full((c.h,c.w),.45),1,5,.4); v=(c.x-c.y*2)%4==0; c.add(S&v,-1)
    c.edge(L|Rr|S,'wood',0); c.put(c.line(I.p(-1,d+1,h-1),I.p(w/2,d+1,h+r)),ramp,5); c.put(c.line(I.p(w/2,d+1,h+r),I.p(w/2,-1,h+r)),ramp,5); c.put(c.line(I.p(w/2,d+1,h+r),I.p(w+1,d+1,h-1)),ramp,1)
    if lit:
        x,y=I.p(w/2,d,h*.55); c.put(c.rect(int(x)-1,int(y)-1,int(x),int(y)+1),'fire',5)
        x,y=I.p(w,d/2,h*.5); c.put(c.rect(int(x),int(y)-1,int(x),int(y)),'fire',4)
def drzewko(c,x,y,h=11):
    for i in range(3): t=c.poly([(x,y-h+i*3),(x-2-i,y-h+5+i*3),(x+2+i,y-h+5+i*3)]); c.put(t,'green',1); c.put(t&(c.x<x),'green',3); c.dots('green',4,(x-1,y-h+3+i*3))
    c.put(c.rect(x,y-1,x,y),'wood',2)
def teren(c,cx,cy,ramp='green',r=44):
    d=np.hypot((c.x-cx),(c.y-cy)*2)/r; c.tone(np.ones_like(c.r,bool),ramp,np.clip(1.05-d,0,1),0,4,1.0); far=(1.05-d)*4+c.bay<.1; c.put(far,'sky',0); c.add(far&(c.bay>.3),1)
    rng=np.random.RandomState(9)
    for _ in range(46):
        x,y=rng.randint(1,62),rng.randint(20,79); 
        if c.r[y,x]==ramp and c.v[y,x]>1: c.dots(ramp,min(5,c.v[y,x]+1),(x,y)); c.dots(ramp,max(0,c.v[y,x]-1),(x,y+1))

def karczma():
    c=Cv(); teren(c,32,60,r=58)
    for x,y in ((5,33),(12,27),(58,30),(51,24),(61,41),(3,47)): drzewko(c,x,y)
    I=Iso(c,30,47); W,D=25,20
    # bruk przed wejściem wzdłuż osi
    p=I.poly((6,D,0),(16,D,0),(16,D+30,0),(6,D+30,0)); c.tone(p,'stone',np.clip(1-(c.y-60)/26,0,1),1,4,.6); u=(c.x-I.ox)+2*(c.y-I.oy); w=2*(c.y-I.oy)-(c.x-I.ox); c.add(p&((np.floor(u/7)%1==0)&((u%7<1.5)|(w%8<1.5))),-1)
    c.put(I.poly((-2,D+3,0),(W+3,D+3,0),(W+3,-2,0),(-2,-2,0))&(c.r=='green'),'green',0)
    # parter: kamień
    a=I.left(0,W,D,0,14); b=I.right(W,0,D,0,14); I.mur(a,'l','stone',1,5); I.mur(b,'r','stone',1,5)
    # piętro wysunięte o 1, mur pruski
    x0,x1,y1,y0,z0,z1=-1,W+1,D+1,-1,14,27
    a=I.left(x0,x1,y1,z0,z1)|I.poly((x0,y1,z1),(x1,y1,z1),((x0+x1)/2,y1,z1+12)); b=I.right(x1,y0,y1,z0,z1)
    c.tone(a,'pale',np.full((c.h,c.w),.75),1,4,.5); c.tone(b,'pale',np.full((c.h,c.w),.2),1,3,.5)
    LN=lambda *q,l=2,w=2:c.put(c.line(*[I.p(*t) for t in q],w=w),'wood',l)
    LN((x0,y1,z0),(x1,y1,z0),l=1); LN((x1,y1,z0),(x1,y0,z0),l=0); LN((x0,y1,z1),(x1,y1,z1)); LN((x1,y1,z0),(x1,y1,z1),l=1)
    for x in (x0+.5,8,17): LN((x,y1,z0),(x,y1,z1))
    LN((x0+1,y1,z1),(7,y1,z0+1),w=1); LN((x1-1,y1,z1),(18,y1,z0+1),w=1); LN(((x0+x1)/2,y1,z1),((x0+x1)/2,y1,z1+10),w=1)
    for y in (6,13): LN((x1,y,z0),(x1,y,z1),l=1,w=1)
    # dach: połać w cieniu światła bocznego, krawędź szczytu
    m=(x0+x1)/2; zr=z1+13; S=I.poly((m,y1+2,zr),(m,y0-2,zr),(x1+1.5,y0-2,z1-1),(x1+1.5,y1+2,z1-1)); 
    yy=(c.y-I.oy)+.5*(c.x-I.ox); c.tone(S,'roof',np.full((c.h,c.w),.55),1,5,.5); g=np.floor(yy).astype(int); c.add(S&(g%4==0),-1); c.add(S&(g%4!=0)&((c.x+(g//4)*2)%4==0),-1); c.edge(S,'roof',0)
    c.put(c.line(I.p(m,y1+2,zr),I.p(m,y0-2,zr)),'roof',5)
    c.put(c.line(I.p(x0-2.5,y1+2,z1-2),I.p(m,y1+2,zr),w=2),'roof',4); c.put(c.line(I.p(m,y1+2,zr),I.p(x1+1.5,y1+2,z1-1),w=2),'roof',2)
    # komin
    K=Iso(c,*I.p(16,3,0)); q=K.left(0,5,4,32,46); I2=K.right(5,0,4,32,46); K.mur(q,'l','stone',1,5,4); K.mur(I2,'r','stone',1,4,4); c.add(q,1); c.edge(q|I2,'stone',0); c.put(K.poly((-.5,-.5,46),(5.5,-.5,46),(5.5,4.5,46),(-.5,4.5,46)),'stone',5); x,y=map(int,K.p(2.5,2,46)); c.put(c.rect(x-1,y,x+2,y),'ink',0)
    sx,sy=K.p(2,2,46)
    for dx,dy,r in ((1,-4,1.8),(4,-7,2.4)): c.tone(c.ell(sx+dx,sy+dy,r,r*.8),'stone',np.full((c.h,c.w),.2),2,4,.6)
    # okna i drzwi
    I.okno('l',2,D,5,10); I.okno('l',18.5,D,5,10); I.okno('l',10.8,y1,z0+4,z0+9)
    I.okno('r',3,W,5,10); I.okno('r',12.5,W,5,10); I.okno('r',8,x1,z0+4,z0+9)
    d=I.left(9,15,D,0,11); c.put(nd.binary_dilation(d),'stone',5); c.put(d,'wood',3); c.put(d&((c.x%2)==0),'wood',2); c.edge(d,'wood',0); x,y=I.p(14,D,5); c.dots('gold',6,(int(x),int(y)))
    # światło na bruku, szyld, beczki
    l=I.poly((8,D+1,0),(16,D+1,0),(18,D+9,0),(6,D+9,0)); c.put(l&(c.bay>.15),'wood',5); c.put(l&(c.bay>.38),'fire',4)
    x,y=map(int,I.p(x0,y1,z0+1)); c.put(c.line((x-5,y),(x,y)),'wood',4); c.put(c.rect(x-6,y+2,x-1,y+7),'wood',3); c.edge(c.rect(x-6,y+2,x-1,y+7),'wood',0); c.put(c.rect(x-4,y+4,x-3,y+5),'gold',5); c.dots('wood',1,(x-5,y+1),(x-2,y+1))
    for bx,by in ((22,D+4),(26,D+2)):
        x,y=map(int,I.p(bx,by)); b=c.rect(x-3,y-7,x+3,y)|c.ell(x,y,3,1.6); c.tone(b,'wood',np.clip(.9-(c.x-x+3)/7,0,1),1,5,.2); c.put(b&((c.y==y-5)|(c.y==y-1)),'steel',2); c.put(c.ell(x,y-7,3.2,1.6),'wood',5); c.edge(c.ell(x,y-7,3.2,1.6),'wood',1)
    return c

def baszta(c,x,y,r,h,dark=0,top=True):
    """Walec w rzucie: podstawa elipsa 2:1"""
    b=c.rect(int(round(x-r)),int(y-h),int(round(x+r)),int(y))|c.ell(x,y,r+.4,r/2); lum=np.clip(.95-(c.x-x+r)/(2.1*r),0,1)
    c.tone(b,'stone',lum,1,5-dark,.5); arc=np.floor(c.y-np.sqrt(np.clip(1-((c.x-x)/(r+.5))**2,0,1))*r/2).astype(int); rw=arc//3; rng=np.random.RandomState(int(x)); k=rng.rand(c.h,c.w)<.7
    c.add(b&k&((arc%3==0)|((c.x+(rw%2)*2)%4==0)),-1); c.edge(b,'stone',0)
    if top: t=c.ell(x,y-h,r+.4,r/2); c.put(t,'stone',5 if not dark else 3); c.put(c.ell(x,y-h,r-1.2,r/2-.8),'stone',2-dark); c.edge(t,'stone',0)
def turndorf():
    c=Cv(); teren(c,32,56,r=52)
    for x,y in ((4,33),(10,28),(59,32),(53,27),(61,75),(3,76)): drzewko(c,x,y,10)
    cx,cy,rx,ry=32,56,29,15
    # mur: tylna połowa, dziedziniec, potem domy, wieża, przednia połowa
    out=c.ell(cx,cy,rx,ry); inn=c.ell(cx,cy,rx-2.5,ry-1.8)
    back=np.zeros_like(out)
    for k in range(6): back|=np.roll(out&~inn,-k,0)
    back&=(c.y<cy-0); c.tone(back,'stone',np.full((c.h,c.w),.35),1,4,.6); c.edge(back,'stone',0); top=np.roll(out&~inn,-6,0)&(c.y<cy-5); c.put(top,'stone',4)
    c.tone(inn&~back,'stone',np.clip(.55-np.hypot(c.x-cx,2*(c.y-cy))/70,0,1),0,4,1.0); u=c.x+2*c.y; v=2*c.y-c.x; c.add((c.r=='stone')&inn&~back&((u%9==0)|(v%9==0)),-1)
    for x,y in ((15,46),(47,46)): baszta(c,x,y,3,10)
    isodom(c,16,50,7,6,6,4,'blue'); isodom(c,48,50,7,6,6,4,'wood')
    # Wieża: czarny kamień, korona i iglice
    X,Y=32,54; body=c.poly([(X-8,Y),(X-6,Y-33),(X+6,Y-33),(X+8,Y)])|c.ell(X,Y,8.3,4); lum=np.clip(.9-(c.x-X+8)/15,0,1); c.tone(body,'stone',lum,0,3,.5)
    arc=np.floor(c.y-np.sqrt(np.clip(1-((c.x-X)/8.4)**2,0,1))*4).astype(int); rng=np.random.RandomState(2); k=rng.rand(80,64)<.75; c.add(body&k&((arc%4==0)|((c.x+((arc//4)%2)*2)%5==0)),-1); c.edge(body,'ink',0); c.put(c.line((X-7,Y-2),(X-5,Y-32)),'stone',4)
    kr=c.rect(X-8,Y-41,X+8,Y-35)|c.ell(X,Y-35,8.4,4); c.tone(kr,'stone',np.clip(1-(c.x-X+8)/16,0,1),0,4,.5); c.edge(kr,'ink',0); t=c.ell(X,Y-41,8.4,4); c.put(t,'stone',4); c.put(c.ell(X,Y-41,6.4,2.7),'ink',0); c.put(c.ell(X,Y-40.6,4.5,1.6),'stone',1); c.edge(t,'ink',0); c.put(t&~c.ell(X,Y-41,6.9,3.1)&(c.x<X),'stone',5)
    for x,y,h in ((X+1,Y-44,9),(X-7,Y-41,10),(X+7,Y-41,10),(X-1,Y-37,11)): s=c.poly([(x-1.6,y),(x+1.6,y),(x,y-h)]); c.put(nd.binary_dilation(s)&(c.y<=y),'ink',0); c.put(s,'stone',2); c.put(s&(c.x<x),'stone',5); c.put(s&(c.x==x),'stone',4)
    for x,y in ((X-2,Y-26),(X+2,Y-17),(X-3,Y-9)): c.put(c.rect(x-1,y-1,x+2,y+4),'ink',0); c.put(c.rect(x,y,x+1,y+3),'fire',4); c.put(c.rect(x,y,x+1,y),'fire',6)
    c.put(c.rect(X+3,Y-3,X+6,Y+2),'ink',0)
    isodom(c,14,61,8,7,7,4); isodom(c,49,61,8,7,7,4,'blue'); isodom(c,24,66,7,6,6,4,'wood'); isodom(c,40,66,7,6,6,4)
    # przednia połowa muru
    fr=np.zeros_like(out); ring=(out&~inn)&(c.y>=cy)
    for k in range(0,6): fr|=np.roll(ring,-k+5,0)
    lum=np.clip(.85-(c.x)/80,0,1); c.tone(fr,'stone',lum,1,4,.5); a=np.floor(c.y-np.sqrt(np.clip(1-((c.x-cx)/(rx+1))**2,0,1))*ry).astype(int); rng=np.random.RandomState(4); k=rng.rand(80,64)<.7; c.add(fr&k&((a%3==0)|((c.x+((a//3)%2)*2)%5==0)),-1); c.edge(fr,'stone',0)
    tp=np.roll(ring,0,0); c.put(tp,'stone',4); c.put(tp&(c.x%4==0),'stone',2); c.put(tp&(c.x<32)&(c.x%4==2),'stone',5)
    for x,y in ((4,59),(60,59),(13,70),(51,70)): baszta(c,x,y+3,3,11)
    # brama z przodu
    baszta(c,27,76,2.8,12); baszta(c,37,76,2.8,12); g=c.rect(29,67,35,77); c.tone(g,'stone',np.full((c.h,c.w),.5),1,4,.5); c.edge(g,'stone',0); q=c.rect(30,71,34,77)|c.ell(32,71,2.4,2.4); c.put(q,'ink',0); c.tone(q&(c.y>70)&(c.x%2==1),'fire',np.clip((c.y-69)/8,0,1),1,4,.2)
    c.dots('fire',6,(29,69),(35,69)); c.dots('fire',4,(29,70),(35,70))
    p=c.poly([(30,78),(34,78),(36,80),(28,80)]); c.tone(p,'wood',np.full((c.h,c.w),.6),1,4,.6); return c

def dab():
    c=Cv(); teren(c,32,60,r=50); d=np.hypot(c.x-32,(c.y-60)*2); 
    c.put((d<17)&(1-d/17+c.bay*.9>.35),'green',4); c.put((d<11)&(1-d/11+c.bay>.4),'green',5)
    r=np.hypot(c.x-32,c.y-30); m=(r<24)&(1-r/24+c.bay*.8>.25)&(c.y<44); c.tone(m,'sky',np.clip(1-r/24,0,1),2,5,.9)
    def menhir(x,y,h):
        I=Iso(c,x,y-2.5); a=I.left(0,3,2.4,0,h); b=I.right(3,0,2.4,0,h); c.put(a,'stone',4); c.put(b,'stone',2); t=I.poly((0,0,h),(3,0,h),(3,2.4,h),(0,2.4,h)); c.put(t,'stone',5); c.edge(a|b|t,'stone',0)
        for k in (3,5): c.dots('glow',4,(x-1,y-k)); 
        c.dots('glow',5,(x,y-4)); s=c.ell(x+3,y+.5,4,1.5)&(c.r=='green'); c.add(s,-2)
    # krąg kamieni: elipsa 2:1, tylne przed pniem
    ring=[(32+25*np.cos(t),60+12.5*np.sin(t)) for t in np.linspace(0,2*np.pi,8)[:-1]+.22]
    for x,y in sorted(ring,key=lambda q:q[1]):
        if y<60: menhir(int(x),int(y),8)
    c.add(c.ell(37,63,14,5)&(c.r=='green'),-2)
    tr=c.blob([(27,57),(28,48),(26,38),(24,30),(29,28),(32,35),(36,27),(40,30),(37,40),(37,50),(39,58),(46,62),(39,63),(35,68),(31,63),(25,67),(26,62),(17,61)])
    for q in ([(28,38),(19,31),(12,28)],[(36,38),(45,31),(53,28)],[(32,34),(31,18)],[(23,33),(22,24)],[(42,33),(43,23)]): tr|=c.line(*q,w=3)
    c.round(tr,'bone',1,6,6)
    for q in ([(30,42),(29,57)],[(34,44),(35,59)],[(32,56),(31,62)]): c.put(c.line(*q),'bone',2)
    def lisc(cx,cy,rx,ry):
        rng=np.random.RandomState(int(cx*7+cy)); K=[]
        for i in range(int(rx*ry*.62)): t=rng.rand()*2*np.pi; dd=np.sqrt(rng.rand()); K.append((cy+ry*dd*np.sin(t),cx+rx*dd*np.cos(t)))
        for y,x in sorted(K,reverse=True):
            l=2.5-(y-cy)/ry*1.6-(x-cx)/rx*.8+rng.rand()*1.1; X,Y=int(x),int(y)
            c.dots('pale',max(0,int(l-1.6)),(X-1,Y+2),(X,Y+2),(X+1,Y+2),(X+2,Y+1),(X-2,Y+1)); c.dots('pale',int(np.clip(l,0,5)),(X-1,Y),(X,Y),(X+1,Y),(X,Y+1),(X-1,Y+1)); c.dots('pale',int(np.clip(l+1.3,1,6)),(X-1,Y-1),(X,Y-1))
    for a in ((32,11,16,8),(12,24,10,7),(52,24,10,7),(21,17,11,8),(43,17,11,8),(32,21,9,6)): lisc(*a)
    c.put(c.ell(32,50,1.8,3),'ink',0); c.put(c.ell(32,50,.9,2),'fire',4)
    for x,y in sorted(ring,key=lambda q:q[1]):
        if y>=60: menhir(int(x),int(y),9)
    for x,y in ((9,40),(18,44),(47,43),(56,38),(43,52),(21,54),(13,50),(52,49)): c.dots('pale',5,(x,y)); c.dots('pale',3,(x+1,y+1))
    return c

# ══ Znaki pozostałych rodzajów frakcji (materiał i światło jak w zakonie i gildii) ══
def pole(c,s,ramp,lo=1,hi=4,g='gold',w=4):
    """Rama i wypukłe pole tarczy"""
    c.round(s,g,1,6,4); inn=nd.binary_erosion(s,iterations=w); c.put(nd.binary_dilation(inn),g,0); c.round(inn,ramp,lo,hi,22,dith=.8,out=None); return inn
def nity(c,pts,g='gold'):
    for x,y in pts: c.round(c.ell(x,y,1.7,1.7),g,2,6,2)
def cien(c,m,ramp): c.put(nd.binary_dilation(m),ramp,0)
def miecz(c,a,b,rek='gold'):
    """Miecz od rękojeści a do czubka b"""
    a,b=np.array(a,float),np.array(b,float); u=(b-a)/np.hypot(*(b-a)); n=np.array([-u[1],u[0]]); g=a+u*9
    bl=c.poly([g-n*1.6,g+n*1.6,b-u*4+n*1.4,b,b-u*4-n*1.4]); cien(c,bl,'steel'); c.put(bl,'steel',3); c.put(c.line(tuple(g-n),tuple(b-u*3-n*.6))&bl,'steel',5); c.put(c.line(tuple(g+n),tuple(b-u*3+n*.6))&bl,'steel',2)
    h=c.line(tuple(a),tuple(g),w=3); cien(c,h,rek); c.put(h,'wood',3); j=c.line(tuple(g-n*6),tuple(g+n*6),w=3); cien(c,j,rek); c.round(j,rek,2,6,2,out=None); c.round(c.ell(a[0],a[1],2.4,2.4),rek,1,6,2)

def kult():
    """Kult: czarny medalion na łańcuchu, oko w odwróconym trójkącie"""
    c=Cv()
    for x in range(4): 
        for sg in (-1,1): o=c.ell(32+sg*(5+x*4),13-x*3.4,2.4,2); c.put(nd.binary_dilation(o),'steel',0); c.put(o,'steel',4 if sg<0 else 3)
    s=c.ell(32,43,26,28); inn=pole(c,s,'red',0,2,'steel',4)
    a=np.arctan2(c.y-43,c.x-32); d=np.hypot(c.x-32,(c.y-43)*.93); c.add(inn&(np.floor((a/np.pi+1)*9)%2==0)&(d>12),1)
    t=c.poly([(14,31),(50,31),(32,62)]); ti=c.poly([(19,34),(45,34),(32,56)]); cien(c,t,'ink'); c.round(t,'gold',1,5,4); c.put(nd.binary_dilation(ti),'gold',0); c.put(ti,'ink',1)
    e=c.blob([(22,40),(27,36.5),(32,35.5),(37,36.5),(42,40),(37,43.5),(32,44.5),(27,43.5)]); c.round(e,'bone',3,6,4,out=0); c.put(c.ell(32,40,3.6,4),'red',4); c.put(c.ell(32,40,3.6,4)&(c.x>33),'red',3); c.put(c.rect(32,37,32,43),'ink',0); c.dots('fire',6,(30,38))
    for x,l in ((28,5),(32,9),(36,6)): c.put(c.rect(x,46,x,45+l),'red',4); c.dots('red',5,(x,45+l)); 
    for q in ((32,17),(9,43),(55,43),(14,24),(50,24),(15,63),(49,63),(32,69)): c.round(c.ell(q[0],q[1],1.6,1.6),'bone',2,6,2)
    return c
def rzad():
    """Rząd: czerwona tarcza, zamek pod koroną"""
    c=Cv(); s=c.blob([(9,22),(20,23),(32,21),(44,23),(55,22),(56,38),(52,56),(43,67),(32,76),(21,67),(12,56),(8,38)]); inn=pole(c,s,'red'); c.add(inn&(c.x>32),-1)
    # korona nad tarczą
    k=c.poly([(18,20),(15,6),(23,12),(32,2),(41,12),(49,6),(46,20)]); cien(c,k,'gold'); c.round(k,'gold',1,6,5); c.round(c.rect(17,17,47,21),'gold',2,6,2)
    for x,y,r in ((15,5,'red'),(32,2,'blue'),(49,5,'red')): c.round(c.ell(x,y+1,2,2),r,2,6,2)
    for x,r in ((23,'blue'),(32,'red'),(41,'blue')): c.dots(r,5,(x,19)); c.dots(r,3,(x+1,19))
    # zamek
    w=c.rect(20,46,44,62)|c.rect(18,38,24,62)|c.rect(40,38,46,62)|c.rect(28,33,36,62)
    for x in (18,22,40,44): w|=c.rect(x,36,x+(2 if x in(22,44) else 1),39)
    for x in (28,31,35): w|=c.rect(x,31,x+1,34)
    w&=nd.binary_erosion(inn,iterations=1); cien(c,w,'red'); c.tone(w,'stone',np.clip(1.15-(c.x-18)/40,0,1),2,6,.4); c.add(w&(((c.y%4)==0)&((c.x+c.y//4*3)%6<4)),-1)
    b=c.rect(30,54,34,62)|c.ell(32,54,2.4,2.6); c.put(b,'ink',0); 
    for x,y in ((21,44),(43,44),(32,40)): c.put(c.rect(x-1,y,x,y+3),'fire',4)
    nity(c,((13,28),(51,28),(32,72)))
    return c
def armia():
    """Armia: okrągła tarcza ze skrzyżowanymi mieczami"""
    c=Cv(); s=c.ell(32,40,25,26); c.round(s,'steel',1,6,5); inn=c.ell(32,40,20,21); c.put(nd.binary_dilation(inn),'steel',0); c.round(inn,'wood',1,4,20,dith=.5,out=None); c.put(inn&(c.x%6==2),'wood',0); q=inn&(c.x>=32)^(inn&(c.y>=40)); c.tone(q,'blue',np.clip(.9-(c.x+c.y-50)/60,0,1),1,4,.6); c.put(inn&(c.x%6==2)&q,'blue',0)
    for t in np.linspace(0,2*np.pi,13)[:-1]: c.round(c.ell(32+22.6*np.cos(t),40+23.6*np.sin(t),1.6,1.6),'gold',2,6,2)
    miecz(c,(12,72),(54,6)); miecz(c,(52,72),(10,6))
    c.round(c.ell(32,40,6.4,6.4),'gold',1,6,5); c.round(c.ell(32,40,2.8,2.8),'red',2,6,3)
    return c
def przestepcy():
    """Przestępcy: czaszka z chustą na czarnej, podartej banderze"""
    c=Cv(); c.round(c.rect(5,4,58,7),'wood',1,5,2); c.round(c.ell(5,5.5,3,3),'steel',1,6,3); c.round(c.ell(58,5.5,3,3),'steel',1,6,3)
    fl=c.poly([(9,8),(54,8),(53,28),(56,48),(52,60),(54,70),(46,64),(43,75),(37,67),(30,77),(26,66),(19,71),(16,62),(9,66),(11,46),(8,28)])
    f=.5+.34*np.sin((c.x-c.y*.15)/4.3)-(c.x-32)/140; c.tone(fl,'cloak',np.clip(f,0,1),1,4,.55); c.edge(fl,'ink',0)
    for x in range(12,54,8): c.put(c.rect(x,6,x+2,10),'steel',3); c.put(c.rect(x,6,x,10),'steel',5)
    miecz(c,(14,60),(50,16),'steel'); miecz(c,(50,60),(14,16),'steel')
    sk=c.blob([(20,34),(21,24),(27,19),(32,18),(37,19),(43,24),(44,34),(41,41),(38,43),(38,49),(32,51),(26,49),(26,43),(23,41)]); cien(c,sk,'ink'); c.round(sk,'bone',2,6,9)
    ch=c.blob([(19,32),(19.5,24),(26,17),(32,16),(38,17),(44.5,24),(45,32),(38,29),(32,28.5),(26,29)]); c.round(ch,'red',1,5,6); c.dots('red',5,(25,22),(31,20),(38,22),(28,26),(35,25)); k=c.poly([(44,29),(52,33),(49,37),(45,33)]); c.round(k,'red',1,4,3)
    for x in (27,37): c.put(c.ell(x,35.5,3.4,3.2),'ink',0)
    c.put(c.poly([(32,38),(30.5,42),(33.5,42)]),'ink',0); c.dots('fire',5,(28,36)); c.dots('fire',3,(27,36),(28,37))
    for x in range(28,37,2): c.put(c.rect(x,46,x,49),'ink',0)
    for x,y in ((20,11),): pass
    return c
def kupcy():
    """Kupcy: zielona tarcza, waga i stos monet"""
    c=Cv(); s=tarcza(c); inn=pole(c,s,'green',1,5); c.add(inn&(c.x>32),-1)
    c.put(c.rect(31,17,33,48),'gold',4); c.put(c.rect(33,17,33,48),'gold',2); c.put(c.rect(30,17,30,48),'green',0); c.put(c.rect(34,17,34,48),'green',0)
    b=c.poly([(16,22),(32,19),(48,22),(48,24),(32,21),(16,24)]); cien(c,b,'green'); c.put(b,'gold',4); c.put(b&(c.y<21),'gold',6); c.round(c.ell(32,16,2.8,2.8),'gold',2,6,3)
    for x in (18,46):
        for dx in (-5,5): c.put(c.line((x,24),(x+dx,37)),'gold',3)
        m=(c.ell(x,37,6.6,5)&(c.y>=37)); cien(c,m,'green'); c.round(m,'gold',1,6,4); 
    for i,(x,y) in enumerate(((16,36),(20,36),(18,34))): c.put(c.rect(x-1,y,x+1,y),'fire',5)
    c.round(c.poly([(43,36),(46,31),(49,36)]),'red',2,5,3)
    for x,n in ((24,3),(32,5),(40,2)):
        for i in range(n): y=60-i*3; e=c.ell(x,y,4.6,2.2)|c.rect(x-4,y,x+4,y+1); c.put(e,'gold',3); c.put(c.ell(x,y-.4,4.2,1.7),'gold',5); c.edge(e,'gold',0); c.dots('gold',6,(x-2,y-1))
    nity(c,((13,17),(51,17),(32,69)))
    return c
def wiara():
    """Religijna: słoneczny medalion z kielichem światła"""
    c=Cv()
    for i,t in enumerate(np.linspace(0,2*np.pi,17)[:-1]): r=31 if i%2==0 else 26; u=np.array([np.cos(t),np.sin(t)]); n=np.array([-u[1],u[0]]); o=np.array([32,40]); m=c.poly([o+u*17+n*4,o+u*r,o+u*17-n*4]); c.round(m,'gold',1,6,4)
    s=c.ell(32,40,20,20); c.round(s,'gold',1,6,4); inn=c.ell(32,40,16,16); c.put(nd.binary_dilation(inn),'gold',0); c.tone(inn,'biale',np.clip(1.1-np.hypot(c.x-32,c.y-34)/20,0,1),2,6,.7)
    a=np.arctan2(c.y-34,c.x-32); c.add(inn&(np.floor((a/np.pi+1)*10)%2==0),-1)
    k=c.blob([(25,36),(39,36),(38,43),(34,47),(30,47),(26,43)])&(c.y>=36); cien(c,k,'gold'); c.round(k,'gold',1,6,5); st=c.rect(31,46,33,51); c.put(st,'gold',4); c.put(c.rect(33,46,33,51),'gold',2); p=c.rect(27,51,37,53); c.round(p,'gold',1,6,2); c.put(c.rect(26,36,38,36),'gold',6)
    f=c.blob([(32,25),(35,30),(34.5,35),(29.5,35),(29,30)]); cien(c,f,'fire'); c.put(f,'fire',4); c.put(c.ell(32,32.5,1.5,2.5),'fire',6); c.dots('red',4,(32,41),(31,41),(32,42)); c.dots('red',6,(31,40))
    return c
def polityka():
    """Polityczna: fioletowy sztandar z królem szachowym"""
    c=Cv(); c.round(c.rect(5,4,58,7),'wood',1,5,2); c.round(c.ell(5,5.5,3,3),'gold',1,6,3); c.round(c.ell(58,5.5,3,3),'gold',1,6,3)
    fl=c.poly([(10,8),(53,8),(53,62),(32,77),(10,62)]); f=.5+.3*np.sin((c.x+c.y*.08)/4.6)-(c.x-32)/140; half=c.x>=32; c.tone(fl,'blue',np.clip(f,0,1),1,4,.55); c.tone(fl&half,'red',np.clip(f,0,1),1,4,.55); c.edge(fl,'ink',0)
    tr=nd.binary_erosion(fl,iterations=3); c.put(tr&~nd.binary_erosion(tr)&(c.y>11),'gold',4)
    for x in range(12,54,8): c.put(c.rect(x,6,x+2,10),'gold',3); c.put(c.rect(x,6,x,10),'gold',5)
    def bryla(m,l=True): cien(c,m,'ink'); c.round(m,'bone',1,6,5)
    bryla(c.blob([(27,34),(37,34),(35,46),(38,55),(26,55),(29,46)])); bryla(c.blob([(23,24),(28,23),(32,25),(36,23),(41,24),(38,33),(26,33)])); bryla(c.rect(25,33,39,35)); bryla(c.rect(24,54,40,56)); bryla(c.rect(21,58,43,62)); 
    kr=c.rect(31,14,33,23)|c.rect(28,16,36,18); cien(c,kr,'gold'); c.put(kr,'gold',4); c.put(kr&((c.x<32)|(c.y==16)),'gold',6)
    c.put((c.r=='bone')&(c.x>=33)&(c.v>1)&(c.bay>.1),'bone',2)
    return c
def inna():
    """Inna: kamienna tarcza z różą wiatrów"""
    c=Cv(); s=tarcza(c); inn=pole(c,s,'stone',1,5,'steel'); c.add(inn&(c.x>32)&(c.bay>0),-1)
    for q in ([(17,18),(22,25),(20,30)],[(48,46),(44,51),(45,56)],[(22,25),(26,26)]): c.put(c.line(*q),'stone',1)
    o=np.array([32,37]); ring=c.ell(32,37,14.5,14.5)&~c.ell(32,37,12,12); cien(c,ring,'stone'); c.round(ring,'gold',2,5,2,out=None)
    for i in range(8):
        t=i*np.pi/4-np.pi/2; r=21 if i%2==0 else 12; u=np.array([np.cos(t),np.sin(t)]); n=np.array([-u[1],u[0]]); w=4 if i%2==0 else 3
        if i%2==0 or True:
            A=c.poly([o,o+u*4.5+n*w,o+u*r]); B=c.poly([o,o+u*4.5-n*w,o+u*r]); (i%2==0) and cien(c,A|B,'stone'); c.put(A,'steel' if i%2 else 'gold',2); c.put(B,'steel' if i%2 else 'gold',5)
    c.round(c.ell(32,37,2.6,2.6),'red',2,6,3); nity(c,((13,17),(51,17),(32,69)),'steel')
    return c

# ══ Tła i ozdoby ══
def opactwo():
    """Ruiny opactwa na wzgórzu, tylko dla Mrocznych; niebo przezroczyste"""
    c=Cv(200,84); r=np.random.RandomState(1); moon(c,101,18,12.6)
    for y,x0,x1 in ((6,44,150),(10,40,168),(15,48,160),(22,40,170),(26,34,142),(33,96,166),(40,100,160),(46,104,150)): 
        m=c.poly([(x0,y),(x0+14,y-2),(x1-18,y-2),(x1,y),(x1-10,y+1),(x0+20,y+1)])&(c.r==''); c.put(m&(c.bay>-.1),'sky',4); 
    def sc(m,l=.5,lo=1,hi=5): c.tone(m,'stone',np.full((c.h,c.w),l),lo,hi,.6); k=r.rand(c.h,c.w)<.65; c.add(m&k&((c.y%4==0)|((c.x+(c.y//4%2)*3)%6==0)),-1); c.edge(m,'stone',0)
    def ostro(x,y0,y1,w,lit=False): m=c.poly([(x-w,y1),(x-w,y0+w+1),(x,y0),(x+w,y0+w+1),(x+w,y1)]); c.put(m,'ink',0); lit and c.tone(m&nd.binary_erosion(m),'fire',np.clip((c.y-y0)/(y1-y0),0,1),1,4,.5); return m
    # zrujnowane skrzydło
    for x in (44,50,56): sc(c.poly([(x,72),(x,50+(x%4)),(x+3,48),(x+6,51),(x+6,72)]),.4); ostro(x+3,56,70,1.4)
    # nawa ze szczytem i rozetą
    sc(c.poly([(76,72),(76,40),(79,30),(83,33),(88,21),(92,24),(97,33),(101,36),(103,42),(103,72)]),.6); w=ostro(89.5,34,60,6); 
    for x in (87,92): c.put(c.rect(x,44,x,60),'stone',4)
    c.put(c.ell(89.5,43,4.4,4.4),'stone',5); c.put(c.ell(89.5,43,3,3),'ink',0); c.put(c.rect(89,40,89,46)|c.rect(86,43,92,43),'stone',4); m=ostro(89.5,63,74,3,True)
    # wieże
    sc(c.rect(63,24,75,73),.75,1,6); sc(c.poly([(62,25),(69,1),(76,25)]),.7); c.put(c.line((69,2),(69,24)),'stone',5)
    for x in (63,75): sc(c.poly([(x-1.5,28),(x,16),(x+1.5,28)]),.8)
    for y in (32,47): ostro(69,y,y+10,1.8,y==47)
    sc(c.poly([(103,73),(103,40),(105,35),(107,38),(109,32),(112,40),(112,73)]),.3); 
    for y in (42,56): ostro(107.5,y,y+9,1.6)
    # wzgórze
    h=c.blob([(-4,92),(10,82),(34,78),(52,70),(74,67),(96,66),(118,70),(140,78),(170,82),(204,92)]); c.tone(h,'green',np.clip(1-(c.y-66)/18-abs(c.x-85)/170,0,1),1,5,1.0); q=h&(r.rand(c.h,c.w)<.12); c.add(q,1); c.edge(h&(c.y<82),'green',4)
    # nagrobki, uschłe drzewo, ptaki
    for x,y in ((122,73),(130,76),(41,75),(34,78),(139,78)): t=c.rect(x-1,y-5,x+1,y)|c.rect(x-1,y-5,x+1,y-5); c.put(t,'stone',4); c.put(c.rect(x+1,y-5,x+1,y),'stone',2)
    for p in ([(150,80),(149,66),(145,58)],[(149,68),(154,60),(153,54)],[(147,62),(142,59)],[(153,58),(158,56)],[(146,58),(147,53)]): c.put(c.line(*p,w=1),'wood',3)
    for x,y in ((86,8),(112,5),(120,13),(130,9),(127,22)): c.put(c.line((x-3,y-1),(x-1,y),(x,y+1),(x+1,y),(x+3,y-1)),'ink',0)
    return c
def drzewo(promienie=False):
    """Rozłożysty dąb z korzeniami jak wić ornamentu; tło przezroczyste, dla Manuskryptu"""
    c=Cv(112,60)
    if promienie:
        o=np.array([56,24])
        for i in range(40):
            t=i*2*np.pi/40; u=np.array([np.cos(t),np.sin(t)]); n=np.array([-u[1],u[0]]); r=44 if i%2==0 else 36
            if u[1]<.72: m=c.poly([o+u*25+n*.9,o+u*r,o+u*25-n*.9]); c.put(m,'gold',3 if i%2 else 4)
    tr=c.blob([(50,48),(52,38),(50,30),(45,23),(51,24),(55,29),(58,22),(63,23),(61,31),(63,38),(63,47),(72,51),(86,52),(100,50),(103,53),(98,57),(84,57),(68,55),(57,58),(46,55),(30,57),(15,57),(9,53),(13,50),(28,52),(42,51)])
    for q in ([(53,30),(42,20)],[(60,29),(72,19)],[(56,28),(56,12)]): tr|=c.line(*q,w=3)
    # zwinięte końce korzeni
    for x,sg in ((9,1),(103,-1)): tr|=c.ell(x,50,4.6,4.6)&~c.ell(x+sg*.6,49.6,2.2,2.2); 
    c.round(tr,'wood',1,5,6)
    for x,sg in ((9,1),(103,-1)): c.dots('wood',2,(x,50),(x+sg,50))
    for q in ([(55,36),(53,50)],[(59,34),(60,50)],[(48,52),(28,54)],[(66,52),(86,54)]): c.put(c.line(*q),'wood',1)
    c.put(c.ell(58,41,1.6,2.4),'ink',0)
    def kepa(cx,cy,rx,ry):
        rng=np.random.RandomState(int(cx*7+cy)); K=[]
        for i in range(int(rx*ry*.5)): t=rng.rand()*2*np.pi; dd=np.sqrt(rng.rand()); K.append((cy+ry*dd*np.sin(t),cx+rx*dd*np.cos(t)))
        for y,x in sorted(K,reverse=True):
            l=2.4-(y-cy)/ry*1.4-(x-cx)/rx*.7+rng.rand(); X,Y=int(x),int(y); g='green' if rng.rand()<.86 else 'gold'
            c.dots('green',max(0,int(l-1.4)),(X,Y+2),(X+1,Y+1),(X-1,Y+1)); c.dots(g,int(np.clip(l,1,5)),(X-1,Y),(X,Y),(X,Y+1)); c.dots(g,int(np.clip(l+1,2,5)),(X-1,Y-1),(X,Y-1))
    for a in ((56,10,15,7),(38,18,12,7),(74,18,12,7),(46,12,11,7),(66,12,11,7),(56,19,9,4)): kepa(*a)
    if promienie:
        for x,h in ((36,8),(41,12),(46,7),(69,8),(73,13),(78,9),(83,5)): m=c.poly([(x-1.6,53),(x-1.6,55-h),(x,52-h),(x+1.6,55-h),(x+1.6,53)]); c.put(m,'blue',4); c.put(m&(c.x>x),'blue',2); c.dots('blue',6,(x-1,55-h),(x-1,56-h)); c.edge(m,'blue',0)
    else:
        # kruk na gałęzi
        k=c.blob([(80,12),(83,10),(86,12),(91,17),(94,21),(89,19),(84,18),(81,15)]); c.put(k,'ink',1); c.put(c.poly([(80,12),(76,14),(81,14)]),'gold',3); c.dots('blue',4,(86,14),(87,15),(89,17)); c.dots('biale',6,(82,12)); c.put(c.line((85,18),(85,21)),'wood',1); c.put(c.line((62,27),(74,23),(92,22),w=2),'wood',3)
    for x,y in ((19,46),(28,47),(84,46),(93,45)):
        c.put(c.rect(x,y+2,x,y+6),'green',2); c.put(c.ell(x,y-2,1.7,2.5),'wood',4); c.dots('wood',6,(x-1,y-3)); c.dots('wood',2,(x+1,y-1),(x+1,y-2)); c.put(c.rect(x-2,y,x+2,y+1),'wood',1); c.dots('wood',3,(x-1,y),(x+1,y))
        for sg in (-1,1): c.dots('green',3,(x+sg,y+4),(x+sg*2,y+3),(x+sg*3,y+3),(x+sg*2,y+4)); c.dots('green',4,(x+sg*2,y+2),(x+sg*3,y+2))
    return c
def dab_szeroki(): return drzewo(True)

# Motywy kampanii: osobne pliki. Reszta (znaki frakcji i zestaw uniwersalny) idzie do arkuszy, patrz zestaw.py
SC=dict(khoro=khoro,malakor=malakor,elara=elara,alistair=alistair,turndorf=turndorf,karczma=karczma,dab=dab,kot=kot,rapier=rapier)
ZNAKI=dict(zakon=zakon,gildia=gildia,kult=kult,rzad=rzad,armia=armia,przestepcy=przestepcy,kupcy=kupcy,wiara=wiara,polityka=polityka,inna=inna)
OZDOBY={'opactwo-mroczne':(opactwo,'mroczne'),'drzewo-manuskrypt':(drzewo,'manuskrypt'),'dab-szeroki-manuskrypt':(dab_szeroki,'manuskrypt')}
