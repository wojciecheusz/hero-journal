"""Uniwersalne postacie i stwory w półprofilu w prawo, siatka 64x80."""
from miejsca import *
def tlo(c,ramp='sky',hi=3,disc=None,dx=33,dy=33,r=28):
    halo(c,32,36,50,0,2)
    if disc: d=np.hypot(c.x-dx,c.y-dy); m=d<r; c.tone(m,disc,np.clip(1.15-d/r*.8,0,1),0,hi,.9)
def ramiona(c,ramp='cloak',w=30,top=62,lo=1,hi=4,kol=None):
    m=c.blob([(32-w-4,86),(32-w,75),(32-w*.6,66),(24,top),(42,top),(32+w*.62,67),(32+w,76),(32+w+4,86)]); c.round(m,ramp,lo,hi,10)
    if kol: k=c.blob([(20,61),(26,58),(34,62),(41,58),(46,61),(41,69),(33,72),(25,69)]); br(c,k,kol,1,5,5)
    return m
def szyja(c,s,gr=0): n=c.poly([(25-gr,42),(39+gr,46),(40+gr,56),(45+gr,63),(34,70),(21-gr,63),(25-gr,55)]); c.tone(n,s,np.clip(.75-(c.x-24)/40-(c.y<56)*.35,0,1),1,4,.5)
TW=[(25,20),(33,14),(41,16),(45,23),(44.5,30),(45.5,35),(44,40),(43,46),(39,52),(33,53),(27,47),(24,38),(23,28)]
TK=[(26,20),(33,15),(41,17),(44.5,24),(44,30),(45,35),(43.5,40),(42,46),(38,51.5),(34,52),(28,46),(24.5,38),(24,28)]
def glowa(c,s='skora',k=False,szer=0,oko_='blue',brew='wlos',usta=True,stary=False,zly=False,nos=0):
    """k = rysy delikatniejsze"""
    pts=[(x-szer if x<30 else x+szer*.6,y) for x,y in (TK if k else TW)]; f=c.blob(pts); c.round(f,s,2,5,12,out=None); c.add(f&(c.x<27)&(c.y>28),-1); c.put(f&(c.y>=49)&(c.x<37),s,2); c.put(f&~nd.binary_erosion(f)&(c.y>38),s,1)
    if zly: c.put(c.line((26,27),(30,28),(35,31),w=1 if k else 2),brew,0); c.put(c.line((39,31),(42,28),(45,27),w=1 if k else 2),brew,0)
    else: c.put(c.line((26,28),(30,27),(34,28.6),w=1 if k else 2),brew,1); c.put(c.line((39,28.6),(42,27),(44,28),w=1 if k else 2),brew,1)
    K={'d':('ink',0),'W':('biale',6),'r':(oko_,4),'k':('ink',0),'s':(s,2)}
    c.art(27,30,[".ddddd.",".WWrkW.","..Wrr..","..sss.."] if not k else [".dddddd","dWWrkWd",".WWrrW.","..sss.."],K); c.art(39,30,["ddddd","Wrkd.","Wrr..","sss.."],K)
    n=[(37,29),(38,34),(40+nos,38+nos*.5)]; c.put(c.line(*n),s,6); c.put(c.line((36,31),(36,38)),s,3); c.dots(s,1,(36,40),(37,40),(39,40),(40+nos,39)); c.dots(s,5,(37,38),(38,38),(39,38),(39,39))
    if nos: q=c.ell(39,38,2.4+nos*.5,2.4); c.round(q,s,2,6,3,out=1)
    if usta:
        if k: c.art(33,44,["..R.RR.",".RRRRR.","..rrr..","...s..."],{'R':('red',2),'r':('red',4),'s':(s,2)})
        else: c.put(c.line((33,45),(38,44.6),(41,45)),s,0); c.put(c.line((35,47),(39,47)),s,2)
    if stary:
        for q in ([(29,36),(33,37)],[(31,41),(32,46)],[(28,23),(39,22)],[(29,25),(40,24.5)]): c.put(c.line(*q)&f,s,2)
    c.put(c.line((26,37),(29,41),(31,46))&f,s,3); return f
def ucho(c,s,elf=False):
    e=c.poly([(8,18),(22,29),(24,37),(19,37)]) if elf else c.ell(23.5,34,3,5); c.round(e,s,2,5,3,out=1); c.put(c.line((14,24),(21,33)) if elf else c.line((23,32),(24,36)),s,2)
def wlosy(c,ramp,styl='krotkie'):
    if styl=='krotkie': m=c.blob([(21,34),(20,24),(23,14),(32,8),(42,10),(46,18),(45,23),(39,19),(32,20),(28,22),(27,29),(25,34)])
    elif styl=='geste': m=c.blob([(20,44),(15,34),(16,20),(23,9),(34,5),(44,8),(48,17),(46,24),(40,19),(32,20),(28,24),(27,32),(25,40),(24,46)])
    elif styl=='przod': m=c.blob([(34,6),(26,12),(22,20),(21,32),(20,44),(21,58),(19,72),(12,66),(9,48),(11,28),(18,12),(28,5)])
    c.round(m,ramp,1,5,7)
    for q in (([(24,30),(24,20),(30,12)],[(33,18),(38,11)],[(28,20),(34,10)]) if styl!='przod' else ([(28,9),(18,20),(14,40),(15,62)],[(31,8),(22,18),(17,40),(18,60)])): c.put(c.line(*q)&m,ramp,1); c.put(np.roll(c.line(*q),-1,1)&m,ramp,5)
    return m
