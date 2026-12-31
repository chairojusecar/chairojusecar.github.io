# วาดปกและหัวกระดาษของไฟล์แจกฟรี โทนแดงทองชุดเดียวกับปฏิทิน 2570  รัน: python3 tools/art/covers.py แล้วตามด้วย node tools/free.js
import math,os,re
from cars import C,car
import owner as O
os.chdir(os.path.dirname(os.path.abspath(__file__)))
RED,DRED,MAR,YEL,WH,INK='#C40011','#A3000E','#7A000B','#FFC42E','#FFFFFF','#1C1B1F'
p,c,e=O.p,O.c,O.e
LP=''.join(re.findall(r'<path d="[^"]+"/?>',open('logo.svg').read().replace('\n',' '))).replace('"/>','" />')
def logo(x,y,w,f=WH):
    return f'<g transform="translate({x},{y}) scale({w/3110:.6f}) translate(-85,-105)"><g transform="translate(0,1440) scale(.1,-.1)" fill="{f}">{LP}</g></g>'
def T(x,y,s,t,f=WH,w=400,a='start',ex=''): return f'<text x="{x:.2f}" y="{y:.2f}" font-size="{s}" fill="{f}" font-weight="{w}" text-anchor="{a}" {ex}>{t}</text>'
def G(x,y,k,s,r=0): return f'<g transform="translate({x},{y}) rotate({r}) scale({k})">{s}</g>'
def rays(cx,cy,f,n,R):
    s=''
    for i in range(n):
        a=2*math.pi*i/n+.05; h=math.pi/n*.42
        s+=f'<path d="M {cx} {cy} L {cx+R*math.cos(a+h):.2f} {cy+R*math.sin(a+h):.2f} L {cx+R*math.cos(a-h):.2f} {cy+R*math.sin(a-h):.2f} Z" fill="{f}"/>'
    return s
def big(t,x,y,s,a='middle'):
    k=s/64; o=''
    for i in range(9,0,-1): o+=T(x+i*.3*k*1.5,y+i*.34*k*1.5,s,t,'#4F0007',700,a,f'stroke="#4F0007" stroke-width="{2.6*k:.2f}" stroke-linejoin="round"')
    return o+T(x,y,s,t,WH,700,a,f'stroke="{WH}" stroke-width="{2.6*k:.2f}" stroke-linejoin="round"')+T(x,y,s,t,YEL,700,a)
def put(n,col,x,y,k): d=dict(C[n]); d['behind']=''; return f'<g transform="translate({x},{y}) scale({k})">{car(d,col)}</g>'
# ของใช้ดูแลรถ ฐานอยู่ที่ y=0
WR=p('M 0 14 V -34','none','#C6CBD0',8)+p('M -10 -52 C -14 -40 -8 -32 0 -32 C 8 -32 14 -40 10 -52','none','#C6CBD0',7.5)+c(0,12,1.8,INK)
BOX=p('M -14 -34 V -44 H 14 V -34','none',INK,5)+p('M -34 -34 H 34 V -20 H -34 Z','#E9A91C')+p('M -34 -21 H 34 V 0 H -34 Z',YEL)+p('M -34 -20 H 34','none','#B87C00',2)+p('M -5 -25 h 10 v 10 h -10 Z',INK)
OIL=p('M -19 0 V -46 L -11 -56 H 10 V -50 L 19 -42 V 0 Z','#26355E')+p('M -10 -63 H 4 V -55 H -10 Z',YEL)+p('M 9 -40 V -14','none','#0E1730',5)+p('M -13 -32 H 3 V -8 H -13 Z',WH)+p('M -5 -28 C -1 -22 0 -20 0 -17 A 5 5 0 0 1 -10 -17 C -10 -20 -9 -22 -5 -28 Z',RED)
TY=c(0,-29,29,INK)+c(0,-29,24,'#34333A')+c(0,-29,18,'#D5D9DD')+c(0,-29,14,'#8B9298')+''.join(p(f'M 0 -29 L {15*math.cos(a):.1f} {-29+15*math.sin(a):.1f}','none','#E9ECEE',5) for a in [math.pi*2*i/5-math.pi/2 for i in range(5)])+c(0,-29,4,INK)
CLIP=p('M -20 -30 H 20 V 26 H -20 Z','#A8671F')+p('M -16 -25 H 16 V 22 H -16 Z',WH)+p('M -8 -34 H 8 V -25 H -8 Z','#8B9298')+''.join(p(f'M -11 {y} l 2.4 2.4 l 4 -5','none',RED,2.4)+p(f'M 0 {y} H 11','none','#8B9298',2.4) for y in(-13,0,13))
MAG=p('M 0 0 V -22','none',INK,7)+c(0,-40,19,INK)+c(0,-40,14.5,'#CFE8EC')+p('M -8 -42 Q -6 -49 1 -50','none',WH,3)
def who(kind,x,y,k):
    arm=O.arm; N=O.NV
    if kind=='wrench': post=arm(-1,(-48,-58),(-49,-90),N)+G(-49,-96,.82,WR,-8)+c(-49,-90,7.6,O.SK)+arm(1,(48,-58),(48,-92),N,'thumb')
    elif kind=='clip': post=G(-17,-62,.86,CLIP,-5)+arm(-1,(-46,-44),(-31,-46),N)+arm(1,(48,-58),(48,-92),N,'thumb')
    elif kind=='mag': post=G(-52,-92,.8,MAG,-10)+arm(-1,(-48,-56),(-52,-88),N)+arm(1,(48,-58),(48,-92),N,'thumb')
    else: post=arm(-1,(-40,-62),(-37,-38),N)+arm(1,(48,-60),(49,-98),N,'point')
    s=O.body()+O.head()+post
    return f'<g transform="translate({x},{y}) scale({k})"><ellipse cx="0" cy="1" rx="40" ry="5" fill="#000" fill-opacity=".25"/>{O.sticker(s)}{s}</g>'
