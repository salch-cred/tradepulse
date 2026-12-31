from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np
im=Image.open('assets/1554646.webp').convert('RGB')
mask=Image.new('L',im.size);ImageDraw.Draw(mask).polygon([(93,241),(102,227),(119,214),(150,201),(180,195),(651,195),(669,185),(684,185),(704,195),(874,195),(874,216),(881,216),(881,224),(873,224),(873,295),(719,295),(711,298),(654,298),(650,295),(174,295),(135,283),(109,269),(94,255)],255)
im=ImageEnhance.Brightness(im).enhance(1.18);im.putalpha(mask.filter(ImageFilter.GaussianBlur(.65)));im.crop((90,182,884,301)).save('assets/hull.webp',quality=96)
rng=np.random.default_rng(37);h,w=620,1800;y,x=np.mgrid[0:h,0:w];y=abs(y-h/2);z=0
for s in [2,4,8,16,32,64]:z+=np.asarray(Image.fromarray(rng.standard_normal((h//s,w//s)).astype('f')).resize((w,h),Image.Resampling.BICUBIC))*.24
edge=52*(1-np.exp(-x/36))+x*.105
v=np.exp(-((y-edge+z*9)/(6+x*.032))**2)*1.6+np.exp(-(y/(36+abs(x-800)*.14))**2)*np.clip((x-740)/50,0,1)*1.9
v*=np.clip(1-(x-300)/1500,0,1)*np.maximum(0,.62+z)
a=Image.new('RGBA',(w,h),(221,255,255));a.putalpha(Image.fromarray(np.uint8(255*np.clip(v,0,1))));a.save('assets/wake.webp',quality=70)
