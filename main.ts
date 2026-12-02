import{mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),K=v=>v&&typeof v=='object'&&typeof v.e=='string',fl=Math.floor;
const V=E('#VALUE!'),U=E('#NUM!'),D=E('#DIV/0!'),Q=E('#N/A'),B=E('#REF!'),J=E('#CIRC!'),X=E('#NAME?');
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RS;
function P(s){
RS=[];
const t=[];
let m;
T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let i=0;
const o=v=>t[i]&&t[i][9]==v;
const xp=v=>{if(!o(v))throw 0;i++;};
const LV=['<><=>=<','&','+-','*/','^'];
const e=l=>{
if(l>4){let a=u();while(o('%')){i++;a=['b','/',a,['l',100]];}return a;}
let a=e(l+1);
while(t[i]&&LV[l].includes(t[i][9]))a=['b',t[i++][9],a,e(l+1)];
return a;
};
const q=()=>{
const x=t[i++];
if(x[1]!==undefined)return['l',+x[1]];
if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){
const a=x[4].charCodeAt(0)-64,r=+x[5];
if(x[6]===undefined){const n=['g',a,r,a,r,1];RS.push(n);return n;}
const b=x[6].charCodeAt(0)-64,d=+x[7],n=['g',Math.min(a,b),Math.min(r,d),Math.max(a,b),Math.max(r,d)];
RS.push(n);
return n;
}
if(x[8]!==undefined){
const w=x[8].toUpperCase();
if(o('(')){
i++;
const a=[];
if(!o(')'))for(;;){a.push(e(0));if(!o(','))break;i++;}
xp(')');
return['f',w,a];
}
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];
return['f',w,[]];
}
const y=e(0);
xp(')');
return y;
};
const u=()=>o('-')?(i++,['b','-',['l',0],u()]):o('+')?(i++,u()):q();
const y=e(0);
return y;
}
function G(x){
const A=new Map(),O2=[];
for(const L of x.split('\n')){
if(!L)continue;
const[f,s]=L.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),z={c,r};
if(s[0]=='='){z.a=P(s.slice(1));z.s=RS;z.f=1;O2.push([f,c,r]);}
else z.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
A.set(r*32+c,z);
}
const S=[...A.values()].filter(z=>z.f);
for(const f of S){
const o=[];
for(const n of f.s){
if(n[5]){const z=A.get(n[2]*32+n[1]);if(z!==undefined&&z.f)o.push(z);}
else for(const y of S)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.push(y);
}
f.d=o;
}
const Y=new Set();
for(const f of S){
const sn=new Set();
const dfs=x=>{
for(const w of x.d){
if(w===f)return 1;
if(!sn.has(w)){sn.add(w);if(dfs(w))return 1;}
}
return 0;
};
if(dfs(f))Y.add(f);
}
const v=(c,r)=>{
const z=A.get(r*32+c);
if(z===undefined)return null;
if(!z.f)return z.v;
if(Y.has(z))return J;
if(z.v===undefined)z.v=ev(z.a)??0;
return z.v;
};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const n2=z=>typeof z=='number'?z:z===null?0:K(z)?z:typeof z=='boolean'?z?1:0:(m=NT.exec(z))===null?V:m[2]=='%'?+m[1]/100:+m[1];
const t2=z=>typeof z=='string'?z:z===null?'':K(z)?z:typeof z=='boolean'?z?'TRUE':'FALSE':''+ +z.toPrecision(15);
const b2=z=>typeof z=='boolean'?z:K(z)?z:z===null?false:typeof z=='number'?z!==0:(z=z.toUpperCase())=='TRUE'?true:z=='FALSE'?false:V;
const rk=z=>typeof z=='number'?0:typeof z=='string'?1:2;
const od=(a,b)=>{
a=a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
b=b===null?(typeof a=='number'?0:typeof a=='string'?'':false):b;
const x=rk(a),y=rk(b);
return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:(a=+a)<(b=+b)?-1:a>b?1:0;
};
const al=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(v(c,r));return o;};
const nm=a=>{
const o=[];
for(const n of a){
if(n[0]=='g'){for(const z of al(n)){if(K(z))return z;if(typeof z=='number')o.push(z);}}
else{const z=n2(ev(n));if(K(z))return z;o.push(z);}
}
return o;
};
const lk=(z,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||z===null||K(x)||K(z)||rk(x)!=rk(z))continue;
const o=od(x,z);
if(t===0){if(o===0)return k;continue;}
if(t==1?o<=0:o>=0)f=k;else break;
}
return f;
};
const wh=z=>K(z)?z:Math.trunc(z);
const fn=z=>isFinite(z)?z:U;
const ck=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
function sd(a,l){
const t=t2(ev(a[0]));
if(K(t))return t;
const n=a.length==2?wh(n2(ev(a[1]))):1;
if(K(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n);
}
function pt(a,k){
let n=n2(ev(a[0]));
if(K(n))return n;
n=fl(n);
if(n<61||n>2958465)return U;
const t=new Date(-2209161600000+n*864e5);
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];
}
const ag=(a,f)=>{const x=nm(a);return K(x)?x:f(x);};
const F={
__proto__:null,
SUM:a=>ag(a,x=>{let s=0;for(const z of x)s+=z;return fn(s);}),
AVERAGE:a=>ag(a,x=>{if(!x.length)return D;let s=0;for(const z of x)s+=z;return fn(s/x.length);}),
MIN:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const z of x)if(z<m)m=z;return m;}),
MAX:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const z of x)if(z>m)m=z;return m;}),
COUNT:a=>{
let n=0;
for(const x of a){
if(x[0]=='g'){for(const z of al(x))if(typeof z=='number')n++;continue;}
const z=ev(x);
if(typeof z=='number')n++;
else if(typeof z=='boolean'||(typeof z=='string'&&!K(n2(z))))n++;
}
return n;
},
IF:ck(a=>{
const c=b2(ev(a[0]));
if(K(c))return c;
if(c)return ev(a[1]);
return a.length==3?ev(a[2]):false;
},2,3),
VLOOKUP:ck(a=>{
const z=ev(a[0]);
if(K(z))return z;
if(z===null)return Q;
const q=a[1];
if(q[0]!='g')return V;
const c=wh(n2(ev(a[2])));
if(K(c))return c;
const p=a.length==4?b2(ev(a[3])):true;
if(K(p))return p;
if(c<1)return V;
if(c>q[3]-q[1]+1)return B;
const k=lk(z,al(['g',q[1],q[2],q[1],q[4]]),p?1:0);
if(k<0)return Q;
return v(q[1]+c-1,q[2]+k);
},3,4),
INDEX:ck(a=>{
const q=a[0];
if(q[0]!='g')return V;
let r=wh(n2(ev(a[1])));
if(K(r))return r;
let c=1;
if(a.length==3){c=wh(n2(ev(a[2])));if(K(c))return c;}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return B;
return v(q[1]+c-1,q[2]+r-1);
},2,3),
MATCH:ck(a=>{
const z=ev(a[0]);
if(K(z))return z;
if(z===null)return Q;
const q=a[1];
if(q[0]!='g')return V;
let t=1;
if(a.length==3){t=wh(n2(ev(a[2])));if(K(t))return t;t=Math.sign(t);}
if(q[2]!=q[4]&&q[1]!=q[3])return Q;
const k=lk(z,al(q),t);
return k<0?Q:k+1;
},2,3),
CONCAT:a=>{
let s='';
for(const x of a){
for(const z of x[0]=='g'?al(x):[ev(x)]){
const t=t2(z);
if(K(t))return t;
s+=t;
}
}
return s;
},
LEFT:ck(a=>sd(a,1),1,2),
RIGHT:ck(a=>sd(a,0),1,2),
LEN:ck(a=>{
const t=t2(ev(a[0]));
return K(t)?t:t.length;
},1,1),
DATE:ck(a=>{
const p=a.map(x=>wh(n2(ev(x))));
for(const z of p)if(K(z))return z;
const[y,m,d]=p;
if(y<1900||y>9999)return U;
const o=y*12+(m-1),yy=fl(o/12);
if(yy<1900||yy>9999)return U;
const s=(Date.UTC(yy,o-yy*12,d)+2209161600000)/864e5;
if(!(s>=61&&s<=2958465))return U;
return s;
},3,3),
YEAR:ck(a=>pt(a,0),1,1),
MONTH:ck(a=>pt(a,1),1,1),
DAY:ck(a=>pt(a,2),1,1),
};
function bo(op,a,b){
if(op=='&'){
const s=t2(a),t=t2(b);
return K(s)?s:K(t)?t:s+t;
}
if(op=='='||op=='<>'||op=='<'||op=='>'||op=='<='||op=='>='){
if(K(a))return a;
if(K(b))return b;
const o=od(a,b);
return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;
}
const x=n2(a);
if(K(x))return x;
const y=n2(b);
if(K(y))return y;
if(op=='+'||op=='-'||op=='*'||op=='/'){
if(op=='/'&&y===0)return D;
return fn(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y);
}
if(x===0&&y===0)return U;
if(x===0&&y<0)return D;
const p=x**y;
return p!==p?U:fn(p);
}
const H={
l:n=>n[1],
g:n=>n[5]?v(n[1],n[2]):V,
f:n=>{const q=F[n[1]];return q===undefined?X:q(n[2]);},
b:n=>bo(n[1],ev(n[2]),ev(n[3])),
};
function ev(n){return H[n[0]](n);}
const fm=z=>K(z)?z.e:typeof z=='boolean'?z?'TRUE':'FALSE':typeof z=='string'?JSON.stringify(z):''+z;
return O2.map(a=>a[0]+'\t'+fm(v(a[1],a[2]))+'\n').join('');
}
for(const id of R(I)){
M(O+'/'+id,{recursive:true});
W(O+'/'+id+'/values.txt',G(F(I+'/'+id+'/workbook.txt','utf8')));
}
