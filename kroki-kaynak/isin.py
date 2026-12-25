# Küçük bir ışın izleyici: kutu, silindir, elipsoit. 1 birim = 1 metre.
import numpy as np, math
from numba import njit, prange
from PIL import Image, ImageDraw, ImageFont
KUTU,SIL,ELI=0,1,2
class Sahne:
    def __init__(s): s.P=[];s.T=[];s.M=[];s.G=[];s.C=[];s.tex=[]
    def _ek(s,t,p,renk,parlak=0.,puruz=.3,isik=0.,doku=0,saydam=0.,gorunmez=0):
        s.T.append(t);s.P.append(p);s.M.append([*[ (c/255)**2.2 for c in (int(renk[1:3],16),int(renk[3:5],16),int(renk[5:7],16))],parlak,puruz,isik,saydam,gorunmez]);s.C.append(doku)
    def kutu(s,x,y,z,w,d,h,renk,**k): s._ek(KUTU,[x,y,z,x+w,y+d,z+h],renk,**k)
    def sil(s,x,y,z,r,h,renk,**k): s._ek(SIL,[x,y,r,z,z+h,0],renk,**k)
    def eli(s,x,y,z,a,b,c,renk,**k): s._ek(ELI,[x,y,z,a,b,c],renk,**k)
    def yazi(s,metin,renk='#ffffff',zemin='#0a1c45',w=1024,h=160,boy=96,font='/System/Library/Fonts/Avenir Next.ttc'):
        im=Image.new('RGB',(w,h),zemin);d=ImageDraw.Draw(im);f=ImageFont.truetype(font,boy,index=0)
        d.text((w/2,h/2),metin,font=f,fill=renk,anchor='mm');return s.resim(im)
    def resim(s,im): s.tex.append((np.asarray(im.convert('RGB'),float)/255)**2.2);return 100+len(s.tex)-1
    def hazir(s):
        P=np.array(s.P,float);T=np.array(s.T);M=np.array(s.M,float);C=np.array(s.C)
        lo=np.zeros((len(P),3));hi=np.zeros((len(P),3))
        for i,(t,p) in enumerate(zip(T,P)):
            if t==KUTU: lo[i]=p[:3];hi[i]=p[3:]
            elif t==SIL: lo[i]=[p[0]-p[2],p[1]-p[2],p[3]];hi[i]=[p[0]+p[2],p[1]+p[2],p[4]]
            else: lo[i]=p[:3]-p[3:];hi[i]=p[:3]+p[3:]
        sira=[];N=[]
        def kur(ids):
            n=len(N);N.append(None);l=lo[ids].min(0);h=hi[ids].max(0)
            if len(ids)<=3:
                N[n]=(*l,*h,len(sira),len(ids),0);sira.extend(ids);return n
            m=(lo[ids]+hi[ids])/2;e=np.argmax(m.max(0)-m.min(0));o=np.array(ids)[np.argsort(m[:,e],kind='stable')];k=len(o)//2
            kur(list(o[:k]));r=kur(list(o[k:]));N[n]=(*l,*h,r,0,0);return n
        kur(list(range(len(P))))
        o=np.array(sira);N=np.array(N,float)
        H=max([t.shape[0] for t in s.tex]+[1]);W=max([t.shape[1] for t in s.tex]+[1])
        X=np.zeros((max(len(s.tex),1),H,W,3));B=np.ones((max(len(s.tex),1),2),np.int64)
        for i,t in enumerate(s.tex): X[i,:t.shape[0],:t.shape[1]]=t;B[i]=t.shape[:2]
        return T[o],P[o],M[o],C[o],N,X,B
