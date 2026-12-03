import{readdirSync as D,readFileSync as R,writeFileSync as W,mkdirSync as M}from"node:fs";
let I=process.env.INPUT_DIR||"/input",O=process.env.OUTPUT_DIR||"/output";
let S=(L,C)=>{let n=L.length,m=C.length,f=[new Set([0])],b=[],A=[],T=(s,v)=>{let q=s>>6,r=s&63;return r?r==C[q]?v?-1:++q<<6:v?s+1:-1:v?q<m?s+1:-1:s};
A=[...Array((m+1)<<6).keys()];
b[n]=new Set(m?[m<<6,((m-1)<<6)+C[m-1]]:[0]);
for(let i=0;i<n;i++){let x=new Set;for(let s of f[i])for(let v=0;v<2;v++)if(L[i]+v!=1){let t=T(s,v);t>=0&&x.add(t)}f.push(x)}
for(let i=n;i--;){let x=new Set;for(let s of A)for(let v=0;v<2;v++)if(L[i]+v!=1&&b[i+1].has(T(s,v)))x.add(s);b[i]=x}
let o=L.slice();for(let i=0;i<n;i++){let a=0,z=0;for(let s of f[i])if(b[i].has(s))for(let v=0;v<2;v++)if(L[i]+v!=1&&b[i+1].has(T(s,v)))v?a=1:z=1;o[i]=a&&z?-1:a?1:0}return o};
let P=s=>s.split(/\s+/).map(Number).filter(v=>v);
for(let e of D(I)){
let l=R(I+"/"+e+"/puzzle.txt","utf8").split(/\n/),[w,h]=l[0].split(/\s+/).map(Number),c=[],d=[];
for(let i=0;i<h;i++)c.push(P(l[1+i]||""));
let t=l.slice(1+h);if(!t[0].trim())t=t.slice(1);
for(let i=0;i<w;i++)d.push(P(t[i]||""));
let g=[...Array(h)].map(()=>Array(w).fill(-1));
for(let k=1;k;){k=0;for(let y=0;y<h;y++){let r=S(g[y],c[y]);for(let x=0;x<w;x++)if(r[x]!=g[y][x])g[y][x]=r[x],k=1}for(let x=0;x<w;x++){let r=S(g.map(r=>r[x]),d[x]);for(let y=0;y<h;y++)if(r[y]!=g[y][x])g[y][x]=r[y],k=1}}
let u=O+"/"+e;M(u,{recursive:true});W(u+"/solution.txt",g.map(r=>r.map(v=>v==1?"#":".").join("")).join("\n")+"\n")}