def st(x,y,k,s): return G(x,y,k,O.sticker(s)+s)
def svg(w,h,s,W=None): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%;font-family:Anuphan">{s}</svg>'
def cover(l1,l2,sz,y1,gap,pill,kind,cn,cc,props):
    F=184
    s=f'<rect width="148" height="210" fill="{DRED}"/>'+c(74,128,104,'#B2000F')+c(74,128,76,RED)+rays(74,128,'#D91A26',22,260)+c(74,146,46,'#E8413F')
    s+=logo(48,8,52)
    s+=big(l1,72.5,y1,sz)+big(l2,72.5,y1+gap,sz)
    s+=f'<rect y="{F-3}" width="148" height="40" fill="{MAR}"/><rect y="{F-3}" width="148" height="1" fill="{YEL}"/>'
    y=119.5 if sz<30 else 121; X=74 if sz<30 else 93; s+=f'<rect x="{X-pill[1]/2}" y="{y-9}" width="{pill[1]}" height="10" rx="5" fill="{WH}"/>'+T(X,y-2.2,5.3,pill[0],RED,700,'middle')
    k=.197; L=C[cn]['L']*k; s+=put(cn,cc,143-L,F,k)+who(kind,31,F+.6,.315)
    s+=props(F+2.5)
    s+=T(74,195.2,6.6,'โทร. 062-243-8965',YEL,700,'middle')+T(74,200.6,3.5,'137/10 ม.5 ต.เกาะแต้ว อ.เมือง จ.สงขลา',WH,500,'middle')+T(74,205.2,3.2,'chairojusecar.github.io',WH,400,'middle')
    return svg(148,210,s)
def band(w,h,t,sub,kind,sz):
    s=f'<rect width="{w}" height="{h}" fill="{DRED}"/>'+f'<clipPath id="b"><rect width="{w}" height="{h}"/></clipPath><g clip-path="url(#b)">'+c(w-30,h,60,'#B2000F')+rays(w-30,h,RED,24,260)+c(w-30,h*.7,17,'#E8413F')+who(kind,w-30,h+12,.195)+'</g>'
    s+=f'<rect y="{h-1}" width="{w}" height="1" fill="{YEL}"/>'+logo(14,h/2-6.4,30)
    return svg(w,h,s+T(51,h/2+1.2,sz,t,YEL,700)+T(51.3,h/2+7.6,4.1,sub,WH,500))
out={
 'guide':cover('คู่มือ','ดูแลรถ',34,65,35.5,('ทำเองได้ ให้รถอยู่ไปนานๆ',74),'wrench','suv','white',lambda y:st(66,y,.27,BOX)+st(84.5,y,.25,OIL)+st(128,y,.33,TY)),
 'log':cover('สมุดบันทึก','การซ่อมบำรุง',23.5,70,27,('จดทุกครั้ง รู้ประวัติรถทุกคัน',76),'clip','pickup4','black',lambda y:st(66,y,.25,OIL)+st(128,y,.27,BOX)),
 'check':band(210,30,'ใบเช็กสภาพก่อนซื้อรถมือสอง','ถือไปดูรถจริง แล้วติ๊กทีละข้อ','mag',9),
 'card':band(210,27,'เบอร์ฉุกเฉินติดรถ','พิมพ์แล้วเก็บไว้ในช่องเก็บของหน้ารถ','point',10.5),
}
import json; json.dump(out,open('covers.json','w'),ensure_ascii=False); print({k:len(v) for k,v in out.items()})
