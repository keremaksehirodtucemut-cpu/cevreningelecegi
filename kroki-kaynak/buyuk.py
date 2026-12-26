import sys,json,random
from isin import *; from esya import *
L,G,D=33.4,16.5,3.9     # boy, en (550 m2), kesit duvar yüksekliği
s=Sahne()
s.kutu(-2.6,0-.3,-.45,L+2.9,G+.6,.45,'#8d97a8',doku=1)
DV='#c9ccd0'; SIYAH='#15181d'; AHSAP='#9a7355'
def camduvar(s,eksen,sabit,a,b,h,adim=1.0,yatay=(0,),z=0,opak=.0,gok='#cfe6f2'):
    n=max(1,round((b-a)/adim))
    for i in range(n+1):
        q=a+(b-a)*i/n
        s.kutu(*((sabit-.05,q-.035,z,.1,.07,h) if eksen=='y' else (q-.035,sabit-.05,z,.07,.1,h)),SIYAH,parlak=.04)
    for zz in yatay: s.kutu(*((sabit-.05,a,z+zz,.1,b-a,.07) if eksen=='y' else (a,sabit-.05,z+zz,b-a,.1,.07)),SIYAH,parlak=.04)
    s.kutu(*((sabit-.01,a,z,.02,b-a,h) if eksen=='y' else (a,sabit-.01,z,b-a,.02,h)),gok,saydam=1-opak,parlak=.08,puruz=.0)
# ── duvarlar ──
KA,KB=13.7,19.7           # iki uzun duvarın ortasındaki açıklık
for a,b in((0,KA),(KB,L)):
    s.kutu(a,-.3,0,b-a,.3,D,DV); s.kutu(a,G,0,b-a,.3,D,DV)
    s.kutu(a,0,0,b-a,.03,.14,'#5b6068'); s.kutu(a,G-.03,0,b-a,.03,.14,'#5b6068')
# sağ orta: Kemal Kurdaş Salonu girişleri
s.kutu(KA,-.3,0,KB-KA,.3,D,AHSAP,doku=2,parlak=.03)
s.kutu(KA,-.05,2.62,KB-KA,.17,.86,'#0a1c45',doku=s.yazi('KEMAL KURDAŞ SALONU',w=1500,h=210,boy=104))
for i in range(3):
    x=KA+.45+i*1.8
    s.kutu(x-.08,0,0,1.66,.06,2.45,'#5a3319',parlak=.03)
    for k in(0,1):
        s.kutu(x+k*.76,.02,0,.74,.09,2.36,'#7d4a26',doku=2,parlak=.05); s.kutu(x+(.66 if k==0 else .8),.11,.9,.04,.05,.5,'#d7dbe0',parlak=.6,puruz=.1)