@njit(fastmath=True,inline='always')
def kes(t,p,ox,oy,oz,dx,dy,dz,tm):
    # (uzaklık, nx, ny, nz)
    if t==0:
        a=-1e30;b=1e30;ea=0;
        for e in range(3):
            o=(ox,oy,oz)[e];d=(dx,dy,dz)[e]
            if abs(d)<1e-12:
                if o<p[e] or o>p[e+3]: return -1.,0.,0.,0.
                continue
            q=(p[e]-o)/d;w=(p[e+3]-o)/d
            if q>w:q,w=w,q
            if q>a:a=q;ea=e
            if w<b:b=w
        if a>b or b<1e-5: return -1.,0.,0.,0.
        if a<1e-5: return -1.,0.,0.,0.
        if a>=tm: return -1.,0.,0.,0.
        s=-1. if (dx,dy,dz)[ea]>0 else 1.
        return a,s if ea==0 else 0.,s if ea==1 else 0.,s if ea==2 else 0.
    if t==1:
        x=ox-p[0];y=oy-p[1];r=p[2]
        A=dx*dx+dy*dy;best=1e30;nx=ny=nz=0.
        if A>1e-14:
            B=x*dx+y*dy;C=x*x+y*y-r*r;D=B*B-A*C
            if D>0:
                q=(-B-math.sqrt(D))/A;z=oz+q*dz
                if q>1e-5 and p[3]<=z<=p[4]: best=q;nx=(x+q*dx)/r;ny=(y+q*dy)/r;nz=0.
        if abs(dz)>1e-12:
            for e in (3,4):
                q=(p[e]-oz)/dz
                if q>1e-5 and q<best:
                    u=x+q*dx;v=y+q*dy
                    if u*u+v*v<=r*r and ((e==4)==(dz<0)): best=q;nx=0.;ny=0.;nz=1. if e==4 else -1.
        if best<tm: return best,nx,ny,nz
        return -1.,0.,0.,0.
    x=(ox-p[0])/p[3];y=(oy-p[1])/p[4];z=(oz-p[2])/p[5];a=dx/p[3];b=dy/p[4];c=dz/p[5]
    A=a*a+b*b+c*c;B=x*a+y*b+z*c;C=x*x+y*y+z*z-1;D=B*B-A*C
    if D<=0: return -1.,0.,0.,0.
    q=(-B-math.sqrt(D))/A
    if q<1e-5 or q>=tm: return -1.,0.,0.,0.
    nx=(x+q*a)/p[3];ny=(y+q*b)/p[4];nz=(z+q*c)/p[5];l=math.sqrt(nx*nx+ny*ny+nz*nz)
    return q,nx/l,ny/l,nz/l
@njit(fastmath=True)
def izle(T,P,M,N,ox,oy,oz,dx,dy,dz,tm,golge,st):
    y=np.int64(0);yg=0;bi=-1;bx=by=bz=0.
    ix=1/dx if abs(dx)>1e-12 else 1e12;iy=1/dy if abs(dy)>1e-12 else 1e12;iz=1/dz if abs(dz)>1e-12 else 1e12
    st[0]=0;yg=1
    while yg>0:
        yg-=1;n=st[yg];b=N[n]
        t1=(b[0]-ox)*ix;t2=(b[3]-ox)*ix;a=min(t1,t2);c=max(t1,t2)
        t1=(b[1]-oy)*iy;t2=(b[4]-oy)*iy;a=max(a,min(t1,t2));c=min(c,max(t1,t2))
        t1=(b[2]-oz)*iz;t2=(b[5]-oz)*iz;a=max(a,min(t1,t2));c=min(c,max(t1,t2))
        if c<max(a,0.) or a>tm: continue
        k=int(b[7])
        if k==0: st[yg]=int(b[6]);st[yg+1]=n+1;yg+=2;continue
        for i in range(int(b[6]),int(b[6])+k):
            if M[i,7]>0 and not golge: continue
            q,nx,ny,nz=kes(T[i],P[i],ox,oy,oz,dx,dy,dz,tm)
            if q>0:
                if golge and M[i,6]>0: continue
                tm=q;bi=i;bx=nx;by=ny;bz=nz
                if golge: return tm,bi,bx,by,bz
    return tm,bi,bx,by,bz
@njit
def gur(x,y):
    v=math.sin(x*127.1+y*311.7)*43758.5453;return v-math.floor(v)
@njit
def yum(x,y):
    a=math.floor(x);b=math.floor(y);u=x-a;v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v)
    return (gur(a,b)*(1-u)+gur(a+1,b)*u)*(1-v)+(gur(a,b+1)*(1-u)+gur(a+1,b+1)*u)*v
