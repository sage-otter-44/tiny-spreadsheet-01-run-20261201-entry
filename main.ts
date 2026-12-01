import fs from'node:fs'
const I=v=>v&&typeof v=='object',M=Math,DV={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'},R=/^\s*[+-]?(\d*\.?\d+)%?\s*$/
const N=v=>{if(I(v))throw v;if(typeof v=='number'||typeof v=='boolean')return+v;if(v==null)return 0;if(!R.test(v))throw VL;return parseFloat(v)/(/%/.test(v)?100:1)}
const S=v=>{if(I(v))throw v;if(v==null)return'';return typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='number'?+v.toPrecision(15)+'':v}
const B=v=>{if(I(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return!!v;if(v==null)return!1;return{true:1,false:0}[v.toLowerCase()]??(()=>{throw VL})()}
const RN=(c,r)=>String.fromCharCode(64+c)+r
const P2=r=>[r.charCodeAt(0)-64,+r.slice(1)]
const HB=a=>{let b=P2(a[1]),c=a[0]=='r'?b:P2(a[2]);return[M.min(b[0],c[0]),M.min(b[1],c[1]),M.max(b[0],c[0]),M.max(b[1],c[1])]}
const G=n=>{if(n[0]=='r')return[n[1]];let[a,b,c,d]=HB(n),o=[],r=b-1,x;while(++r<=d){x=a-1;while(++x<=c)o.push(RN(x,r))}return o}
const K=s=>{let t=[];for(let m of s.matchAll(/(\d*\.?\d+)|"([^"]*)"|(\$?[a-z]+\$?\d*)|([<>=]{1,2}|[+*/^%&,():-])/gi)){let a=m[1]??m[2];if(a!=null)t.push((m[1]==null?'s':'n')+a);else if(m[3]){let x=m[3];t.push((/\d/.test(x)?'r':'w')+x.replace(/\$/g,'').toUpperCase())}else t.push(m[4])}return t}
const P=(a,s)=>{let p=0,Q=()=>a[p]==')'&&p++,E=m=>{let t=a[p++],l;
if(t[0]=='n'||t[0]=='s')l=[t[0],t.slice(1)]
else if(t[0]=='r'){let u=a[p]==':'?(p++,a[p++]):0;l=u&&u[0]=='r'?['g',t.slice(1),u.slice(1)]:u?['#']:['r',t.slice(1)];s.push(...(l[0]=='g'?G(l):l[0]=='r'?[l[1]]:[]))}
else if(t[0]=='w'){let w=t.slice(1);if(w=='TRUE'||w=='FALSE')l=['b',w=='TRUE'];else if(a[p]=='('){p++;let g=[];while(a[p]!=')'&&g.push(E(0))&&a[p]==',')p++;Q();l=['c',w,g]}else l=['#']}
else if('-+'.includes(t))l=t=='-'?['u',E(6)]:E(6)
else if(t=='('){l=E(0);Q()}
else l=['#']
for(;;){let y=a[p];if(!y||!'+-*/^%&=<>'.includes(y[0]))break;
if(y=='%'){if(7<m)break;p++;l=['p',l];continue}
let b=+'233445'['&+-*/^'.indexOf(y)]||1;
if(b<m)break;p++;
l=b==1?['k',y,l,E(2)]:[y,l,E(b+1)]}
return l};return E(0)}
const Z=t=>{const C=new Map(),Q=[],eg=new Map(),cy=new Set()
for(let l of t.split('\n'))if(l){let[ref,ct]=l.split('\t')
if(ct[0]=='='){let s=[];C.set(ref,P(K(ct.slice(1)),s));eg.set(ref,s);Q.push(ref)}else C.set(ref,ct[0]=="'"?ct.slice(1):{'TRUE':!0,'FALSE':!1}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct))}
for(const ref of Q){let s=new Set(),d=n=>n==ref?cy.add(ref):!s.has(n)&&s.add(n)&&(eg.get(n)||[]).forEach(d);eg.get(ref).forEach(d)}
const V=ref=>{let cl=C.get(ref);if(cl==null)return cl;if(Array.isArray(cl)){if(cy.has(ref))return CI;C.set(ref,cl=J(cl))}return cl}
const J=a=>{try{return ev(a)}catch(e){return e}}
const T2=a=>M.trunc(N(ev(a)))
const H=a=>{if('rg'.includes(a[0]))return HB(a);let t=J(a);throw I(t)?t:VL}
const Y2=(c,r)=>{let z=V(RN(c,r));if(I(z))throw z;return z}
const it=(q,f)=>{if('rg'.includes(q[0]))for(let r of G(q))f(V(r),1);else f(J(q),0)}
const KD={number:0,string:'',boolean:false},KR={number:0,string:1,boolean:2}
const cv=(a,b)=>{a=a??KD[typeof b];b=b??KD[typeof a];let x=KR[typeof a],y=KR[typeof b];if(x!=y)return x<y?-1:1;if(x==0)return M.sign(a-b);if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a==b?0:a?1:-1}
const lk=(v,rs,b,ty)=>{let r=-1;for(let i=0;i<rs.length;i++){let q=V(rs[i]);if(I(q)||q==null||typeof q!=typeof v)continue;let c=cv(q,v);if(!ty){if(!c)return b+i}else{if(c*ty>0)break;r=b+i}}return r}
const F=(nm,a)=>{
if('SUMAVERAGEMINMAX'.includes(nm)){let vs=[]
for(let q of a)it(q,(v,k)=>{if(I(v))throw v;if(!k||typeof v=='number')vs.push(N(v))})
if(nm[0]=='M')return vs.length?M[nm[1]=='I'?'min':'max'](...vs):0;let s=vs.reduce((x,y)=>x+y,0);if(!isFinite(s))throw NU;if(nm[0]=='S')return s;if(!vs.length)throw DV;return s/vs.length}
if(nm=='COUNT'){let n=0;for(let q of a)it(q,(v,k)=>n+=typeof v=='number'||!k&&(typeof v=='boolean'||typeof v=='string'&&R.test(v)));return n}
if(nm=='IF')return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false
if(nm=='VLOOKUP'){let v=ev(a[0]);if(v==null)throw NA;let t=H(a[1]),c=T2(a[2]),ap=a[3]?B(ev(a[3])):!0;if(c<1)throw VL;if(c>t[2]-t[0]+1)throw RF
let row=lk(v,G(['g',RN(t[0],t[1]),RN(t[0],t[3])]),t[1],+ap);if(row<0)throw NA;return Y2(t[0]+c-1,row)}
if(nm=='INDEX'){let t=H(a[0]),h=t[3]-t[1]+1,w=t[2]-t[0]+1,row=T2(a[1]),col=a[2]?T2(a[2]):1;if(!a[2]&&h==1&&w>1){col=row;row=1}
if(row<1||col<1)throw VL;if(row>h||col>w)throw RF;return Y2(t[0]+col-1,t[1]+row-1)}
if(nm=='MATCH'){let v=ev(a[0]);if(v==null)throw NA;let t=H(a[1]),ty=a[2]?M.sign(T2(a[2])):1
if(t[3]>t[1]&&t[2]>t[0])throw NA
let ix=lk(v,G(a[1]),1,ty);if(ix<0)throw NA;return ix}
if(nm=='CONCAT'){let s='';for(let q of a)it(q,v=>s+=S(v));return s}
if('LEFTRIGHT'.includes(nm)){let s=S(ev(a[0])),n=a[1]?T2(a[1]):1;if(n<0)throw VL;return nm[0]=='L'?s.slice(0,n):s.slice(-n||9e9)}
if(nm=='LEN')return S(ev(a[0])).length
if(nm=='DATE'){let y=T2(a[0]),m=T2(a[1]),d=T2(a[2]);if(y<1900||y>9999)throw NU;let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw NU;return s}
if('YEARMONTHDAY'.includes(nm)){let s=M.floor(N(ev(a[0])));if(s<61||s>2958465)throw NU;let t=new Date((s-25569)*864e5);return nm[0]=='Y'?t.getUTCFullYear():nm[0]=='M'?t.getUTCMonth()+1:t.getUTCDate()}
throw NM}
const ev=n=>{switch(n[0]){
case'n':return+n[1]
case's':case'b':return n[1]
case'#':throw NM
case'r':{let v=V(n[1]);if(I(v))throw v;return v}
case'g':throw VL
case'u':return-N(ev(n[1]))
case'p':return N(ev(n[1]))/100
case'+':case'-':case'*':case'/':case'^':{let x=N(ev(n[1])),y=N(ev(n[2])),o=n[0];if(o=='/'&&!y)throw DV;if(o=='^'&&!x){if(!y)throw NU;if(y<0)throw DV;y=0}else y={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x**y}[o];if(!isFinite(y))throw NU;return y}
case'&':return S(ev(n[1]))+S(ev(n[2]))
case'k':{let a=ev(n[2]),b=ev(n[3]),c=cv(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[n[1]]}
case'c':return F(n[1],n[2])
}throw VL}
let o='';for(const r of Q){let v=V(r);o+=r+'\t'+(I(v)?v.e:v==null?0:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}return o}
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
fs.readdirSync(A).forEach(id=>{let d=A+'/'+id,e=O+'/'+id;fs.mkdirSync(e,{recursive:!0});fs.writeFileSync(e+'/values.txt',Z(fs.readFileSync(d+'/workbook.txt','utf8')))})
