import fs from'node:fs'
const E=c=>({e:c}),I=v=>v&&typeof v=='object',
DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!'),
R=/^\s*[+-]?(\d*\.?\d+)%?\s*$/;
function N(v){if(I(v))throw v;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;if(!R.test(v))throw VL;return parseFloat(v)/(v.includes('%')?100:1)}
function S(v){if(I(v))throw v;if(v==null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return+v.toPrecision(15)+'';return v}
function B(v){if(I(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v==null)return false;let x={true:1,false:0}[v.toLowerCase()];if(x==null)throw VL;return x==1}
function RN(c,r){return String.fromCharCode(64+c)+r}
function K(s){let t=[];for(let m of s.matchAll(/(\d*\.?\d+)|"([^"]*)"|(\$?[a-z]+\$?\d*)|(<=|>=|<>|[<>=+*/^%&,():-])/gi)){if(m[1]!=null||m[2]!=null)t.push((m[1]!=null?'n':'s')+(m[1]??m[2]));else if(m[3]){let x=m[3];t.push((/\d/.test(x)?'r':'w')+x.replace(/\$/g,'').toUpperCase())}else if(m[4])t.push(m[4])}return t}
function P(a,s){let p=0;
function E(m){let t=a[p++],l;
if(t[0]=='n')l=['n',+t.slice(1)];
else if(t[0]=='s')l=['s',t.slice(1)];
else if(t[0]=='r'){let u=a[p]==':'?(p++,a[p++]):0;l=u&&u[0]=='r'?['g',t.slice(1),u.slice(1)]:u?['#']:['r',t.slice(1)];if(s)for(const r of l[0]=='g'?G(l):l[0]=='r'?[l[1]]:[])s.push(r)}
else if(t[0]=='w'){let w=t.slice(1);if(w=='TRUE'||w=='FALSE')l=['b',w=='TRUE'];else if(a[p]=='('){p++;let g=[];while(a[p]!=')'){g.push(E(0));if(a[p]==',')p++;else break}if(a[p]==')')p++;l=['c',w,g]}else l=['#']}
else if(t=='-')l=['u',E(6)];
else if(t=='+')l=E(6);
else if(t=='('){l=E(0);if(a[p]==')')p++}
else l=['#'];
for(;;){let y=a[p];if(!y||!'+-*/^%&=<>'.includes(y[0]))break;
if(y=='%'){if(7<m)break;p++;l=['p',l];continue}
let b={'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[y]??('=<>'.includes(y[0])?1:-1);
if(b<0||b<m)break;p++;
l=b==1?['k',y,l,E(2)]:[y,l,E(b+1)]}
return l}
return E(0)}
function P2(r){return[r.charCodeAt(0)-64,+r.slice(1)]}
function G(n){if(n[0]=='r')return[n[1]];let A=P2(n[1]),B=P2(n[2]),a=Math.min(A[1],B[1]),b=Math.max(A[1],B[1]),c=Math.min(A[0],B[0]),d=Math.max(A[0],B[0]),o=[];for(let r=a;r<=b;r++)for(let x=c;x<=d;x++)o.push(RN(x,r));return o}
function solve(text){
const cells=new Map(),order=[],eg=new Map();
for(let l of text.split('\n')){if(!l)continue;let[ref,ct]=l.split('\t');
if(ct[0]=='='){let s=[];cells.set(ref,P(K(ct.slice(1)),s));eg.set(ref,s);order.push(ref)}
else cells.set(ref,ct[0]=="'"?ct.slice(1):{'TRUE':true,'FALSE':false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct))}
for(const ref of order)eg.set(ref,eg.get(ref).filter(r=>Array.isArray(cells.get(r))))
const cy=new Set();
for(const ref of order){let s=new Set(),d=n=>{if(n==ref)cy.add(ref);else if(!s.has(n)){s.add(n);eg.get(n).forEach(d)}};eg.get(ref).forEach(d)}
function V(ref){let cl=cells.get(ref);if(cl==null)return null;if(Array.isArray(cl)){if(cy.has(ref))return CI;try{cl=ev(cl)}catch(e){cl=e}cells.set(ref,cl)}return cl}
function J(a){try{return ev(a)}catch(e){return e}}
function T2(a){return Math.trunc(N(ev(a)))}
function H(a){if(a[0]=='r'||a[0]=='g'){let b=P2(a[1]),c=a[0]=='r'?b:P2(a[2]);return[Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1])]}let t=J(a);throw I(t)?t:VL}
function Y2(c,r){let z=V(RN(c,r));if(I(z))throw z;return z}
function it(q,f){if(q[0]=='r'||q[0]=='g')for(let r of G(q))f(V(r),1);else f(J(q),0)}
function sc(rs,b,v){let o=[];rs.forEach((r,i)=>{let c=V(r);if(!I(c)&&c!=null&&typeof c==typeof v)o.push([b+i,c])});return o}
const KD={number:0,string:'',boolean:false},KR={number:0,string:1,boolean:2};
function cv(a,b){if(a==null&&b==null)return 0;if(a==null)a=KD[typeof b];if(b==null)b=KD[typeof a];let x=KR[typeof a],y=KR[typeof b];if(x!=y)return x<y?-1:1;if(x==0)return a<b?-1:a>b?1:0;if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a==b?0:a?1:-1}
function lk(v,pr,ty){if(ty==0){let q=pr.find(q=>cv(q[1],v)==0);return q?q[0]:-1}let b=-1;for(let q of pr){let c=cv(q[1],v);if(ty==1?c>0:c<0)break;b=q[0]}return b}
const AC={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function callFn(nm,a){let z=AC[nm];if(!z)throw NM;if(a.length<(z/10|0)||a.length>z%10)throw VL;
if('SUM AVERAGE MIN MAX'.includes(nm)){let vs=[];
for(let q of a)it(q,(v,k)=>{if(I(v))throw v;if(!k||typeof v=='number')vs.push(k?v:N(v))});
if(nm=='MIN'||nm=='MAX')return vs.length?Math[nm=='MIN'?'min':'max'](...vs):0;let s=0;for(let v of vs){s+=v;if(!isFinite(s))throw NU}if(nm=='SUM')return s;if(!vs.length)throw DV;return s/vs.length}
if(nm=='COUNT'){let n=0;
for(let q of a)it(q,(v,k)=>{if(k)n+=typeof v=='number';else n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&R.test(v)});return n}
if(nm=='IF')return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;
if(nm=='VLOOKUP'){let v=ev(a[0]);if(v==null)throw NA;let t=H(a[1]),c=T2(a[2]),ap=true;if(a.length==4)ap=B(ev(a[3]));if(c<1)throw VL;if(c>t[2]-t[0]+1)throw RF;
let row=lk(v,sc(G(['g',RN(t[0],t[1]),RN(t[0],t[3])]),t[1],v),ap?1:0);if(row<0)throw NA;return Y2(t[0]+c-1,row)}
if(nm=='INDEX'){let t=H(a[0]),h=t[3]-t[1]+1,w=t[2]-t[0]+1,row,col;
if(a.length==2){let x=T2(a[1]);if(h==1&&w>1){row=1;col=x}else{row=x;col=1}}
else{row=T2(a[1]);col=T2(a[2])}
if(row<1||col<1)throw VL;if(row>h||col>w)throw RF;return Y2(t[0]+col-1,t[1]+row-1)}
if(nm=='MATCH'){let v=ev(a[0]);if(v==null)throw NA;let t=H(a[1]),ty=1;if(a.length==3)ty=Math.sign(T2(a[2]))
if(t[3]-t[1]+1>1&&t[2]-t[0]+1>1)throw NA;
let ix=lk(v,sc(G(a[1]),1,v),ty);if(ix<0)throw NA;return ix}
if(nm=='CONCAT'){let s='';for(let q of a)it(q,v=>{s+=S(v)});return s}
if('LEFT RIGHT'.includes(nm)){let s=S(ev(a[0])),n=1;if(a.length==2)n=T2(a[1]);if(n<0)throw VL;return nm=='LEFT'?s.slice(0,n):n>=s.length?s:s.slice(s.length-n)}
if(nm=='LEN')return S(ev(a[0])).length;
if(nm=='DATE'){let y=T2(a[0]),m=T2(a[1]),d=T2(a[2]);if(y<1900||y>9999)throw NU;let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw NU;return s}
if('YEAR MONTH DAY'.includes(nm)){let s=Math.floor(N(ev(a[0])));if(s<61||s>2958465)throw NU;let t=new Date((s-25569)*864e5);return nm=='YEAR'?t.getUTCFullYear():nm=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
throw NM}
function ev(n){
switch(n[0]){
case 'n':case 's':case 'b':return n[1];
case '#':throw NM;
case 'r':{let v=V(n[1]);if(I(v))throw v;return v}
case 'g':throw VL;
case 'u':return-N(ev(n[1]));
case 'p':return N(ev(n[1]))/100;
case '+':case '-':case '*':case '/':case '^':{let x=N(ev(n[1])),y=N(ev(n[2])),o=n[0];if(o=='/'){if(!y)throw DV;y=x/y}else if(o=='^'){if(!x){if(!y||y<0)throw y?DV:NU;y=0}else y=x**y}else y=o=='+'?x+y:o=='-'?x-y:x*y;if(!isFinite(y))throw NU;return y}
case '&':return S(ev(n[1]))+S(ev(n[2]));
case 'k':{let a=ev(n[2]),b=ev(n[3]),c=cv(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[n[1]]}
case 'c':return callFn(n[1],n[2]);
}throw VL}
let o='';
for(const ref of order){let v=V(ref);o+=ref+'\t'+(I(v)?v.e:v==null?0:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n'}
return o}
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(A)){let t=fs.readFileSync(A+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',solve(t))}
