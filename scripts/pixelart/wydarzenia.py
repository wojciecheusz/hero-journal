"""Uniwersalne wydarzenia i zadania oraz znaki szkół magii."""
from postacie import *
def niebo(c,ramp='sky',lo=0,hi=4,y1=60): c.tone(np.ones_like(c.r,bool),ramp,np.clip(c.y/y1,0,1),lo,hi,1.0)
def swieca(c,x,y,h=8): m=c.rect(x-1,y-h,x+1,y); cien(c,m,'bone'); c.put(m,'bone',5); c.put(m&(c.x>x),'bone',3); f=c.blob([(x-1.5,y-h-1),(x,y-h-7),(x+1.7,y-h-1)]); c.put(f,'fire',4); c.dots('fire',6,(x,y-h-2),(x,y-h-3))
def bitwa():
    c=Cv(); niebo(c,'red',0,3,56); d=np.hypot(c.x-32,c.y-34); c.put((d<20)&(1-d/20+c.bay*.8>.35),'fire',2); c.put((d<11)&(1-d/11+c.bay*.8>.3),'fire',4)
    g=c.blob([(-4,84),(-4,64),(16,60),(34,63),(50,59),(68,64),(68,84)]); c.put(g,'ink',0); 
    for x,h,k in ((4,24,0),(10,30,1),(16,20,0),(49,22,0),(55,31,2),(61,25,0)): c.put(c.rect(x,62-h,x,64),'ink',0); (k and c.put(c.poly([(x,62-h),(x+(9 if k==1 else -9),65-h),(x,69-h)]),'red' if k==1 else 'blue',4)) if k else c.put(c.poly([(x-1,64-h),(x,58-h),(x+1,64-h)]),'steel',4)
    for x in (3,9,14,20,45,51,57,62): c.put(c.ell(x,59,2.6,3)|c.rect(x-3,62,x+3,70),'ink',0)
    miecz(c,(10,74),(48,12)); miecz(c,(54,74),(16,12)); 
    for t in range(12): r=15 if t%2==0 else 9; an=t*np.pi/6; c.put(c.line((32+4*np.cos(an),38+4*np.sin(an)),(32+r*np.cos(an),38+r*np.sin(an))),'fire',6 if t%2==0 else 5)
    c.put(c.ell(32,38,3,3),'fire',6); return c
def podroz():
    c=Cv(); niebo(c,'sky',1,5,44); s=c.ell(20,34,8,8); c.put(s,'fire',4); c.put(c.ell(19,33,5,5),'fire',5)
    for p,l in (([(-4,84),(-4,40),(10,32),(24,41),(38,30),(54,40),(68,34),(68,84)],1),([(-4,84),(-4,48),(18,44),(40,48),(68,42),(68,84)],2)): m=c.blob(p); c.tone(m,'stone' if l==1 else 'green',np.full((80,64),.35),l-1,4,.9); c.edge(m,'stone' if l==1 else 'green',0)
    for x,y in ((4,52),(10,49),(54,49),(60,47)): drzewko(c,x,y,9)
    m=c.blob([(22,84),(26,70),(38,62),(30,54),(27,48),(30,47),(36,53),(46,61),(38,72),(42,84)]); c.tone(m,'bone',np.full((80,64),.4),2,5,.8); c.edge(m,'wood',1)
    p=c.rect(48,34,51,78); br(c,p,'wood',1,5,3); 
    for y,sg,r in ((36,1,5),(45,-1,5),(54,1,4)): q=c.poly([(50-sg*12,y),(50+sg*8,y),(50+sg*13,y+3.5),(50+sg*8,y+7),(50-sg*12,y+7)]); cien(c,q,'wood'); c.put(q,'wood',r); c.put(q&(c.y>y+5),'wood',r-1); c.put(c.rect(42,y+3,57,y+3)&(c.x%5<4),'wood',1)
    kamien(c,46,78,3); kamien(c,54,78,4); return c
