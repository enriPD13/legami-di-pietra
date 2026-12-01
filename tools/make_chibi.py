"""Chibi aggressive rivolte a destra: art-raw/heroes/chibi_<id>.png ->
docs/img/hero_<chibi>.png (battaglia/roster, 300px) e docs/img/dlg_<id>.png (dialoghi, 420px).
Scontorno pulito: sfondo, ombra a terra e buchi bianchi interni rimossi, alone bianco decontaminato."""
import os,sys,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH={'brace':'warriorChibi','aurea':'rogueChibi','silvana':'archerChibi','nerea':'mageChibi'}
def greencut(a):
    """sfondo verde (chroma key): toglie verde e ombra verde scura, despill sui bordi"""
    r,g,b=a[...,0],a[...,1],a[...,2]
    gd=g-np.maximum(r,b)
    gr=(g>1.22*np.maximum(r,b))&(g>45)
    key=(gd>38)|gr|((a.min(2)>225))
    lab,_=ndimage.label(key);h,w=gd.shape
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge))
    lab3,n3=ndimage.label(((gd>38)|gr)&~bg)
    for i in range(1,n3+1):
        m=lab3==i
        if m.sum()>40:bg|=m
    fg=ndimage.binary_opening(~bg,iterations=1)
    lab4,n4=ndimage.label(fg)
    if n4>1:
        sz=ndimage.sum(fg,lab4,range(1,n4+1));fg=np.isin(lab4,[i+1 for i,v in enumerate(sz) if v>max(sz)*.004])
    near=fg&ndimage.binary_dilation(~fg,iterations=2)
    alpha=fg.astype(float)
    alpha[near]=np.clip(1-(gd[near]-5)/45,0,1)
    col=a.copy();col[...,1]=np.where(gd>0,np.maximum(r,b)+np.clip(gd,0,8),g)  # despill
    out=np.dstack([np.where(alpha[...,None]>0,col,0),alpha*255]).astype(np.uint8)
    im=Image.fromarray(out,'RGBA');al=im.getchannel('A').filter(ImageFilter.GaussianBlur(.5))
    al=al.point(lambda v:0 if v<18 else v);im.putalpha(al)
    return im.crop(im.getbbox())
def cut(im):
    a=np.asarray(im.convert('RGB')).astype(float);h,w,_=a.shape
    mn=a.min(2);mx=a.max(2);sat=mx-mn
    c=a[h//2,8];
    if c[1]-max(c[0],c[2])>40:return greencut(a)
    # sfondo: flood-fill dai bordi sul bianco quasi puro
    lab0,_=ndimage.label((mn>226)&(sat<22))
    edge=set(lab0[0,:])|set(lab0[-1,:])|set(lab0[:,0])|set(lab0[:,-1]);edge.discard(0)
    bg=np.isin(lab0,list(edge))
    # ombra a terra: colore uniforme (mediana dei pixel chiari attaccati allo sfondo nella fascia bassa)
    yy=np.repeat(np.arange(h)[:,None],w,1)
    band=(yy>h*.70)&~bg&(mx>90)&ndimage.binary_dilation(bg,iterations=3)
    if band.sum()>200:
        med=np.median(a[band],0)
        d=np.sqrt(((a-med)**2).sum(2))
        cand=(yy>h*.66)&(d<34)&~bg
        cand=ndimage.binary_opening(cand,iterations=2)
        lab1,_=ndimage.label(cand|bg);keep=set(lab1[bg]);keep.discard(0)
        bg|=np.isin(lab1,list(keep))&cand
        # bordo sfumato tra ombra e sfondo
        lab1b,_=ndimage.label(bg|((d<55)&(yy>h*.66)));k2=set(lab1b[bg]);k2.discard(0)
        ext=np.isin(lab1b,list(k2))&~bg&(yy>h*.66)&(d<55)
        ext&=~ndimage.binary_dilation(mx<90,iterations=1)
        bg|=ext
    # buchi chiusi: solo bianco puro e uniforme come lo sfondo
    hole=(mn>240)&(sat<12)&~bg
    lab3,n3=ndimage.label(hole)
    for i in range(1,n3+1):
        r=lab3==i;c=r.sum()
        if c<120:continue
        ring=ndimage.binary_dilation(r,iterations=2)&~r
        # il bordo del buco deve essere linea scura/colore, non sfumatura di bianco (che indica un riflesso)
        if (mn[ring]>200).mean()<.55 and a[r].std(0).max()<6:bg|=ndimage.binary_dilation(r,iterations=1)&(mn>215)
    fg=~bg
    lab4,n4=ndimage.label(fg)
    if n4>1:
        s=ndimage.sum(fg,lab4,range(1,n4+1));fg=np.isin(lab4,[i+1 for i,v in enumerate(s) if v>max(s)*.004])
    near=fg&ndimage.binary_dilation(~fg,iterations=2)
    alpha=fg.astype(float)
    dd=np.clip((255-mn)/80,0,1)
    alpha[near]=np.maximum(dd[near],.0)
    A=np.clip(alpha,1e-3,1)[...,None];col=np.clip((a-255*(1-A))/A,0,255)
    out=np.dstack([np.where(alpha[...,None]>0,col,0),alpha*255]).astype(np.uint8)
    r=Image.fromarray(out,'RGBA');al=r.getchannel('A').filter(ImageFilter.GaussianBlur(.5))
    al=al.point(lambda v:0 if v<18 else v);r.putalpha(al)
    return r.crop(r.getbbox())
def fit(r,H):
    s=H/r.height
    if r.width*s>H*1.25:s=H*1.25/r.width
    return r.resize((round(r.width*s),round(r.height*s)),Image.LANCZOS)
if __name__=='__main__':
    raw=os.path.join(ROOT,'art-raw','heroes');img=os.path.join(ROOT,'docs','img')
    ids=sys.argv[1:] or [f[6:-4] for f in sorted(os.listdir(raw)) if f.startswith('chibi_')]
    for k in ids:
        r=cut(Image.open(os.path.join(raw,f'chibi_{k}.png')))
        fit(r,420).save(os.path.join(img,f'dlg_{k}.png'),optimize=True)
        fit(r,300).save(os.path.join(img,f"hero_{CH.get(k,k+'Chibi')}.png"),optimize=True)
        print(k,r.size)
