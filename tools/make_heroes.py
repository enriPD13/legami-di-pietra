"""Prepara le immagini dei nuovi eroi da art-raw/heroes:
card_<id>.png -> docs/img/hero_<id>Card.jpg (400x600) e pt_<id>.jpg (ritratto 240x300 dal viso)
chibi_<id>.png -> docs/img/hero_<id>Chibi.png (scontornato, rivolto a destra)"""
import os,sys,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW=os.path.join(ROOT,'art-raw','heroes');OUT=os.path.join(ROOT,'docs','img')
# riquadro del viso per il ritratto: (cx,cy,larghezza) in frazioni della carta
HFLIP={'bramante','rancore','grifo'}
FACE={'bramante':(.50,.24,.62),'cesare':(.48,.22,.62),'cleopatra':(.50,.15,.48),'elena':(.52,.15,.5),
'tomoe':(.46,.17,.46),'kaori':(.55,.15,.46),'rancore':(.50,.12,.45),'vipra':(.50,.15,.48),'ix9':(.46,.12,.44),'grifo':(.62,.2,.5)}
def cut(im):
    a=np.asarray(im.convert('RGB')).astype(int);h,w,_=a.shape
    mn=a.min(2);sat=a.max(2)-mn
    bg=(mn>225)&(sat<20)
    shadow=(mn>120)&(sat<45)&(np.arange(h)[:,None]>h*.80)
    lab,n=ndimage.label(bg|shadow)
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    mask=np.isin(lab,list(edge))
    for i in range(1,n+1):
        if i in edge:continue
        r=lab==i
        if r.sum()>500 and (mn[r]>238).mean()>.95: mask|=r
    al=ndimage.binary_opening(~mask,iterations=1)
    lab2,n2=ndimage.label(al)
    if n2>1:
        s=ndimage.sum(al,lab2,range(1,n2+1));al=np.isin(lab2,[i+1 for i,v in enumerate(s) if v>max(s)*.01])
    A=Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7))
    r=im.convert('RGBA');r.putalpha(A);return r.crop(r.getbbox())
if __name__!="__main__":RAW=None
for f in (sorted(os.listdir(RAW)) if RAW else []):
    k,_,hid=f[:-4].partition('_')
    if len(sys.argv)>1 and hid not in sys.argv[1:]:continue
    im=Image.open(os.path.join(RAW,f))
    if k=='card':
        c=im.convert('RGB').resize((400,600),Image.LANCZOS);c.save(os.path.join(OUT,f'hero_{hid}Card.jpg'),quality=86)
        cx,cy,fw=FACE.get(hid,(.5,.2,.6));W=fw*400;H=W*1.25
        x0=max(0,min(400-W,cx*400-W/2));y0=max(0,min(600-H,cy*600-H/2))
        c.crop((int(x0),int(y0),int(x0+W),int(y0+H))).resize((240,300),Image.LANCZOS).save(os.path.join(OUT,f'pt_{hid}.jpg'),quality=86)
    elif k=='chibi':
        r=cut(im)
        if hid in HFLIP:r=r.transpose(Image.FLIP_LEFT_RIGHT)  # in battaglia gli eroi guardano verso destra
        s=240/max(r.size);r=r.resize((int(r.width*s),int(r.height*s)),Image.LANCZOS)
        r.save(os.path.join(OUT,f'hero_{hid}Chibi.png'),optimize=True)
    print(f)
