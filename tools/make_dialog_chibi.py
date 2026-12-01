"""Chibi per i dialoghi, in alta risoluzione e scontornati con bordi morbidi (niente alone bianco):
art-raw/heroes/chibi_<id>.png -> docs/img/dlg_<id>.png ; art-raw/portraits/<nome>.png -> docs/img/pt_<nome>.png"""
import os,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def softcut(im,shadow=True):
    a=np.asarray(im.convert('RGB')).astype(float);h,w,_=a.shape
    mn=a.min(2);sat=a.max(2)-mn
    bgc=(mn>222)&(sat<26)
    if shadow:bgc|=(mn>110)&(sat<50)&(np.arange(h)[:,None]>h*.80)
    lab,n=ndimage.label(bgc);edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge))
    for i in range(1,n+1):  # buchi chiusi quasi bianchi (es. tra braccio e corpo)
        if i in edge:continue
        r=lab==i
        if r.sum()>300 and (mn[r]>236).mean()>.97:bg|=r
    fg=~bg
    lab2,n2=ndimage.label(fg)
    if n2>1:
        s=ndimage.sum(fg,lab2,range(1,n2+1));fg=np.isin(lab2,[i+1 for i,v in enumerate(s) if v>max(s)*.002])
    # bordo morbido: vicino allo sfondo l'opacità dipende da quanto il pixel si stacca dal bianco
    near=fg&ndimage.binary_dilation(~fg,iterations=2)
    alpha=fg.astype(float)
    soft=np.clip((255-mn)/70,0,1)
    alpha[near]=np.maximum(soft[near],.0)
    # togli il bianco mescolato nei pixel semitrasparenti
    A=np.clip(alpha,1e-3,1)[...,None];col=np.clip((a-255*(1-A))/A,0,255)
    col=np.where(alpha[...,None]>0,col,a)
    out=np.dstack([col,alpha*255]).astype(np.uint8)
    r=Image.fromarray(out,'RGBA');al=r.getchannel('A').filter(ImageFilter.GaussianBlur(.6));r.putalpha(al)
    return r.crop(r.getbbox())
def fit(r,H):
    s=H/r.height
    if r.width*s>H*1.15:s=H*1.15/r.width
    return r.resize((round(r.width*s),round(r.height*s)),Image.LANCZOS)
if __name__=='__main__':
    raw=os.path.join(ROOT,'art-raw','heroes')
    for f in sorted(os.listdir(raw)):
        if f.startswith('chibi_'):
            k=f[6:-4];fit(softcut(Image.open(os.path.join(raw,f))),420).save(os.path.join(ROOT,'docs','img',f'dlg_{k}.png'),optimize=True);print(k)
    for k in ['lumen','collezionista','gnocco']:
        fit(softcut(Image.open(os.path.join(ROOT,'art-raw','portraits',k+'.png')),False),420).save(os.path.join(ROOT,'docs','img',f'pt_{k}.png'),optimize=True);print(k)
