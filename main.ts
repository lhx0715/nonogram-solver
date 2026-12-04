import{readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync}from"node:fs";
import{join}from"node:path";
const IN=process.env.INPUT_DIR||process.argv[2]||"/input",OUT=process.env.OUTPUT_DIR||process.argv[3]||"/output";
const AC=new Map();
function auto(C){
const k=C.join(",");let A=AC.get(k);if(A)return A;
const m=C.length,st=[];
for(let j=0;j<=m;j++)for(let r=0;r<=(j<m?C[j]:0);r++)for(let s=0;s<2;s++)if(!(r&&s))st.push((j<<8)|(r<<1)|s);
const ix=new Map(st.map((v,i)=>[v,i]));
const tr=(q,v)=>{
const j=q>>8,r=(q>>1)&127,s=q&1;
if(s)return v?-1:j<<8;
if(r)return v?(r>1?(j<<8)|((r-1)<<1):((j+1)<<8)|1):-1;
if(!v)return j<<8;
if(j>=m)return -1;
return C[j]>1?(j<<8)|((C[j]-1)<<1):((j+1)<<8)|1;
};
const T=st.map(q=>{const a=tr(q,0),b=tr(q,1);return[a<0||ix.get(a)===undefined?-1:ix.get(a),b<0||ix.get(b)===undefined?-1:ix.get(b)];});
A={T,s:ix.get(0),a:[ix.get(m<<8),ix.get((m<<8)|1)]};
AC.set(k,A);return A;
}
function line(L,C,st){
st.w++;
const n=L.length,A=auto(C),T=A.T,S=T.length;
const F=new Uint8Array((n+1)*S),B=new Uint8Array((n+1)*S);
F[A.s]=1;
for(let i=0;i<n;i++){
const li=L[i],b=i*S,e=(i+1)*S;let any=false;
for(let s=0;s<S;s++){
if(!F[b+s])continue;
const t=T[s];
if(li!==1&&t[0]>=0){F[e+t[0]]=1;any=true;}
if(li!==0&&t[1]>=0){F[e+t[1]]=1;any=true;}
}
if(!any)return null;
}
for(const a of A.a)B[n*S+a]=1;
for(let i=n-1;i>=0;i--){
const li=L[i],b=i*S,e=(i+1)*S;
for(let s=0;s<S;s++){
const t=T[s];
if(li!==1&&t[0]>=0&&B[e+t[0]]){B[b+s]=1;continue;}
if(li!==0&&t[1]>=0&&B[e+t[1]])B[b+s]=1;
}
}
const R=new Int8Array(n);
for(let i=0;i<n;i++){
let cf=false,ce=false;
const b=i*S,e=(i+1)*S;
for(let s=0;s<S;s++){
if(!F[b+s]||!B[b+s])continue;
const t=T[s];
if(L[i]!==1&&t[0]>=0&&B[e+t[0]])ce=true;
if(L[i]!==0&&t[1]>=0&&B[e+t[1]])cf=true;
if(cf&&ce)break;
}
if(cf&&!ce)R[i]=1;else if(ce&&!cf)R[i]=0;else if(!cf&&!ce)return null;else R[i]=-1;
}
return R;
}
function prop(g,W,H,rc,cc,rs,cs,st){
const L=new Int8Array(Math.max(W,H));
while(rs.size||cs.size){
if(rs.size){
const y=rs.values().next().value;rs.delete(y);
for(let x=0;x<W;x++)L[x]=g[y*W+x];
const r=line(L.subarray(0,W),rc[y],st);
if(!r)return false;
for(let x=0;x<W;x++)if(r[x]!==g[y*W+x]){g[y*W+x]=r[x];cs.add(x);}
}else{
const x=cs.values().next().value;cs.delete(x);
for(let y=0;y<H;y++)L[y]=g[y*W+x];
const r=line(L.subarray(0,H),cc[x],st);
if(!r)return false;
for(let y=0;y<H;y++)if(r[y]!==g[y*W+x]){g[y*W+x]=r[y];rs.add(y);}
}
}
return true;
}
function allD(W,H){
const r=new Set(),c=new Set();
for(let y=0;y<H;y++)r.add(y);
for(let x=0;x<W;x++)c.add(x);
return[r,c];
}
function unk(g){let u=0;for(let i=0;i<g.length;i++)if(g[i]<0)u++;return u;}
function branch(g,W,H){
let bi=-1,bs=Infinity;
for(let y=0;y<H;y++){
let n=0,f=-1;
for(let x=0;x<W;x++)if(g[y*W+x]<0){n++;if(f<0)f=y*W+x;}
if(n>0&&n<bs){bs=n;bi=f;}
}
for(let x=0;x<W;x++){
let n=0,f=-1;
for(let y=0;y<H;y++)if(g[y*W+x]<0){n++;if(f<0)f=y*W+x;}
if(n>0&&n<bs){bs=n;bi=f;}
}
return bi;
}
function probe(g,W,H,rc,cc,st){
{
const[r,c]=allD(W,H);
if(!prop(g,W,H,rc,cc,r,c,st))return 2;
}
if(!unk(g))return 1;
let moved=true;
while(moved){
moved=false;
for(let cell=0;cell<g.length;cell++){
if(g[cell]>=0)continue;
if(st.w>st.b)return 0;
const bx=cell%W,by=(cell/W)|0;
const ga=g.slice();ga[cell]=1;
const oka=prop(ga,W,H,rc,cc,new Set([by]),new Set([bx]),st);
if(oka&&!unk(ga)){g.set(ga);return 1;}
const gb=g.slice();gb[cell]=0;
const okb=prop(gb,W,H,rc,cc,new Set([by]),new Set([bx]),st);
if(okb&&!unk(gb)){g.set(gb);return 1;}
if(!oka&&!okb)return 2;
if(!oka){g.set(gb);moved=true;continue;}
if(!okb){g.set(ga);moved=true;continue;}
let chg=false;
const dR=new Set(),dC=new Set();
for(let i=0;i<g.length;i++)if(g[i]<0&&ga[i]>=0&&ga[i]===gb[i]){g[i]=ga[i];dR.add((i/W)|0);dC.add(i%W);chg=true;}
if(chg){
if(!prop(g,W,H,rc,cc,dR,dC,st))return 2;
if(!unk(g))return 1;
moved=true;
}
}
}
return 0;
}
function dfs(g,W,H,rc,cc,st){
const s=probe(g,W,H,rc,cc,st);
if(s===1)return g;
if(s===2||st.w>st.b)return null;
const bi=branch(g,W,H);
for(const v of[1,0]){
const g2=g.slice();g2[bi]=v;
const r=dfs(g2,W,H,rc,cc,st);
if(r)return r;
if(st.w>st.b)return null;
}
return null;
}
function solve(W,H,rc,cc){
const st={w:0,b:300000};
const g=new Int8Array(W*H).fill(-1);
const[r,c]=allD(W,H);
if(!prop(g,W,H,rc,cc,r,c,st))return g;
if(!unk(g))return g;
const root=g.slice();
if(W*H>2600)st.b=25000;
return dfs(g,W,H,rc,cc,st)||root;
}
const parse=s=>{s=s.trim();return!s||s=="0"?[]:s.split(/\s+/).map(Number).filter(v=>v>0);};
if(existsSync(IN))for(const e of readdirSync(IN,{withFileTypes:true}).filter(e=>e.isDirectory()).sort((a,b)=>a.name<b.name?-1:1)){
const ls=readFileSync(join(IN,e.name,"puzzle.txt"),"utf8").split(/\r?\n/),[W,H]=ls[0].trim().split(/\s+/).map(Number);
const rc=[];for(let i=0;i<H;i++)rc.push(parse(ls[1+i]??""));
let rest=ls.slice(1+H);if(rest.length&&rest[0].trim()=="")rest=rest.slice(1);
const cc=[];for(let i=0;i<W;i++)cc.push(parse(rest[i]??""));
const g=solve(W,H,rc,cc),dir=join(OUT,e.name);mkdirSync(dir,{recursive:true});
writeFileSync(join(dir,"solution.txt"),Array.from({length:H},(_,y)=>Array.from(g.subarray(y*W,(y+1)*W),v=>v==1?"#":".").join("")).join("\n")+"\n");
}
