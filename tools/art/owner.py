# Cartoon shop owner, ~196 units tall, feet at y=0, centred on x=0
import re
SK,SK2,HR,NV,NV2,WH='#EDB98F','#D9996B','#1C1B1F','#26355E','#18223F','#FFFFFF'
RED,YEL,MAR='#C40011','#FFC42E','#7A000B'
def p(d,f='none',st=None,w=0): return f'<path d="{d}" fill="{f}"'+(f' stroke="{st}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if st else '')+'/>'
def c(x,y,r,f): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>'
def e(x,y,a,b,f): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}"/>'
def arm(sd,el,h,col,hand='fist'):
    sx,sy=sd*25,-80; ex,ey=el; hx,hy=h
    L=((hx-ex)**2+(hy-ey)**2)**.5; ux,uy=(hx-ex)/L,(hy-ey)/L; cx,cy=hx-ux*9,hy-uy*9
    s=p(f'M {sx} {sy} Q {ex} {ey} {cx:.1f} {cy:.1f}','none',col,15)
    s+=p(f'M {cx+ux*1.5-uy*5.6:.1f} {cy+uy*1.5+ux*5.6:.1f} L {cx+ux*1.5+uy*5.6:.1f} {cy+uy*1.5-ux*5.6:.1f}','none',WH,4)
    if hand=='wave':
        for a in(-9,-3,3,9): s+=p(f'M {hx+ux*3:.1f} {hy+uy*3:.1f} l {ux*12-uy*a:.1f} {uy*12+ux*a:.1f}','none',SK,4.6)
        s+=p(f'M {hx} {hy} l {ux*2+uy*sd*-1*10:.1f} {uy*2-ux*sd*-1*10:.1f}','none',SK,4.6)
    s+=c(hx,hy,7.6,SK)
    if hand=='thumb': s+=p(f'M {hx-sd*2} {hy-3} l {-sd*1} -12','none',SK,6)+p(f'M {hx-4} {hy-1.5} h 8 M {hx-4} {hy+2.5} h 8','none',SK2,1.3)
    if hand=='point': s+=p(f'M {hx} {hy-3} l 1 -15','none',SK,5.2)+p(f'M {hx-3} {hy+1} h 7','none',SK2,1.3)
    return s
def head(eyes='happy'):
    s=e(-37,-134,6.5,9,SK)+e(37,-134,6.5,9,SK)+e(-37.5,-134,3,5,SK2)+e(37.5,-134,3,5,SK2)
    s+=p('M -36 -142 C -37 -112 -22 -93 0 -93 C 22 -93 37 -112 36 -142 C 36 -176 -36 -176 -36 -142 Z',SK)
    s+=e(0,-152,34.5,22,SK)
    # goatee
    s+=p('M -15 -106 C -10 -100 10 -100 15 -106 C 18 -95 9 -86 0 -86 C -9 -86 -18 -95 -15 -106 Z',HR)
    # hair, side part swept across
    s+=p('M -38 -134 C -47 -166 -36 -186 -14 -188 C 4 -199 42 -190 42 -158 C 43 -149 41 -140 38 -134 L 34 -141 C 35 -151 32 -159 26 -165 C 10 -159 -9 -161 -20 -170 C -23 -160 -32 -156 -34 -141 Z',HR)
    s+=p('M -12 -181 C 2 -186 20 -184 30 -172 M -26 -176 C -32 -170 -35 -164 -36 -156','none','#4A4850',2.4)
    s+=p('M -24 -151 Q -16 -156 -8 -152 M 8 -152 Q 16 -156 24 -151','none',HR,3.6)
    if eyes=='happy': s+=p('M -23 -136 Q -16 -146 -9 -136 M 9 -136 Q 16 -146 23 -136','none',HR,3.4)
    elif eyes=='open':
        for x in(-15,15): s+=e(x,-138,4.4,5.6,HR)+c(x-1.4,-140,1.7,WH)
    else:
        s+=p('M -29 -145 H -3 C -3 -133 -8 -129 -16 -129 C -24 -129 -29 -133 -29 -145 Z M 3 -145 H 29 C 29 -133 24 -129 16 -129 C 8 -129 3 -133 3 -145 Z',HR)+p('M -36 -143 L 36 -143','none',HR,3)+p('M -23 -141 l -3 6 M 9 -141 l -3 6','none','#7D8791',2.4)
    s+=e(-25,-126,6,3.8,'#F0958A')+e(25,-126,6,3.8,'#F0958A')
    s+=p('M -3 -129 Q 0 -126 3 -129','none',SK2,2.4)
    s+=p('M -12 -121.5 Q -6 -125 0 -122.5 Q 6 -125 12 -121.5','none','#4B3A35',2.2)
    s+=p('M -14 -118.5 Q 0 -114.5 14 -118.5 Q 11 -103.5 0 -103.5 Q -11 -103.5 -14 -118.5 Z','#8E1B22')+p('M -13.4 -118 Q 0 -114.2 13.4 -118 L 12 -113.6 Q 0 -110.6 -12 -113.6 Z',WH)
    return s
