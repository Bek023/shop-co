import re,sys
t=open('/Users/bek/shop-co/src/data/products.ts').read(); bad=0
ok={'shorts':{'bermudaShorts'},'jeans':{'skinnyJeans','fadedJeans'},'shirts':{'checkeredShirt','verticalStripedShirt'}}
tee={'sleeveStripedTShirt','blackStripedTShirt','courageTShirt','gradientTShirt','poloTipping','tShirtTape'}
b=re.split(r'\n  \{\n',t)[1:]; counts=[]
for x in b:
    im=set(re.findall(r'\w+',re.search(r'images: \[([^\]]*)\]',x).group(1))); ty=re.search(r"type: '([^']+)'",x).group(1); counts.append(int(re.search(r'reviewCount: (\d+)',x).group(1)))
    if not im<=ok.get(ty,tee): bad+=1; print('wrong picture',re.search(r"id: '([^']+)'",x).group(1),im)
print(len(b),'products, wrong pictures',bad,'reviewCount',sorted(set(counts)))
sys.exit(bad>0 or len(set(counts))<4)