def dlugie(c,ramp): c.round(c.blob([(12,16),(18,8),(28,5),(39,6),(47,15),(50,28),(51,42),(50,57),(46,70),(38,76),(20,78),(11,64),(9,50),(10,32)]),ramp,0,3,12)
def bok(c,ramp): m=c.blob([(33,6),(41,11),(45,20),(46,32),(47,46),(46,60),(48,68),(52,56),(52,40),(51,26),(46,13),(39,5)]); c.round(m,ramp,1,4,5); c.put(c.line((42,10),(48,24),(49,46))&m,ramp,1)
def broda(c,ramp,dl=16,szer=0,wasy=True):
    m=c.blob([(23-szer,36),(27,43),(33,46.5),(39,46),(44,42),(46+szer,46),(45+szer*.7,54),(40,50+dl),(35,54+dl),(28,51+dl),(22-szer*.7,55),(21-szer,45)]); c.round(m,ramp,1,5,8)
    for x in (27,32,37,41): c.put(c.line((x,48),(x+1,48+dl*.8))&m,ramp,1); c.put(c.line((x-1,49),(x,46+dl*.7))&m,ramp,5)
    if wasy: w=c.blob([(27,46),(32,42),(38,41.5),(43,42),(46,46),(41,45.5),(38,44.5),(33,46)]); br(c,w,ramp,2,6,3); c.put(c.line((35,47.6),(40,47.6)),'red',1)
def kaptur(c,ramp,tyl=True,hi=4):
    m=c.blob([(14,60),(9,46),(10,30),(16,16),(26,7),(36,5),(45,10),(49,20),(50,34),(50,48),(46,60)]); fr=c.blob([(26,60),(22,48),(21,34),(24,21),(32,13),(41,15),(46,24),(47,38),(46,50),(43,60)])
    if tyl: c.round(m,ramp,1,hi,11); c.put(fr,'ink',0); return
    z=m&~fr; c.r[z]=ramp; b=Cv(); b.round(m,ramp,1,hi,11); c.v[z]=b.v[z]; c.put(z&nd.binary_dilation(fr),ramp,min(6,hi+1)); c.put(z&nd.binary_dilation(fr,iterations=2)&~nd.binary_dilation(fr),ramp,0)
    for q in ([(19,16),(15,32),(17,54)],[(25,11),(19,24),(18,44)]): c.put(c.line(*q)&z,ramp,1)
def naramiennik(c,ramp='steel'):
    for sg,cx in ((-1,9),(1,56)):
        for i in range(3): br(c,c.blob([(cx-9,72+i*4),(cx-5,65+i*4),(cx+4,64+i*4),(cx+9,70+i*4),(cx+8,76+i*4),(cx-8,78+i*4)]),ramp,1,5 if sg<0 else 4,5)
def rekojesc(c,x=54,y=44,ramp='gold'):
    k=c.rect(x-2,y+17,x+2,82); cien(c,k,'steel'); c.put(k,'steel',4); c.put(k&(c.x>x),'steel',2); c.put(k&(c.x==x),'steel',1)
    b=c.rect(x-1,y,x+1,y+14); br(c,b,'wood',1,5,2); [c.put(c.rect(x-1,k,x+1,k),ramp,4) for k in range(y+2,y+13,3)]; br(c,c.rect(x-7,y+14,x+7,y+16),ramp,1,6,2); br(c,c.ell(x,y-2,3,3),ramp,1,6,3)

def wojownik():
    c=Cv(); tlo(c,disc='red',hi=2); rekojesc(c,9,40); ramiona(c,'steel',28,62,1,5); szyja(c,'skora',2); glowa(c,oko_='blue',brew='fur',szer=1); ucho(c,'skora'); wlosy(c,'fur')
    f=c.blob([(24,41),(29,47),(35,49),(42,46),(43,49),(39,53),(33,54),(26,49)]); c.add(f&(c.bay>-.1),-1); c.put(c.line((41,24),(43,36)),'red',4); naramiennik(c); br(c,c.blob([(18,63),(26,60),(34,65),(42,60),(48,63),(42,70),(33,73),(24,70)]),'red',1,5,5); return c
def rycerka():
    c=Cv(); tlo(c,disc='gold',hi=2); ramiona(c,'steel',28,62,1,6); szyja(c,'skora'); glowa(c,k=True,oko_='green',brew='gold'); wlosy(c,'gold'); br(c,c.blob([(18,34),(13,44),(14,56),(18,66),(22,62),(20,50),(23,38)]),'gold',1,5,4)
    for y in (42,48,54,60): c.put(c.line((14,y),(20,y+3)),'gold',1)
    br(c,c.blob([(20,22),(30,15),(40,14.5),(47,19),(47,23),(40,18.5),(30,19.5),(21,27)]),'steel',2,6,2); br(c,c.ell(40,17,2,2.4),'blue',3,6,2); naramiennik(c); br(c,c.blob([(19,62),(26,59),(34,63),(41,59),(47,62),(41,68),(34,71),(26,68)]),'steel',2,6,4); c.put(c.rect(33,72,35,80),'gold',4); c.put(c.rect(29,75,39,76),'gold',4); return c
def mag():
    c=Cv(); tlo(c,disc='blue',hi=3); stars(c,((6,20,1),(58,14,1),(55,34,0),(8,46,0))); ramiona(c,'blue',29,61); szyja(c,'skora'); glowa(c,oko_='blue',brew='biale',stary=True,nos=1); ucho(c,'skora'); br(c,c.blob([(20,24),(26,22),(27,34),(25,46),(19,50),(16,40)]),'biale',1,5,4); broda(c,'biale',22,1); c.put(c.line((26,28),(31,26),(35,28),w=2),'biale',5); c.put(c.line((39,28),(43,26),(46,28),w=2),'biale',5)
    h=c.blob([(16,22),(22,10),(20,2),(14,-3),(28,-4),(38,4),(45,18),(46,23),(32,20)]); br(c,h,'blue',1,5,9); b=c.blob([(5,27),(16,20),(33,17),(49,19),(60,24),(52,27),(34,23),(18,27)]); br(c,b,'blue',1,5,4); c.put(c.line((18,19),(32,16),(45,18),w=2),'gold',4); blysk(c,30,9); c.dots('gold',5,(22,13),(38,11)); return c