def stol(c,z=0):
    I=Iso(c,32,32); teren(c,32,56,'wood',r=60); a=I.poly((-3,-3,0),(33,-3,0),(33,33,0),(-3,33,0)); 
    for x,y in ((28,1),(1,28),(28,28)): bryla(c,I,x,x+3,y,y+3,0,8,'wood',3,plain=True)
    bryla(c,I,0,31,0,31,8,11,'wood',4,plain=True); t=I.poly((0,0,11),(31,0,11),(31,31,11),(0,31,11)); c.tone(t,'wood',np.clip(1.1-np.hypot(c.x-32,2*(c.y-36))/50,0,1),2,5,.5); c.add(t&((2*c.y-c.x)%12==0),-2); c.edge(t,'wood',0); return Iso(c,32,21)
def narada():
    c=Cv(); I=stol(c); m=I.poly((5,6,0),(27,4,0),(26,27,0),(6,26,0)); cien(c,m,'bone'); c.tone(m,'bone',np.full((80,64),.7),3,6,.6); r=I.poly((5,18,0),(12,16,0),(18,22,0),(18,26.5,0),(6,26,0)); c.put(r&m,'blue',4)
    for x,y in ((12,9),(16,8),(14,12)): X,Y=I.p(x,y); c.put(c.poly([(X-3,Y+1),(X,Y-4),(X+3,Y+1)]),'fur',3); c.dots('biale',6,(int(X),int(Y-3)))
    for i in range(9): X,Y=I.p(16+i,10+i*1.4+np.sin(i)); i%2==0 and c.dots('red',4,(int(X),int(Y)),(int(X)+1,int(Y)))
    X,Y=map(int,I.p(24,22)); c.put(c.line((X-2,Y-1),(X+2,Y+1)),'red',4); c.put(c.line((X+2,Y-1),(X-2,Y+1)),'red',4)
    for (x,y),q in (((8,22),'red'),((20,8),'blue'),((13,17),'gold')): X,Y=I.p(x,y); br(c,c.poly([(X-2,Y),(X+2,Y),(X,Y-7)]),q,2,6,2); br(c,c.ell(X,Y-7,1.6,1.6),q,3,6,1)
    X,Y=map(int,I.p(3,3)); d=np.hypot(c.x-X,c.y-Y+10); c.put((d<14)&(1-d/14+c.bay*.8>.5)&(c.r!='bone'),'fire',1); swieca(c,X,Y+1,9); X,Y=map(int,I.p(28.5,3)); swieca(c,X,Y,6); miecz(c,I.p(3,31,1),I.p(29,29.5,1),'gold'); return c
def uczta():
    c=Cv(); I=stol(c); 
    def tal(x,y,r=6): X,Y=I.p(x,y); e=c.ell(X,Y,r,r/2); br(c,e,'steel',2,6,3); c.put(c.ell(X,Y,r-2,r/2-1),'steel',5); return X,Y
    X,Y=tal(15,15,13); b=c.blob([(X-10,Y-1),(X-8,Y-8),(X-1,Y-11),(X+7,Y-8),(X+9,Y-2),(X+1,Y+2)]); br(c,b,'wood',2,6,8); [ (br(c,c.line((X+s*6,Y-4),(X+s*13,Y-7),w=3),'wood',2,6,2), br(c,c.ell(X+s*14,Y-8,2,2),'bone',3,6,2)) for s in (-1,1)]; [br(c,c.ell(X+dx,Y+dy,1.8,1.6),r,3,6,2) for dx,dy,r in ((-9,2,'green'),(-5,4,'red'),(0,4.5,'green'),(6,4,'red'),(10,2,'green'))]
    X,Y=tal(5,26,6); br(c,c.blob([(X-5,Y),(X-4,Y-4),(X+1,Y-6),(X+5,Y-3),(X+4,Y+1)]),'gold',1,5,4); X,Y=tal(26,5,6); [br(c,c.ell(X+dx,Y+dy,2.2,2.2),r,2,6,2) for dx,dy,r in ((-3,-1,'red'),(3,-1,'green'),(0,-3,'red'))]
    for x,y in ((26,22),(20,29),(4,10)): X,Y=map(int,I.p(x,y)); m=c.rect(X-3,Y-8,X+2,Y); h=c.rect(X+4,Y-6,X+5,Y-2); cien(c,h,'wood'); c.put(h,'wood',3); br(c,m,'wood',1,5,3); c.put(c.rect(X-3,Y-6,X+2,Y-6),'steel',4); c.put(c.ell(X-.5,Y-9,3.6,2),'biale',5); c.put(c.ell(X-1,Y-10,2.4,1.4),'biale',6)
    X,Y=map(int,I.p(5,3)); d=np.hypot(c.x-X,c.y-Y+10); c.put((d<13)&(1-d/13+c.bay*.8>.5)&np.isin(c.r,['wood','sky']),'fire',1); swieca(c,X,Y,9); return c
