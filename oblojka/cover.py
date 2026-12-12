import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
src,title,part,out=sys.argv[1:5]
bottom=sys.argv[5] if len(sys.argv)>5 else 'QISM'
W,H=1080,1920
im=Image.open(src).convert('RGB')
s=max(W/im.width,H/im.height); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
x=(im.width-W)//2; im=im.crop((x,(im.height-H)//2,x+W,(im.height-H)//2+H))
im=ImageEnhance.Brightness(im).enhance(0.55)
# vignette
v=Image.new('L',(W,H),0); d=ImageDraw.Draw(v); d.ellipse((-300,-200,W+300,H+200),fill=255); v=v.filter(ImageFilter.GaussianBlur(220))
im=Image.composite(im,Image.new('RGB',(W,H),(0,0,0)),v)
F='/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
def text(y,t,size,fill,stroke=0):
    f=ImageFont.truetype(F,size); d=ImageDraw.Draw(im)
    w=d.textlength(t,font=f)
    while w>W-90: size-=6; f=ImageFont.truetype(F,size); w=d.textlength(t,font=f)
    # glow
    g=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(g).text(((W-w)/2,y),t,font=f,fill=fill+(255,))
    im.paste(Image.new('RGB',(W,H),fill),(0,0),g.split()[3].filter(ImageFilter.GaussianBlur(28)).point(lambda a:int(a*0.7)))
    ImageDraw.Draw(im).text(((W-w)/2,y),t,font=f,fill=(255,255,255) if stroke else fill,stroke_width=stroke,stroke_fill=fill)
text(560,title,96,(235,235,235))
text(760,part,300,(220,20,20))
if bottom: text(1130,bottom,210,(220,20,20))
im.save(out,quality=92)