def czarodziejka():
    c=Cv(); tlo(c,disc='blue',hi=3); dlugie(c,'red'); ramiona(c,'cloak',26,62); szyja(c,'sniada'); glowa(c,'sniada',True,oko_='glow',brew='red'); wlosy(c,'red','przod'); bok(c,'red'); c.put(c.line((25,22),(33,19),(44,21)),'gold',5); br(c,c.ell(39,20,2,2.4),'blue',3,6,2); c.put(c.line((25,63),(34,69),(43,63)),'gold',4)
    d=np.hypot(c.x-54,c.y-58); c.put((d<11)&(1-d/11+c.bay*.8>.35),'blue',4); c.put((d<6),'blue',5); c.put(d<3.4,'biale',6); 
    for x,y in ((50,44),(59,48),(57,40)): blysk(c,x,y) if y!=48 else c.dots('blue',6,(x,y))
    br(c,c.blob([(46,70),(52,66),(59,66),(62,72),(58,82),(47,82)]),'sniada',2,5,4); [c.put(c.line((50+i*3,67),(50+i*3,72)),'sniada',1) for i in range(1,4)]; return c
def lotrzyk():
    c=Cv(); tlo(c,disc='moon',hi=4,dx=44,dy=22,r=17); ramiona(c,'cloak',29,60); kaptur(c,'cloak'); szyja(c,'skora'); glowa(c,oko_='glow',brew='wlos',zly=True); c.add((c.r=='skora')&(c.y<27),-2); m=c.blob([(22,37),(30,38),(38,36.5),(46,38),(45,46),(39,54),(32,54),(25,48)]); br(c,m,'red',1,4,7); c.put(c.line((25,42),(34,45),(44,42)),'red',1); kaptur(c,'cloak',False)
    b=c.blob([(12,62),(24,60),(34,65),(46,60),(53,63),(45,71),(33,74),(20,71)]); br(c,b,'cloak',1,5,5); q=Cv; c.put(c.line((56,80),(48,58)),'ink',0); miecz(c,(58,79),(49,52),'steel'); return c
def kaplanka():
    c=Cv(); tlo(c,disc='gold',hi=3); 
    for t in np.linspace(0,2*np.pi,25)[:-1]: c.put(c.line((33+30*np.cos(t),33+30*np.sin(t)),(33+34*np.cos(t),33+34*np.sin(t))),'gold',4)
    ramiona(c,'biale',28,61,2,5); kaptur(c,'biale',hi=6); szyja(c,'ciemna'); glowa(c,'ciemna',True,oko_='gold',brew='wlos'); m=wlosy(c,'wlos') ; kaptur(c,'biale',False,hi=5); c.put(c.line((27,18),(33,15),(41,16)),'gold',5); br(c,c.ell(38,16,1.8,1.8),'red',3,6,2)
    br(c,c.blob([(14,62),(26,60),(34,64),(45,60),(51,63),(43,69),(34,72),(24,69)]),'gold',1,6,4); br(c,c.ell(34,75,5,5),'gold',2,6,4); c.put(c.line((34,71),(34,79)),'biale',6); c.put(c.line((30,75),(38,75)),'biale',6); return c
def bard():
    c=Cv(); tlo(c,disc='green',hi=3); ramiona(c,'red',28,62,1,5); szyja(c,'skora'); glowa(c,oko_='green',brew='fur'); wlosy(c,'fur','geste'); br(c,c.blob([(33,47),(39,46.5),(41,49),(37,56),(34,52)]),'fur',1,4,3); c.put(c.line((31,44),(35,42),(39,42),(43,43)),'fur',2)
    h=c.blob([(12,22),(15,11),(28,3),(42,4),(50,12),(50,18),(38,15),(24,18)]); br(c,h,'green',1,5,7); br(c,c.blob([(9,23),(24,15),(40,13),(54,17),(55,21),(40,18),(24,21),(12,27)]),'green',1,4,3); p=c.blob([(17,18),(8,12),(2,0),(12,2),(20,9),(22,15)]); br(c,p,'biale',2,6,4); c.put(c.line((4,3),(18,16)),'fur',3)
    br(c,c.blob([(16,63),(25,59),(34,64),(43,59),(50,63),(44,70),(34,73),(22,70)]),'biale',2,6,3); 
    n=c.line((62,50),(46,76),w=4); br(c,n,'wood',1,5,2); br(c,c.poly([(58,48),(64,51),(66,42),(61,40)]),'wood',2,5,3); [br(c,c.ell(x,y,1.4,1.4),'gold') for x,y in ((57,46),(59,42))]; c.put(c.line((61,52),(47,75)),'biale',5); return c
def lowczyni():
    c=Cv(); tlo(c,disc='green',hi=2); 
    for x,y in ((8,20),(4,34),(58,20),(61,36)): drzewko(c,x,y+16,18)
    P=c.line((6,30),(2,48),(6,66),w=2); ramiona(c,'green',29,60,1,5); kaptur(c,'green',hi=5); szyja(c,'sniada'); glowa(c,'sniada',True,oko_='gold',brew='wlos'); wlosy(c,'wlos'); c.put(c.line((28,37),(32,39)),'red',4); c.put(c.line((28,39),(32,41)),'red',4); kaptur(c,'green',False,hi=5); br(c,c.blob([(23,46),(27,52),(27,62),(24,74),(20,66),(21,56)]),'wlos',1,5,3); [c.put(c.line((21,y),(27,y+2)),'gold',4) for y in (58,68)]
    br(c,c.blob([(14,62),(28,61),(35,65),(45,61),(51,64),(43,70),(34,72),(24,70)]),'fur',1,5,4); br(c,c.ell(36,68,2.6,2.6),'gold'); 
    for x,k in ((54,'red'),(58,'biale'),(62,'red')): c.put(c.rect(x,54,x,70),'wood',4); br(c,c.poly([(x-2,45),(x+2,45),(x+1,55),(x-1,55)]),k,2,5,2)
    return c
