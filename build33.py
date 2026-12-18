from pathlib import Path as P
import base64,json,re,zipfile
k=P('kesif')
assets={p.stem:'data:'+('font/ttf' if p.suffix=='.ttf' else 'image/webp')+';base64,'+base64.b64encode(p.read_bytes()).decode() for p in k.iterdir() if p.suffix in ('.webp','.ttf')}
def page(p,child=False):
 s=p.read_text()
 s=re.sub(r'<script src="https:[^"]+"></script>|<script>\s*tailwind.config.*?</script>|<link [^>]*https:[^>]*>','',s,flags=re.S)
 s=re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',lambda m:'<style>'+(p.parent/m[1]).read_text()+'</style>',s)
 s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(p.parent/m[1]).read_text()+'\n</script>',s)
 if child:
  s=s.replace('<head>','<head><style>*{box-sizing:border-box}body{line-height:1.45}button{cursor:pointer}button,input{font:inherit}[hidden]{display:none!important}</style>')
  s=s.replace('</body>',"""<script>document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.download||a.getAttribute('href').startsWith('data:'))return;e.preventDefault();const href=a.getAttribute('href');if(href==='oyunlar.html')parent.gallery();else if(href==='destan-avi.html')parent.openPlay(2);else if(href==='canakkale.html')parent.read(6);else if(href==='istanbul.html')parent.read(5);else parent.home()})</script></body>""")
  s=s.replace('../kesif/kahraman.webp','@@kahraman@@').replace('../kesif/vadi.webp','@@vadi@@')
 return re.sub(r'url\(([a-z]+)\.(webp|ttf)\)',lambda m:'url(@@'+m[1]+'@@)' if child else 'var(--file-'+m[1]+')',s)
templates=[page(P('pages',n+'.html'),True) for n in ['okcu','malazgirt','destan-avi','gemiler','nusret','studyo','atolye']]
code='const files33='+json.dumps(assets)+';const templates33='+json.dumps(templates,ensure_ascii=False).replace('<',chr(92)+'u003c')+""";window.offlinePage=i=>templates33[i].replace(/@@([a-z]+)@@/g,(_,key)=>files33[key]);"""
# CSS custom properties cannot be used in @font-face
s=page(k/'index.html').replace('var(--file-orhon)','url('+assets['orhon']+')')
s=re.sub(r'"(foto/[a-z0-9]+[.]webp)"',lambda m:'"data:image/webp;base64,'+base64.b64encode(P(m[1]).read_bytes()).decode()+'"',s)
s=s.replace('<header>','<script>'+code+"""if(document.documentElement)for(const [key,val] of Object.entries(files33))document.documentElement.style.setProperty('--file-'+key,'url('+val+')');</script><header>""",1)
P('Destanlar-V4.0.html').write_text(s)
with zipfile.ZipFile('Destanlar-V4.0.zip','w',zipfile.ZIP_DEFLATED) as z:
 for path in ['index.html','css/*.css','pages/*.html','data/stories/*.js','js/*.js','js/games/*.js','kesif/*','foto/*.webp','SINIRLAR.md','OKU.md','KAPSAM.md','Soru-defteri.md','test-kesif.cjs','kontrol.cjs','build33.py','single.cjs','atolye-test.cjs','avci-test.cjs','defter-test.cjs','tailwind.config.cjs','netlify.toml','_headers','TW-LICENSE.txt']:
  for p in P('.').glob(path):z.write(p)
