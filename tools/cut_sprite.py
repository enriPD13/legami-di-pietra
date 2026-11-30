"""Scontorna uno sprite generato su sfondo bianco (art-raw/sprites/spr_<nome>.png) e lo salva in docs/img/spr_<nome>.webp.
I nomi elencati in tools/flip.txt vengono specchiati, cosi' guardano verso sinistra (verso la squadra).
Uso: python tools/cut_sprite.py [nome ...]   (senza nomi: tutti)"""
# scontorna sprite su sfondo bianco: flood fill dai bordi dei pixel quasi bianchi, rimuove ombra a terra grigio-chiara, ritaglia, ridimensiona
import sys,os,numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageFilter
from scipy import ndimage
flip=set(open(os.path.join(ROOT,'tools','flip.txt')).read().split()) if os.path.exists(os.path.join(ROOT,'tools','flip.txt')) else set()
def cut(name):
    im=Image.open(os.path.join(ROOT,'art-raw','sprites',f'spr_{name}.png')).convert('RGB')
    a=np.asarray(im).astype(int);h,w,_=a.shape
    mx=a.max(2);mn=a.min(2);sat=mx-mn
    bg=(mn>222)&(sat<22)                       # quasi bianco
    shadow=(mn>150)&(sat<30)&(np.arange(h)[:,None]>h*.78)  # ombra grigia in basso
    cand=bg|shadow
    lab,n=ndimage.label(cand)
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    mask=np.isin(lab,list(edge))
    # piccole sacche bianche interne grandi (spazi tra gambe) restano: rimuovi le regioni bianche interne > 400px
    for i in range(1,n+1):
        if i in edge: continue
        r=lab==i
        if r.sum()>400 and (mn[r]>235).mean()>.9: mask|=r
    alpha=(~mask).astype(np.uint8)*255
    alpha=ndimage.binary_opening(alpha>0,iterations=1)
    lab2,n2=ndimage.label(alpha)
    if n2>1:
        sizes=ndimage.sum(alpha,lab2,range(1,n2+1));keep=np.isin(lab2,[i+1 for i,s in enumerate(sizes) if s>max(sizes)*.02])
        alpha=keep
    A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7))
    rgba=im.convert('RGBA');rgba.putalpha(A)
    bb=rgba.getbbox();rgba=rgba.crop(bb)
    if name in flip: rgba=rgba.transpose(Image.FLIP_LEFT_RIGHT)
    s=420/max(rgba.size);rgba=rgba.resize((max(1,int(rgba.width*s)),max(1,int(rgba.height*s))),Image.LANCZOS)
    rgba.save(os.path.join(ROOT,'docs','img',f'spr_{name}.webp'),quality=90)
    return rgba.size
for f in sorted(os.listdir(os.path.join(ROOT,'art-raw','sprites'))):
    if f.startswith('spr_') and f.endswith('.png'):
        n=f[4:-4]
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        print(n,cut(n))