def barbarzynca():
    c=Cv(); tlo(c,disc='fire',hi=1); dlugie(c,'gold'); m=ramiona(c,'skora',31,58,1,5); c.put(c.line((34,72),(34,80)),'skora',1); c.put(c.line((14,74),(28,80)),'skora',2); szyja(c,'skora',4); glowa(c,oko_='blue',brew='gold',szer=1,zly=True); ucho(c,'skora'); 
    wlosy(c,'gold','geste'); broda(c,'gold',8,1); [c.put(c.line(a,b,w=2)&(c.r=='skora'),'blue',3) for a,b in (((29,35),(33,41)),((42,35),(44,40)))]; c.put(c.line((25,22),(33,18.5),(45,21),w=2),'red',4)
    for cx in (8,57): b=c.blob([(cx-12,78),(cx-9,66),(cx,60),(cx+9,65),(cx+11,78)]); br(c,b,'fur',1,5,7); r=np.random.RandomState(cx); [c.put(c.line((x,y),(x-1,y+3))&b,'fur',5 if i%2 else 1) for i,(x,y) in enumerate(zip(r.randint(cx-10,cx+10,24),r.randint(61,78,24)))]
    for i,x in enumerate(range(20,48,5)): y=64+4*np.sin((x-20)/27*np.pi); br(c,c.poly([(x-1.4,y),(x+1.4,y),(x,y+6)]),'bone',3,6,2)
    return c
def druid():
    c=Cv(); tlo(c,disc='green',hi=3); 
    for sg,ox in ((-1,22),(1,42)):
        for q in ([(ox,18),(ox+sg*6,8),(ox+sg*5,-2)],[(ox+sg*5,10),(ox+sg*14,5),(ox+sg*17,-2)],[(ox+sg*10,7),(ox+sg*17,10)]): m=c.line(*q,w=3); br(c,m,'wood',2,6,2)
    ramiona(c,'fur',29,61); szyja(c,'sniada'); glowa(c,'sniada',oko_='glow',brew='fur',stary=True); ucho(c,'sniada'); wlosy(c,'fur','geste'); broda(c,'fur',20,1)
    r=np.random.RandomState(2)
    for x,y in [(18+i*3.1,20-7*np.sin(i/9*np.pi)) for i in range(10)]+[(14,62),(20,66),(27,69),(42,68),(48,65),(53,62)]: l=c.poly([(x-3,y),(x,y-3),(x+3,y),(x,y+2.6)]); br(c,l,'green',2,6,2); 
    for x,y in ((26,13),(38,12),(46,18)): br(c,c.ell(x,y,1.5,1.5),'red',3,6,1)
    c.dots('gold',5,(32,60),(36,64)); return c
def kupiec():
    c=Cv(); tlo(c,disc='gold',hi=2); ramiona(c,'red',31,61,1,5); szyja(c,'sniada',3); glowa(c,'sniada',oko_='wood',brew='wlos',szer=3,nos=1); ucho(c,'sniada'); br(c,c.blob([(22,38),(28,45),(34,48),(43,46),(46,42),(46,50),(39,56),(31,56),(24,50)]),'wlos',1,4,5); c.put(c.line((34,48),(41,47.6)),'red',3); w=c.line((29,45),(35,43),(40,43),(46,45),w=2); br(c,w,'wlos',2,5,2)
    for i,p in enumerate(([(15,26),(20,12),(34,6),(47,12),(50,24),(34,18)],[(14,24),(28,12),(48,14),(51,22),(40,18),(26,22)],[(16,16),(30,3),(44,6),(46,14),(32,10)])): br(c,c.blob(p),'blue',2-(i==1),6-(i==0),6)
    br(c,c.ell(40,13,3,3.4),'red',2,6,3); br(c,c.poly([(39,9),(41,9),(43,-1),(38,0)]),'biale',3,6,2); c.put(c.line((23,38),(22,41)),'gold',6); br(c,c.ell(22,42,1.8,1.8),'gold')
    br(c,c.blob([(12,64),(24,60),(34,66),(46,60),(54,64),(46,73),(34,77),(20,73)]),'fur',2,6,5); br(c,c.ell(36,72,3.4,3.4),'gold'); 
    for x,y in ((52,72),(56,68),(59,74)): e=c.ell(x,y,4,4); br(c,e,'gold',2,6,3); c.dots('gold',1,(x,y),(x,y-1),(x,y+1))
    return c
def karczmarz():
    c=Cv(); tlo(c,disc='wood',hi=2); ramiona(c,'biale',31,61,1,5); szyja(c,'skora',4); glowa(c,oko_='wood',brew='red',szer=3,nos=1); f=c.blob([(21,28),(23,17),(31,11),(41,13),(47,22),(46,27),(34,25)]); c.round(f,'skora',3,6,9,out=None); c.put(c.line((26,27),(31,25.6),(35,27.6),w=2),'red',2); c.put(c.line((39,27.6),(43,25.6),(46,27),w=2),'red',2); ucho(c,'skora'); br(c,c.blob([(19,26),(23,25),(24,30),(20,32)]),'red',2,5,2)
    br(c,c.blob([(24,50),(27,44),(34,41.5),(39,41.5),(45,43),(49,50),(44,48),(39,46),(33,47),(28,49)]),'red',2,6,4); c.dots('skora',4,(29,38),(30,39)); 
    ap=c.poly([(20,68),(46,68),(50,84),(16,84)]); br(c,ap,'wood',2,5,8); c.put(c.line((20,68),(24,60)),'wood',3); c.put(c.line((46,68),(44,60)),'wood',3)
    m=c.rect(48,58,58,74); h=c.ell(60,66,4,5)&~c.ell(60,66,2,3); br(c,h,'steel',2,5,2); br(c,m,'steel',2,6,4); br(c,c.blob([(46,58),(49,53),(54,52),(59,55),(60,60),(52,61)]),'biale',3,6,4); return c
def korona(c,q=0):
    k=c.poly([(20,22),(17,6),(24,13),(28,3),(34,11),(40,2),(43,11),(49,6),(47,21),(34,17)]); br(c,k,'gold',1,6,5); br(c,c.blob([(19,24),(33,17),(48,20),(48,24),(34,21),(20,28)]),'gold',2,6,2)
    for x,y,r in ((24,22,'red'),(34,19,'blue'),(43,20,'red')): br(c,c.ell(x,y,1.5,1.5),r,3,6,1)
    for x,y in ((17,5),(28,2),(40,1),(49,5)): br(c,c.ell(x,y+1,1.6,1.6),'red',3,6,1)
