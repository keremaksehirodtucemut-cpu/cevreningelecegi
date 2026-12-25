import random,math
def insan(s,x,y,z=0,ust='#ffffff',alt='#1d2a44',ten='#d9a07c',sac='#241812',yon=0,boy=1.0):
    # yon 0: x ekseni boyunca bakar, 1: y ekseni boyunca
    b=boy;a,c=(.115,.175) if yon==0 else (.175,.115)
    dx,dy=(0,.078) if yon==0 else (.078,0)
    for k in (-1,1):
        s.sil(x+k*dx,y+k*dy,z,.066*b,.84*b,alt);s.eli(x+k*dx+(.05 if yon==0 else 0),y+k*dy+(0 if yon==0 else .05),z+.04,.13,.08,.05,'#16181d')
        s.eli(x+k*dx*2.55,y+k*dy*2.55,z+1.12*b,.046,.046,.30*b,ust);s.eli(x+k*dx*2.6,y+k*dy*2.6,z+.79*b,.045,.045,.07,ten)
    s.eli(x,y,z+1.13*b,a,c,.36*b,ust);s.eli(x,y,z+.86*b,a*.95,c*.85,.17*b,alt)
    s.sil(x,y,z+1.42*b,.05,.12*b,ten);s.eli(x,y,z+1.62*b,.098,.098,.128*b,ten);s.eli(x,y,z+1.665*b,.108,.108,.115*b,sac)
UST=['#ece8df','#2f4260','#6b3b38','#45604f','#cbbda5','#22252c','#8b9bb0','#a58a5c','#5d6872','#e4e4e6','#4a6186','#86584a']
TEN=['#d3a488','#b98866','#c99a7c','#dcb69c','#9a6c50'];SAC=['#241812','#2e1e15','#14110f','#3d291b','#4a3524','#26262a'];ALT=['#1d2a44','#20242c','#3d4a5e','#54483c','#2b3550']
class Kalabalik:
    def __init__(s,sahne,t=3): s.s=sahne;s.r=random.Random(t)
    def __call__(s,x,y,z=0,yon=None):
        r=s.r;insan(s.s,x,y,z,r.choice(UST),r.choice(ALT),r.choice(TEN),r.choice(SAC),r.choice([0,1]) if yon is None else yon,r.uniform(.93,1.06))
def bitki(s,x,y,z=0,b=1.,t=0):
    r=random.Random(int(x*100+y*10+t));s.sil(x,y,z,.24*b,.5*b,'#e8e4dc');s.sil(x,y,z+.5*b,.03,.5*b,'#5b4030')
    for i in range(70):
        a=r.uniform(0,6.28);h=r.random();q=(.34*(1-abs(h-.45)))*r.uniform(.35,1.)*b
        s.eli(x+q*math.cos(a),y+q*math.sin(a),z+(.72+h*.95)*b,r.uniform(.05,.12)*b,r.uniform(.05,.12)*b,r.uniform(.03,.07)*b,r.choice(['#3c6b3e','#4b7f49','#33593a','#5f9258','#2c4d33']))
class Yerel:
    """Standı duvara göre çevirir: u duvar boyunca, v duvardan içeri doğru."""
    def __init__(s,sahne,x,y,yon,z=0): s.s=sahne;s.x=x;s.y=y;s.yon=yon;s.z=z
    def kutu(s,u,v,z,w,d,h,renk,**k):
        x,y,n=s.x,s.y,s.yon;z+=s.z
        if n=='sag': s.s.kutu(x+u,y+v,z,w,d,h,renk,**k)          # sağ duvar, +y'ye bakar
        elif n=='sol': s.s.kutu(x+u,y-v-d,z,w,d,h,renk,**k)      # sol duvar, -y'ye bakar
        elif n=='on': s.s.kutu(x+v,y+u,z,d,w,h,renk,**k)         # +x'e bakar
        else: s.s.kutu(x-v-d,y+u,z,d,w,h,renk,**k)               # -x'e bakar
    def nokta(s,u,v):
        n=s.yon
        return {'sag':(s.x+u,s.y+v),'sol':(s.x+u,s.y-v),'on':(s.x+v,s.y+u),'arka':(s.x-v,s.y+u)}[n]
    def yon2(s): return 1 if s.yon in('sag','sol') else 0
def sandalye(s,x,y,z=0,renk='#f2f2f0'):
    s.sil(x,y,z,.18,.02,'#8b9099',parlak=.3);s.sil(x,y,z,.025,.72,'#8b9099',parlak=.3);s.sil(x,y,z+.72,.19,.06,renk)