@njit
def doku(c,m,p,x,y,z,nx,ny,nz,X,B):
    r,g,b=m[0],m[1],m[2]
    if c==0: return r,g,b,m[3]
    if c==1 and nz>.5: # granit + krem şerit
        sx=((x+.35)%4.0);serit=sx<.42 or abs(y-5.0)<.34 or abs(y-11.5)<.34
        if serit:
            k=.88+.2*yum(x*1.3,y*5)+.06*gur(math.floor(x*2),math.floor(y*2));return .60*k,.52*k,.40*k,.035
        k=.72+.35*gur(math.floor(x*90),math.floor(y*90))+.25*yum(x*.7,y*.7);j=(x%1.0)<.015 or (y%1.0)<.015
        if j:k*=.7
        return .105*k,.115*k,.13*k,.06
    if c==5 and nz>.5: # küçük fuayenin granit zemini
        k=.72+.35*gur(math.floor(x*110),math.floor(y*110))+.2*yum(x,y);j=(x%.8)<.012 or (y%.8)<.012
        if j:k*=.7
        return .115*k,.12*k,.135*k,.06
    if c==2: # ahşap
        u=x if abs(ny)>.5 else y
        k=.82+.22*yum(u*22,z*1.2)+.16*gur(math.floor(u/.6),3.);return r*k,g*k,b*k,m[3]
    if c==3: # traverten
        u=x if abs(ny)>.5 else y;v=z
        if nz>.5: u=y;v=x*1.7
        k=.86+.16*gur(math.floor(u/.9),math.floor(v/.45))+.12*yum(u*2,v*14)
        if nz<.5 and ((u%.9)<.012 or (v%.45)<.012):k*=.8
        return r*k,g*k,b*k,m[3]
    if c>=100: # resim: geniş dikey yüze oturur
        i=c-100;h,w=B[i,0],B[i,1]
        if abs(nx)>.5: u=(y-p[1])/(p[4]-p[1]);u=1-u if nx<0 else u
        elif abs(ny)>.5: u=(x-p[0])/(p[3]-p[0]);u=1-u if ny>0 else u
        else: return r,g,b,m[3]
        v=1-(z-p[2])/(p[5]-p[2]);a=min(max(int(v*h),0),h-1);q=min(max(int(u*w),0),w-1)
        return X[i,a,q,0],X[i,a,q,1],X[i,a,q,2],m[3]
    return r,g,b,m[3]
@njit(parallel=True,fastmath=True)
def ciz(T,P,M,C,N,X,B,W,H,spp,kam,sag,yuk,ile,fov,gunes,gg,gokk,tohum):
    im=np.zeros((H,W,4))
    for j in prange(H):
        np.random.seed(tohum*100003+j);st=np.zeros(80,np.int64)
        for i in range(W):
            R=G=BB=AL=0.
            for s in range(spp):
                u=((i+np.random.random())/W*2-1)*fov*W/H;v=(1-(j+np.random.random())/H*2)*fov
                dx=ile[0]+u*sag[0]+v*yuk[0];dy=ile[1]+u*sag[1]+v*yuk[1];dz=ile[2]+u*sag[2]+v*yuk[2]
                l=math.sqrt(dx*dx+dy*dy+dz*dz);dx/=l;dy/=l;dz/=l
                ox,oy,oz=kam;tr=tg=tb=1.;r=g=b=0.;al=1.;ilk=True;sek=0;gecis=0;ayna=False
                while sek<6 and gecis<24:
                    t,k,nx,ny,nz=izle(T,P,M,N,ox,oy,oz,dx,dy,dz,1e30,False,st)
                    if k<0:
                        if ilk: al=0.;break
                        w=max(dz,0.);f=gokk*(.55+.45*w) if dz>-.05 else .08*gokk
                        if ayna: f*=.55
                        r+=tr*f*.93;g+=tg*f*.98;b+=tb*f*1.07;break
                    m=M[k];x=ox+t*dx;y=oy+t*dy;z=oz+t*dz
                    if m[6]>0 and np.random.random()<m[6]:
                        ox=x+dx*2e-4;oy=y+dy*2e-4;oz=z+dz*2e-4;gecis+=1
                        # içinden çıkış: kutunun içindeyken kesişim aranmaz
                        continue
                    cr,cg,cb,F=doku(C[k],m,P[k],x,y,z,nx,ny,nz,X,B)
                    if m[5]>0:
                        e=m[5]
                        if ilk or ayna: r+=tr*cr*e;g+=tg*cg*e;b+=tb*cb*e
                        else: r+=tr*min(cr*e,1.);g+=tg*min(cg*e,1.);b+=tb*min(cb*e,1.)
                    ilk=False
                    ox=x+nx*2e-4;oy=y+ny*2e-4;oz=z+nz*2e-4
                    co=-(dx*nx+dy*ny+dz*nz)
                    if F>0:
                        fr=F+(1-F)*max(0.,1-co)**5*(1-m[4])
                        if np.random.random()<fr:
                            dx+=2*co*nx;dy+=2*co*ny;dz+=2*co*nz
                            q=m[4]*.35
                            dx+=q*(np.random.random()-.5);dy+=q*(np.random.random()-.5);dz+=q*(np.random.random()-.5)
                            l=math.sqrt(dx*dx+dy*dy+dz*dz);dx/=l;dy/=l;dz/=l
                            if dx*nx+dy*ny+dz*nz<=0: break
                            ayna=True;sek+=1;continue
                    ayna=False
                    tr*=cr;tg*=cg;tb*=cb
                    # güneş
                    gx=gunes[0]+.05*(np.random.random()-.5);gy=gunes[1]+.05*(np.random.random()-.5);gz=gunes[2]+.03*(np.random.random()-.5)
                    l=math.sqrt(gx*gx+gy*gy+gz*gz);c=(gx*nx+gy*ny+gz*nz)/l
                    if c>0:
                        _,q,_,_,_=izle(T,P,M,N,ox,oy,oz,gx/l,gy/l,gz/l,1e30,True,st)
                        if q<0: r+=tr*gg*c*1.0;g+=tg*gg*c*.93;b+=tb*gg*c*.8
                    # yayınık sekme
                    a=2*math.pi*np.random.random();z1=2*np.random.random()-1;rr=math.sqrt(max(0.,1-z1*z1))
                    dx=nx+rr*math.cos(a);dy=ny+rr*math.sin(a);dz=nz+z1
                    l=math.sqrt(dx*dx+dy*dy+dz*dz)
                    if l<1e-6: break
                    dx/=l;dy/=l;dz/=l;sek+=1
                    pmax=max(tr,tg,tb)
                    if sek>2:
                        q=min(.95,pmax+.05)
                        if np.random.random()>q: break
                        tr/=q;tg/=q;tb/=q
                R+=min(r,6.);G+=min(g,6.);BB+=min(b,6.);AL+=al
            im[j,i,0]=R/spp;im[j,i,1]=G/spp;im[j,i,2]=BB/spp;im[j,i,3]=AL/spp
    return im