def gronostaj(c):
    m=c.blob([(6,72),(16,62),(26,59),(34,64),(43,59),(52,62),(60,70),(52,76),(42,72),(34,78),(24,73),(12,79)]); br(c,m,'biale',3,6,6)
    for x,y in ((14,69),(22,65),(20,72),(29,68),(40,67),(47,66),(49,72),(55,71),(34,72)): c.dots('ink',1,(x,y),(x,y+1)); 
def krol():
    c=Cv(); tlo(c,disc='red',hi=2); ramiona(c,'red',31,61,1,5); szyja(c,'skora'); glowa(c,oko_='blue',brew='fur',stary=True); ucho(c,'skora'); wlosy(c,'fur','geste'); gronostaj(c); broda(c,'fur',12); korona(c); br(c,c.ell(34,76,3.4,3.4),'gold'); return c
def krolowa():
    c=Cv(); tlo(c,disc='blue',hi=2); dlugie(c,'wlos'); ramiona(c,'blue',28,62,1,5); szyja(c,'ciemna'); glowa(c,'ciemna',True,oko_='gold',brew='wlos'); wlosy(c,'wlos','przod'); bok(c,'wlos'); korona(c)
    for i in range(9): t=i/8; x=24+t*20; y=61+8*np.sin(t*np.pi); br(c,c.ell(x,y,1.5,1.5),'gold',3,6,1)
    br(c,c.ell(34,73,2.6,3.4),'red',2,6,3); c.put(c.line((25,43),(25,46)),'gold',5); c.dots('blue',5,(25,47)); return c
def straznik():
    c=Cv(); tlo(c,disc='steel',hi=2); s=c.rect(56,8,58,80); br(c,s,'wood',1,5,2); br(c,c.poly([(57,-6),(62,8),(59,14),(55,14),(52,8)]),'steel',1,6,4); ramiona(c,'steel',28,60,1,4); t=ramiona(c,'blue',22,64,1,4); szyja(c,'skora',2); glowa(c,oko_='blue',brew='fur'); c.put(c.line((32,45),(36,43.5),(40,43.5),(44,45),w=2),'fur',2)
    k=c.blob([(23,64),(17,50),(17,28),(25,18),(45,18),(49,30),(49,48),(48,58),(42,66),(32,68)])&~c.blob([(26,28),(28,23),(45,22),(46,30),(46,40),(43,47),(38,51),(32,49),(27,42)]); c.round(k,'steel',1,4,5); c.add(k&((c.x+c.y)%2==0),1); 
    h=c.blob([(17,24),(20,12),(31,5),(43,8),(49,18),(48,23),(33,21)]); br(c,h,'steel',1,6,9); br(c,c.blob([(9,28),(20,21),(34,19),(48,20),(58,25),(48,25),(34,24),(20,27)]),'steel',2,6,3); c.put(c.line((32,6),(36,19)),'steel',6); br(c,c.blob([(29,70),(34,68),(39,70),(38,78),(34,81),(30,78)]),'gold',1,6,4); return c
def krasnolud():
    c=Cv(); tlo(c,disc='fire',hi=1); ramiona(c,'wood',32,60,1,5); glowa(c,oko_='blue',brew='red',szer=3,nos=2); ucho(c,'skora'); broda(c,'red',26,5); c.put(c.line((26,28),(31,26.5),(35,28.6),w=3),'red',3); c.put(c.line((39,28.6),(43,26.5),(47,28),w=3),'red',3)
    for x in (27,40): br(c,c.rect(x-2,64,x+2,67),'gold',2,6,2)
    h=c.blob([(17,26),(17,14),(27,5),(40,6),(50,15),(50,25),(34,20)]); br(c,h,'steel',1,6,9); br(c,c.blob([(15,29),(24,22),(35,19),(51,22),(51,27),(35,24),(25,27),(17,33)]),'gold',1,6,3)
    for sg,x in ((-1,16),(1,51)): br(c,c.blob([(x,18),(x+sg*8,14),(x+sg*11,2),(x+sg*14,12),(x+sg*10,22),(x,25)]),'bone',2,6,5)
    br(c,c.ell(37,21,2.4,2.4),'blue',2,6,2); return c
def elf():
    c=Cv(); tlo(c,disc='glow',hi=2); dlugie(c,'biale'); ramiona(c,'green',26,62,1,5); szyja(c,'skora'); glowa(c,k=True,oko_='glow',brew='fur',usta=False); c.put(c.line((34,45),(39,44.6),(41,45)),'skora',0); c.put(c.line((35,47),(39,47)),'skora',2); m=wlosy(c,'biale','przod'); bok(c,'biale'); ucho(c,'skora',True); c.put(c.line((23,24),(33,19.6),(45,22)),'gold',5); l=c.poly([(39,16),(41,20),(39,24),(37,20)]); br(c,l,'green',3,6,2); br(c,c.blob([(17,62),(27,60),(34,66),(43,60),(49,62),(43,70),(34,74),(25,70)]),'gold',1,5,3); br(c,c.poly([(34,68),(37,72),(34,78),(31,72)]),'green',2,6,3); return c
def niziolek():
    c=Cv(); tlo(c,disc='green',hi=3); ramiona(c,'gold',25,64,1,5); szyja(c,'skora'); glowa(c,oko_='wood',brew='fur',szer=2,nos=1); ucho(c,'skora',False); c.put(c.line((32,45),(37,46.6),(42,44)),'skora',0); c.dots('red',5,(29,40),(30,40),(43,40)); 
    for x,y,r in ((20,30,5),(18,22,6),(23,14,6),(31,9,6.5),(39,10,6),(45,16,5),(33,16,5),(27,20,5),(40,18,4),(46,22,3)): br(c,c.ell(x,y,r,r),'fur',1,5,5); c.put(c.ell(x,y,r*.5,r*.5)&~c.ell(x+.5,y+.5,r*.35,r*.35),'fur',2)
    br(c,c.blob([(20,64),(27,60),(34,65),(42,60),(47,64),(41,68),(34,71),(26,68)]),'biale',3,6,3); [br(c,c.ell(34,y,1.6,1.6),'red',3,6,1) for y in (74,79)]; br(c,c.line((44,48),(56,52),w=2),'wood',2,5,2); br(c,c.blob([(54,46),(60,46),(60,55),(55,55)]),'wood',1,5,3); c.tone(c.ell(57,40,3,3)|c.ell(54,33,4,3)|c.ell(58,26,3,2.4),'steel',np.full((80,64),.3),2,4,.8); return c
