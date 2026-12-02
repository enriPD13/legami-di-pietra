"""Variante 1: art-raw/variants/card_<id>.png -> docs/img/v1_<id>Card.jpg (400x600)
e art-raw/variants/chibi_<id>.png -> docs/img/v1_<id>Chibi.png (300px, scontornata come le chibi normali)."""
import os,sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_chibi import cut,fit,ROOT
import numpy as np
from scipy import ndimage
from PIL import ImageFilter
def bgcut(im,th=48):
    """sfondo a tinta unita: colore mediano del bordo, riempimento dai bordi per distanza di colore"""
    a=np.asarray(im.convert('RGB')).astype(float);h,w,_=a.shape
    b=np.concatenate([a[:4].reshape(-1,3),a[-4:].reshape(-1,3),a[:,:4].reshape(-1,3),a[:,-4:].reshape(-1,3)])
    bgc=np.median(b,0);d=np.sqrt(((a-bgc)**2).sum(2))
    lab,_=ndimage.label(d<th);edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge))
    l2,n2=ndimage.label((d<th*.8)&~bg)
    for i in range(1,n2+1):
        m=l2==i
        if m.sum()>60:bg|=m
    fg=ndimage.binary_opening(~bg,iterations=1)
    l4,n4=ndimage.label(fg)
    if n4>1:
        sz=ndimage.sum(fg,l4,range(1,n4+1));fg=np.isin(l4,[i+1 for i,v in enumerate(sz) if v>max(sz)*.004])
    near=fg&ndimage.binary_dilation(~fg,iterations=2);al=fg.astype(float);al[near]=np.clip((d[near]-th*.5)/(th*1.2),0,1)
    gd=a[...,1]-np.maximum(a[...,0],a[...,2]);sp=ndimage.binary_dilation(~fg,iterations=4)&(gd>0)&(bgc[1]>max(bgc[0],bgc[2])+30)
    a=a.copy();a[...,1]=np.where(sp,np.maximum(a[...,0],a[...,2])+np.clip(gd,0,6),a[...,1])
    out=np.dstack([a,al*255]).astype(np.uint8);r=Image.fromarray(out,'RGBA')
    r.putalpha(r.getchannel('A').filter(ImageFilter.GaussianBlur(.5)).point(lambda v:0 if v<18 else v))
    return r.crop(r.getbbox())
BG={'aurea':48,'cesare':48,'silvana':40,'rancore':40}
raw=os.path.join(ROOT,'art-raw','variants');img=os.path.join(ROOT,'docs','img')
for f in sorted(os.listdir(raw)):
    k=f.split('_',1)[1][:-4]
    im=Image.open(os.path.join(raw,f))
    if f.startswith('card_'):
        im=im.convert('RGB');im=im.crop((3,3,im.width-3,im.height-3)).resize((400,600),Image.LANCZOS)
        im.save(os.path.join(img,f'v1_{k}Card.jpg'),quality=86,optimize=True)
    else:
        fit(bgcut(im,BG[k]) if k in BG else cut(im),300).save(os.path.join(img,f'v1_{k}Chibi.png'),optimize=True)
    print(f)
