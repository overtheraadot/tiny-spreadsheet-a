import fs from'node:fs';
let I='/input',O='/output';
let V={e:'#VALUE!'},W={e:'#DIV/0!'},Y={e:'#REF!'},X={e:'#NAME?'},G={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'};
let ie=v=>v?.e;
let TH=e=>{throw e};
let C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let tk=s=>{let o=[],m;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:m[5]);return o};
let ps=s=>{let t=tk(s),i=0,op=v=>t[i]==v;
let E=l=>{let a=l>4?un():E(l+1),O=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^'],[]][l];while(O.includes(t[i])){let o=t[i++];a=['b',o,a,E(l+1)]}return a};
let pr=()=>{let x=t[i++];if(x[0]=='n'||x[0]=='s')return['l',x[1]];if(x[0]=='r'){let p=x[1].split(':'),a=C(p[0]);if(p.length==1)return['r',a[0],a[1]];let b=C(p[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(x[0]=='w'){if(op('(')){i++;let q=[];for(;!op(')');q.push(E(0)))if(q.length)i++;i++;return['f',x[1],q]}return x[1]=='TRUE'?['l',!0]:x[1]=='FALSE'?['l',!1]:['n',x[1]]}let e=E(0);i++;return e};
let un=()=>{let a=op('-')||op('+')?['u',t[i++],un()]:pr();while(op('%')){i++;a=['p',a]}return a};
return E(0)};
let wb=T=>{let at=new Map(),od=[];for(let L of T.split('\n')){if(!L)continue;let[r,s]=L.split('\t'),a=C(r),x={c:a[0],r:a[1]};if(s[0]=='='){x.a=ps(s.slice(1));od.push(r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at.set(x.r*32+x.c,x)}
let vl=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.b)return K;if(x.v===undefined){x.b=1;try{x.v=ev(x.a)??0}catch(e){x.v=e}x.b=0}return x.v};
let vt=(c,r)=>{let x=vl(c,r);if(ie(x))throw x;return x};
let NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let tN=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):(m=>m?(m[2]=='%'?+m[1]/100:+m[1]):TH(V))(NT.exec(v));
let tT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
let tB=v=>typeof v=='boolean'?v:v===null?!1:typeof v=='number'?v!==0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:TH(V))(v.toUpperCase());
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let o2=(a,b)=>{if(a===null)a=b===null?0:typeof b=='number'?0:typeof b=='string'?'':!1;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':!1;let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){let u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}let d=a-b;return d<0?-1:d>0?1:0};
let fn=x=>Number.isFinite(x)?x:U;
let ct=(A,a,b)=>{if(A.length<a||A.length>b)throw V};
let rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
let cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){if(at.get(r*32+c)?.b)throw K;o.push(vl(c,r))}return o};
let se=a=>{try{return ev(a)}catch{return null}};
let ns=A=>{let o=[];for(let a of A){let q=rc(a);if(q){for(let v of cs(q))if(ie(v))throw v;else if(typeof v=='number')o.push(v)}else o.push(tN(ev(a)))}return o};
let lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||ie(x)||rk(x)!=rk(v))continue;let o=o2(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
let g=a=>Math.trunc(tN(ev(a)));
let vr=(A,a,b)=>{ct(A,a,b);let v=ev(A[0]);if(v===null)throw G;let q=rc(A[1]);if(!q)throw V;return[v,q]};
let sd=(A,l)=>{ct(A,1,2);let t=tT(ev(A[0])),n=A.length==2?g(A[1]):1;if(n<0)throw V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
let pt=(A,k)=>{if(A.length-1)throw V;let n=Math.floor(tN(ev(A[0])));if(n<61||n>2958465)throw U;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
let sm=(A,d)=>{let x=ns(A),s=0;for(let y of x)s+=y;return d?x.length?fn(s/x.length):TH(W):fn(s)};
let mm=(A,h)=>{let x=ns(A);return x.length?Math[h?'max':'min'](...x):0};
let P={
SUM:A=>sm(A,0),
AVERAGE:A=>sm(A,1),
MIN:A=>mm(A,0),
MAX:A=>mm(A,1),
COUNT:A=>{let n=0;for(let a of A){let q=rc(a);if(q)for(let v of cs(q))typeof v=='number'&&n++;else{let v=se(a);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string')try{tN(v);n++}catch{}}}return n},
IF:A=>{ct(A,2,3);return tB(ev(A[0]))?ev(A[1]):A.length==3?ev(A[2]):!1},
VLOOKUP:A=>{let[v,q]=vr(A,3,4),c=g(A[2]),p=A.length==4?tB(ev(A[3])):!0;if(c<1)throw V;if(c>q[3]-q[1]+1)throw Y;let k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw G;return vt(q[1]+c-1,q[2]+k)},
INDEX:A=>{ct(A,2,3);let q=rc(A[0]);if(!q)throw V;let r=g(A[1]),c=1;if(A.length==3)c=g(A[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw Y;return vt(q[1]+c-1,q[2]+r-1)},
MATCH:A=>{let[v,q]=vr(A,2,3),t=1;if(A.length==3)t=Math.sign(g(A[2]));if(q[2]!=q[4]&&q[1]!=q[3])throw G;let k=lk(v,cs(q),t);if(k<0)throw G;return k+1},
CONCAT:A=>{let s='';for(let a of A){let q=rc(a);if(q){for(let v of cs(q))if(ie(v))throw v;else s+=tT(v)}else s+=tT(ev(a))}return s},
LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),
LEN:A=>{if(A.length-1)throw V;return tT(ev(A[0])).length},
DATE:A=>{if(A.length-3)throw V;let[y,m,d]=A.map(g);if(y<1900||y>9999)throw U;let o=y*12+m-1,yy=Math.floor(o/12),s=Date.UTC(yy,o-yy*12,1)/864e5+d+25568;if(s<61||s>2958465)throw U;return s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
let bn=(o,a,b)=>{let x=ev(a);if(o=='&')return tT(x)+tT(ev(b));if(o=='='||o[0]=='<'||o[0]=='>'){let z=o2(x,ev(b));return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}let n=tN(x),y=tN(ev(b));if(o=='+')return fn(n+y);if(o=='-')return fn(n-y);if(o=='*')return fn(n*y);if(o=='/')return y==0?TH(W):fn(n/y);if(n==0&&y==0)throw U;if(n==0&&y<0)throw W;let p=Math.pow(n,y);return Number.isNaN(p)?TH(U):fn(p)};
let ev=n=>{switch(n[0]){case 'l':return n[1];case 'r':return vt(n[1],n[2]);case 'g':throw V;case 'n':throw X;case 'u':if(n[1]=='+')return ev(n[2]);return -tN(ev(n[2]))||0;case 'p':return tN(ev(n[1]))/100;case 'f':{let f=P[n[1]];return f?f(n[2]):TH(X)}default:return bn(n[1],n[2],n[3])}};
let fm=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return od.map(r=>`${r}\t${fm(vl(...C(r)))}\n`).join('')};
for(let id of fs.readdirSync(I).sort()){let t;try{t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{continue}fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',wb(t))}
