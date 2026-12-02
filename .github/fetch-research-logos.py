import urllib.request, io, base64
from PIL import Image
urls=['https://www10.ku.edu.kw/sites/default/files/2023-11/logo-kunavy-bg-gray-200.png','https://www.ku.edu.kw/sites/default/files/2023-11/logo-kunavy-bg-gray-200.png','https://brand.ku.edu.kw/sites/default/files/styles/ckeditor_small/public/2025-03/kuw244947.png?itok=Sf5h3chI']
for url in urls:
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=15) as r: raw=r.read(8000000)
        im=Image.open(io.BytesIO(raw)).convert('RGBA');im.thumbnail((320,320),Image.Resampling.LANCZOS)
        bg=Image.new('RGB',im.size,'white');bg.paste(im,mask=im.getchannel('A'));out=io.BytesIO();bg.save(out,'WEBP',quality=80,method=6)
        print('LOGO_RESULT kuwait-university '+base64.b64encode(out.getvalue()).decode(),flush=True);break
    except Exception as e: print('LOGO_FAILED kuwait-university '+str(e),flush=True)