def sledztwo():
    c=Cv(); teren(c,32,50,'wood',r=66); 
    for i,(x,y) in enumerate(((12,72),(20,66),(20,54),(29,49),(30,37),(40,33),(46,20),(54,17))): r=-1 if i%2 else 1; c.put(c.ell(x,y,2.6,3.8),'wood',0); c.put(c.ell(x-1.4,y+6,1.9,1.9),'wood',0)
    a=c.line((44,60),(58,77),w=6); br(c,a,'wood',1,6,3); o=c.ell(31,44,20,20); cien(c,o,'gold'); c.round(o,'gold',1,6,4); g=c.ell(31,44,16,16); c.put(nd.binary_dilation(g),'gold',0); c.tone(g,'steel',np.clip(1-np.hypot(c.x-25,c.y-38)/30,0,1),2,5,.6); 
    s=c.blob([(27,34),(32,31),(37,35),(37,42),(34,48),(29,48),(26,42)])|c.ell(31,54,4.4,4); c.put(s&g,'wood',1); c.put(s&g&(c.bay>.2),'wood',2); [c.put(c.rect(28,y,35,y)&s,'steel',3) for y in (36,40,44)]; c.put(c.line((19,41),(21,35),(26,31)),'biale',6); c.put(c.line((20,42),(22,37)),'biale',6); [br(c,c.ell(x,y,1.8,1.5),'red',2,5,2) for x,y in ((52,40),(56,46),(50,34))]; return c
