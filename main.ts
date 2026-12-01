import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},W={e:'#NUM!'},A={e:'#N/A'},R={e:'#REF!'},Y={e:'#DIV/0!'},M={e:'#NAME?'},C={e:'#CIRC!'};
const isE=v=>!!v?.e,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';const chk=(a,l,h)=>a.length<l|a.length>h;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];const fin=x=>isFinite(x)?x:W;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(isN(v))return v;if(v==null)return 0;if(isE(v))return v;if(isB(v))return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):V};
const toT=v=>isS(v)?v:v==null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':!v?'0':''+ +v.toPrecision(15);
const toB=v=>{if(isB(v))return v;if(isE(v))return v;if(v==null)return false;if(isN(v))return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V};
const rk=v=>isN(v)?0:isS(v)?1:2;
const ord=(a,b)=>{if(a==null)a=isN(b)?0:isS(b)?'':false;if(b==null)b=isN(a)?0:isS(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a>b)-(a<b)};
function parse(s,P){const t=[...s.matchAll(TOK)];let i=0;
const op=v=>t[i]?.[5]===v;const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const p=x[3].replace(/\$/g,'').split(':').map(at),a=p[0],b=p[1]||a;for(let r=a[1];r<=b[1];r++)for(let c=a[0];c<=b[0];c++)P.add(r*32+c);return['g',a[0],a[1],b[0],b[1]]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'= <> < > <= >='.split(' '));return cmp()}
function wb(text){
const cells=new Map(),L=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),u=at(ref),k=u[1]*32+u[0],x={};if(s[0]=='='){x.d=new Set();x.a=parse(s.slice(1),x.d);L.push([ref,k])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(k,x)}
const deps=new Map();for(const[k,x]of cells)if(x.a)deps.set(k,[...x.d]);
const Z=(k,t,s)=>(deps.get(k)||[]).some(y=>y==t||!s.has(y)&&s.add(y)&&Z(y,t,s));const circ=new Set();for(const[k]of deps)Z(k,k,new Set([k]))&&circ.add(k);
function get(k){const x=cells.get(k);if(!x||!x.a)return x?x.v:null;if(circ.has(k))return C;if(x.v==null&&(x.v=ev(x.a))==null)x.v=0;return x.v}
const rc=n=>n[0]=='g'?n:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(r*32+c));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(isE(v))return v;if(isN(v))o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const wn=x=>{const v=toN(ev(x));return isE(v)?v:Math.trunc(v)};
const ag=(a,f)=>{const x=nums(a);if(isE(x))return x;let s=0;for(const y of x)s+=y;return f(x,s)};
const side=(a,l)=>{if(chk(a,1,2))return V;const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length>1?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};
const part=(a,k)=>{if(chk(a,1,1))return V;let n=toN(ev(a[0]));if(isE(n))return n;if((n=Math.floor(n))<61||n>2958465)return W;const s=new Date((n-25569)*864e5).toISOString();return+s.slice(k?k>1?8:5:0,k?k>1?10:7:4)};
const F={SUM:a=>ag(a,(x,s)=>fin(s)),AVERAGE:a=>ag(a,(x,s)=>x.length?fin(s/x.length):Y),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(isN(v))n++}else{const v=ev(x);if(isN(v))n++;else if(isB(v)||isS(v)&&toN(v)!==V)n++}}return n},
IF:a=>{if(chk(a,2,3))return V;const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{if(chk(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(isE(c))return c;const p=a.length>3?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;q[3]=q[1];const k=look(v,all(q),p?1:0);return k<0?A:get((q[2]+k)*32+q[1]+c-1)},
INDEX:a=>{if(chk(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length>2){c=wn(a[2]);if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return get((q[2]+r-1)*32+q[1]+c-1)},
MATCH:a=>{if(chk(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length>2){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(chk(a,1,1))return V;const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(chk(a,3,3))return V;const p=a.map(wn);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return W;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:W},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];case'g':return n[1]==n[3]&n[2]==n[4]?get(n[2]*32+n[1]):V;case'n':return M;case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return isE(x)?x:x?-x:0}
case'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100}
case'f':{const f=F[n[1]];return f instanceof Function?f(n[2]):M}
default:{const a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(isE(a))return a;if(isE(b))return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o[0]=='<'?c<=(o[1]?0:-1):c>=(o[1]?0:1)}const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?Y:fin(x/y);if(x==0&&y==0)return W;if(x==0&&y<0)return Y;const p=Math.pow(x,y);return p!=p?W:fin(p)}}}
const fmt=v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):''+(v||0);return L.map(o=>o[0]+'\t'+fmt(get(o[1]))+'\n').join('')}
for(const id of b(I).sort()){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