def staruszka():
    c=Cv(); tlo(c,disc='moon',hi=2); ramiona(c,'cloak',27,62,1,4); kaptur(c,'red',hi=4); szyja(c,'skora'); glowa(c,k=True,oko_='steel',brew='biale',stary=True,nos=2,usta=False); c.put(c.line((34,46),(38,45),(41,46)),'skora',0); c.dots('skora',1,(41,49),(34,42),(30,44)); wlosy(c,'biale'); kaptur(c,'red',False,hi=4)
    for x,y in ((16,24),(13,36),(15,48),(24,11),(35,8)): c.put(c.line((x-1,y),(x+1,y)),'gold',5); c.put(c.line((x,y-1),(x,y+1)),'gold',5)
    br(c,c.blob([(14,62),(26,60),(34,64),(44,60),(50,63),(43,71),(34,74),(22,71)]),'fur',1,5,4); return c
def nieznajomy():
    c=Cv(); tlo(c,disc='moon',hi=3,dx=36,dy=28,r=24); ramiona(c,'fur',30,60,1,4); kaptur(c,'fur',hi=4); fr=c.r=='ink'; m=c.blob([(27,40),(33,42),(41,41),(45,38),(44,46),(39,53),(33,53),(28,48)]); c.round(m&fr,'sniada',1,3,8,out=None); c.put(c.line((33,46),(38,45.6),(41,46)),'sniada',0); c.dots('sniada',4,(39,41),(40,41)); c.dots('biale',5,(31,33),(41,33)); 
    b=c.blob([(12,62),(24,59),(34,65),(45,59),(53,63),(45,71),(33,75),(20,71)]); br(c,b,'wood',1,5,5); br(c,c.ell(37,70,3,3),'steel',2,6,3); s=c.rect(57,20,59,82); br(c,s,'wood',1,5,2); br(c,c.ell(58,18,3.4,3.4),'wood',2,5,3); return c
def ork():
    c=Cv(); tlo(c,disc='red',hi=2); ramiona(c,'wood',32,58,1,4); szyja(c,'green',5); glowa(c,'green',oko_='red',brew='ink',szer=4,zly=True,usta=False,nos=2); c.v[c.r=='green']=np.clip(c.v[c.r=='green'],1,5); ucho(c,'green',True); 
    j=c.blob([(23,42),(30,43),(38,43),(47,41),(48,48),(43,55),(32,56),(25,51)]); c.round(j,'green',2,5,8,out=1); c.put(c.line((28,47),(37,46),(46,46),w=2),'ink',0)
    for x in (31,43): br(c,c.poly([(x-1.8,48),(x+1.8,48),(x+.4,39)]),'bone',3,6,2)
    for x in (35,38): c.dots('bone',5,(x,46))
    t=c.blob([(26,16),(28,4),(35,-2),(40,4),(41,14),(34,17)]); br(c,t,'wlos',1,5,5); br(c,c.rect(29,13,40,16),'gold',2,5,2); c.put(c.line((25,36),(29,42)),'red',4); br(c,c.ell(13,28,2,2)&~c.ell(13,28,.9,.9),'gold')
    for cx in (8,57): 
        br(c,c.blob([(cx-10,80),(cx-8,66),(cx,60),(cx+8,66),(cx+10,80)]),'steel',1,5,6); [br(c,c.poly([(x-2,y),(x+2,y),(x+(1 if cx>30 else -1)*2,y-8)]),'bone',2,6,2) for x,y in ((cx-4,65),(cx+4,65))]
    return c
def goblin():
    c=Cv(); tlo(c,disc='wood',hi=2); ramiona(c,'fur',23,64,1,4); szyja(c,'green'); 
    for p in ([(2,22),(14,24),(24,30),(25,42),(14,36)],[(64,20),(54,23),(45,29),(46,38),(55,33)]): e=c.blob(p); c.round(e,'green',2,5,5,out=0); c.put(nd.binary_erosion(e,iterations=2),'red',2)
    f=c.blob([(23,26),(28,17),(37,15),(46,20),(48,30),(45,40),(41,50),(36,54),(30,50),(24,40)]); c.round(f,'green',2,6,11); c.put(c.line((26,26),(31,28),(35,31),w=2),'green',1); c.put(c.line((40,31),(44,27),(47,26),w=2),'green',1)
    for x in (31,43): e=c.ell(x,33,3.6,3); c.put(nd.binary_dilation(e),'green',0); c.put(e,'fire',5); c.put(c.rect(x+1,31,x+1,35),'ink',0)
    n=c.blob([(37,31),(40,36),(47,42),(44,45),(37,42)]); c.round(n,'green',3,6,4,out=1); c.put(c.line((29,45),(35,49),(43,47),w=2),'ink',0); [c.dots('bone',5,(x,46),(x,47)) for x in (32,36,40)]
    br(c,c.blob([(21,25),(24,14),(33,8),(43,10),(49,20),(48,24),(36,18)]),'wood',1,5,7); [c.put(c.line((x,y),(x+2,y+3)),'gold',4) for x,y in ((26,16),(33,12),(41,13))]; br(c,c.blob([(20,64),(30,61),(38,65),(46,62),(48,68),(36,73),(22,69)]),'red',1,5,4); return c