def birim(v): v=np.array(v,float);return v/np.linalg.norm(v)
class Kamera:
    def __init__(s,yer,hedef,aci,W,H):
        s.yer=np.array(yer,float);s.ile=birim(np.array(hedef)-s.yer);s.sag=birim(np.cross(s.ile,[0,0,1]));s.yuk=np.cross(s.sag,s.ile);s.fov=math.tan(math.radians(aci)/2);s.W=W;s.H=H
    def nokta(s,p):
        d=np.array(p,float)-s.yer;z=d@s.ile;return (round(50+50*(d@s.sag)/z/(s.fov*s.W/s.H),2),round(50-50*(d@s.yuk)/z/s.fov,2))
def goruntu(sahne,kam,spp,gunes,gg=2.6,gokk=1.0,poz=1.0,tur=1,doy=.86,ad=None,pin=None):
    import json,time
    d=sahne.hazir();top=0;t0=time.time()
    for t in range(tur): top=top+ciz(*d,kam.W,kam.H,spp,kam.yer,kam.sag,kam.yuk,kam.ile,kam.fov,birim(gunes),gg,gokk,t+1)
    im=top/tur;a=np.clip(im[...,3:],0,1);c=im[...,:3]/np.maximum(a,1e-4)*poz
    c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)
    l=(c@np.array([.21,.72,.07]))[...,None];c=np.clip(l+(c-l)*doy,0,1)**(1/2.2)
    im=Image.fromarray((np.dstack([c,a])*255+.5).astype(np.uint8),'RGBA')
    x0,y0,x1,y1=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox();p=int(kam.W*.012)
    x0,y0,x1,y1=max(x0-p,0),max(y0-p,0),min(x1+p,kam.W),min(y1+p,kam.H);im.crop((x0,y0,x1,y1)).save(ad+'.png')
    json.dump({k:[round((v[0]/100*kam.W-x0)/(x1-x0)*100,1),round((v[1]/100*kam.H-y0)/(y1-y0)*100,1)] for k,v in pin.items()},open(ad+'.json','w'))
    print(ad,(x1-x0,y1-y0),'kenar',x0,y0,kam.W-x1,kam.H-y1,round(time.time()-t0,1),'sn')
