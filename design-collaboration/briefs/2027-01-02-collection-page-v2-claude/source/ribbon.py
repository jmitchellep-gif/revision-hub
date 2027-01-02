"""One ribbon, on the opening spread only. Makes img/spread/<book>-first.webp (ribbon) and -next.webp (no ribbon)
from the live book pictures (mockups/lightkeeper/img/books/{open,early,mid}). Run from this brief's folder: python3 source/ribbon.py all-systems-red the-martian (the two that open at Chapter 1)."""
import numpy as np,glob,os
from PIL import Image,ImageFilter
B='../../../mockups/lightkeeper/img/books/'
f=lambda p:np.asarray(Image.open(p).convert('RGBA')).astype(float)
def mask(a):
    d=a[...,0]-a[...,2];m=np.zeros(d.shape);m[:,660:735]=(d[:,660:735]>112);
    for r in m:                                          # fill between the ribbon's two edges
        q=np.nonzero(r)[0]
        if len(q)>8:lo,hi=np.percentile(q,[3,97]);r[:]=0;r[int(lo):int(hi)+1]=1
    return m
def clean(a):
    o=a.copy();x0,x1,c=664,734,698;dk=np.array([.52,.62,.74]);rng=np.random.default_rng(1)
    def band(u,v):                                       # the paper's own colour beside the ribbon, row by row
        q=a[:,u:v,:3].mean(1);w=q.copy();k=np.ones(25)/25
        for j in range(3):w[14:-22,j]=np.convolve(np.pad(q[:,j],12,'edge'),k,'valid')[14:-22]
        return w
    l,r=band(x0-9,x0),band(x1,x1+9)
    for x in range(x0,x1):
        t=(x-x0)/(c-x0) if x<c else (x1-x)/(x1-c)        # 0 at the page, 1 at the fold
        k=.30*t**2.2+.55*np.exp(-((1-t)*34/3.2)**1.3)
        o[:,x,:3]=(l if x<c else r)*(1-k*dk)+rng.normal(0,1.6,(a.shape[0],1))
    return o
def save(a,n):Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA').save(n,quality=82)
def rib(o,e):
    m=mask(e);s=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(5)))/255.
    s=np.roll(s,4,1);r=o.copy();r[...,:3]*=(1-.42*s[...,None]);m=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)))/255.
    r[...,:3]=r[...,:3]*(1-m[...,None])+e[...,:3]*m[...,None];return r
import sys
for p in sorted(glob.glob(B+'mid/*.webp')):
    n=os.path.basename(p)[:-5]
    if n in sys.argv[1:]:e=f(B+f'early/{n}.webp');save(rib(f(B+f'open/{n}.webp'),e),f'img/spread/{n}-first.webp');save(clean(e),f'img/spread/{n}-next.webp')
    else:a=f(p);save(a,f'img/spread/{n}-first.webp');save(clean(a),f'img/spread/{n}-next.webp')