def szkielet():
    c=Cv(); tlo(c,disc='steel',hi=2); ramiona(c,'cloak',26,64,0,3); 
    for y in (54,59,64): br(c,c.blob([(29,y),(36,y),(37,y+3),(28,y+3)]),'bone',2,5,2)
    for y in (70,76): br(c,c.line((14,y+4),(22,y-1),(33,y+1),(44,y-1),(52,y+4),w=3),'bone',1,5,2)
    s=c.blob([(17,30),(19,17),(29,9),(40,11),(47,20),(47,31),(45,36),(43,41),(42,45),(33,45),(29,41),(22,40)]); br(c,s,'bone',1,6,12); c.put(c.blob([(29,28),(34,27),(37,30),(36,35),(31,36),(28,33)]),'ink',0); c.put(c.blob([(41,28),(45,28),(46,32),(44,35),(41,34)]),'ink',0); c.dots('fire',5,(33,32),(43,32)); c.dots('fire',3,(32,32),(33,33),(44,32),(43,33)); c.put(c.poly([(39,35),(37,40),(41,40)]),'ink',0)
    j=c.blob([(25,41),(31,46),(42,46),(42,51),(37,55),(30,53),(25,48)]); br(c,j,'bone',1,5,5); c.put(c.rect(32,43,42,48),'ink',0); [c.put(c.rect(x,43,x,45),'bone',5) for x in range(32,43,2)]; [c.put(c.rect(x,47,x,48),'bone',4) for x in range(33,42,2)]; 
    h=c.blob([(13,34),(14,18),(20,8),(32,3),(44,7),(50,17),(50,26),(34,24),(24,27),(20,40),(15,42)]); br(c,h,'steel',1,5,9); c.add(h&(c.bay>.25),-1); br(c,c.blob([(14,30),(24,24),(35,21),(51,23),(51,27),(35,26),(25,29),(15,35)]),'wood',2,6,3); [c.dots('steel',6,(x,y)) for x,y in ((20,28),(28,25),(36,24),(45,25))]; c.put(c.line((25,8),(28,14),(26,19)),'ink',0); c.put(c.line((28,14),(33,16)),'ink',0); rekojesc(c,9,46,'steel'); return c
def wampir():
    c=Cv(); tlo(c,disc='moon',hi=4,dx=36,dy=28,r=25); k=c.blob([(2,80),(6,56),(12,34),(20,46),(26,60),(42,60),(48,46),(56,34),(60,56),(64,80)]); br(c,k,'cloak',1,4,8); c.put(nd.binary_erosion(k,iterations=3)&(c.y<66),'red',2); ramiona(c,'cloak',24,63,0,3); szyja(c,'biale'); glowa(c,'biale',oko_='red',brew='ink',zly=True,usta=False); ucho(c,'biale',True); c.put(c.line((33,45),(41,45)),'red',1); c.put(c.line((34,46),(40,46)),'red',3); [c.dots('biale',6,(x,46),(x,47)) for x in (35,39)]; c.dots('red',4,(35,48),(35,49))
    m=c.blob([(22,34),(18,22),(22,10),(32,5),(43,8),(47,17),(45,22),(41,16),(36,21),(31,17),(27,24),(26,33)]); c.round(m,'wlos',0,4,7); c.put(c.line((24,24),(28,14),(36,9)),'wlos',5); br(c,c.blob([(28,60),(34,63),(41,60),(40,68),(35,72),(29,68)]),'biale',3,6,3); br(c,c.ell(35,65,2.4,2.8),'red',2,6,2); return c
def demon():
    c=Cv(); tlo(c,disc='fire',hi=2); ramiona(c,'red',32,58,0,3); szyja(c,'red',4); glowa(c,'red',oko_='fire',brew='ink',szer=2,zly=True,usta=False,nos=1); ucho(c,'red',True); 
    for p in ([(22,20),(14,14),(8,4),(12,-3),(16,6),(26,11),(30,16)],[(42,15),(50,11),(57,2),(56,-4),(62,4),(58,15),(46,22)]): h=c.blob(p); br(c,h,'bone',0,4,5); [c.put(c.line((x,y),(x+2,y+4))&h,'bone',0) for x,y in ((11,3),(15,8),(20,11),(52,9),(57,5))]
    for x in (30,42): c.put(c.ell(x,32,2.6,1.6),'fire',4); c.dots('fire',6,(x,32),(x+1,32))
    c.put(c.blob([(29,45),(36,44),(44,44),(41,49),(34,50)]),'ink',0); [c.put(c.poly([(x-1,45),(x+1,45),(x,48)]),'bone',5) for x in (32,36,40)]; c.put(c.poly([(35,51),(40,51),(38,59)]),'ink',1); 
    for x,y in ((12,72),(20,78),(50,72),(44,78),(33,70)): c.put(c.line((x,y),(x+3,y+3),(x+1,y+6)),'fire',4)
    for x,y in ((6,30),(10,46),(58,36),(54,50),(61,24)): c.dots('fire',5,(x,y)); c.dots('fire',3,(x,y+1))
    return c
def wilk():
    c=Cv(); tlo(c,disc='moon',hi=5,dx=26,dy=26,r=22); b=c.blob([(-4,84),(0,60),(8,42),(16,28),(28,24),(38,40),(40,58),(48,84)]); br(c,b,'steel',0,3,14); r=np.random.RandomState(6)
    for x,y in zip(r.randint(2,40,70),r.randint(36,80,70)): c.put(c.line((x,y),(x-2,y+4))&b,'steel',int(r.randint(1,5)))
    for p in ([(18,30),(16,8),(28,20),(30,28)],[(30,24),(34,7),(41,22),(40,28)]): e=c.poly(p); br(c,e,'steel',1,4,4); c.put(nd.binary_erosion(e,iterations=2),'red',2)
    h=c.blob([(16,34),(24,22),(36,20),(43,27),(50,33),(60,37),(62,42),(58,45),(46,47),(40,52),(28,54),(18,46)]); br(c,h,'steel',1,5,9); c.put(c.blob([(40,42),(52,40),(60,42),(57,45),(46,47),(38,52),(30,53),(32,46)]),'biale',4); br(c,c.blob([(57,35),(62,36),(63,40),(59,40)]),'ink',1,4,2)
    j=c.blob([(38,51),(46,49),(56,49),(54,53),(44,57),(34,56)]); br(c,j,'steel',1,4,4); c.put(c.line((42,48.5),(58,46.5),w=2),'ink',0); [c.put(c.poly([(x-1,46),(x+1,46),(x,50)]),'bone',6) for x in (47,51,55,58)]
    c.put(c.poly([(34,32),(42,34),(38,37),(34,35)]),'ink',0); c.dots('fire',5,(37,34),(38,34),(38,35),(39,35)); c.put(c.line((30,28),(38,31),(43,34)),'steel',0); return c
