import json,sys
d=json.load(open(sys.argv[1]))
M={6:'#',22:'h',23:'h',24:'H',15:'g',11:'m',14:'n',25:'P',12:'D',48:'D',3:'1',51:'2',33:'R',34:'o',39:'p',53:'c',52:'B',46:'K'}
out={}
for rid in [3,5,7,11,15,12]:
    r=[x for x in d['rooms'] if x and x['index']==rid][0]
    W=(r['w']+31)//32; H=(r['h']+31)//32
    g=[['.']*W for _ in range(H)]
    off=set()
    for i in r['instances']:
        c=M.get(i['obj'])
        if not c: continue
        if i['x']%32 or i['y']%32: off.add((i['obj'],i['x']%32,i['y']%32))
        cx,cy=i['x']//32,i['y']//32
        if 0<=cx<W and 0<=cy<H:
            if g[cy][cx] in '.#Hh' or c in '12DPB': g[cy][cx]=c
    out[r['name']]=[''.join(row) for row in g]
    print(r['name'],W,H,'offgrid',off)
    print('\n'.join(out[r['name']]))
json.dump(out,open(sys.argv[2],'w'))
