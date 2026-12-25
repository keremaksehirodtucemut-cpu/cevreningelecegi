import sys,json,random
from isin import *; from esya import *
# 9,5 x 10,5 m = yaklaşık 100 m2. x=0: büyük fuayeden geçiş, x büyüdükçe merdivenden aşağı
G=9.5;D=3.4;U=.9;B=.15;A1=3.0;M1=A1+5*.3;L=10.5
s=Sahne();s.kutu(-2.4,2.6,U-.3,2.1,4.3,.3,'#8d97a8',doku=1);DV='#dcd6ca';SIYAH='#15181d';AHSAP='#9a7355';TRV='#cdb894'
s.kutu(-.3,-.3,-.4,L+.5,G+.6,.4,'#8d97a8',doku=5)
s.kutu(-.3,0,0,A1+.3,G,U,'#cdb894',doku=5);s.kutu(A1-.3,0,U,.31,G,.012,TRV,doku=3)
for i in range(5):
    s.kutu(A1+i*.3,0,0,.3,G,U-B*(i+1),TRV,doku=3);s.kutu(A1+i*.3+.24,0,U-B*(i+1),.05,G,.006,'#8f7c5e')
for y0,ic in((-.3,0),(G,G-.03)):
    s.kutu(0,y0,0,L,.3,D,DV);s.kutu(0,ic,0,L,.03,1.95,TRV,doku=3)
    for x in(.7,4.6,9.6): s.kutu(x,.0 if ic==0 else G-.1,2.6,.4,.1,.16,'#fff4dc',isik=1.6)
def tablo(ic,w,t):
    r=random.Random(t);im=Image.new('RGB',(900,440),'#d9cdbb');d=ImageDraw.Draw(im)
    for i in range(900):
        x,q=r.randrange(900),r.randrange(440);p=[(x,q)]
        for _ in range(3): p.append((p[-1][0]+r.randrange(-34,35),p[-1][1]+r.randrange(-34,35)))
        d.line(p,fill=r.choice(['#a8483c','#b98645','#43546e','#e6dccb','#6f7f60','#7d404b','#2a2d35']),width=r.randrange(4,11))
    im=im.resize((300,147),Image.LANCZOS)
    y=0 if ic==0 else G-.07
    s.kutu(5.5,y,2.1,2.9,.07,1.15,'#2a1d14');s.kutu(5.58,.07 if ic==0 else G-.09,2.18,2.74,.02,.99,'#ffffff',doku=s.resim(im))
tablo(0,0,1);tablo(1,0,2)
# büyük fuayeye açılan camlı duvar ve üstündeki kemer
s.kutu(-.3,-.3,0,.3,1.1,D,DV);s.kutu(-.3,G-.8,0,.3,1.1,D,DV);s.kutu(-.3,.8,U+2.35,.3,G-1.6,.2,DV)
def cam(a,b,z,h,adim,yatay,opak,x):
    n=round((b-a)/adim)
    for i in range(n+1): s.kutu(x-.05,a+(b-a)*i/n-.035,z,.1,.07,h,SIYAH,parlak=.04)
    for q in yatay: s.kutu(x-.05,a,z+q,.1,b-a,.07,SIYAH,parlak=.04)
    s.kutu(x-.01,a,z,.02,b-a,h,'#cfe6f2',saydam=1-opak,parlak=.08,puruz=0)
cam(.8,3.55,U,2.35,.69,(0,1.1,1.75,2.28),.5,-.15);cam(5.95,G-.8,U,2.35,.69,(0,1.1,1.75,2.28),.5,-.15)
cam(3.55,5.95,U+1.95,.4,.6,(0,.33),.5,-.15);s.kutu(-.19,3.55,U,.1,.09,2,SIYAH);s.kutu(-.19,5.86,U,.1,.09,2,SIYAH)
n=240
for i in range(n):
    y=-.3+(G+.6)*i/n;t=(y+.05-G/2)/(G/2+.3);w=(G+.6)/n+.001;q=max(0,1-t*t);t2=(y+.05-G/2)/(G/2-.75);q2=max(0,1-t2*t2)**.5
    ic=D+.05+1.35*q2 if abs(t2)<1 else D;dis=D+2.0*q**.5
    s.kutu(-.3,y,D-.01,.3,w,ic-D+.01,'#eef0ef')
    if dis>ic+.02: s.kutu(-.3,y,ic,.42,w,dis-ic,'#4d93b4')
