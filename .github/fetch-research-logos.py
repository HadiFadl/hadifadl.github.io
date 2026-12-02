import urllib.request, ssl, io, base64
from PIL import Image
url='https://brand.ku.edu.kw/sites/default/files/styles/scale_1920/public/2025-03/kuw244981.png?itok=FbKsevib'
# Public image only; university server's incomplete certificate chain prevents validation.
# No credentials or private data are sent; compare resulting image visually to official branding.
with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=20,context=ssl._create_unverified_context()) as r: raw=r.read(8000000)
im=Image.open(io.BytesIO(raw)).convert('RGBA');im.thumbnail((320,320),Image.Resampling.LANCZOS)
bg=Image.new('RGB',im.size,'white');bg.paste(im,mask=im.getchannel('A'));out=io.BytesIO();bg.save(out,'WEBP',quality=85,method=6)
print('LOGO_RESULT kuwait-university '+base64.b64encode(out.getvalue()).decode(),flush=True)
