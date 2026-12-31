import numpy as np
from PIL import Image,ImageDraw
from pathlib import Path
Path('assets').mkdir(exist_ok=True)
r=np.random.default_rng(42);w,h=2000,1350
y,x=np.mgrid[0:h,0:w];z=np.zeros((h,w))
for scale in [2,4,8,16,32,64,128,256]:
 a=np.asarray(Image.fromarray(r.normal(size=(h//scale+1,w//scale+1)).astype('f')).resize((w,h),Image.Resampling.BICUBIC));z+=a*(.85 if scale<16 else .43)
z=z[(y+(x*.54+8*np.sin(x/85)+z).astype(int))%h,x];v=np.clip(.62-y/h*.53+.26*np.cos(x/w*3)+z*.044+np.maximum(z-3,0)*.14,0,1.4)
Image.fromarray(np.stack([5+v*9,38+v*70,65+v*85],axis=-1).astype('uint8')).save('assets/sea.webp',quality=88)
im=Image.new('RGBA',(1460,300));d=ImageDraw.Draw(im)
for i in range(11500):
 t=r.random();u=1020+430*t;v=150+r.normal()* (34+36*t);d.ellipse((u,v,u+3,v+2),fill=(232,255,255,int(170*(1-t))))
for sign in [-1,1]:
 for i in range(5000):
  t=r.random();u=22+t*1430;v=150+sign*(92*(1-np.exp(-9*t))+t*45+r.normal()*7);d.ellipse((u,v,u+4,v+3),fill=(236,255,255,int(210*(1-t))))
d.polygon([(18,150),(45,110),(118,78),(180,65),(1000,65),(1040,85),(1040,215),(1000,235),(180,235),(118,222),(45,190)],fill='#092338',outline='#edf5eb',width=6)
d.rounded_rectangle((136,73,1020,227),22,'#b8bfbe');d.polygon([(30,150),(75,111),(156,82),(156,218),(75,189)],fill='#b9c8c9')
for i in range(15):
 for j in range(7):
  u=155+i*55;v=78+j*21;c=r.choice(['#c05b39','#d97b48','#31576a','#d3c8aa','#943f2b','#41747d','#193f5c']);d.rectangle((u,v,u+51,v+19),c,outline='#1a3541');
  for k in range(4,50,4):d.line((u+k,v+2,u+k,v+16),'#00000030' if False else '#384451',1)
for u in [820,872]:d.rectangle((u,73,u+46,227),'#f5f4eb',outline='#81969a',width=4)
d.rectangle((840,50,874,250),'#e5e5d9',outline='#acb8ba',width=4);d.rectangle((846,112,881,188),'#fff');d.ellipse((848,137,873,162),'#95a8ad');d.ellipse((75,135,105,165),'#f7f7ef');im.save('assets/ship.webp',lossless=True)