s.kutu(-.3,-.3,D-.12,.36,G+.6,.12,'#f1efe9')
s.kutu(-.02,G/2-1.9,D+.28,.05,3.8,.6,'#0a1c45',doku=s.yazi('STARTUP ZONE',w=1500,h=237,boy=150,renk='#4ce39a'))
for y in(2.75,G-2.75): s.sil(10.0,y,0,.27,1.5,'#e6e3dc');s.sil(10.0,y,0,.285,.6,AHSAP)
for y in(.03,G-.11): s.kutu(4.62,y,0,.0+.95,.08,2.05,'#5a3a24',doku=2)
# ── stantlar: girişim masaları ──
K=Kalabalik(s,11);R=random.Random(5);RENK=['#2f7a52','#2c56a8','#2b7d86','#c07a3a','#5f8f3e','#22365c']
def ekr(r,t):
    im=Image.new('RGB',(300,190),r);d=ImageDraw.Draw(im)
    if t: d.ellipse([28,45,118,135],outline='#ffffff',width=14);d.rectangle([150,55,265,68],fill='#ffffff');d.rectangle([150,84,240,94],fill='#dfe9f5');d.rectangle([150,108,250,118],fill='#dfe9f5')
    else:
        d.rectangle([24,24,170,40],fill='#ffffff')
        for i,h in enumerate((40,62,54,84,104)): d.rectangle([30+i*50,170-h,62+i*50,170],fill='#ffffff')
    return s.resim(im)
def stant(x,y,yon,z,i,w=1.85):
    r=RENK[i%6];q=Yerel(s,x,y,yon,z)
    q.kutu(0,.06,0,w,.07,2.1,'#f1f2f3');q.kutu(.0,.05,1.78,w,.1,.34,r);q.kutu(.12,.13,.8,.62,.015,.86,r);q.kutu(.86,.13,.95,.86,.03,.6,'#ffffff',isik=.8,doku=ekr(r,i%2))
    q.kutu(.1,.72,0,w-.2,.5,.74,'#f7f7f5');q.kutu(.1,1.215,.0,w-.2,.012,.74,r);q.kutu(.08,.7,.74,w-.16,.54,.035,'#ffffff',parlak=.04)
    q.kutu(.35,.82,.775,.36,.25,.015,'#8b9099');q.kutu(.35,1.06,.775,.36,.015,.23,'#2a2f38');q.kutu(1.1,.9,.775,.24,.17,.02,r);q.kutu(1.42,.85,.775,.12,.12,.16,'#e9b44c')
    a,b=q.nokta(1.2,.42);K(a,b,z,yon=q.yon2())
    a,b=q.nokta(.55+R.uniform(-.1,.4),1.62);K(a,b,z,yon=q.yon2())
stant(0.05,1.0,'on',U,0,2.3);stant(0.05,G-3.3,'on',U,1,2.3)       # merdivenin üstü
stant(5.75,0,'sag',0,2);stant(7.75,0,'sag',0,4);stant(5.75,G,'sol',0,3);stant(7.75,G,'sol',0,5)   # merdivenin altı
for x,y,z in((.6,4.5,U),(1.5,5.2,U),(3.45,3.9,.6),(4.05,5.6,.3),(5.0,3.2,0),(6.4,2.7,0),(8.6,6.5,0),(9.3,5.6,0),(9.5,4.0,0),(6.9,6.6,0)): K(x,y,z)
stant(6.75,3.83,'on',0,1);stant(6.63,3.83,'arka',0,3)
bitki(s,.4,.45,U,1.0);bitki(s,.4,G-.45,U,1.0)
if __name__=='__main__':
    q=float(sys.argv[1]);spp=int(sys.argv[2]);tur=int(sys.argv[3]);W,H=int(1800*q),int(1500*q)
    k=Kamera((22.5,G/2,12.6),(4.9,G/2,1.15),34,W,H)
    pin={'gecis':k.nokta((0,G/2,U+1.7)),'ust1':k.nokta((.3,2.15,3.3)),'ust2':k.nokta((.3,G-2.15,3.3)),'alt1':k.nokta((7.6,.6,2.4)),'alt2':k.nokta((7.6,G-.6,2.4)),'alt3':k.nokta((6.8,G/2,2.35))}
    goruntu(s,k,spp,(.35,.28,1),2.4,1.35,.68,tur,ad='kucuk',pin=pin)