def smok():
    c=Cv(); tlo(c,disc='fire',hi=2); n=c.blob([(-4,84),(0,64),(10,48),(12,32),(24,26),(34,38),(32,54),(34,68),(42,84)]); br(c,n,'red',1,4,12); v=(((c.x*1.0).astype(int)+(c.y//3)%2*2)%4==0)|(c.y%3==0); c.add(n&v,-1)
    b=c.blob([(30,42),(34,52),(34,66),(42,84),(28,84),(24,66),(26,52)]); c.round(b,'gold',1,5,6); c.add(b&(c.y%4==0),-2)
    for p in ([(12,34),(4,22),(-2,8),(10,14),(20,26)],[(22,26),(20,10),(14,-3),(28,6),(32,22)]): h=c.blob(p); br(c,h,'bone',1,5,5)
    for x,y in ((6,44),(2,54),(-1,66)): br(c,c.poly([(x,y),(x+8,y-3),(x+7,y+6)]),'gold',2,5,3)
    h=c.blob([(12,36),(18,26),(30,21),(40,25),(50,27),(60,32),(62,39),(56,42),(44,43),(34,48),(20,48)]); br(c,h,'red',1,6,10); j=c.blob([(26,49),(36,49),(46,49),(57,48),(56,53),(44,57),(30,57)]); br(c,j,'red',1,4,4); c.put(c.poly([(36,47),(46,43),(58,42),(57,48),(44,50)]),'ink',0)
    [c.put(c.poly([(x-1.2,42),(x+1.2,42),(x,46)]),'bone',6) for x in (42,47,52,57)]; [c.put(c.poly([(x-1,50),(x+1,50),(x,47)]),'bone',5) for x in (45,50,55)]
    c.put(c.poly([(30,30),(40,32),(37,36),(31,35)]),'ink',0); c.put(c.ell(35,33,2.4,1.8),'fire',5); c.put(c.rect(35,31,35,34),'ink',0); c.put(c.line((26,26),(36,29),(43,32),w=2),'red',1); c.dots('ink',0,(57,35),(58,35),(56,36)); c.tone(c.ell(60,29,3,2)|c.ell(58,23,3.4,2.4)|c.ell(61,17,2.4,2),'steel',np.full((80,64),.4),1,4,.8); c.put((c.x>48)&(c.x<64)&(abs(c.y-46)<(c.x-48)*.18)&(c.bay>-.2),'fire',4); return c
def duch():
    c=Cv(); tlo(c,disc='blue',hi=2); m=c.blob([(8,80),(12,60),(14,40),(18,20),(28,9),(38,9),(46,18),(49,34),(50,50),(56,66),(58,80),(48,72),(42,80),(34,72),(26,80),(18,72)]); d=(c.y-10)/72; b=Cv(); b.round(m,'steel',2,6,13); k=m&(c.bay*.9+.62>d); c.r[k]='steel'; c.v[k]=b.v[k]; c.put(nd.binary_dilation(m)&~m&(c.bay>0),'blue',4)
    for q in ([(20,30),(17,50),(19,66)],[(26,56),(25,72)],[(42,54),(45,70)]): c.put(c.line(*q)&k,'steel',2)
    c.put(c.blob([(26,27),(31,26),(34,30),(32,36),(28,37),(25,32)]),'ink',0); c.put(c.blob([(39,27),(43,27),(45,31),(43,36),(40,35),(38,31)]),'ink',0); c.dots('blue',6,(30,32),(42,32)); c.dots('blue',4,(30,33),(29,32),(42,33),(43,32)); c.put(c.blob([(33,41),(39,41),(41,47),(37,54),(33,50)]),'ink',0)
    for x,y in ((6,24),(10,50),(57,22),(60,44),(54,56)): c.dots('blue',5,(x,y),(x,y-1))
    return c
def pajak():
    c=Cv(); tlo(c,disc='steel',hi=1); 
    for t in np.linspace(0,np.pi*2,13)[:-1]: c.put(c.line((32,10),(32+70*np.cos(t),10+70*np.sin(t))),'steel',2)
    for r in (14,24,35,47,60): P=[(32+r*np.cos(t),10+r*np.sin(t)) for t in np.linspace(0,np.pi*2,13)]; c.put(c.line(*P),'steel',2)
    for sg in (-1,1):
        for i,(kx,ky,ex,ey) in enumerate(((16,26,24,8),(24,34,30,28),(25,50,31,64),(16,60,20,78))): m=c.line((32,46),(32+sg*kx,ky),(32+sg*ex,ey),w=4 if i<3 else 3); br(c,m,'cloak',1,5,2)
    br(c,c.ell(32,32,14,14),'cloak',1,5,12); br(c,c.poly([(28,24),(36,24),(32,31),(36,38),(28,38),(32,31)]),'red',3,5,2); br(c,c.ell(32,52,9.5,9),'cloak',1,5,8)
    for x,y in ((28,53),(36,53),(25,50),(39,50),(30,49),(34,49)): c.put(c.ell(x,y,1.4,1.4),'red',5)
    [br(c,c.blob([(32+s*2,59),(32+s*5,60),(32+s*4,67),(32+s*2,65)]),'bone',2,5,2) for s in (-1,1)]; return c
L_=dict(wojownik=wojownik,rycerka=rycerka,straznik=straznik,barbarzynca=barbarzynca,lowczyni=lowczyni,lotrzyk=lotrzyk,mag=mag,czarodziejka=czarodziejka,kaplanka=kaplanka,druid=druid,bard=bard,kupiec=kupiec,karczmarz=karczmarz,krol=krol,krolowa=krolowa,elf=elf,krasnolud=krasnolud,niziolek=niziolek,staruszka=staruszka,nieznajomy=nieznajomy,ork=ork,goblin=goblin,szkielet=szkielet,wampir=wampir,duch=duch,demon=demon,wilk=wilk,pajak=pajak,smok=smok)