# sol orta: küçük fuayeye geçiş
s.kutu(KA-.02,G,0,.3,.3,D,AHSAP,doku=2);s.kutu(KB-.28,G,0,.3,.3,D,AHSAP,doku=2)
s.kutu(KA,G-.12,2.62,KB-KA,.42,.86,'#0a1c45',doku=s.yazi('STARTUP ZONE',w=1500,h=210,boy=124,renk='#4ce39a'))
camduvar(s,'x',G+.15,KA+.28,KA+1.6,2.62,.66,(0,1.1,2.55),opak=.12);camduvar(s,'x',G+.15,KB-1.6,KB-.28,2.62,.66,(0,1.1,2.55),opak=.12)
s.kutu(KA-.3,G+.3,-.45,KB-KA+.6,1.3,.45,'#8d97a8',doku=5)
for i in range(4): s.kutu(KA-.3,G+1.6+i*.32,-.6-.0*i,KB-KA+.6,.32,.6-.15*(i+1),'#a89a80',doku=3)
# uzak uç: üç bölmeli cam cephe
for y in(0,5.35,10.75,16.1): s.kutu(L,y,0,.3,.4,D,DV)
for a,b in((.4,5.35),(11.15,16.1)): camduvar(s,'y',L+.12,a,b,D,1.0,(0,1.25,2.5,D-.07),opak=.55)
# uzak uçtaki ikinci kapı: ortada açık geçiş, iki yanında ve üstünde cam
for a,b in((5.75,6.6),(9.9,10.75)): camduvar(s,'y',L+.12,a,b,D,.85,(0,1.25,2.5,D-.07),opak=.55)
camduvar(s,'y',L+.12,6.6,9.9,D-2.9,1.1,(0,D-2.97),z=2.9,opak=.55)
for y in(6.6,9.7): s.kutu(L-.1,y,0,.4,.2,2.75,SIYAH,parlak=.05)
s.kutu(L-.25,6.5,2.65,.6,3.5,.28,SIYAH,parlak=.05)
for y in(6.8,8.95): s.kutu(L+.1,y,0,.03,.75,2.6,'#cfe6f2',saydam=.75,parlak=.1,puruz=0)
s.kutu(L+.3,3,-.45,5,10.5,.45,'#c9ccd0');s.kutu(L-1.7,6.9,0,1.5,2.7,.02,'#23272e')
s.kutu(L,-.3,0,.3,.3,D,DV);s.kutu(L,G,0,.3,.3,D,DV)
# yakın uç: ana giriş (cephe alçak kesildi, kapı tam boy)
for a,b in((0,5.75),(10.75,G)): camduvar(s,'y',-.12,a,b,1.05,1.0,(0,.98),opak=.1)
s.kutu(-.3,-.3,0,.35,.3,D,DV);s.kutu(-.3,G,0,.35,.3,D,DV)
for y in(5.75,10.55): s.kutu(-.35,y,0,.45,.2,2.75,SIYAH,parlak=.05)
s.kutu(-.45,5.75,2.5,.6,5.0,.25,SIYAH,parlak=.05)
for y in(5.95,9.55): s.kutu(-.14,y,0,.03,1.0,2.45,'#cfe6f2',saydam=.8,parlak=.1,puruz=0)
s.kutu(-2.2,6.3,0,1.7,3.9,.025,'#2a2e35');s.kutu(.4,6.3,0,1.3,3.9,.02,'#23272e')
# kolonlar
KX=[1.05,5.1,9.15,13.2,20.2,24.25,28.3,32.35]
for x in KX:
    for y in(2.75,G-2.75): s.sil(x,y,0,.36,2.0,'#c3c6ca');s.sil(x,y,0,.375,.7,AHSAP)