def body(fit='suit'):
    s=p('M -11 -42 L -12 -7 M 11 -42 L 12 -7','none',NV2,17)+p('M -23 0 C -24 -8 -14 -10 -6 -8 L -4 0 Z M 23 0 C 24 -8 14 -10 6 -8 L 4 0 Z','#3A2418')
    if fit=='suit':
        s+=p('M -29 -84 C -20 -92 20 -92 29 -84 C 31 -66 31 -48 30 -32 L -30 -32 C -31 -48 -31 -66 -29 -84 Z',NV)
        s+=p('M -13 -91 L 13 -91 L 4 -46 L -4 -46 Z',WH)+p('M -4 -86 L 4 -86 L 2.6 -80 L 5.4 -56 L 0 -49 L -5.4 -56 L -2.6 -80 Z',RED)
        s+=p('M -13 -91 L -21 -88 L -21 -72 L -15 -72 L -2 -46 L 0 -46 L -4 -58 Z M 13 -91 L 21 -88 L 21 -72 L 15 -72 L 2 -46 L 0 -46 L 4 -58 Z',NV2)
        s+=p('M 0 -46 L 0 -32','none',NV2,1.6)+c(-4,-41,1.7,YEL)+p('M 15 -66 l 9 -1.4','none',WH,2.6)
    else:
        s+=p('M -29 -84 C -20 -92 20 -92 29 -84 C 31 -66 31 -46 31 -30 L -31 -30 C -31 -46 -31 -66 -29 -84 Z','#2B9BB2')+p('M -9 -91 L 0 -76 L 9 -91 Z',SK)+p('M -10 -91 L 0 -75 L 10 -91 M 0 -75 V -30','none','#1F7F93',2)
        for x,y,f in((-19,-70,YEL),(17,-62,WH),(-13,-46,WH),(20,-40,YEL),(-24,-37,'#E8413F'),(10,-46,'#E8413F'),(-9,-62,'#E8413F')):
            for dx,dy in((0,-3),(2.9,-.9),(1.8,2.4),(-1.8,2.4),(-2.9,-.9)): s+=c(x+dx,y+dy,2.1,f)
            s+=c(x,y,1.3,YEL if f!=YEL else WH)
    return s
