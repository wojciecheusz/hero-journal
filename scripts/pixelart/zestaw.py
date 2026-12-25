"""Buduje wszystkie grafiki: python3 scripts/pixelart/zestaw.py (numpy, Pillow, scipy).
Motywy kampanii i ozdoby jako osobne pliki, zestaw uniwersalny jako jeden arkusz na styl (pola 66x82 z powielonym brzegiem)."""
import json,os
from wydarzenia import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/look/pixel'); K=12
ALL={**ZNAKI,**P_,**M_,**L_,**W_,**Z_}
assert len(ALL)==sum(map(len,(ZNAKI,P_,M_,L_,W_,Z_))) and not set(ALL)&set(SC)
if __name__=='__main__':
    ids=list(ALL); R_=-(-len(ids)//K)
    for st in PAL:
        for n,f in SC.items(): f().img(PAL[st]).save(f'{OUT}/{n}-{st}.png',optimize=True)
        A=np.zeros((R_*82,K*66,4),np.uint8)
        for i,n in enumerate(ids): y,x=i//K*82,i%K*66; A[y:y+82,x:x+66]=np.pad(np.array(ALL[n]().img(PAL[st])),((1,1),(1,1),(0,0)),'edge')
        Image.fromarray(A).save(f'{OUT}/zestaw-{st}.png',optimize=True)
    for n,(f,st) in OZDOBY.items(): f().img(PAL[st]).save(f'{OUT}/{n}.png',optimize=True)
    json.dump({'cols':K,'rows':R_,'ids':ids},open(f'{OUT}/zestaw.json','w'),separators=(',',':'))
