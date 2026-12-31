# วิดีโอสั้นจากรูปจริงของร้านและรถ แล้วรัน tools/music.py ต่อเพื่อใส่เสียง รัน: python3 tools/reel.py ต้องมี opencv และ ffmpeg
import cv2,numpy as np,subprocess,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
FPS,D,X=24,2.5,.55 # วินาทีต่อภาพ และช่วงเปลี่ยนภาพ
# รูป, จุดเริ่ม (x,y,ซูม), จุดจบ จุดเป็นสัดส่วนของรูป
S=[('shopfront.webp',(.38,.5,1.0),(.60,.5,1.0)),('cars/yaris-front.jpg',(.47,.5,1.0),(.45,.55,1.07)),('cars/mirage-front-left.jpg',(.52,.58,1.07),(.5,.58,1.0)),('cars/vios-e-front-left.jpg',(.52,.56,1.0),(.52,.58,1.07)),('cars/yaris-grey-front-left.jpg',(.5,.56,1.06),(.5,.56,1.0)),('cars/attrage-front-left.jpg',(.5,.55,1.0),(.47,.55,1.06)),('cars/vios-e-right.jpg',(.5,.55,1.06),(.5,.55,1.0))]
def make(W,H,out,crf):
    I=[cv2.imread(s[0]) if not s[0].endswith('webp') else cv2.imread(s[0],1) for s in S]
    def shot(i,t):
        im=I[i];h,w=im.shape[:2];a,b=S[i][1],S[i][2];e=t
        x,y,z=[p+(q-p)*e for p,q in zip(a,b)];k=max(W/w,H/h)*z
        cx=min(max(x*w,W/2/k),w-W/2/k);cy=min(max(y*h,H/2/k),h-H/2/k)
        return cv2.warpAffine(im,np.array([[k,0,W/2-cx*k],[0,k,H/2-cy*k]],'f'),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    n=len(S);T=D+X;N=int(n*D*FPS)
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','slow','-crf',str(crf),'-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
    for f in range(N):
        t=f/FPS;i=int(t//D);u=t-i*D # ภาพ i เริ่มที่ i*D และซ้อนต่ออีก X วินาที
        F=shot(i,(u+0)/T)
        if u<X:
            q=u/X;q=q*q*(3-2*q);O=shot((i-1)%n,(D+u)/T);bar=int(W*.16);c=int(-bar+(W+bar)*q)
            m=max(c,0);G=O.copy();G[:,:m]=F[:,:m];G[:,max(c,0):max(min(c+bar,W),0)]=(37,196,255);F=G
        if f==int(FPS*1.2): cv2.imwrite(out.replace('.mp4','.jpg'),F,[cv2.IMWRITE_JPEG_QUALITY,82])
        p.stdin.write(F.tobytes())
    p.stdin.close();p.wait();print(out,os.path.getsize(out)//1024,'KB',N/FPS,'s')
make(1280,720,'video/shop.mp4',27);make(800,640,'video/shop-m.mp4',28)