def zlecenie():
    c=Cv(); c.tone(np.ones_like(c.r,bool),'wood',np.clip(1-np.hypot(c.x-24,c.y-28)/70,0,1),1,4,.7); c.put(c.x%13==0,'wood',0); r=np.random.RandomState(1); [c.put(c.rect(x,y,x,y+l),'wood',1) for x,y,l in zip(r.randint(0,64,50),r.randint(0,80,50),r.randint(3,10,50))]
    m=c.poly([(10,9),(53,7),(55,40),(53,72),(47,70),(42,73),(33,71),(24,73),(12,72),(11,40)]); c.put(np.roll(np.roll(m,2,0),2,1),'wood',0); cien(c,m,'bone'); c.tone(m,'bone',np.clip(1.1-(c.x+c.y)/150,0,1),3,6,.6); c.put(c.poly([(47,70),(54,64),(53,72)]),'bone',2)
    for x in (15,20,25,30,35,40,45): c.put(c.rect(x,14,x+3,18),'red',2); c.put(c.rect(x+1,15,x+1,17),'bone',5) if x%2 else 0
    f=c.rect(18,23,46,51); c.put(f,'bone',4); c.edge(f,'wood',1); c.put(c.blob([(22,51),(24,45),(32,42),(40,45),(43,51)]),'ink',1); c.put(c.blob([(25,38),(25,30),(32,25),(39,30),(39,38),(36,45),(28,45)]),'ink',1); c.put(c.blob([(28,34),(32,31),(37,34),(36,41),(32,43),(28,40)]),'ink',0); c.dots('red',5,(30,36),(31,36),(34,36),(35,36))
    for y,w in ((55,22),(58,16)): c.put(c.rect(32-w//2,y,32+w//2,y)&(c.x%5<4),'wood',2)
    for x in (24,30): c.put(c.ell(x,65,2.8,2.8),'gold',4); c.dots('gold',6,(x-1,64)); c.edge(c.ell(x,65,2.8,2.8),'gold',1)
    c.put(c.rect(35,63,43,64),'wood',1); c.put(c.rect(35,66,41,67),'wood',1); br(c,c.ell(32,8,2.6,2.6),'steel',2,6,2); return c
def rytual():
    c=Cv(); c.put(np.ones_like(c.r,bool),'ink',0); d=np.hypot(c.x-32,2*(c.y-52)); c.tone(d<62,'stone',np.clip(1-d/62,0,1),0,4,.8); c.add((d<62)&(((c.x+2*c.y)%14<2)|((2*c.y-c.x)%14<2)),-1)
    e=lambda r,w=1.6: (d<r)&(d>r-w*1.6); c.put((d<30)&(1-d/30+c.bay*.8>.6),'glow',1); c.put(e(29),'glow',4); c.put(e(24),'glow',3); P=[(32+26*np.cos(t),52+13*np.sin(t)) for t in np.linspace(-np.pi/2,1.5*np.pi,6)[:-1]]
    for i in range(5): c.put(c.line(P[i],P[(i+2)%5]),'glow',5)
    k=(abs(c.x-32)<9-(52-c.y)*.02)&(c.y<54); c.put(k&(1-abs(c.x-32)/11+c.bay*.9-.5*(1-c.y/54)>.45),'glow',3); c.put(k&(abs(c.x-32)<4)&(c.bay+c.y/80>.2),'glow',5); br(c,c.poly([(32,18),(37,27),(32,38),(27,27)]),'glow',3,6,3); c.put(c.ell(32,27,1.4,3),'biale',6)
    for x,y in P: 
        x,y=int(x),int(y); g=np.hypot(c.x-x,c.y-y+8); c.put((g<9)&(1-g/9+c.bay>.6)&(c.r!='glow'),'fire',1); swieca(c,x,y+1,7)
    for x,y in ((20,30),(44,22),(24,14),(42,38),(18,44)): c.dots('glow',6,(x,y)); c.dots('glow',4,(x,y+1))
    return c
def portal():
    c=Cv(); teren(c,32,66,'stone',r=48); o=c.ell(32,36,19,27); d=np.hypot((c.x-32)/19,(c.y-36)/27); a=np.arctan2((c.y-36)/27,(c.x-32)/19); s=.5+.5*np.sin(3*a+d*11); c.tone(o,'blue',np.clip(s*.7+(1-d)*.6,0,1),1,6,.5); c.put(d<.16,'biale',6); 
    f=(np.hypot((c.x-32)/26,(c.y-36)/34)<1)&~o&(c.y<66)|c.rect(6,50,13,68)|c.rect(51,50,58,68); cien(c,f,'stone'); c.round(f,'stone',1,5,5,out=None); k=np.floor((a+np.pi)/(np.pi/9)); c.put(f&(k!=np.roll(k,1,1))&(c.y<56),'stone',0); 
    for t in np.linspace(np.pi*1.08,np.pi*1.92,7): x,y=int(32+22.6*np.cos(t)),int(36+30.6*np.sin(t)); c.dots('blue',6,(x,y),(x,y-1)); c.dots('blue',4,(x+1,y))
    for i in range(3): J=Iso(c,32,63+i*3); q=c.rect(10-i*3,66+i*4,54+i*3,69+i*4); c.put(q,'stone',2); c.put(q&(c.y==66+i*4),'stone',5); c.edge(q,'stone',0) 
    c.put(c.poly([(22,66),(42,66),(50,79),(14,79)])&(c.bay>.15),'blue',4); [c.dots('blue',6,p) for p in ((8,30),(56,24),(60,44),(4,48),(12,14),(52,10))]; return c
def czaszka():
    c=Cv(); halo(c,40,30,44,0,2,'wood'); t=c.y>=62; c.tone(t,'wood',np.clip(1-abs(c.x-36)/50-(c.y-62)/30,0,1),1,4,.8); c.put(c.y==62,'wood',5)
    s=c.blob([(6,46),(9,34),(20,27),(32,29),(39,39),(38,48),(35,53),(35,58),(24,59),(19,55),(10,55)]); br(c,s,'bone',1,6,12); [c.put(c.blob(p),'ink',0) for p in ([(19,43),(24,41),(28,44),(27,50),(22,51),(18,48)],[(32,43),(36,42),(38,46),(36,50),(33,49)])]; c.put(c.poly([(31,50),(29,55),(33,55)]),'ink',0); [c.put(c.rect(x,56,x,61),'bone',5) for x in range(24,35,2)]; [c.put(c.rect(x,56,x,61),'bone',1) for x in range(25,35,2)]; c.put(c.line((15,30),(18,36),(15,41)),'bone',1)
    m=c.rect(47,38,55,63); br(c,m,'bone',2,6,4); [c.put(c.rect(x,38,x+1,38+h),'bone',6) for x,h in ((47,9),(50,5),(54,12))]; c.put(c.ell(51,65,8,2.6),'gold',3); c.edge(c.ell(51,65,8,2.6),'gold',0); f=c.blob([(48,36),(48,30),(51,20),(54,30),(54,36)]); cien(c,f,'fire'); c.put(f,'fire',4); c.put(c.ell(51,32,1.8,3.4),'fire',6)
    b=c.blob([(6,70),(30,66),(42,71),(18,76)]); br(c,b,'red',1,5,3); c.put(c.line((8,72),(18,77),(42,73)),'bone',5); return c
def kosc():
    c=Cv(); d=np.hypot(c.x-32,c.y-40); C=(32,40); V=[(32+27*np.cos(t),40+29*np.sin(t)) for t in np.linspace(-np.pi/2,1.5*np.pi,7)[:-1]]; T=[(32,24),(47,49),(17,49)]; s=c.poly(V); cien(c,s,'red'); 
    F=[(V[0],V[1],T[0],3),(V[1],V[2],T[1],2),(V[1],T[0],T[1],3),(V[2],V[3],T[1],1),(V[3],T[1],T[2],2),(V[3],V[4],T[2],2),(V[4],V[5],T[2],4),(V[5],T[0],T[2],4),(V[5],V[0],T[0],5),(T[0],T[1],T[2],4)]
    for a,b,e,l in F: c.put(c.poly([a,b,e]),'red',l)
    for a,b,e,l in F: c.put(c.line(a,b,e,a),'gold',5)
    c.edge(s,'red',0); c.art(26,37,["bbb..bbb","..b..b.b","bbb..b.b","b....b.b","bbb..bbb"],{'b':('biale',6)}); blysk(c,12,14); blysk(c,56,62); return c

# ── znaki szkół magii: wspólny srebrny pierścień, barwa i godło szkoły ──
def znak(ramp):
    c=Cv(); s=c.ell(32,40,29,29); br(c,s,'steel',1,6,5); q=c.ell(32,40,23.5,23.5); c.put(nd.binary_dilation(q),'steel',0); c.round(q,ramp,1,4,26,out=None)
    for i in range(8): t=i*np.pi/4; br(c,c.ell(32+26.2*np.cos(t),40+26.2*np.sin(t),1.7,1.7),ramp,3,6,1)
    return c
def odpychanie(): c=znak('blue'); s=c.blob([(20,27),(32,23),(44,27),(44,42),(39,52),(32,58),(25,52),(20,42)]); br(c,s,'biale',2,6,8); i=nd.binary_erosion(s,iterations=3); c.put(i,'blue',3); c.put(i&(c.x<32),'blue',4); blysk(c,32,39); return c
def przywolywanie(): 
    c=znak('gold'); d=np.hypot(c.x-32,c.y-40); a=np.arctan2(c.y-40,c.x-32); m=(d<18)&(np.sin(2*a-d*.42)>.1); cien(c,m,'gold'); c.put(m,'biale',5); c.put(c.ell(32,40,4,4),'biale',6); return c
def wieszczenie(): c=znak('steel'); e=c.blob([(12,40),(21,31),(32,28),(43,31),(52,40),(43,49),(32,52),(21,49)]); br(c,e,'biale',3,6,7); br(c,c.ell(32,40,8.6,8.6),'blue',2,6,6); c.put(c.ell(32,40,3.6,3.6),'ink',0); c.dots('biale',6,(30,37),(29,37),(30,38)); [c.put(c.line((32+r*.55,40-abs(26-abs(r))*.0-14+abs(r)*.12),(32+r*.7,40-19+abs(r)*.18)),'biale',5) for r in (-20,-10,0,10,20)]; return c
def oczarowanie(): c=znak('red'); h=c.blob([(32,33),(38,26),(46,28),(47,37),(40,48),(32,56),(24,48),(17,37),(18,28),(26,26)]); br(c,h,'red',3,6,8); c.put(c.line((22,33),(25,30)),'biale',6); [c.put(c.line(*q),'biale',5) for q in ([(26,40),(32,37),(37,41),(33,45),(30,42)],)]; return c
def wywolywanie(): c=znak('fire'); f=c.blob([(32,59),(22,53),(20,43),(25,34),(27,39),(31,21),(38,31),(39,38),(42,34),(45,45),(41,55)]); cien(c,f,'fire'); c.put(f,'fire',3); c.put(c.blob([(32,57),(26,51),(26,44),(32,33),(38,44),(38,52)]),'fire',5); c.put(c.ell(32,50,3,5),'fire',6); return c
def iluzja(): 
    c=znak('roof'); m=c.blob([(18,29),(25,31),(32,29),(39,31),(46,29),(46,42),(40,53),(32,58),(24,53),(18,42)]); br(c,m,'biale',2,6,8); c.add(m&(c.x>32),-1); [c.put(c.blob(p),'ink',0) for p in ([(21,38),(25,35),(29,38),(25,41)],[(35,38),(39,35),(43,38),(39,41)])]; c.put(c.blob([(25,46),(32,48),(39,46),(36,51),(32,53),(28,51)]),'ink',0); c.dots('roof',5,(24,43),(24,44),(24,46)); return c
def nekromancja(): 
    c=znak('glow'); s=c.blob([(19,38),(21,28),(32,23),(43,28),(45,38),(42,46),(39,48),(39,55),(25,55),(25,48),(22,46)]); br(c,s,'bone',2,6,9); [c.put(c.ell(x,39,3.8,4),'ink',0) for x in (26.5,37.5)]; c.dots('glow',6,(27,39),(38,39)); c.put(c.poly([(32,43),(30,47),(34,47)]),'ink',0); [c.put(c.rect(x,50,x,54),'bone',0) for x in (28,32,36)]; return c
def przemiana(): 
    c=znak('green'); f=c.poly([(22,24),(42,24),(33,40),(42,56),(22,56),(31,40)]); br(c,f,'steel',2,5,5); c.put(c.poly([(27,32),(37,32),(32,39)]),'gold',5); c.put(c.poly([(32,46),(39,55),(25,55)]),'gold',5); c.put(c.rect(32,39,32,48),'gold',6); [br(c,c.rect(19,y,45,y+3),'gold',2,6,2) for y in (22,55)]; return c
def umiejetnosc():
    c=znak('gold'); P=[]
    for i in range(10): r=18 if i%2==0 else 7.6; t=-np.pi/2+i*np.pi/5; P.append((32+r*np.cos(t),41+r*np.sin(t)))
    m=c.poly(P); cien(c,m,'gold'); c.put(m,'biale',5)
    for i in range(10): c.put(c.poly([(32,41),P[i],P[(i+1)%10]]),'biale',5 if i%2 else 3)
    return c
W_=dict(kosc=kosc,bitwa=bitwa,podroz=podroz,narada=narada,uczta=uczta,sledztwo=sledztwo,zlecenie=zlecenie,rytual=rytual,portal=portal,czaszka=czaszka)
Z_=dict(odpychanie=odpychanie,przywolywanie=przywolywanie,wieszczenie=wieszczenie,oczarowanie=oczarowanie,wywolywanie=wywolywanie,iluzja=iluzja,nekromancja=nekromancja,przemiana=przemiana,umiejetnosc=umiejetnosc)