# ── tepedeki ışıklık: kameraya görünmez, yalnızca güneş deseni bırakır ──
s.kutu(-3,-.5,8,L+6,5.7,.2,DV,gorunmez=1);s.kutu(-3,11.3,8,L+6,5.8,.2,DV,gorunmez=1)
for i in range(6): s.kutu(1.5+i*6.1,5,7.6,.9,6.5,.5,DV,gorunmez=1)
for i in range(38): s.kutu(-.5+i*.92,5,8.1,.07,6.5,.07,DV,gorunmez=1)
for i in range(7): s.kutu(-1,5.2+i*1.0,8.1,L+2,.07,.07,DV,gorunmez=1)
# ── stantlar ──
K=Kalabalik(s,7);R=random.Random(4)
MAVI,YESIL,DENIZ,LACI='#2c56a8','#2f7a52','#2b7d86','#22365c'
def stant(x,yon,renk,tur):
    y=Yerel(s,x,0 if yon=='sag' else G,yon);W=3.1
    y.kutu(0,.05,0,W,2.15,.03,{0:'#39414f',1:'#d9dde2',2:'#2f3a52'}[tur])
    if tur==0:   # standart fuar standı: beyaz panel, renkli alınlık
        y.kutu(0,.06,.03,W,.06,2.5,'#eef0f2');y.kutu(0,.06,.03,.05,.95,2.5,'#eef0f2');y.kutu(W-.05,.06,.03,.05,.95,2.5,'#eef0f2');y.kutu(0,1.72,.03,.05,.05,2.2,'#c9ced6');y.kutu(W-.05,1.72,.03,.05,.05,2.2,'#c9ced6')
        y.kutu(0,1.72,2.2,W,.07,.33,renk);y.kutu(.35,.12,.75,W-.7,.02,1.25,renk);y.kutu(.6,.14,1.5,1.0,.01,.12,'#ffffff');y.kutu(.6,.14,1.25,1.5,.01,.06,'#cfd9ea');y.kutu(.6,.14,1.1,1.3,.01,.06,'#cfd9ea')
        y.kutu(.5,1.45,.03,1.5,.5,.95,'#ffffff');y.kutu(.5,1.94,.1,1.5,.02,.8,renk)
    elif tur==1: # özel tasarım: renkli blok, büyük ekran
        y.kutu(0,.06,.03,W,.35,2.9,renk,parlak=.03);y.kutu(.35,.41,1.05,1.75,.05,1.05,'#0b0d12',parlak=.05);y.kutu(.4,.46,1.1,1.65,.01,.95,'#7fc8ff',isik=.75,doku=EKRAN[R.randrange(2)])
        y.kutu(2.35,.41,2.1,.5,.03,.5,'#ffffff');y.kutu(W-.5,.41,.03,.5,1.2,1.1,AHSAP,doku=2)
        y.kutu(.3,1.5,.03,1.3,.5,1.02,'#ffffff',parlak=.04);y.kutu(.28,1.48,1.05,1.34,.54,.05,AHSAP,doku=2)
    else:        # ahşap çerçeveli açık stant
        y.kutu(0,.06,.03,W,.1,2.6,'#f2efe8');[y.kutu(u*.38,.06,2.55,.07,1.5,.1,AHSAP) for u in range(9)];y.kutu(0,1.46,2.5,W,.1,.12,AHSAP)
        for u in(0,W-.1): y.kutu(u,1.46,.03,.1,.1,2.52,AHSAP)
        y.kutu(.3,.16,.95,1.1,.03,1.35,renk);y.kutu(1.65,.16,.95,1.1,.03,1.35,'#dfe7ee');y.kutu(1.8,.19,1.75,.8,.01,.3,renk)
        y.kutu(.9,1.55,.03,1.5,.5,.95,renk,parlak=.03);y.kutu(.88,1.53,.98,1.54,.54,.05,'#ffffff')
    a,b=y.nokta(2.35,.95);K(a,b,.03,yon=1)
    if tur!=1:a,b=y.nokta(1.1,.95);K(a,b,.03,yon=1)
    a,b=y.nokta(1.15,2.55);K(a+R.uniform(-.3,.3),b,0,yon=1)
    if R.random()<.75:a,b=y.nokta(1.95,2.7);K(a,b,0,yon=1)
    if tur==2:bitki(s,*y.nokta(2.75,1.9),.03,.9)
def ekran(a,b):
    im=Image.new('RGB',(400,230),a);d=ImageDraw.Draw(im);d.rectangle([24,30,220,48],fill='#ffffff');d.rectangle([24,62,170,72],fill='#d8ecff')
    for i,h in enumerate((40,66,54,92,120)):d.rectangle([215+i*32,205-h,238+i*32,205],fill=b)
    d.ellipse([30,105,120,195],outline='#ffffff',width=16);return s.resim(im)
EKRAN=[ekran('#24509c','#8fe0b8'),ekran('#2a6f56','#cdeedd')]
XS=[1.57,5.62,9.67,20.72,24.77,28.82]
for i,x in enumerate(XS):
    stant(x,'sag',[YESIL,MAVI,DENIZ,LACI,YESIL,MAVI][i],[1,0,2,0,1,2][i])
    stant(x,'sol',[MAVI,LACI,YESIL,DENIZ,MAVI,YESIL][i],[0,2,1,1,0,1][i])