def key(x,y,k=1): return f'<g transform="translate({x},{y}) scale({k})">'+p('M 0 0 L 0 -28','none','#C6CBD0',5)+p('M 2 -26 h 6 M 2 -19 h 5','none','#C6CBD0',3.6)+p('M -8 -4 h 16 v 17 a 5 5 0 0 1 -5 5 h -6 a 5 5 0 0 1 -5 -5 Z',HR)+c(0,5,3,RED)+'</g>'
def hat(): return p('M -19 -180 L 7 -228 L 24 -183 C 10 -190 -6 -189 -19 -180 Z',YEL)+p('M -9 -198 L 18 -200 M -2 -212 L 13 -213','none',RED,5)+c(7,-229,6,WH)
def sticker(s):
    o=re.sub(r'fill="#[0-9A-F]+"',f'fill="{WH}"',s)
    o=re.sub(r' stroke="[^"]+"',f' stroke="{WH}"',o)
    o=re.sub(r'stroke-width="([\d.]+)"',lambda m:f'stroke-width="{float(m[1])+9}"',o)
    o=re.sub(r'<(path|circle|ellipse) (?![^>]*stroke=)',rf'<\1 stroke="{WH}" stroke-width="9" stroke-linejoin="round" ',o)
    return o
def figure(pose):
    D=lambda s,col=NV:arm(s,(s*40,-62),(s*37,-38),col)
    pre=post=''; eyes='happy'; fit='suit'
    if pose=='wave': post=arm(-1,(-50,-66),(-55,-112),NV,'wave')+arm(1,(48,-58),(47,-88),NV)+key(47,-92,.95)
    elif pose=='party': post=arm(-1,(-50,-66),(-55,-112),NV,'wave')+D(1)
    elif pose=='envelope':
        post=arm(-1,(-42,-50),(-15,-56),NV)+arm(1,(42,-50),(15,-56),NV)
        pp=p('M -13 -80 H 13 V -44 H -13 Z',RED,YEL,2)+p('M -13 -79 L 0 -69 L 13 -79','none',YEL,2)+c(0,-60,5.5,YEL)
        post=pp.join(('',''))+post.replace('',''); post=pp+arm(-1,(-42,-50),(-16,-54),NV)+arm(1,(42,-50),(16,-54),NV)
    elif pose=='cool': eyes='cool'; post=D(-1)+arm(1,(48,-58),(48,-92),NV,'thumb')
    elif pose=='songkran':
        fit='floral'; g='#2B9BB2'
        gun=p('M -58 -84 h 34 v 9 h -9 l 2 11 h -8 l -2 -11 h -17 Z',YEL,'#DD9A0A',1.5)+p('M -46 -95 h 15 v 10 h -15 Z',RED)+p('M -62 -82 h 5 v 5 h -5 Z',RED)
        post=gun+arm(-1,(-46,-52),(-33,-67),g)+arm(1,(50,-66),(55,-112),g,'wave')
        pre=''
    elif pose=='umbrella':
        pre='<g transform="rotate(12,-47,-76)">'+p('M -47 -66 V -238','none','#C6CBD0',3.4)
        pre+=p('M -117 -196 C -108 -256 14 -256 23 -196 C 12 -205 -3 -205 -12 -196 C -23 -205 -36 -205 -47 -196 C -58 -205 -71 -205 -82 -196 C -91 -205 -106 -205 -117 -196 Z',RED)+p('M -82 -196 C -78 -222 -62 -238 -47 -240 M -12 -196 C -16 -222 -32 -238 -47 -240','none','#8E000D',2)+c(-47,-242,3,YEL)+'</g>'
        post=arm(-1,(-46,-52),(-47,-76),NV)+D(1)
    elif pose=='key': post=arm(-1,(-48,-58),(-49,-88),NV)+key(-49,-92,1.15)+arm(1,(48,-58),(48,-92),NV,'thumb')
    elif pose=='wai':
        post=arm(-1,(-44,-50),(-8,-68),NV)+arm(1,(44,-50),(8,-68),NV)+p('M 0 -92 C 6 -84 9 -72 7 -62 L -7 -62 C -9 -72 -6 -84 0 -92 Z',SK)+p('M 0 -90 V -63','none',SK2,1.6)
    elif pose=='jasmine':
        fl=''
        for x,y in((-14,-86),(0,-92),(14,-86),(-7,-78),(8,-78)):
            fl+=''.join(f'<ellipse transform="translate({x},{y}) rotate({60*i})" cx="0" cy="-4.4" rx="2.6" ry="4.4" fill="{WH}" stroke="#D9DCDF" stroke-width=".6"/>' for i in range(6))+c(x,y,2,YEL)
        post=p('M -20 -78 L 0 -44 L 20 -78 Z','#F6C9C9')+p('M -22 -84 C -26 -78 -18 -72 -12 -76 M 22 -84 C 26 -78 18 -72 12 -76','none','#5E9A55',5)+fl+arm(-1,(-42,-46),(-8,-54),NV)+arm(1,(42,-46),(8,-54),NV)
    elif pose=='lantern':
        post=p('M -46 -72 L -62 -122','none','#A87200',3)+p('M -62 -122 V -112','none',YEL,1.6)+e(-62,-99,13,12,'#E8413F')+e(-62,-99,6,12,'#FF7A6B')+p('M -68 -112 h 12 M -68 -87 h 12 M -62 -86 v 9','none',YEL,3)+arm(-1,(-44,-52),(-46,-74),NV)+arm(1,(50,-66),(55,-112),NV,'wave')
    elif pose=='wheel':
        post=f'<circle cx="0" cy="-62" r="21" fill="none" stroke="{HR}" stroke-width="6"/>'+p('M -19 -62 H 19 M 0 -62 V -43','none',HR,5)+c(0,-62,6.5,RED)+arm(-1,(-44,-50),(-21,-64),NV)+arm(1,(44,-50),(21,-64),NV)
    elif pose=='krathong':
        post=''.join(p(f'M {x} -58 L {x-6} -72 L {x+7} -62 Z','#4F9A57') for x in(-19,-9,1,12,19))+e(0,-57,24,7,'#3B7D45')+e(0,-60,18,4,'#8CC27E')
        for x in(-9,9): post+=''.join(f'<ellipse transform="translate({x},-65) rotate({72*i})" cx="0" cy="-3.6" rx="2.4" ry="3.6" fill="{"#F28BA0" if x<0 else YEL}"/>' for i in range(5))+c(x,-65,1.8,WH)
        post+=p('M 0 -62 V -79','none',WH,4)+p('M 0 -89 C 4 -84 3 -80 0 -80 C -3 -80 -4 -84 0 -89 Z',YEL)
        post+=arm(-1,(-44,-46),(-17,-51),NV)+arm(1,(44,-46),(17,-51),NV)
    elif pose=='gift':
        post=p('M -21 -84 H 21 V -48 H -21 Z',YEL)+p('M 0 -84 V -48 M -21 -67 H 21','none',RED,6)+p('M 0 -85 C -16 -98 -18 -84 0 -85 C 16 -98 18 -84 0 -85','none',RED,4)+arm(-1,(-44,-46),(-20,-52),NV)+arm(1,(44,-46),(20,-52),NV)
    elif pose=='point': eyes='open'; post=D(-1)+arm(1,(48,-60),(49,-98),NV,'point')
    elif pose=='thumb': post=D(-1)+arm(1,(48,-58),(48,-92),NV,'thumb')
    s=pre+body(fit)+head(eyes)+(hat() if pose=='party' else '')+post
    o=sticker(s)
    return '<ellipse cx="0" cy="1" rx="40" ry="5" fill="#000000" fill-opacity=".25"/>'+o+s
def owner(pose,x,y,k): return f'<g transform="translate({x},{y}) scale({k})">{figure(pose)}</g>'
MONTH='party envelope cool songkran umbrella key wai jasmine lantern wheel krathong gift'.split()
if __name__=='__main__':
    L=MONTH+['wave','point','thumb']
    h='<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="#7A000B"/>'
    for i,q in enumerate(L): h+=owner(q,110+i%8*185,470+i//8*480,1.55)
    open('own.html','w').write('<body style="margin:0">'+h+'</svg>')
