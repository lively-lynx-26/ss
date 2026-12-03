// lively-lynx-26
import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',M=Math;
const E=i=>({e:['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][i-1]});
const F=x=>Number.isFinite(x)?x:E(6);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>(t=>t===0?v:t===3?0:t===4?v:t===2?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E(2))(NT.exec(v)))(R(v));
const S=v=>(t=>t===1?v:t===3?'':t===4?v:t===2?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15)))(R(v));
const B=v=>(t=>t===2?v:t===4?v:t===3?false:t===0?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E(2))(v.toUpperCase()))(R(v));
const R=v=>v===null?3:v?.e?4:typeof v=='number'?0:typeof v=='string'?1:2;
const K=(x,y)=>{if(x===null&&y===null)return 0;if(x===null)x=[0,'',false][R(y)];if(y===null)y=[0,'',false][R(x)];let p=R(x),q=R(y);if(p!==q)return p<q?-1:1;if(p===1){let s=x.toLowerCase(),t=y.toLowerCase();return s<t?-1:s>t?1:0;}return x<y?-1:x>y?1:0;};
const T=v=>v?.e?v:M.trunc(v);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=s=>{let t=[],m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);let i=0;
const o=v=>t[i]?.[5]===v;
const bin=(n,ps)=>()=>{let a=n();while(ps.includes(t[i]?.[5])){let p=t[i++][5];a=['b',p,a,n()];}return a;};
const prim=()=>{let x=t[i++];if(x[1]!==undefined)return['l',+x[1]];if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!==undefined){let v=x[3].replaceAll('$','').split(':'),a=A(v[0]),b=v[1]===undefined?a:A(v[1]);return v[1]===undefined?['r',a[0],a[1]]:['g',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];}if(x[4]!==undefined){let w=x[4].toUpperCase();if(o('(')){i++;let a=[];if(!o(')')){a.push(cmp());while(o(',')){i++;a.push(cmp());}}i++;return['f',w,a];}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];}if(x[5]==='('){let e=cmp();i++;return e;}throw 0;};
const un=()=>o('-')||o('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();while(o('%')){i++;a=['p',a];}return a;};
const pw=bin(pc,['^']),pd=bin(pw,['*','/']),sm=bin(pd,['+','-']),cc=bin(sm,['&']),cmp=bin(cc,['=','<>','<','>','<=','>=']);
return cmp();};
let C,Y,FL;
const G=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E(7);if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const W=(n,f)=>{let k=n[0];if(k==='r'||k==='g')return f(n);let c=k==='f'?n[2]:k==='b'?[n[2],n[3]]:k==='u'?[n[2]]:k==='p'?[n[1]]:0;if(c)for(let a of c)W(a,f);};
const DP=f=>{let s=new Set();W(f.a,n=>{if(n[0]==='r'){let x=C.get(n[2]*32+n[1]);if(x&&x.a)s.add(x);}else for(let g of FL)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);});return[...s];};
const cyc=()=>{let D=new Map(FL.map(f=>[f,DP(f)]));Y=new Set();for(let f of FL){let s=new Set([f]);let w=x=>D.get(x).some(d=>d===f||!s.has(d)&&(s.add(d),w(d)));if(w(f))Y.add(f);}};
const Q=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const C2=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const NM=a=>{let o=[];for(let n of a){let q=Q(n);if(q){for(let v of C2(q)){if(v?.e)return v;if(R(v)===0)o.push(v);}}else{let v=N(ev(n));if(v?.e)return v;o.push(v);}}return o;};
const ST=(a,b)=>R(a)===R(b)&&R(a)<3;
const LK=(v,l,t)=>{let f=-1,k=0;for(;k<l.length;k++){let x=l[k];if(!ST(x,v))continue;let d=K(x,v);if(t===0){if(d===0)return k;}else if(t===1?d<=0:d>=0)f=k;else break;}return f;};
const ev=n=>{let k=n[0];if(k==='l')return n[1];if(k==='r')return G(n[1],n[2]);if(k==='g')return E(2);if(k==='n')return E(4);if(k==='u'){let v=ev(n[2]);if(n[1]==='+')return v;let x=N(v);return x?.e?x:-x;}if(k==='p'){let x=N(ev(n[1]));return x?.e?x:x/100;}if(k==='f'){let f=FN[n[1]];return f?f(n[2]):E(4);}return BI(n[1],ev(n[2]),ev(n[3]));};
const BI=(o,a,b)=>{if(o==='&'){let s=S(a);if(s?.e)return s;let t=S(b);return t?.e?t:s+t;}if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(a?.e)return a;if(b?.e)return b;let d=K(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;}let x=N(a);if(x?.e)return x;let y=N(b);if(y?.e)return y;if(o==='^'){if(x===0&&y===0)return E(6);if(x===0&&y<0)return E(1);let p=M.pow(x,y);return Number.isNaN(p)?E(6):F(p);}let z=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:y===0?E(1):x/y;return z?.e?z:F(z);};
const SI=(a,l)=>{if(a.length<1||a.length>2)return E(2);let t=S(ev(a[0]));if(t?.e)return t;let n=a.length===2?T(N(ev(a[1]))):1;if(n?.e)return n;if(n<0)return E(2);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const PA=(a,k)=>{if(a.length!==1)return E(2);let n=N(ev(a[0]));if(n?.e)return n;n=M.floor(n);if(n<61||n>2958465)return E(6);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const H=(a,f)=>{let x=NM(a);return x?.e?x:f(x);};
const FN={
SUM:a=>H(a,x=>{let s=0;for(let v of x)s+=v;return F(s);}),
AVERAGE:a=>H(a,x=>{if(!x.length)return E(1);let s=0;for(let v of x)s+=v;return F(s/x.length);}),
MIN:a=>H(a,x=>{let m=x.length?x[0]:0;for(let v of x)if(v<m)m=v;return m;}),
MAX:a=>H(a,x=>{let m=x.length?x[0]:0;for(let v of x)if(v>m)m=v;return m;}),
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q){for(let v of C2(q))if(R(v)===0)n++;continue;}let v=ev(x);if(R(v)===0)n++;else if(R(v)===2||(R(v)===1&&!N(v)?.e))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return E(2);let c=B(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(2);let v=ev(a[0]);if(v?.e)return v;if(v===null)return E(5);let q=Q(a[1]);if(!q)return E(2);let c=T(N(ev(a[2])));if(c?.e)return c;let p=a.length===4?B(ev(a[3])):true;if(p?.e)return p;if(c<1)return E(2);if(c>q[3]-q[1]+1)return E(3);let k=LK(v,C2(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E(5);return G(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return E(2);let q=Q(a[0]);if(!q)return E(2);let r=T(N(ev(a[1])));if(r?.e)return r;let c=1;if(a.length===3){c=T(N(ev(a[2])));if(c?.e)return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(2);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(3);return G(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return E(2);let v=ev(a[0]);if(v?.e)return v;if(v===null)return E(5);let q=Q(a[1]);if(!q)return E(2);let t=1;if(a.length===3){t=T(N(ev(a[2])));if(t?.e)return t;t=M.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E(5);let k=LK(v,C2(q),t);return k<0?E(5):k+1;},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?C2(q):[ev(x)]){let t=S(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:a=>SI(a,1),RIGHT:a=>SI(a,0),
LEN:a=>{if(a.length!==1)return E(2);let t=S(ev(a[0]));return t?.e?t:t.length;},
DATE:a=>{if(a.length!==3)return E(2);let p=[];for(let x of a){let v=T(N(ev(x)));if(v?.e)return v;p.push(v);}let[y,m,d]=p;if(y<1900||y>9999)return E(6);let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return E(6);return s;},
YEAR:a=>PA(a,0),MONTH:a=>PA(a,1),DAY:a=>PA(a,2)};
const FV=v=>(t=>t===4?v.e:t===3?'0':t===2?(v?'TRUE':'FALSE'):t===1?JSON.stringify(v):''+v)(R(v));
const WB=t=>{C=new Map();let ord=[];for(let l of t.split('\n')){if(!l)continue;let i=l.indexOf('\t'),ref=l.slice(0,i),s=l.slice(i+1),[c,r]=A(ref),x={c,r};if(s[0]==='='){try{x.a=P(s.slice(1));}catch{x.a=['n','?'];}ord.push([ref,x]);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x);}FL=[...C.values()].filter(x=>x.a);cyc();return ord.map(([ref,x])=>ref+'\t'+FV(G(x.c,x.r))+'\n').join('');};
for(let id of f.readdirSync(I).sort()){let p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',WB(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