# orta alan: iki ada stant
def ada(x,renk,renk2,e):
    c=G/2;s.kutu(x-2.1,c-1.7,0,4.2,3.4,.04,'#e4e7ea');s.kutu(x-.7,c-.7,.04,1.4,1.4,2.9,renk,parlak=.03);s.kutu(x-.95,c-.95,2.94,1.9,1.9,.35,'#ffffff')
    s.kutu(x-.72,c-.55,1.1,.02,1.1,.8,'#8cd0ff',isik=.75,doku=EKRAN[e]);s.kutu(x-.55,c-.72,1.1,1.1,.02,.8,'#8cd0ff',isik=.75,doku=EKRAN[1-e]);s.kutu(x-.55,c+.7,1.1,1.1,.02,.8,'#8cd0ff',isik=.75,doku=EKRAN[e])
    for q in(-1,1):
        s.kutu(x-1.85,c+q*1.1-.3,.04,.55,.75,1.0,renk2,parlak=.03);s.kutu(x-1.88,c+q*1.1-.33,1.04,.61,.81,.05,AHSAP)
        s.sil(x+1.4,c+q*1.05,.04,.03,1.0,'#8b9099');s.sil(x+1.4,c+q*1.05,1.04,.32,.05,'#ffffff')
        sandalye(s,x+1.4,c+q*1.05+.55,.04);sandalye(s,x+.95,c+q*1.05-.3*q,.04)
    K(x-1.05,c-1.15,.04,0);K(x-2.75,c+.9,0,0);K(x-2.6,c-1.3,0,0);K(x+2.0,c+.7,.04,1);K(x+.2,c+2.3,0,1);K(x+.4,c-2.35,0,1)
ada(9.3,LACI,'#ffffff',0);ada(24.2,'#2d6b4a','#ffffff',1)
for x,y in((-1.7,7.6),(-1.3,8.9),(1.2,8.1),(3.2,9.4),(3.6,8.9),(4.6,6.2),(14.6,9.0),(15.2,8.6),(16.6,6.9),(17.8,10.4),(16.5,1.5),(17.4,1.8),(15.3,1.2),(16.6,14.7),(17.2,15.6),(15.9,17.1),(19.3,8.3),(20.1,7.9),(28.5,8.6),(29.4,7.7),(29.6,9.2),(30.9,6.0),(12.4,12.3),(20.9,12.0),(12.8,4.4),(27.3,4.6),(6.0,12.1),(31.3,11.5),(31.9,7.6),(32.4,8.7),(34.6,8.2)): K(x,y)
bitki(s,.9,4.7,0,1.3);bitki(s,.9,11.8,0,1.3);bitki(s,32.6,5.5,0,1.4);bitki(s,32.6,11,0,1.4);bitki(s,13.35,.6,0,1.15);bitki(s,20.05,.6,0,1.15);bitki(s,13.35,15.9,0,1.15);bitki(s,20.05,15.9,0,1.15)
if __name__=='__main__':
    q=float(sys.argv[1]);spp=int(sys.argv[2]);tur=int(sys.argv[3]);W,H=int(1800*q),int(1500*q)
    k=Kamera((-19,G/2,26.5),(13.6,G/2,-1.0),35,W,H)
    pin={'arka':k.nokta((L-.2,G/2,3.0)),'giris':k.nokta((-.1,G/2,2.8)),'kk':k.nokta((16.7,.1,3.5)),'kucuk':k.nokta((16.7,G-.1,3.5)),'sag':k.nokta((7.1,1.2,2.6)),'sol':k.nokta((7.1,G-1.2,2.6)),'ada1':k.nokta((9.3,G/2,3.3)),'ada2':k.nokta((24.2,G/2,3.3))}
    goruntu(s,k,spp,(-.42,.16,1),3.4,1.45,.78,tur,ad='buyuk',pin=pin)
