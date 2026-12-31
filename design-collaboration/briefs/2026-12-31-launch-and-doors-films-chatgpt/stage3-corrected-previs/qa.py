"""Inspect delivered files: frame counts, decoded endpoints and contact boards."""
from pathlib import Path
import json,subprocess,hashlib
from PIL import Image,ImageDraw,ImageFont
import numpy as np
ROOT=Path(__file__).resolve().parent
files={
 'cosmos-1A-grey-previs':(80,[0,1.5,6.5,8,9.5,11,14,17.5,20,22.8,25.8,32.5,35,38.8,40.6,42.9,43,44.5,47,49,51,54.5,56,59.5,62.3,68,69.6,70.5,71.5,74.1,78.8]),
 'cosmos-1B-grey-previs':(32,[0,1.6,3.5,5.5,6.5,7.9,8,10,12,14,16,18,20,22.8,24,26,28.5,31.9]),
 'cosmos-2-open-grey-previs':(13,[0,2.9,3.7,4.5,5.5,6.5,7.5,7.95,9,12.95]),
 'cosmos-2-close-grey-previs':(8,[0,1.9,2.4,3.6,5.2,5.9,7.95])}
FONT=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
def extract(path,t):
 b=subprocess.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',str(path),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
 if len(b)!=960*540*3:raise ValueError((path,t,len(b)))
 return Image.frombytes('RGB',(960,540),b)
def board(name,frames):
 cw,ch=320,180;cols=3
 im=Image.new('RGB',(cols*cw,((len(frames)+cols-1)//cols)*(ch+28)),(20,20,20))
 d=ImageDraw.Draw(im)
 for i,t in enumerate(frames):
  x=(i%cols)*cw;y=(i//cols)*(ch+28)
  f=extract(ROOT/f'{name}.mp4',t);im.paste(f.resize((cw,ch),Image.Resampling.LANCZOS),(x,y))
  d.text((x+7,y+ch+5),f'{name.split("-grey")[0]} • {t:05.2f} s',font=FONT,fill=(234,234,234))
 im.save(ROOT/f'{name}-contact.jpg',quality=83)
stats={}
for n,(dur,frames) in files.items():
 p=ROOT/f'{n}.mp4';r=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
 st=r['streams'][0]
 stats[n]={'seconds':float(r['format']['duration']),'frames':int(st['nb_frames']),'fps':st['avg_frame_rate'],'resolution':f"{st['width']}x{st['height']}",'codec':st['codec_name'],'bytes':p.stat().st_size,'audio_streams':sum(s['codec_type']=='audio' for s in r['streams']),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
 assert abs(stats[n]['seconds']-dur)<.001,stats[n]
 assert stats[n]['frames']==dur*24,stats[n]
 assert stats[n]['resolution']=='960x540',stats[n]
 board(n,frames)
bookends={}
for a,b,dur in [('cosmos-1A-grey-previs','cosmos-1B-grey-previs',80),('cosmos-2-open-grey-previs','cosmos-2-close-grey-previs',13),('cosmos-2-close-grey-previs','cosmos-2-open-grey-previs',8)]:
 ap=ROOT/f'{a}-last.png'; bp=ROOT/f'{b}-first.png'
 src=np.asarray(Image.open(ap)).astype('int16')-np.asarray(Image.open(bp)).astype('int16')
 dec=np.asarray(extract(ROOT/f'{a}.mp4',dur-1/24)).astype('int16')-np.asarray(extract(ROOT/f'{b}.mp4',0)).astype('int16')
 bookends[f'{a} -> {b}']={'source_exact':bool(np.all(src==0)), 'decoded_mean_abs_channel_error':float(np.abs(dec).mean()),'decoded_max_channel_error':int(np.abs(dec).max()),'decoded_exact':bool(np.all(dec==0))}
print(json.dumps({'films':stats,'bookends':bookends},indent=2))
(ROOT/'qa-results.json').write_text(json.dumps({'films':stats,'bookends':bookends},indent=2)+'\n')
