import urllib.request, io, base64, concurrent.futures
from PIL import Image
urls = {"menacomm-2025":"https://media.licdn.com/dms/image/v2/D4D22AQFb5Xl3uaqsSA/feedshare-shrink_800/feedshare-shrink_800/0/1725531924156?e=2147483647&t=AQkkRJAaCq2u5UThUCVAWt3PVdLEQPrptHVGu41_w5A&v=beta","iconet":"https://events.bau.edu.lb/ICONET26/Content/img/Sponsors/ICONET26.png","ntms":"https://ntms.dnac.org/wp-content/uploads/2024/09/cropped-logo.png","ficloud":"https://www.ficloud.org/2025/images/filogo.jpg","wcaisr":"https://www.cuchd.in/conference/wcaisr-2027/assets/images/wcaisr-logo.png","inderscience":"https://pbs.twimg.com/profile_images/1078549663408635905/vhgliUd-_400x400.jpg","sage":"https://seeklogo.com/images/S/sage-publishing-logo-2CFBD987EE-seeklogo.com.png","kuwait-university":"https://brand.ku.edu.kw/sites/default/files/styles/scale_1920/public/2025-03/kuw244981.png?itok=FbKsevib","ijpds":"https://bpb-eu-w2.wpmucdn.com/sites.swansea.ac.uk/dist/1/19/files/2018/11/dry6ualx0aa5bp_-e1542021005241.jpg","springer-nature":"https://images.simplywall.st/asset/logos/www.springernature.com?size=40","ssrn":"https://images.ctfassets.net/o78em1y1w4i4/2UosyIN5GbjZb6offjJC1q/ad714e18088f0bfb3686b0b0411dd343/ssrn-logo.png?fm=webp&q=75&w=750","arxiv":"https://cdncom.t3gemstone.org/forum/original/1X/cd49b65780faf86c14ed9761c9c522acfb73adde.png"}
def get(item):
    key,url=item
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0','Accept':'image/*,*/*;q=0.8'})
        with urllib.request.urlopen(req,timeout=15) as r:
            raw=r.read(8_000_001)
        if len(raw)>8_000_000: raise ValueError('too large')
        im=Image.open(io.BytesIO(raw)); im.load(); im=im.convert('RGBA'); im.thumbnail((320,320),Image.Resampling.LANCZOS)
        bg=Image.new('RGB',im.size,'white');bg.paste(im,mask=im.getchannel('A'))
        out=io.BytesIO();bg.save(out,'WEBP',quality=80,method=6)
        return 'LOGO_RESULT '+key+' '+base64.b64encode(out.getvalue()).decode()
    except Exception as e: return 'LOGO_FAILED '+key+' '+str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for line in ex.map(get,urls.items()): print(line,flush=True)
