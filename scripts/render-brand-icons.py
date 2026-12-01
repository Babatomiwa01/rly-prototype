"""Render the approved Flourish vector paths into Home Screen PNG assets."""
from pathlib import Path
import math,re,struct,zlib,xml.etree.ElementTree as ET
root=Path(__file__).resolve().parents[1]
svg=ET.parse(root/'dist/rly-mark.svg').getroot()
paths=[]
for element in svg.iter('{http://www.w3.org/2000/svg}path'):
 tokens=re.findall(r'[MLC]|[-+]?(?:\d*\.)?\d+',element.attrib['d']);i=0;command=None;current=(0,0);line=[]
 while i<len(tokens):
  if tokens[i] in ('M','L','C'):command=tokens[i];i+=1
  if command in ('M','L'):
   point=(float(tokens[i]),float(tokens[i+1]));i+=2
   if command=='M':
    if line:paths.append(line)
    line=[point];command='L'
   else:line.append(point)
   current=point
  elif command=='C':
   nums=list(map(float,tokens[i:i+6]));i+=6;p0=current;p1=nums[0:2];p2=nums[2:4];p3=nums[4:6]
   for step in range(1,41):
    t=step/40;v=1-t;line.append(tuple(v**3*p0[k]+3*v*v*t*p1[k]+3*v*t*t*p2[k]+t**3*p3[k] for k in (0,1)))
   current=tuple(p3)
 if line:paths.append(line)
def render(size):
 N=size*2;scale=N/160;bg=(41,39,53);fg=(232,225,250);pixels=bytearray(bg*(N*N));radius=3.9*.875*scale/2
 for line in paths:
  points=[((x*.875+18.75)*scale,(y*.875+29.6875)*scale) for x,y in line]
  for (x1,y1),(x2,y2) in zip(points,points[1:]):
   dx=x2-x1;dy=y2-y1;den=dx*dx+dy*dy
   for y in range(max(0,int(min(y1,y2)-radius-1)),min(N,int(max(y1,y2)+radius+2))):
    for x in range(max(0,int(min(x1,x2)-radius-1)),min(N,int(max(x1,x2)+radius+2))):
     t=max(0,min(1,((x+.5-x1)*dx+(y+.5-y1)*dy)/den)) if den else 0
     if (x+.5-x1-t*dx)**2+(y+.5-y1-t*dy)**2<=radius*radius:
      j=(y*N+x)*3;pixels[j:j+3]=bytes(fg)
 rows=[]
 for y in range(size):
  row=bytearray()
  for x in range(size):
   ids=[((y*2+v)*N+x*2+u)*3 for v in (0,1) for u in (0,1)]
   row.extend(sum(pixels[j+k] for j in ids)//4 for k in range(3))
  rows.append(b'\0'+row)
 def chunk(tag,data):return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data)&0xffffffff)
 target=root/f'dist/icon-flourish-{size}.png'
 target.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',size,size,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows),9))+chunk(b'IEND',b''))
for size in (180,192,512):render(size)
