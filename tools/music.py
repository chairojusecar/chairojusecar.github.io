# ดนตรีประกอบวิดีโอหน้าร้าน แต่งและสร้างเสียงด้วยโค้ดนี้ทั้งหมด ไม่ได้ใช้เพลงหรือเสียงของคนอื่น
# รัน: python3 tools/music.py (หลัง tools/reel.py) ต้องมี numpy scipy และ ffmpeg
import numpy as np,subprocess,os,tempfile
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
R=48000;T=17.5;N=int(R*T);BAR=T/8;Q=BAR/4;rng=np.random.default_rng(5)
L=np.zeros((N,2)) # ทุกเสียงที่ยาวเกินท้ายเพลงจะวนไปต่อที่ต้นเพลง จึงวนได้ไม่สะดุด
hz=lambda m:440*2**((m-69)/12)
def put(s,t,g,pan=0.):
    i=(int(t*R)+np.arange(len(s)))%N
    np.add.at(L[:,0],i,s*g*np.cos((pan+1)*np.pi/4));np.add.at(L[:,1],i,s*g*np.sin((pan+1)*np.pi/4))
def env(n,a,d):
    t=np.arange(n)/R;return np.minimum(t/a,1)*np.exp(-t/d)*np.minimum((n-np.arange(n))/(R*.03),1)
def pluck(m,d=.55,l=1.6): # เสียงดีดนุ่มๆ
    n=int(l*R);t=np.arange(n)/R;f=hz(m);return sum(a*np.sin(2*np.pi*f*k*t*(1+.0002*k*k))*np.exp(-t*(k-1)*3.2) for k,a in((1,1),(2,.42),(3,.2),(4,.09),(5,.04)))*env(n,.004,d)
def bell(m): # ทำนอง เสียงคล้ายระนาดเหล็ก
    n=int(2.2*R);t=np.arange(n)/R;f=hz(m);return (np.sin(2*np.pi*f*t)+.28*np.sin(2*np.pi*f*4*t)*np.exp(-t*9)+.12*np.sin(2*np.pi*f*2*t))*env(n,.003,.7)
def pad(m,l):
    n=int(l*R);t=np.arange(n)/R;f=hz(m);s=sum(np.sin(2*np.pi*f*k*(1+c)*t+k)/k**1.8 for k in(1,2,3) for c in(-.0018,.0018));e=np.minimum(1,np.minimum(t/.5,(l-t)/.6));return s*e*e*(3-2*e)
def bass(m,l):
    n=int(l*R);t=np.arange(n)/R;f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*env(n,.012,.6)
def kick():
    n=int(.3*R);t=np.arange(n)/R;return np.sin(2*np.pi*(48*t+(1-np.exp(-t*32))*1.9))*np.exp(-t*13)
sos=butter(3,[5500,12000],'bandpass',fs=R,output='sos')
def shake(d):
    n=int(.12*R);return sosfilt(sos,rng.normal(size=n))*env(n,.012,d)
snap_s=butter(2,[1200,4200],'bandpass',fs=R,output='sos')
def snap():
    n=int(.16*R);return sosfilt(snap_s,rng.normal(size=n))*env(n,.001,.028)
# C G Am F C/E G F G
CH=[(48,(60,64,67,72)),(43,(59,62,67,71)),(45,(60,64,69,72)),(41,(60,65,69,72)),(40,(60,64,67,72)),(43,(59,62,67,74)),(41,(60,65,69,72)),(43,(59,62,65,71))]
MEL=[(0,76,0),(0,79,1.5),(0,84,2.5),(1,83,0),(1,79,1.5),(2,76,0),(2,81,1.5),(2,84,2.5),(3,81,0),(3,79,2),(4,76,0),(4,79,1.5),(4,84,2.5),(5,86,0),(5,83,1.5),(6,84,0),(6,81,1.5),(6,77,2.5),(7,79,0),(7,74,2)]
for b,(lo,c) in enumerate(CH):
    t=b*BAR
    for k,i in enumerate((0,2,1,3,2,1,3,2)): put(pluck(c[i]),t+k*Q/2+(0 if k%2==0 else .012),.17 if k%4==0 else .12,-.35 if k%2 else .3)
    for i,m in enumerate(c[:3]): put(pad(m,BAR+.55),t-.25,.026,(-.6,.6,0)[i])
    for q,g in((0,.3),(1.5,.17),(2.5,.22)): put(bass(lo,.9),t+q*Q,g)
    for q in(0,2): put(kick(),t+q*Q,.32)
    for q in(1,3): put(snap(),t+q*Q,.3,.12)
    for k in range(8): put(shake(.022 if k%2 else .035),t+k*Q/2,.09 if k%2 else .05,.4)
for b,m,q in MEL: put(bell(m),b*BAR+q*Q,.15,-.08)
# ก้องเบาๆ แบบวนรอบ
F=np.fft.rfft(L,axis=0);n=int(1.1*R);ir=np.zeros((N,2));ir[:n]=rng.normal(size=(n,2))*np.exp(-np.arange(n)/R*5.5)[:,None];ir[:int(.018*R)]=0
ir=np.fft.irfft(np.fft.rfft(ir,axis=0)*(1/(1+(np.fft.rfftfreq(N,1/R)/4200)**2))[:,None],n=N,axis=0);ir/=np.sqrt((ir**2).sum(0))
L=L+.2*np.fft.irfft(F*np.fft.rfft(ir,axis=0),n=N,axis=0)
L=np.tanh(L/np.abs(L).max()*1.25);L*=.72/np.abs(L).max()
w=tempfile.mktemp('.wav');wavfile.write(w,R,(L*32767).astype('i2'))
for f in('video/shop.mp4','video/shop-m.mp4'):
    o=f+'.tmp.mp4';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','96k','-t',str(T),'-movflags','+faststart',o],check=True);os.replace(o,f);print(f,os.path.getsize(f)//1024,'KB')
if os.environ.get('KEEP'): os.replace(w,os.environ['KEEP'])
print('rms dB',20*np.log10(np.sqrt((L**2).mean())),'seam',np.abs(L[0]-L[-1]).max(),'peak',np.abs(L).max())
