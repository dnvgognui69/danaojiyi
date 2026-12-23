"use strict";
// Twin Brain Graph · 通用版 2.3.0 · 本地独立双脑视图
const {Plugin,ItemView,Notice}=require("obsidian");
const TYPE="twin-brain-graph-view";
const UI="<style>\n*{box-sizing:border-box}:host,.shell{margin:0;width:100%;height:100%;overflow:hidden}.shell{--bg:#faf6f0;--ink:#32291e;--warm:#af7424;--fade:#786c5a;--line:#a07c493d;--box:#fffdf8cf;--sub:#f1e8d9;--glow:#fffbf5;--grid:#63400d13;--active:#945c0a;background:var(--bg);color:var(--ink);font:14px/1.45 \"Segoe UI\",\"Microsoft YaHei\",sans-serif;user-select:none;-webkit-user-select:none}\n.shell.dark{color-scheme:dark;--bg:#090f19;--ink:#f5f1e9;--fade:#a3b1c2;--line:#a9bcd130;--box:#141f2bd9;--sub:#233040;--warm:#edbe75;--active:#f6ca89;--glow:#121e2d;--grid:#c1d9ff12}\n#space{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,var(--glow),transparent 72%),radial-gradient(var(--grid) .7px,transparent 1px) 50% 50% / 26px 26px;touch-action:none;cursor:grab}\ncanvas{width:100%;height:100%;position:absolute;inset:0;pointer-events:none}\nsvg{width:18px;height:18px;display:block;stroke:currentColor;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\nheader,footer{position:absolute;left:clamp(20px,3vw,54px);right:clamp(20px,3vw,54px);display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}\nheader{top:clamp(18px,3vh,38px)}footer{bottom:clamp(15px,2.9vh,40px)}.title,.tools,.meta,.pair{display:flex;align-items:center}\n.title{gap:13px}.mark{width:42px;height:42px;stroke-width:1.6;color:var(--warm)}\nh1{font-weight:650;letter-spacing:.07em;margin:0;font-size:21px;line-height:1.28}.caption{color:var(--fade);font-size:11px;letter-spacing:.052em;margin-top:4px}\nbutton{appearance:none;color:inherit;background:transparent;border:0;font:inherit;padding:0;cursor:pointer;pointer-events:auto;white-space:nowrap}\nbutton:hover{color:var(--active);background:var(--sub)}button:focus-visible{outline:2px solid var(--warm);outline-offset:2px}\n.tools{gap:7px;pointer-events:auto}.tools button{background:var(--box);border:1px solid var(--line);height:36px;min-width:36px;padding:0 10px;display:flex;align-items:center;justify-content:center;gap:7px;border-radius:10px;color:var(--fade);font-size:12px;backdrop-filter:blur(9px)}\n.tools button:hover{color:var(--active);border-color:var(--warm)}\n.tools button svg{width:16px;height:16px}\n#night .sun,.dark #night .moon,#pause .play,.paused #pause .stop{display:none}.dark #night .sun,.paused #pause .play{display:block}\n.info{position:absolute;top:47%;transform:translateY(-50%);width:161px;pointer-events:none;transition:opacity .25s}\n.info.left{left:6.5%}.info.right{right:6.5%;text-align:right}\n.info .en{font-size:10px;letter-spacing:.19em;color:var(--warm);font-weight:600}.info h2{font-weight:600;letter-spacing:.1em;font-size:21px;margin:6px 0 12px}\n.rule{height:1px;width:100%;position:relative;background:var(--line);margin:10px 0 13px}.rule:after{position:absolute;content:\"\";border-radius:50%;width:5px;height:5px;top:-2px;right:0;background:var(--warm)}.right .rule:after{left:0}\n.info p{font-size:12px;letter-spacing:.07em;color:var(--fade);margin:0 0 5px}.info strong{color:var(--ink);letter-spacing:.02em;font-weight:500;font-size:14px}\n.meta{gap:22px}.meta div{display:flex;flex-direction:column;gap:2px}.meta b{font:500 19px/1.3 \"Segoe UI\",sans-serif;font-variant-numeric:tabular-nums}.meta span{font-size:11px;color:var(--fade);letter-spacing:.05em}\n.footnote{text-align:right;font-size:11px;color:var(--fade);line-height:1.85;letter-spacing:.045em}\n#key{position:absolute;bottom:clamp(19px,3vh,36px);left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:2px;padding:5px;background:var(--box);border:1px solid var(--line);border-radius:25px;box-shadow:0 3px 12px #2c160608;backdrop-filter:blur(8px)}\n#key button{display:flex;align-items:center;justify-content:center;gap:5px;font-size:12px;padding:6px 8px;border-radius:18px;transition:opacity .2s;color:var(--fade)}\n#key button.sel{background:var(--sub);color:var(--ink)}#key button.off{opacity:.45}#key button:hover{opacity:1;color:var(--ink)}\ni.dot{display:inline-block;width:8px;height:8px;border-radius:100%;background:var(--c)}\n#tip{display:none;pointer-events:none;position:absolute;background:var(--box);backdrop-filter:blur(12px);border:1px solid var(--line);padding:11px 14px;border-radius:10px;box-shadow:0 4px 18px #29211910;color:var(--ink);font-size:13px}\n#tip small{display:block;font-size:11px;color:var(--fade);margin-top:5px}\n#tip i{margin-right:7px}\n#notice{position:absolute;left:50%;transform:translateX(-50%);top:4.3%;font-size:12px;color:var(--fade);letter-spacing:.04em;pointer-events:none}\n@container (max-aspect-ratio: 147/100) or (max-width:1100px){.info{display:none}#notice{display:none}}\n@container (max-width:1200px){.footnote{display:none}.meta{gap:12px}.meta b{font-size:16px}#key{left:auto;right:20px;transform:none}}\n@container (max-width:900px){footer{bottom:74px;justify-content:center}.meta{gap:20px}.meta div{flex-direction:row;align-items:baseline;gap:5px}#key{width:max-content;bottom:18px;left:50%;right:auto;transform:translateX(-50%)}.caption{font-size:10px}.tools{gap:4px} .title{gap:7px}.mark{width:32px;height:32px}h1{font-size:17px}}\n@container (max-width:660px){#key{display:grid;grid-template-columns:repeat(5,1fr);border-radius:16px;max-width:98%}#key button{padding:6px 5px}footer{bottom:110px}.tools button span{display:none}.tools button{min-width:31px;padding:0 6px;height:33px}header{left:12px;right:12px}.meta{gap:13px}.meta b{font-size:15px}.meta span{font-size:10px}}\n@container (max-height:530px){.info,#notice,.footnote,footer{display:none}header{top:10px}#key{display:flex;bottom:8px;max-width:99%}#key button{padding:4px}#key button span{display:none}}\n:host{position:relative;display:block;container-type:size;color-scheme:light dark;isolation:isolate}.shell{position:relative;outline:none}#tip{max-width:min(340px,90%);overflow-wrap:anywhere;}#tip button{display:block;padding:6px 10px;color:var(--active);margin-top:9px;border-radius:6px;font-size:12px;background:var(--sub)}.shell #mode{color:var(--active)}#mode svg{fill:currentColor;stroke-width:1}#mode[data-effect=\"1\"] svg{fill:none} #mode[data-effect=\"1\"] path:first-child,#mode[data-effect=\"2\"] path:last-child{display:none}#notice{top:36px}.caption{white-space:nowrap}\n@container (max-width:1350px){#notice{display:none}}@container (max-width:688px){.tools button span{display:none}.tools{gap:3px}.tools button{min-width:30px;height:31px;padding:0 6px}.title{gap:5px}.caption{font-size:10px}}@container (max-width:410px){.mark{display:none}#full{display:none}.caption{display:none}h1{font-size:14px}#key button{font-size:10px}#key{column-gap:0}}\n.info strong,.caption,#key button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n.info strong{max-width:155px}.caption{max-width:25vw}#key button span{max-width:5.5vw}#key button{min-width:0}#key i{flex:none}\n#tip{max-width:min(320px,85%);overflow-wrap:anywhere}\n#key:empty{display:none}\n#hint{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);padding:15px 24px;text-align:center;line-height:1.8;color:var(--ink);background:var(--box);border-radius:15px;border:1px solid var(--line);pointer-events:none;max-width:min(460px,95%);font-size:14px}\n#hint:empty{display:none}\n@container (max-width:1580px){.footnote{display:none}#key{left:auto;right:2.5%;transform:none}}\n@container (max-width:1150px){#key{left:50%;right:auto;transform:translateX(-50%)}#key button span{max-width:7vw}footer{bottom:76px;justify-content:center}.meta div{flex-direction:row;gap:5px;align-items:baseline}}\n@container (max-width:880px){#key{display:grid;grid-template-columns:repeat(4,1fr);width:max-content;max-width:98%;bottom:13px;border-radius:18px}#key button span{max-width:12vw}footer{bottom:96px}.info{display:none}}\n@container (max-width:410px){#key button{font-size:10px}.caption{display:none}.meta{gap:9px}.meta b{font-size:12px}}\n@container (max-height:530px){#key{display:flex}#key button span{display:none}footer{display:none}#notice{display:none}}\n</style><div class=\"shell\" tabindex=\"0\">\n<div id=\"space\"><canvas id=\"layer\"></canvas><canvas id=\"firing\"></canvas></div>\n<header>\n<div class=\"title\">\n<svg class=\"mark\" viewBox=\"0 0 44 44\"><path d=\"M20.5 9C20.5 2 11 3 11 10C6 10 3.5 16 5.5 20C1 24 3.5 31 8 32C8 38 19 42 20.5 35ZM23.5 9C23.5 2 33 3 33 10C38 10 40.5 16 38.5 20C43 24 40.5 31 36 32C36 38 25 42 23.5 35Z\"/><path d=\"M11 15L16 22L11 29M16 22H28L33 15M28 22L33 29\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"11\" cy=\"15\" r=\"2.3\"/><circle cx=\"11\" cy=\"29\" r=\"2.3\"/><circle cx=\"16\" cy=\"22\" r=\"2.4\"/><circle cx=\"28\" cy=\"22\" r=\"2.4\"/><circle cx=\"33\" cy=\"15\" r=\"2.3\"/><circle cx=\"33\" cy=\"29\" r=\"2.3\"/></g></svg>\n<div><h1>双脑图谱</h1><div class=\"caption\">本地知识库</div></div></div>\n<div class=\"tools\">\n<button id=\"mode\"><svg viewBox=\"0 0 24 24\"><path d=\"M13 2 4 14H11L9 22 19 9H12Z\"/><path d=\"M19 1v6m-3-3h6M5 16v6m-3-3h6\"/></svg><span>星光 + 电弧</span></button><button id=\"night\" title=\"切换暖色与夜色\" aria-label=\"切换暖色与夜色\"><svg class=\"moon\" viewBox=\"0 0 24 24\"><path d=\"M20.8 13.7A9 9 0 0 1 10.3 3.2a9 9 0 1 0 10.5 10.5Z\"/></svg><svg class=\"sun\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5\"/></svg><span>夜色</span></button>\n<button id=\"pause\" title=\"暂停或继续呼吸（空格）\" aria-label=\"暂停或继续呼吸\"><svg class=\"stop\" viewBox=\"0 0 24 24\"><path d=\"M8 5v14M16 5v14\" stroke-width=\"3.5\"/></svg><svg class=\"play\" viewBox=\"0 0 24 24\"><path d=\"M6 4l12 8-12 8z\" fill=\"currentColor\"/></svg><span>暂停</span></button>\n<button id=\"reset\" title=\"复位视图（Esc）\" aria-label=\"复位视图\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 10a9 9 0 1 1 2 8M3 4v6h6\"/></svg></button>\n<button id=\"full\" title=\"全屏\" aria-label=\"全屏\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg></button>\n</div></header>\n<div id=\"notice\">单击看关联 · 双击打开笔记 · 滚轮缩放</div>\n<aside class=\"info left\"><div class=\"en\">01 &nbsp; / &nbsp; LEFT</div><h2>左半球</h2><div class=\"rule\"></div><p><strong></strong></p><p></p></aside>\n<aside class=\"info right\"><div class=\"en\">RIGHT &nbsp; / &nbsp; 02</div><h2>右半球</h2><div class=\"rule\"></div><p><strong></strong></p><p></p></aside>\n<footer><div class=\"meta\"><div><b>0</b><span>节点</span></div><div><b>0</b><span>关联</span></div><div><b>0</b><span>跨区关联</span></div></div>\n<div class=\"footnote\">拖动平移 · 选颜色看分组<br>按 Esc 恢复全图</div></footer>\n<nav id=\"key\" aria-label=\"颜色分组\"></nav><div id=\"tip\"></div><div id=\"hint\"></div>\n</div>";
// 轮廓和脑沟是手绘贝塞尔曲线，不含笔记坐标。统一在本机生成两侧点位。
const contour="M 13 -260 C 10 -314 39 -353 94 -342 C 119 -357 170 -341 184 -313 C 220 -319 264 -284 266 -251 C 300 -249 337 -205 329 -171 C 360 -158 385 -117 378 -76 C 405 -52 403 -4 387 17 C 406 54 383 111 357 118 C 367 151 337 201 306 210 C 305 249 270 287 234 289 C 223 323 185 348 144 336 C 122 363 60 351 49 322 C 12 308 12 261 21 223 C 9 188 19 160 18 122 C 21 80 10 46 16 6 C 22 -37 13 -71 17 -107 C 20 -161 7 -183 16 -212 C 21 -234 16 -244 13 -260 Z";
const sulci=[
 "M 94 -342 C 81 -303 92 -291 127 -286 C 156 -282 161 -239 143 -214 C 120 -180 88 -214 94 -173",
 "M 184 -313 C 166 -293 179 -274 195 -253 C 220 -219 247 -250 266 -251",
 "M 16 -212 C 63 -181 87 -230 76 -250 C 60 -282 45 -249 47 -304",
 "M 143 -214 C 151 -185 196 -170 215 -194 C 239 -224 278 -188 268 -163 C 250 -120 305 -116 329 -171",
 "M 249 -228 C 269 -236 292 -201 316 -208",
 "M 17 -107 C 64 -83 42 -166 99 -143 C 139 -127 155 -156 188 -145 C 219 -134 187 -88 218 -78 C 259 -64 254 -110 296 -91 C 334 -74 322 -42 378 -76",
 "M 88 -145 C 75 -109 118 -107 103 -67 C 90 -36 40 -26 48 -66",
 "M 133 -103 C 157 -67 193 -82 171 -45 C 159 -24 120 -35 117 1 C 114 31 134 32 108 57",
 "M 387 17 C 340 -20 306 11 275 -25 C 231 -76 194 -12 205 25 C 216 62 156 78 150 121 C 145 153 173 176 155 198",
 "M 16 6 C 54 32 70 -16 80 13 C 92 48 46 51 55 80 C 62 100 110 74 115 113 C 120 142 83 148 73 136",
 "M 164 2 C 143 46 176 44 171 65",
 "M 357 118 C 322 82 319 149 276 119 C 249 98 294 58 260 38 C 243 26 214 20 244 1",
 "M 289 28 C 329 26 306 76 368 58",
 "M 276 119 C 251 153 213 111 197 139 C 182 165 230 187 259 177 C 279 170 294 186 306 210",
 "M 194 89 C 210 60 236 69 228 103",
 "M 21 223 C 45 189 95 210 104 168",
 "M 234 289 C 220 258 244 235 216 220 C 186 201 165 236 119 218 C 84 204 53 260 99 274 C 128 283 159 252 168 275 C 179 303 136 305 144 336",
 "M 263 203 C 285 222 248 260 279 253",
 "M 49 322 C 71 309 68 281 45 273"
];

function sampleCurve(d) {
 const a=d.match(/-?\d+/g).map(Number),out=[[a[0],a[1]]];
 for(let i=0;i+7<a.length;i+=6){
   for(let j=1;j<=18;j++){
     const t=j/18,s=1-t,A=s*s*s,B=3*s*s*t,C=3*s*t*t,D=t*t*t;
     out.push([a[i]*A+a[i+2]*B+a[i+4]*C+a[i+6]*D,a[i+1]*A+a[i+3]*B+a[i+5]*C+a[i+7]*D]);
   }
 }
 return out
}
const contours=[contour,...sulci].map(sampleCurve);
const warp=([x,y],side)=>[side*(x+(0.4+Math.min(1,x/120)*5)*Math.sin(.023*y+side*.8)*Math.sin(.031*x+side*1.5)),y+8*Math.cos(.023*x+side*2.7)*Math.sin(.02*y+side*.76)];
const outlines=[-1,1].map(side=>contours.map(p=>p.map(z=>warp(z,side))));
function generator(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
function spatial(points,d=0){
 if(points.length<2)return points;
 const axis=d%2?0:1;
 points.sort((a,b)=>a[axis]-b[axis]);
 const mid=points.length>>1;
 return spatial(points.slice(0,mid),d+1).concat(spatial(points.slice(mid),d+1))
}
function slots(total,side,doc){
 if(!total)return [];
 const rand=generator(side===1?2687:6949),rim=contours[0],L=[0],samples=[];
 for(let i=1;i<rim.length;i++) L.push(L[i-1]+Math.hypot(rim[i][0]-rim[i-1][0],rim[i][1]-rim[i-1][1]));
 const outer=total<20?0:Math.min(Math.floor(total*.32),Math.round(4.6*Math.sqrt(total)));
 for(let j=0,i=1;j<outer;j++){
   const d=(j+.12+rand()*.48)*L[L.length-1]/outer;
   while(i<L.length-1&&L[i]<d)i++;
   const t=(d-L[i-1])/Math.max(.00001,L[i]-L[i-1]);
   samples.push(rim[i].map((v,k)=>rim[i-1][k]*(1-t)+t*v+(rand()-.5)*1.7))
 }
 const needed=total-samples.length;
 // 以曲线为蒙版，在轮廓内留出脑沟；仅在节点集合变动时运行。
 const mask=doc.createElement('canvas');mask.width=422;mask.height=735;
 const ctx=mask.getContext('2d',{willReadFrequently:true});ctx.translate(0,365);
 ctx.lineWidth=Math.min(28,Math.max(3.2,412/Math.sqrt(total)));ctx.lineCap='round';ctx.lineJoin='round';
 contours.forEach((path,i)=>{
   ctx.beginPath();path.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));
   if(i===0){ctx.closePath();ctx.fill();ctx.globalCompositeOperation='destination-out'}
   ctx.stroke()
 });
 const pixels=ctx.getImageData(0,0,422,735).data;
 function candidates(step){
   let all=[];
   for(let j=0,y=-344;y<352;j++,y+=step*.866){
     for(let x=16+step*(.25+.5*(j%2));x<400;x+=step){
        const xx=x+step*(rand()-.5)*.31,yy=y+step*(rand()-.5)*.31;
        if(xx>10&&xx<407&&yy>=-356&&yy<356&&pixels[4*(422*(Math.round(yy)+365)+Math.round(xx))+3]>180)all.push([xx,yy])
     }
   }
   return all
 }
 let step=Math.sqrt(173000/Math.max(needed,32)),pool=[];
 for(let pass=0;pass<8;pass++){
   pool=candidates(step);
   if(pool.length>=needed)break;
   step*=Math.min(.92,Math.sqrt(pool.length/needed)*.96)||.65
 }
 mask.width=mask.height=1;
 if(total<80&&pool.length>=needed){
   const dist=pool.map(([x,y])=>samples.length?Math.min(...samples.map(([a,b])=>(a-x)**2+(b-y)**2)):1/(1+(x-166)**2+y*y));
   for(let t=0;t<needed;t++){
     let j=0;for(let i=1;i<dist.length;i++)if(dist[i]>dist[j])j=i;
     const [a,b]=pool[j];samples.push([a,b]);
     for(let i=0;i<pool.length;i++){
       const [x,y]=pool[i],val=(a-x)**2+(b-y)**2;
       dist[i]=(t===0&&!outer)?val:Math.min(dist[i],val)
     }
   }
 }else{
   for(let i=0;i<needed;i++){
     const j=Math.floor((i+.5)*pool.length/needed);
     samples.push(pool[j]||[60+rand()*213,-183+366*rand()])
   }
 }
 return spatial(samples.map(p=>warp(p,side)))
}


// 数据限于当前库：仅读取 Markdown 文件清单与 Obsidian 已解析的内部链接。
// 不扫描正文；不执行查询字符串；不持久化文件名称、路径、节点坐标或邻接表。
function collect(app){
 const files=app.vault.getMarkdownFiles().slice().sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
 const paths=files.map(f=>f.path),index=new Map(paths.map((p,i)=>[p,i]));
 const raw=app.metadataCache.resolvedLinks||{},edges=[],seen=new Set();
 for(let i=0;i<files.length;i++){
   for(const dest of Object.keys(raw[paths[i]]||{})){
     const j=index.get(dest);if(j===undefined||i===j)continue;
     const a=Math.min(i,j),b=Math.max(i,j),key=a*files.length+b;
     if(seen.has(key))continue;
     seen.add(key);edges.push([a,b])
   }
 }
 return {files,paths,edges,stamp:JSON.stringify([paths,edges])}
}
function layoutFor(input,doc){
 const {files,edges,paths}=input, count=files.length;
 const neighbors=files.map(()=>[]);
 for(const [a,b] of edges){neighbors[a].push(b);neighbors[b].push(a)}
 const degreeSort=(i,j)=>neighbors[j].length-neighbors[i].length||i-j;
 const pending=files.map((_,i)=>i).sort(degreeSort),marked=new Uint8Array(count);
 const order=[];
 for(const seed of pending){
   if(marked[seed])continue;
   marked[seed]=1;
   const queue=[seed];
   for(let k=0;k<queue.length;k++){
     const id=queue[k];order.push(id);
     for(const next of neighbors[id].sort(degreeSort)){
       if(marked[next])continue;
       marked[next]=1;queue.push(next)
     }
   }
 }
 // 找到首个能够区分笔记的文件夹层级；扁平库则以相邻关系遍历分区。
 const parts=paths.map(p=>p.split('/').slice(0,-1));
 let level=0;
 while(parts.length&&parts[0][level]&&parts.every(p=>p[level]===parts[0][level]))level++;
 const byFolder=new Map();
 for(const i of order){
   const k=parts[i][level]||'';
   if(!byFolder.has(k))byFolder.set(k,[]);
   byFolder.get(k).push(i)
 }
 const flat=byFolder.size<2;
 const bins=[],titles=[],named=Array.from(byFolder.entries()).sort((a,b)=>b[1].length-a[1].length);
 if(flat&&count){
   const partsCount=Math.min(8,count,Math.max(2,Math.round(Math.sqrt(count)/2)));
   for(let i=0;i<partsCount;i++){
     bins.push(order.slice(Math.floor(count*i/partsCount),Math.floor(count*(i+1)/partsCount)));
     titles.push('分区 '+(i+1))
   }
 }else{
   const max=named.length>8?7:named.length;
   for(let i=0;i<max;i++){
     bins.push(named[i][1]);titles.push(named[i][0]||(level?'本层笔记':'根目录'))
   }
   if(named.length>8){bins.push(named.slice(7).flatMap(x=>x[1]));titles.push('其余目录')}
 }
 // 接近等量分成两个半球，尽量把同一文件夹放在同一侧。
 const targets=[Math.ceil(count/2),Math.floor(count/2)],partsBySide=[[],[]];
 const groups=new Int32Array(count),ranked=bins.map((_,i)=>i).sort((i,j)=>bins[j].length-bins[i].length);
 for(const g of ranked){
   const bin=bins[g],k=targets[0]>=targets[1]?0:1;
   let limit=Math.min(targets[k],bin.length);
   for(let j=0;j<bin.length;j++){
     const side=j<limit?k:1-k;groups[bin[j]]=g;partsBySide[side].push(bin[j]);targets[side]--
   }
 }
 const points=new Array(count),captions=[];
 partsBySide.forEach((ids,i)=>{
   const coords=slots(ids.length,i?1:-1,doc);
   const totals=bins.map(()=>0);
   for(let j=0;j<ids.length;j++){
     const id=ids[j],g=groups[id];totals[g]++;points[id]=[coords[j][0],coords[j][1],g]
   }
   const top=ranked.filter(g=>totals[g]>0).sort((a,b)=>totals[b]-totals[a]);
   captions.push(top.length?top.slice(0,2).map(i=>titles[i]).join(' · '):'等待笔记')
 });
 const colors=['#286dd9','#15965a','#ce941d','#884fc8','#d64986','#00a2b4','#ea7021','#a6503d'];
 return {points,edges,outlines,groupNames:titles,captions,colors,labels:files.map(f=>f.basename),flat}
}
function mount(host,data,settings,save,launch){

const root=host.attachShadow({mode:'open'}),document=host.ownerDocument,win=document.defaultView;
 root.innerHTML=UI;
 const shell=root.querySelector('.shell');
 const $=s=>root.getElementById(s),space=$('space'),base=$('layer'),fx=$('firing'),c=base.getContext('2d'),f=fx.getContext('2d'),pi=Math.PI,tau=2*pi;
const names=data.groupNames,sequence=names.map((_,i)=>i);
root.querySelector('.caption').textContent=data.flat?'本地知识库 · 自动分区':'本地知识库 · 文件夹分组';
for (const [i,node] of root.querySelectorAll('.info strong').entries())node.textContent=node.title=data.captions[i];
if(!data.points.length)$('hint').textContent='这里还没有 Markdown 笔记。新建笔记后，节点会自动出现。';
else if(!data.edges.length){$('notice').textContent='在两篇笔记间添加 [[双向链接]]，即可看到星光和电弧';root.querySelector('.caption').textContent='当前没有跨笔记链接'}

let seed=844499;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function mix(a,b,t){return a+(b-a)*t}
function rgb(col,ratio=0){let p=parseInt(col.slice(1),16);return 'rgb('+[p>>16,p>>8 &255,p&255].map(v=>Math.round(mix(v,255,ratio))).join(',')+')'}
const N=data.points.map(([x,y,g],id)=>({x,y,g,id,edges:[],phi:rand()*tau,speed:.86+.28*rand(),hot:0}));
const E=data.edges.map(([a,b],id)=>{
 const u=N[a],v=N[b],cross=u.x*v.x<0,dx=v.x-u.x,dy=v.y-u.y,len=Math.hypot(dx,dy),bend=(rand()-.5)*.58;
 const e={a,b,u,v,cross,len,id,energy:rand()}; u.edges.push(e);if(a!==b)v.edges.push(e);
 let x1=u.x+dx*.32-dy*bend,y1=u.y+dy*.32+dx*bend,x2=v.x-dx*.32-dy*bend,y2=v.y-dy*.32+dx*bend;
 if(cross){
    const side=Math.sign(u.x),yy=(u.y+v.y)*.5,mid=Math.max(-157,Math.min(157,yy*.43));
    const bnd=Math.round(mid/46)*46+(rand()-.5)*26;
    x1=-side*12;y1=bnd-dy*.15;x2=side*12;y2=bnd+dy*.15;
 }else{
    const t=len<90 ? .055:.19,side=Math.sign(u.x);
    x1=mix(x1,side*152,t);x2=mix(x2,side*152,t);y1=mix(y1,0,t*.8);y2=mix(y2,0,t*.8);
    x1=side*Math.max(23,side*x1);x2=side*Math.max(23,side*x2)
 }
 Object.assign(e,{x1,y1,x2,y2});return e
});
N.forEach(n=>{n.r=Math.min(8.8,1.35+.32*Math.sqrt(n.edges.length)+.56*Math.log2(1+n.edges.length)+rand()*.64);n.r*=Math.min(2.32,Math.max(.38,Math.pow(1250/Math.max(N.length,1),.31)))});
const crossEdges=E.filter(e=>e.cross),regular=E.filter(e=>!e.cross&&e.len>32&&e.len<310);
const powerLocal=Math.min(3.2,Math.pow(4500/Math.max(1,E.length-crossEdges.length),.78));
const powerCross=Math.min(4,Math.pow(800/Math.max(1,crossEdges.length),.84));
const bg=document.createElement('canvas');let cacheKey='';
const highways=E.filter(e=>e.len>138&&e.len<445&&!e.cross),bridges=crossEdges.filter(e=>e.len>120&&e.len<470);

let dark=settings.dark!==false,paused=!!settings.paused||win.matchMedia('(prefers-reduced-motion: reduce)').matches,zoom=1,ox=0,oy=0,w,h,dpr,fit,cx,cy,S,pin=-1,hover=-1,group=-1,drag=null,needs=true,focusNodes=null,focusEdges=[],refresh=true;
let time=1.1,prev=0,nextPulse=0,signals=[],col,hot,glow,ink,halo,white;
const keyButtons=[];
const split=N.filter(n=>n.x<0).length;
root.querySelector('.left p:last-child').textContent=split.toLocaleString()+' 个节点';
root.querySelector('.right p:last-child').textContent=(N.length-split).toLocaleString()+' 个节点';
root.querySelectorAll('.meta b').forEach((b,i)=>b.textContent=[N.length,E.length,crossEdges.length][i].toLocaleString('en-US'));
for(let g of sequence){
 const b=document.createElement('button');b.title=names[g]+' · '+N.filter(n=>n.g===g).length+' 个节点'; b.setAttribute('aria-label',b.title);
 const dot=document.createElement('i'),label=document.createElement('span');
 dot.className='dot';dot.style.setProperty('--c',data.colors[g]);label.textContent=names[g];b.append(dot,label);
 b.onclick=()=>{pin=hover=-1;group=group===g?-1:g;selection()};$('key').append(b);keyButtons[g]=b
}
function circle(q,x,y,r){q.beginPath();q.arc(x,y,r,0,tau);q.fill()}
function stamp(color){
 const tile=document.createElement('canvas');tile.width=tile.height=100;const t=tile.getContext('2d'),z=t.createRadialGradient(50,50,0,50,50,50);
 for(let [k,a] of [[0,1],[.09,.94],[.21,.65],[.38,.32],[.59,.13],[.8,.035],[1,0]])z.addColorStop(k,color.replace('rgb(','rgba(').replace(')',','+a+')'));
 t.fillStyle=z;t.fillRect(0,0,100,100);return tile
}
function theme(){
 shell.classList.toggle('dark',dark);$('night').querySelector('span').textContent=dark?'暖色':'夜色';
 col=data.colors.map(v=>rgb(v,dark ? .265:0));hot=data.colors.map(v=>rgb(v,dark ? .71:.57));
 glow=data.colors.map(v=>stamp(rgb(v,dark ? .165:0)));halo=stamp(dark?'rgb(251,190,99)':'rgb(218,151,40)');ink=dark?'#edbd70':'#ce902f';white=dark?'#fffbdf':'#ffefc4';needs=true
}
function tickPause(){
 shell.classList.toggle('paused',paused);$('pause').querySelector('span').textContent=paused?'继续':'暂停';refresh=true
}
function layout(){
 w=space.clientWidth;h=space.clientHeight;dpr=Math.min(win.devicePixelRatio||1,2.25,Math.sqrt(5050000/(w*h)));
 for(const a of [base,fx]){a.width=Math.round(w*dpr);a.height=Math.round(h*dpr)}
 const top=h<=530?47:Math.max(76,h*.09),bottom=h<=530?38:w<=880?136:w<=1150?104:Math.max(76,h*.09);
 fit=Math.min((w-26)/836,(h-top-bottom)/725);cx=w/2;cy=(h+top-bottom)/2;needs=true
}
function resetCanvas(q){q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.clearRect(0,0,q.canvas.width,q.canvas.height);q.setTransform(dpr*S,0,0,dpr*S,dpr*(cx+ox),dpr*(cy+oy));q.lineCap='round';q.lineJoin='round'}
function spline(q,e){
 q.beginPath();q.moveTo(e.u.x,e.u.y);q.bezierCurveTo(e.x1,e.y1,e.x2,e.y2,e.v.x,e.v.y);q.stroke()
}
function point(e,t){
 const a=1-t,u=a*a*a,v=t*t*t,i=3*t*a*a,j=3*t*t*a;
 return [u*e.u.x+i*e.x1+j*e.x2+v*e.v.x,u*e.u.y+i*e.y1+j*e.y2+v*e.v.y]
}
function air(q,b,x,y,R,a){q.globalAlpha=Math.min(1,a);q.drawImage(b,x-R,y-R,R*2,R*2)}
function anatomy(q){
 const dim=1;
 for(const half of data.outlines){
   half.forEach((p,k)=>{
     const line=new Path2D();p.forEach(([x,y],i)=>i?line.lineTo(x,y):line.moveTo(x,y));if(!k)line.closePath();
     const side=Math.sign(p[0][0]),wires=dark?(side<0?'#69b5ed':'#f7b982'):(side<0?'#699abe':'#bb7650');
     if(!k){
       const g=q.createRadialGradient(172*side,-22,30,172*side,0,365);
       g.addColorStop(0,dark?'#141e31':side<0?'#efeff3':'#f7eee0');g.addColorStop(.8,dark?side<0?'#172e48':'#38282b':side<0?'#d3e2ed':'#f0d5c1');g.addColorStop(1,dark?'#283e56':side<0?'#b4d0e5':'#edcbb8');
       q.globalAlpha=(dark ? .54:.42)*dim;q.fillStyle=g;q.fill(line)
     }
     q.strokeStyle=wires;
     for(let [dx,sz,alpha] of [[0,k?16:19,.043],[0,6,.064],[0,k ? .83:1.2,k ? .53:.66]]){
       q.lineWidth=sz;q.globalAlpha=alpha*dim;q.stroke(line)
     }
     for(const sign of k?[-1,1]:[1]){
       let seed2=k*1.7;
       q.lineWidth=k ? .65:.95;q.strokeStyle=dark?(k?'#82afc9':wires):wires;
       q.beginPath();
       for(let j=0;j<p.length;j++){
         const [x,y]=p[j],a=p[Math.max(0,j-1)],b=p[Math.min(p.length-1,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
         const t=j/(p.length-1),R=sign*(k?(3.2+1.5*Math.sin(14*t+seed2))*Math.pow(Math.sin(t*pi),.63):-4.8*side);
         let xx=x-dy/len*R,yy=y+dx/len*R;
         j?q.lineTo(xx,yy):q.moveTo(xx,yy)
       }
       q.globalAlpha=(k ? .26:.42)*dim;q.stroke()
     }
   })
 }
}
function renderStatic(){
 S=Math.max(.05,fit*zoom);resetCanvas(c);
 const q=c,key=[base.width,base.height,S,dpr,cx,cy,ox,oy,dark].join(':');
 if(key!==cacheKey){
 anatomy(c);
 for(const e of E){
   const thin=e.len>200, power=e.cross ? .045:thin ? .067:e.len>110 ? .115:.236;
   q.lineWidth=e.cross ? .7:thin ? .57:.69;
   q.strokeStyle=dark?(e.cross?'#f3cd84':col[e.u.g]):(e.cross||e.len>145?'#be8227':e.id%4===0?col[e.u.g]:ink);
   q.globalAlpha=Math.min(.76,power*(e.cross?powerCross:powerLocal));
   spline(q,e);
 }
 bg.width=base.width;bg.height=base.height;
 bg.getContext('2d').drawImage(base,0,0);cacheKey=key;
 }
 resetCanvas(c);c.save();c.setTransform(1,0,0,1,0,0);
 c.globalAlpha=focusNodes?0.24:1;c.drawImage(bg,0,0);c.restore();
 if(focusEdges.length){
   for(const e of focusEdges){
     q.strokeStyle=dark?col[e.u.g]:e.cross?ink:col[e.v.g];q.lineWidth=focusEdges.length>180 ? .85:1.2;
     q.globalAlpha=focusEdges.length>1500 ? .07:focusEdges.length>180 ? .32:.66;spline(q,e)
   }
 }
 const active=pin<0?hover:pin;
 for(const n of N){
   const {x,y,g,r}=n;const dim=focusNodes&&!focusNodes.has(n.id),a=dim ? .19:1;
   const R=active===n.id?r*1.28:r;
   if(!dim&&r>4.3)air(c,glow[g],x,y,r*4.9,dark ? .41:.25);
   q.globalAlpha=a;q.fillStyle=col[g];circle(q,x,y,R);
   q.globalAlpha=a*(dark ? .88:.74);q.fillStyle=hot[g];circle(q,x,y,R*.44);
   if(active===n.id){q.globalAlpha=1;q.strokeStyle=col[g];q.lineWidth=1.3;q.beginPath();q.arc(x,y,R+4,0,tau);q.stroke()}
 }
 q.globalAlpha=1;needs=false;refresh=true;tip()
}

const accentTiles=[stamp('rgb(104,205,255)'),stamp('rgb(255,192,86)'),stamp('rgb(155,151,255)')];
let mode=Math.min(2,Math.max(0,settings.mode|0)),arcClock=0,animationFrame=0,closed=false;
const modes=['星光 + 电弧','星光','电弧'];
function syncMode(){
  $('mode').querySelector('span').textContent=modes[mode];
  $('mode').title='当前：'+modes[mode]+'。点击切到'+modes[(mode+1)%3];
  $('mode').setAttribute('aria-label',$('mode').title);
  $('mode').dataset.effect=String(mode);
  signals.length=0;nextPulse=arcClock=0;refresh=true;
}
function twinkle(q,x,y,r,level,hue,rot=0){
 if(level<.01)return;
 const bright=dark?['#cbf8ff','#fff2bc','#e4deff'][hue]:['#276fd4','#c16a0c','#7647c6'][hue];
 const radius=r*(.35+.65*level);
 air(q,accentTiles[hue],x,y,r*1.68,level*(dark ? .78:.57));
 q.save();q.translate(x,y);q.rotate(rot);
 q.globalAlpha=Math.min(.96,level*.98);q.fillStyle=bright;
 q.beginPath();
 for(let j=0;j<4;j++){
   q.moveTo(0,0);q.lineTo(-1.8,1.8);q.quadraticCurveTo(-.52,2.8,0,radius*(j%2 ? .76:1));
   q.quadraticCurveTo(.52,2.8,1.8,1.8);q.closePath();q.rotate(pi/2);
 }
 q.fill();
 q.rotate(pi/4);q.strokeStyle=bright;q.lineWidth=.82;q.globalAlpha=level*.81;
 q.beginPath();q.moveTo(-radius*.49,0);q.lineTo(radius*.49,0);q.moveTo(0,-radius*.49);q.lineTo(0,radius*.49);q.stroke();
 q.globalAlpha=level;q.fillStyle='#fffff5';circle(q,0,0,Math.min(2.55,r*.17));q.restore()
}
function bolt(q,s,at,amp){
 const e=s.e,far=Math.min(1,at+.035),from=Math.max(0,far-Math.min(.91,155/Math.max(e.len,24)));
 const m=Math.max(4,Math.min(24,Math.ceil((far-from)*e.len/5.6)));
 const line=new Path2D(),ext=new Path2D(),freq=6.1+e.energy*3,phase=s.seed,active=pin>=0||hover>=0;
 const intensity=amp*(active?1:.9);
 let a=point(e,from);line.moveTo(...a);
 for(let j=1;j<=m;j++){
   const k=j/m,u=mix(from,far,k),b=point(e,u),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
   const shift=Math.sin(pi*k)*(Math.sin(j*2.32+phase+time*freq)*4.6+Math.cos(j*4.69-phase+time*4)*3.8);
   const x=b[0]-shift*dy/len,y=b[1]+shift*dx/len;
   line.lineTo(x,y);
   if((j===Math.floor(m*.45)||j===m-4)&&m>10){
     const side=(j%2?1:-1),xx=dx/len,yy=dy/len;
     ext.moveTo(x,y);ext.lineTo(x-xx*3-yy*6*side,y-yy*3+xx*6*side);ext.lineTo(x-xx*7-yy*5*side,y-yy*7+xx*5*side);ext.lineTo(x-xx*11-yy*11*side,y-yy*11+xx*11*side);
   }
   a=b
 }
 const hue=s.hue;
 const tone=dark?['#5abfff','#ffb34c','#9287ff'][hue]:['#156ad3','#c4740b','#794ad6'][hue];
 q.strokeStyle=tone;
 for(const [w,a] of [[9,.083],[5,.18],[2.5,.6]]){
   q.globalAlpha=a*intensity;q.lineWidth=w;q.stroke(line);
 }
 q.lineWidth=1.05;q.globalAlpha=.94*intensity;q.strokeStyle=dark?'#f2fdff':'#fff8d7';q.stroke(line);
 q.lineWidth=.87;q.globalAlpha=.78*intensity;q.strokeStyle=dark?['#a4ebff','#ffefac','#cbbdff'][hue]:tone;q.stroke(ext)
}
function pulse(e,start,electric,depth=0,from=-1){
 if(!e||e.a===e.b||signals.length>=24)return;
 if(from===e.b)e={...e,u:e.v,v:e.u,a:e.b,b:e.a,x1:e.x2,y1:e.y2,x2:e.x1,y2:e.y1};
 const duration=electric?Math.min(1.28,.49+e.len/525):Math.min(2.5,.81+e.len/185);
 const hue=e.cross?1:e.u.x<0?(rand()>.77?2:0):(rand()>.52?1:2);
 signals.push({e,start,duration,electric,hue,seed:rand()*100,depth,arrived:false});
}
function fire(q,active){
 const locked=active>=0;
 const choose=list=>list.length?list[Math.floor(rand()*list.length)]:null;
 const pick=()=>focusNodes?choose(focusEdges):choose(rand()<.33&&crossEdges.length?crossEdges:regular.length?regular:E);
 if(time>nextPulse&&mode!==2){
   nextPulse=time+(locked ? .49:.21);
   pulse(pick(),time,false,0,active)
 }
 if(time>arcClock&&mode!==1){
   arcClock=time+(locked ? .76:mode===0 ? .345:.265)+rand()*.12;
   const e=focusNodes?pick():(choose(rand()<.35?bridges:highways)||pick());
   if(e)pulse(e,time,true,0,active);
   if(locked&&focusEdges.length>2)pulse(pick(),time+.18,true,0,active);
 }
 signals=signals.filter(s=>s.start+s.duration+.39>time);
 q.globalCompositeOperation=dark?'lighter':'source-over';
 for(const s of signals){
   const {e,hue,electric}=s,t=(time-s.start)/s.duration;
   if(t<0)continue;
   const u=Math.min(1,t),amp=Math.min(1,u*8,(1-u)*9);
   const [x,y]=point(e,u);
   if(t<.22){
     const v=1-t/.22;e.u.hot=Math.max(e.u.hot,time+v*.5);
     air(q,accentTiles[hue],e.u.x,e.u.y,17,v*.7)
   }
   if(t<1){
     if(electric)bolt(q,s,u,amp);
     else{
       const tail=Math.min(.42,57/Math.max(e.len,28));
       for(let j=1;j<=12;j++){
         const p=point(e,Math.max(0,u-tail*j/12)),p0=point(e,Math.max(0,u-tail*(j-1)/12));
         q.strokeStyle=dark?['#92dbff','#ffd382','#c1aaff'][hue]:col[e.u.g];
         q.lineWidth=2.35-j*.15;q.globalAlpha=amp*(13-j)/14;
         q.beginPath();q.moveTo(...p0);q.lineTo(...p);q.stroke();
         if(j%3===0){q.fillStyle=q.strokeStyle;circle(q,p[0]+3*Math.sin(j+s.seed),p[1]+4*Math.cos(j+s.seed),1.28-j*.055)}
       }
     }
     if(!electric||mode===0)twinkle(q,x,y,electric?10:12.6+2*Math.sin(t*19),amp,hue,.11*Math.sin(s.seed+t*5));
     else{air(q,accentTiles[hue],x,y,11,amp);q.globalAlpha=amp;q.fillStyle=dark?'#ffffff':col[e.v.g];circle(q,x,y,2)}
   }else{
     const dt=(time-s.start-s.duration)/.39,k=Math.sin(Math.PI*Math.pow(Math.min(1,dt),.64));
     if(!s.arrived){
       s.arrived=true;e.v.hot=time+.55;
       if(electric&&s.depth===0&&!focusNodes&&e.v.edges.length>1&&rand()<.58){
         const onward=choose(e.v.edges.filter(a=>a.id!==e.id&&a.len>30));
         if(onward)pulse(onward,time+.074,true,1,e.b)
       }
     }
     q.strokeStyle=dark?hot[e.v.g]:col[e.v.g];q.globalAlpha=.65*k;q.lineWidth=1.1;
     q.beginPath();q.arc(x,y,e.v.r+2+dt*13,0,tau);q.stroke();
     if(mode!==2)twinkle(q,x,y,15+e.v.r*.55,k,hue,-.1);
     else air(q,accentTiles[hue],x,y,19,k*.84)
   }
 }
}

function animate(){
 const q=f;resetCanvas(f);
 const active=pin>=0?pin:hover;
 fire(q,active);
 for(const n of N){
    if(focusNodes&&!focusNodes.has(n.id))continue;
    const {x,y,g,r}=n;
    let ph=(time*tau/5.6)*n.speed+n.phi,v=(1+Math.sin(ph+.14*Math.sin(ph*.5)))*.5;
    let amp=Math.min(1.4,v*v*(3-2*v)+Math.max(0,(n.hot-time)*1.8)+(active===n.id ? .6:0));
    if(amp<.035)continue;
    const R=(r*3.35+3.3)*(.72+.41*amp)*(N.length>3000 ? .8:1);
    air(q,glow[g],x,y,R,amp*(dark ? .52:.58));
    q.globalAlpha=Math.min(.95,amp*(dark ? .8:.87));q.fillStyle=dark?'#ffeecf':'#fffaf1';circle(q,x,y,r*(.18+.38*amp));
 }
 q.globalCompositeOperation='source-over';q.globalAlpha=1;refresh=false
}
function step(ms){
 if(closed)return;
 animationFrame=win.requestAnimationFrame(step);
 if(document.hidden||!host.isConnected||host.clientWidth===0||host.clientHeight===0)return;
 if(ms-prev<(N.length>3400?49:32)&&!needs&&!refresh)return;
 if(!paused)time+=Math.min(.065,(ms-prev)/1000);prev=ms;
 if(needs)renderStatic();if(!paused||refresh)animate()
}
function selection(){
 const i=pin<0?hover:pin;focusEdges=[];focusNodes=null;signals=[];nextPulse=arcClock=0;
 if(i>=0){
   focusNodes=new Set([i]);focusEdges=N[i].edges;
   for(const e of focusEdges){focusNodes.add(e.a);focusNodes.add(e.b)}
 }else if(group>=0){
   focusNodes=new Set(N.filter(n=>n.g===group).map(n=>n.id));focusEdges=E.filter(e=>e.u.g===group&&e.v.g===group)
 }
 keyButtons.forEach((el,k)=>{el.classList.toggle('off',group>=0&&k!==group);el.classList.toggle('sel',group===k);el.setAttribute('aria-pressed',String(group===k))});
 needs=true
}
function tip(){
 let a=pin>=0?pin:hover;const box=$('tip');if(a<0){box.style.display='none';return}
 const n=N[a],x=cx+ox+n.x*S,y=cy+oy+n.y*S;box.style.display='block';
 box.replaceChildren();
 const badge=document.createElement('i');badge.className='dot';badge.style.setProperty('--c',col[n.g]);
 const subtitle=document.createElement('small');subtitle.textContent=names[n.g]+' · '+n.edges.length+' 条关联，其中 '+n.edges.filter(e=>e.cross).length+' 条跨区';
 box.append(badge,document.createTextNode(data.labels[a]),subtitle);
 box.style.pointerEvents=pin>=0?'auto':'none';
 if(pin>=0){
   const open=document.createElement('button');open.textContent='打开笔记 ↗';open.onclick=()=>launch(a);box.append(open)
 }
 box.style.left=Math.max(5,Math.min(w-box.offsetWidth-6,x+16))+'px';box.style.top=Math.max(8,Math.min(h-box.offsetHeight-5,y-box.offsetHeight-6))+'px'
}
const localX=e=>e.clientX-space.getBoundingClientRect().left,localY=e=>e.clientY-space.getBoundingClientRect().top;
function near(e){
 const x=(localX(e)-ox-cx)/S,y=(localY(e)-oy-cy)/S;let pick=-1,dist=Infinity;
 for(let n of N){let d=(x-n.x)*(x-n.x)+(y-n.y)*(y-n.y);if(d<dist&&d<Math.max(n.r+2,7/S)**2){pick=n.id;dist=d}}
 return pick
}
function home(){zoom=1;ox=oy=0;group=hover=pin=-1;selection();decor()}
function decor(){root.querySelectorAll('.info').forEach(el=>el.style.opacity=zoom>1.07||Math.abs(ox)>50?'0':'1')}
space.addEventListener('pointermove',e=>{
 if(!drag&&!e.movementX&&!e.movementY&&e.pointerType==="mouse")return;
 if(drag){
   if(Math.hypot(localX(e)-drag.x,localY(e)-drag.y)>4)drag.pan=true;
   if(drag.pan){ox=drag.ox+localX(e)-drag.x;oy=drag.oy+localY(e)-drag.y;needs=true;decor()}return
 }
 if(e.pointerType==='touch'||pin>=0)return;
 const n=near(e);space.style.cursor=n<0?'grab':'pointer';if(n!==hover){hover=n;selection()}
});
space.addEventListener('pointerdown',e=>{drag={x:localX(e),y:localY(e),ox,oy,pan:false};if(e.isTrusted)space.setPointerCapture(e.pointerId);shell.focus({preventScroll:true});space.style.cursor='grabbing'});
space.addEventListener('pointerup',e=>{if(drag&&!drag.pan){const i=near(e);pin=i===pin?-1:i;hover=group=-1;selection()}drag=null;space.style.cursor='grab'});
space.addEventListener('pointercancel',()=>{drag=null});space.addEventListener('pointerleave',()=>{if(pin<0&&hover>=0){hover=-1;selection()}});
space.addEventListener('wheel',e=>{
 e.preventDefault();const next=Math.min(4.5,Math.max(.55,zoom*Math.exp(-e.deltaY*.0013))),k=next/zoom;
 ox=(localX(e)-cx)*(1-k)+ox*k;oy=(localY(e)-cy)*(1-k)+oy*k;zoom=next;
 if(hover>=0){hover=-1;selection()}decor();needs=true
},{passive:false});

space.addEventListener('dblclick',e=>{const i=near(e);if(i>=0){e.stopPropagation();launch(i)}});
$('mode').onclick=()=>{mode=(mode+1)%3;syncMode();save({mode})};
$('night').onclick=()=>{dark=!dark;theme();save({dark})};
$('pause').onclick=()=>{paused=!paused;tickPause();save({paused})};
$('reset').onclick=home;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await host.requestFullscreen()}catch{$('full').title='当前窗口不支持全屏'}};
shell.addEventListener('keydown',e=>{
 if(e.key==='Escape')home();
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();e.stopPropagation();$('pause').click()}
 if(e.key==='Enter'&&pin>=0&&e.target.tagName!=='BUTTON'){e.preventDefault();launch(pin)}
});
const observer=new win.ResizeObserver(()=>{if(!closed)layout()});observer.observe(host);
theme();syncMode();tickPause();layout();animationFrame=win.requestAnimationFrame(step);
return {stop(){closed=true;win.cancelAnimationFrame(animationFrame);observer.disconnect();host.remove()},
 status(){return {mode:modes[mode],night:dark,paused,clock:time,n:N.length,e:E.length,cross:crossEdges.length,arcs:signals.filter(s=>s.electric).length,stars:signals.filter(s=>!s.electric).length,selected:pin,focused:hover,zoom,w,h,scale:S}},
 pointAt(i){const n=N[i];return [cx+ox+n.x*S,cy+oy+n.y*S]}};

}



// Neural Atlas: static interface; all vault-derived strings are assigned as text.
const SPIN_RATES=[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3];
function validSpinRate(rate){return SPIN_RATES.includes(rate)?rate:1}
const SKY_UI="<style>:host{display:block;container-type:size;width:100%;height:100%;background:#030711}\n*{box-sizing:border-box}.cosmos{position:relative;outline:none;margin:0;overflow:hidden;width:100%;height:100%;background:#030711;color:#e8effc;font:14px/1.45 \"Segoe UI\",\"Microsoft Yahei UI\",\"PingFang SC\",sans-serif;user-select:none;-webkit-user-select:none;color-scheme:dark}\n.cosmos{--a:#94e2ff;--b:#ffc899;--line:#afccff32;--muted:#91a3c0;--pad:clamp(24px,3.8cqw,80px);--top:clamp(24px,4.9cqh,72px);--gold:#ffe1ac;--mono:\"Consolas\",\"SFMono-Regular\",monospace}\nbutton{position:relative;pointer-events:auto;cursor:pointer;font:inherit;letter-spacing:inherit;color:inherit;background:none;outline:none;-webkit-tap-highlight-color:transparent;padding:0;border:none}\nbutton:focus-visible{outline:1px solid #aadfff;outline-offset:3px}\nsvg{display:block;width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.55;stroke-linejoin:round;stroke-linecap:round}\n#space{position:absolute;inset:0;cursor:grab;touch-action:none;overflow:hidden}canvas{position:absolute;inset:0;pointer-events:none;display:block;width:100%;height:100%}\n#sky{width:calc(100% + 40px);height:calc(100% + 40px);left:-20px;top:-20px;will-change:transform}\n#seal{opacity:0;transition:opacity .45s;pointer-events:none;position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,transparent 30%,#00031330 85%)}\n#hud{pointer-events:none;position:absolute;inset:0;transition:opacity .4s}\nheader,footer,.brand,.tools,.tabs,.icon,.controls,.readings,.zoom,.label,.option,.sidehead,.orbital{display:flex;align-items:center}\nheader,footer{justify-content:space-between;position:absolute;left:var(--pad);right:var(--pad)}\nheader{top:var(--top)}.brand{gap:16px}.logo{color:#cbe4ff;width:51px;height:51px;stroke-width:1.12;filter:drop-shadow(0 0 8px #69b5ff6b)}\nh1,h2,p{margin:0}h1{font-weight:580;font-size:clamp(21px,1.75cqw,32px);letter-spacing:.21em;line-height:1.3}\n.english{letter-spacing:.29em;font:10px var(--mono);letter-spacing:.29em;color:#90abc9;margin-top:6px}\n.tools{gap:14px}.tabs,.icon,.controls,.zoom{background:linear-gradient(130deg,#17233b6e,#0d15287a);border:1px solid var(--line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:30px}\n.tabs{position:relative;gap:2px;padding:3px}\n.tabs button,.icon,.opt{display:flex;justify-content:center;align-items:center;color:#adbed5;transition:.2s;gap:7px;border-radius:30px;font-size:13px}\n.tabs button{height:33px;padding:0 16px;letter-spacing:.08em}\n.tabs .on{color:#f1f9ff;background:linear-gradient(115deg,#486d9469,#2b477353);box-shadow:0 0 0 1px #91c7ff57 inset,0 0 18px #5b9eff20}\n.icon{width:39px;height:39px;color:#cedcf0}.icon:hover,.tabs button:hover,.opt:hover,.zoom button:hover{color:white;background-color:#668acb25}\n#status{display:flex;gap:10px;align-items:center;font-size:11px;color:#9db6d4;letter-spacing:.16em;margin-right:9px}\n#status:before{content:'';border-radius:50%;display:block;width:5px;height:5px;background:#7edcf7;box-shadow:0 0 9px 1px #64bcf7}\n.legend{position:absolute;top:49.5%;transform:translateY(-50%);width:clamp(140px,12cqw,218px);transition:opacity .35s}\n#west{left:calc(var(--pad) + .8cqw);--tone:var(--a)}\n#east{right:calc(var(--pad) + .8cqw);--tone:var(--b);text-align:right}\n.sidehead{gap:12px;color:var(--tone);font:11px var(--mono);letter-spacing:.18em}\n.sidehead span{font:italic 22px Georgia,serif;line-height:1.1}\n.sidehead:after{content:\"\";height:1px;flex:1;background:linear-gradient(90deg,currentColor,transparent);opacity:.42}\n#east .sidehead,#east .option{flex-direction:row-reverse}\n#east .sidehead:after{transform:rotate(180deg)}\nh2{letter-spacing:.16em;font-weight:500;font-size:clamp(20px,1.6cqw,30px);margin:10px 0 8px;color:#edf6ff;text-shadow:0 0 18px #a3d9ff40}\n.legend p{color:#99acc5;letter-spacing:.14em;font-size:11px}\n.legend p b{color:var(--tone);font:15px var(--mono);letter-spacing:.03em}\n.options{margin:23px -11px 0}\n.option{width:100%;padding:9px 11px;gap:10px;border-radius:5px;transition:opacity .2s,color .2s;color:#c1cee5;font-size:13px;letter-spacing:.08em;text-align:left}\n.option svg{color:var(--color);stroke-width:1.2;width:16px;filter:drop-shadow(0 0 4px var(--color))}\n.option:hover,.option.selected{background:linear-gradient(90deg,#679ed01c,transparent);color:white;opacity:1}\n#east .option:hover,#east .option.selected{background:linear-gradient(-90deg,#ecab791f,transparent)}\n.option .n{color:#8eabc8;font:11px var(--mono);letter-spacing:.025em;margin-left:auto}\n#east .n{margin-left:0;margin-right:auto;color:#c8aaa1}\n.option.dim:not(:hover){opacity:.4}\nfooter{bottom:var(--top);height:46px}\n.readings{gap:clamp(14px,1.8cqw,38px)}.readings>div{display:grid;gap:2px}\n.readings strong{font:400 clamp(18px,1.4cqw,27px) var(--mono);letter-spacing:.015em;color:#e6f1ff}\n.readings span{font-size:11px;color:var(--muted);letter-spacing:.13em}\n.controls{gap:4px;padding:5px 6px;position:absolute;left:50%;transform:translateX(-50%);box-shadow:0 0 38px #07122d33}\n.opt{color:#8594ac;padding:0 13px;height:32px;white-space:nowrap;font-size:13px}\n.opt.on{color:#e4efff}.opt.on svg{color:var(--a);filter:drop-shadow(0 0 5px #67caff80)}.opt:not(.on) svg{opacity:.55}#flare{color:#ffd9a6}#flare svg{opacity:1;filter:drop-shadow(0 0 4px #ffcb75a8)}#hint{text-shadow:0 1px 5px #020612}\n.sep{height:15px;border-left:1px solid var(--line);margin:0 2px}\n.zoom{padding:0 5px;color:#b9cade;height:39px}.zoom button{height:30px;width:32px;display:grid;place-items:center;border-radius:20px}\n.zoom #reset{font:13px var(--mono);width:54px;color:#dfebf9}.zoom svg{width:15px}\n#hint{position:absolute;bottom:58px;left:50%;transform:translateX(-50%);font-size:11px;letter-spacing:.13em;color:#99aac4;white-space:nowrap;text-align:center;transition:opacity .2s}\n#hint:empty{display:none}\n#tip{pointer-events:none;position:absolute;z-index:3;display:none;border-radius:12px;min-width:180px;max-width:min(280px,90cqw);padding:14px 16px;background:#060e22dc;backdrop-filter:blur(14px);border:1px solid #8ebcf740;box-shadow:0 8px 38px #02061791, inset 0 0 19px #497fd012}\n#tip small{font:11px var(--mono);letter-spacing:.14em;color:var(--tone)}#tip strong{display:block;font-size:15px;letter-spacing:.06em;margin:6px 0 7px}#tip p{font-size:12px;color:#9eb2cd}\n#return{display:none;position:absolute;top:14px;right:15px;opacity:.35}\n#return:hover{opacity:1}\n.immersive #hud{opacity:0;visibility:hidden}.immersive #return{display:flex}\n#play .run,.paused #play .stop{display:none}.paused #play .run{display:block}\n.closeup .legend{visibility:hidden;opacity:0}\n@container  (max-aspect-ratio: 147/100) or (max-width:1060px){.legend{display:none}}\n@container  (max-width:1040px){.readings{gap:15px}.opt{padding:0 9px}.tools{gap:8px}#status{display:none}}\n@container  (max-width:825px){.cosmos{--pad:20px;--top:20px}.brand{gap:9px}.logo{width:38px;height:38px}h1{font-size:18px}.english{font-size:8px;margin-top:3px}.tabs button{padding:0 11px;height:30px;font-size:12px}.icon{width:36px;height:36px}.tools{gap:6px}.controls{bottom:64px}#hint{bottom:124px}.zoom{height:35px}.readings strong{font-size:16px}.readings span{font-size:10px}.opt{font-size:12px;padding:0 12px}.readings{gap:16px}#expand{display:none}}\n@container  (max-width:530px){.tabs button svg,#expand,.logo{display:none}.icon{height:32px;width:32px}.tabs button{padding:0 9px;height:26px}.zoom button{width:23px}.zoom #reset{width:40px;font-size:11px}.opt{padding:0 10px}.tools{gap:5px}.readings{gap:12px}.controls{gap:1px}.opt{gap:5px}h1{font-size:17px}.english{letter-spacing:.2em}#hint{font-size:10px}.zoom{padding:0 3px}#fit{display:none}.zoom .sep{display:none}}\n@container (max-width:370px){.opt{padding:0 6px}#imm{display:none}}\n@container (min-width:826px) and (max-height:735px){#hint{bottom:49px;font-size:10px}}@container (max-height:590px){.cosmos{--top:12px}#hint,.legend,.readings,.zoom,.english{display:none}footer{bottom:4px}.controls{bottom:4px;padding:2px}.logo{width:33px;height:33px}h1{font-size:18px}.icon{width:32px;height:32px}.tabs button,.opt{height:26px;font-size:12px}}\n\n.options{max-height:54cqh;overflow-y:auto;scrollbar-width:thin;pointer-events:auto;scrollbar-color:#8b91bd4f transparent}\n.option .word{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.option .mark{font-size:17px;color:var(--color);text-shadow:0 0 6px var(--color)}\n#east .word{text-align:right}\n#tip{overflow-wrap:anywhere;max-height:85%;overflow:hidden}\n#tip strong,#tip small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n@container(max-width:350px){.brand,.readings div:last-child{display:none}header{justify-content:center}.opt{font-size:11px}}\n#spin{display:none}\n.inSpace #spin{display:flex}\n.inSpace .tabs,.inSpace .icon,.inSpace .controls,.inSpace .zoom{backdrop-filter:none;-webkit-backdrop-filter:none}\n#volume.on{color:#e5faff;background:linear-gradient(127deg,#306bab91,#52389a6b);box-shadow:0 0 0 1px #99d5ff77 inset,0 0 20px #569ffd28}\n#volume svg{color:#8eeaff;filter:drop-shadow(0 0 3px #57a0ffaa)}\n.inSpace #spin.on{color:#99e4ff}\n.inSpace .opt{padding:0 clamp(6px,.78cqw,13px)}\n.inSpace .legend{transition:opacity .22s}\n.inSpace.rear #west{right:calc(var(--pad) + .8cqw);left:auto;text-align:right}\n.inSpace.rear #east{left:calc(var(--pad) + .8cqw);right:auto;text-align:left}\n.inSpace.rear #west .sidehead,.inSpace.rear #west .option{flex-direction:row-reverse}\n.inSpace.rear #east .sidehead,.inSpace.rear #east .option{flex-direction:row}\n.inSpace.rear #west .n{margin-left:0;margin-right:auto}\n.inSpace.rear #east .n{margin-right:0;margin-left:auto}\n.inSpace.rear #west .word{text-align:right}\n.inSpace.rear #east .word{text-align:left}\n.inSpace.edgeOn .legend{opacity:.3}\n.inSpace.edgeOn .legend:hover{opacity:1}\n@container(max-width:1100px){\n .inSpace .readings{gap:10px}\n .inSpace .readings strong{font-size:16px}\n .inSpace .readings span{font-size:10px}\n .inSpace .opt{padding:0 6px;gap:4px}\n .inSpace .controls{gap:0}\n}\n@container(min-width:826px) and (max-width:953px){\n .inSpace .zoom{padding:0 3px}\n .inSpace .zoom button{width:24px}\n .inSpace .zoom #reset{width:44px}\n .inSpace .readings>div:nth-child(3){display:none}\n}\n@container(max-width:625px){\n .tools .tabs button{padding:0 9px}\n .logo,#expand{display:none}\n .tools .tabs svg{display:none}\n .tools{gap:5px}\n #hint{letter-spacing:.055em}\n}\n@container(max-width:480px){\n .cosmos{--pad:12px}\n .inSpace .controls{padding:4px 5px}\n .inSpace .opt{font-size:12px;gap:4px;padding:0 7px}\n .inSpace .opt svg{width:14px}\n .tools .tabs button{padding:0 8px}\n .inSpace .readings strong{font-size:14px}\n .inSpace .readings{gap:9px}\n}\n@container(max-width:385px){\n .inSpace .opt{gap:3px;padding:0 5px}\n .inSpace .readings>div:nth-child(3){display:none}\n #imm{display:none}\n}\n@container(max-width:320px){\n .inSpace .opt svg{display:none}\n .inSpace .opt{padding:0 6px}\n #hint{display:none}\n}\n#resonator{display:flex;align-items:center;pointer-events:auto;border-radius:20px;color:#95a5bb;background:#29365335;box-shadow:inset 0 0 0 1px #7287b848;height:30px}\n#resonator.enabled{color:#ffe0ad;background:linear-gradient(110deg,#e7a45024,#ffc9910c);box-shadow:inset 0 0 0 1px #ffcb7652}\n#autopulse{height:100%;padding:0 10px 0 12px;display:flex;align-items:center;gap:7px;border-radius:18px 0 0 18px;font-size:12px;white-space:nowrap}\n#autopulse::before{content:'';width:5px;height:5px;border-radius:50%;background:#8691a7}\n#resonator.enabled #autopulse::before{background:#ffd284;box-shadow:0 0 8px #ffa83d,0 0 3px #fff}\n#resonator.enabled #autopulse:hover,#autopulse:hover,.periodWrap:hover{background:#d5dfff14}\n.paused #resonator.enabled #autopulse::before{opacity:.45;box-shadow:none}\n.periodWrap{position:relative;display:inline-flex;height:100%;align-items:center;border-radius:0 18px 18px 0}\n.periodWrap::before{content:'';position:absolute;left:0;height:12px;width:1px;background:currentColor;opacity:.28}\n.periodWrap::after{content:'';position:absolute;right:10px;top:calc(50% - 3.5px);border-right:1.3px solid;border-bottom:1.3px solid;width:4px;height:4px;transform:rotate(45deg);pointer-events:none}\n#period,#spinRate{font:inherit;font-size:12px;font-variant-numeric:tabular-nums;letter-spacing:0;color:inherit;cursor:pointer;height:100%;appearance:none;outline-offset:2px;border:none;background:none;padding:0 19px 0 8px;border-radius:7px;text-align:center}\n#period option,#spinRate option{background:#121c30;color:#eef4ff}\n@container (max-width:1200px){\n .controls .opt,.inSpace .controls .opt{padding:0 7px;gap:5px}\n .controls{gap:1px}\n .readings{gap:11px}\n .readings strong{font-size:16px}\n}\n@container (min-width:826px) and (max-width:1080px){\n .readings>div:nth-child(3){display:none}\n .controls .opt,.inSpace .controls .opt{padding:0 6px}\n .zoom .sep,#fit{display:none}\n .zoom button{width:27px}\n .zoom #reset{width:45px}\n}\n@container (max-width:510px){\n .controls .opt,.inSpace .controls .opt{padding:0 6px;gap:4px}\n .controls{padding:4px;gap:0}\n #autopulse{padding:0 7px;gap:4px}\n #period{padding:0 15px 0 5px}\n .periodWrap::after{right:7px}\n}\n@container (max-width:455px){\n .controls .opt svg{display:none}\n #resonator{height:28px;margin-left:3px}\n .controls .opt,.inSpace .controls .opt{padding:0 7px}\n .controls .sep{margin:0}\n}\n@container (max-width:350px){\n .controls .opt,.inSpace .controls .opt{font-size:11px;padding:0 4px}\n #autopulse,#period{font-size:11px}\n #autopulse::before{display:none}\n}\n@container (max-width:280px){\n .controls{min-width:220px;justify-content:center;flex-wrap:wrap;border-radius:14px}\n #hint{display:none}\n}\n.controls .opt{transition-property:background-color,color,opacity}\n#rotation{display:none;pointer-events:auto;align-items:center;flex:none;height:30px;color:#9aaec7;border-radius:18px;background:#29365335;box-shadow:inset 0 0 0 1px #7287b848}\n.inSpace #rotation{display:flex}\n#rotation.enabled{color:#a9eaff;background:linear-gradient(110deg,#4dc1fd24,#5cbefe0c);box-shadow:inset 0 0 0 1px #75cdf256}\n#rotation #spin{height:100%;padding:0 9px 0 11px;border-radius:18px 0 0 18px}\n#rotation #spin:hover,#rotation .periodWrap:hover{background-color:#99d9ff18;color:#e6faff}\n#spinRate{width:62px;padding:0 17px 0 4px;line-height:1.2}\n#spinRate:focus-visible{outline:1px solid #abeaff}\n@container (max-width:1200px){\n #rotation #spin{padding:0 7px 0 9px}\n}\n@container (min-width:826px) and (max-width:905px){\n .inSpace #rotation #spin svg{display:none}\n .inSpace .readings{gap:6px}\n .inSpace .controls .opt{padding:0 5px}\n}\n@container (max-width:550px){\n .inSpace .controls .opt{padding:0 5px;gap:4px}\n #rotation #spin{padding:0 6px 0 8px}\n #spinRate{width:55px;padding:0 13px 0 3px}\n #rotation .periodWrap::after{right:6px}\n}\n@container (max-width:500px){\n .inSpace .controls .opt svg{display:none}\n .inSpace .controls .opt{padding:0 7px}\n}\n@container (max-width:400px){\n .inSpace .controls .opt{padding:0 5px}\n #rotation,#resonator{height:28px}\n #rotation #spin,#autopulse{padding:0 5px 0 7px}\n .inSpace .controls .sep{display:none}\n #spinRate{width:52px;font-size:11px}\n}\n@container (max-width:360px){\n .inSpace .controls .opt{font-size:11px;padding:0 4px}\n .inSpace .controls #autopulse,.inSpace .controls #period{font-size:11px}\n #autopulse::before{display:none}\n}\n@container (max-width:319px){\n .inSpace .controls{width:calc(100cqw - 12px);min-width:0;display:flex;justify-content:center;flex-wrap:wrap;gap:0 2px;border-radius:16px}\n .inSpace .controls #rotation{order:1}\n .inSpace .controls #resonator{order:2}\n .inSpace .controls .sep{order:0;display:block;width:100%;height:2px;border:none}\n .inSpace #hint{display:none}\n}\n@container (max-height:590px){\n #rotation,#resonator{height:26px}\n}\n\n</style><div class=\"cosmos\" tabindex=\"0\"><main id=\"space\" aria-label=\"双脑星图互动视图\">\n<canvas id=\"sky\"></canvas><canvas id=\"disk\"></canvas><canvas id=\"motion\"></canvas><div id=\"seal\"></div>\n</main>\n<div id=\"hud\">\n<header><div class=\"brand\">\n<svg class=\"logo\" viewBox=\"0 0 56 56\"><g transform=\"translate(28 28) rotate(-32)\"><circle r=\"18\"/><ellipse rx=\"28\" ry=\"9\" opacity=\".8\"/><circle cx=\"21\" cy=\"-6\" r=\"2\" fill=\"#d6eeff\"/><path d=\"M0 -26v4M0 22v4\"/></g><path d=\"M28 14Q29.7 26.5 39 28Q29.7 29.6 28 42Q26 29.6 17 28Q26 26 28 14\" fill=\"#e7faff\"/></svg>\n<div><h1>双脑星图</h1><div class=\"english\">NEURAL ATLAS</div></div>\n</div>\n<div class=\"tools\"><div id=\"status\">本地笔记</div><div class=\"tabs\"><button id=\"volume\" title=\"3D 星空 · 拖动旋转，Shift + 拖动平移\" aria-label=\"3D 星空\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2 22 7.5v9L12 22 2 16.5v-9ZM12 13l10-5.5M12 13 2 7.5M12 13v9\"/></svg>3D</button><button class=\"on\" id=\"cloud\" title=\"星云模式\" aria-label=\"星云模式\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 10c-1-3-7-1-6 3s9 5 10-2C20 2 7 1 4 9c-3 8 7 16 15 10\"/><circle cx=\"12\" cy=\"12\" r=\".8\" fill=\"currentColor\"/></svg>星云</button><button class=\"\" id=\"lines\" title=\"星座模式\" aria-label=\"星座模式\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 16 8 6l10 4-2 8M8 6l8 12\"/><g fill=\"#132337\"><circle cx=\"5\" cy=\"16\" r=\"1.8\"/><circle cx=\"8\" cy=\"6\" r=\"2\"/><circle cx=\"18\" cy=\"10\" r=\"1.9\"/><circle cx=\"16\" cy=\"18\" r=\"2\"/></g></svg>星座</button></div>\n<button class=\"icon\" id=\"play\" title=\"暂停或播放（空格）\" aria-label=\"暂停或播放（空格）\"><svg class=\"stop\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 5v14M17 5v14\"/></svg><svg class=\"run\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3 20 12 6 21Z\"/></svg></button><button class=\"icon\" id=\"imm\" title=\"隐藏界面（H）\" aria-label=\"隐藏界面（H）\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6v12m18-12v12M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3\"/></svg></button><button class=\"icon\" id=\"expand\" title=\"全屏\" aria-label=\"全屏\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg></button></div></header>\n<aside class=\"legend\" id=\"west\"><div class=\"sidehead\"><span>α</span>WEST</div><h2>左脑星域</h2><p><b>0</b> &nbsp;颗星</p><div class=\"options\"></div></aside><aside class=\"legend\" id=\"east\"><div class=\"sidehead\"><span>β</span>EAST</div><h2>右脑星域</h2><p><b>0</b> &nbsp;颗星</p><div class=\"options\"></div></aside>\n<footer><div class=\"readings\"><div><strong>0</strong><span>笔记节点</span></div><div><strong id=\"edges\">—</strong><span>关联</span></div><div><strong id=\"cross\">—</strong><span>跨脑连接</span></div></div>\n<div id=\"hint\">单击聚焦 · 双击打开笔记 · 滚轮缩放 · 拖动探索</div>\n<div class=\"controls\"><div id=\"rotation\" role=\"group\" aria-label=\"自转设置\"><button class=\"opt\" id=\"spin\" aria-label=\"自动旋转\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"12\" rx=\"6.5\" ry=\"9.6\"/><path d=\"M4.5 8Q-2 11 4 14Q12 18 20 14Q24 12 20 9M17 13l3 1-1 3\"/></svg>自转</button><div class=\"periodWrap\"><select id=\"spinRate\" aria-label=\"自转速度\"><option value=\"0.25\">0.25×</option><option value=\"0.5\">0.5×</option><option value=\"0.75\">0.75×</option><option value=\"1\" selected>1×</option><option value=\"1.25\">1.25×</option><option value=\"1.5\">1.5×</option><option value=\"2\">2×</option><option value=\"3\">3×</option></select></div></div><button class=\"opt on\" id=\"star\" title=\"切换背景星光、星芒与流星\" aria-label=\"切换背景星光、星芒与流星\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2 14 10 22 12 14 14 12 22 10 14 2 12 10 10ZM19 2v5m-2.5-2.5h5\"/></svg>星芒</button><button class=\"opt on\" id=\"arc\" title=\"切换神经电弧\" aria-label=\"切换神经电弧\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M13.5 2 4 14h7l-1 8 10-12h-7.5z\"/></svg>电弧</button><button class=\"opt on\" id=\"orbit\" title=\"切换星轨与刻度\" aria-label=\"切换星轨与刻度\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"2.4\"/><ellipse cx=\"12\" cy=\"12\" rx=\"11\" ry=\"4.8\" transform=\"rotate(-35 12 12)\"/><path d=\"M6 6a8 8 0 0 1 12 10M8 19a8 8 0 0 0 9-1\"/></svg>星轨</button><span class=\"sep\"></span><button class=\"opt\" id=\"flare\" title=\"立即共鸣一次（R）\" aria-label=\"立即共鸣一次（R）\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M1 12h5l3-7 5 15 3-11 2 3h4\"/></svg>共鸣</button><div id=\"resonator\" role=\"group\" aria-label=\"自动共鸣\"><button id=\"autopulse\" aria-label=\"自动共鸣\" aria-pressed=\"true\" type=\"button\">自动</button><div class=\"periodWrap\"><select id=\"period\" aria-label=\"自动共鸣间隔\"><option value=\"4\">4秒</option><option value=\"6\" selected>6秒</option><option value=\"8\">8秒</option><option value=\"12\">12秒</option></select></div></div></div>\n<div class=\"zoom\"><button class=\"\" id=\"minus\" title=\"缩小\" aria-label=\"缩小\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg></button><button class=\"\" id=\"reset\" title=\"重置视图（Esc）\" aria-label=\"重置视图（Esc）\">100%</button><button class=\"\" id=\"plus\" title=\"放大\" aria-label=\"放大\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M12 5v14\"/></svg></button><span class=\"sep\"></span><button class=\"\" id=\"fit\" title=\"重置图谱\" aria-label=\"重置图谱\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 1v4M12 19v4M1 12h4M19 12h4\"/></svg></button></div></footer>\n</div>\n<div id=\"tip\"></div>\n<button class=\"icon\" id=\"return\" title=\"恢复界面（H）\" aria-label=\"恢复界面（H）\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 7h18M3 12h18M3 17h18\"/></svg></button>\n</div>";
function mountStellar(host,data,settings,save,launch){
const document=host.ownerDocument,window=document.defaultView,root=host.attachShadow({mode:"open"});
root.innerHTML=SKY_UI;
const shell=root.querySelector('.cosmos'),outlines=data.outlines;
function generator(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const $=id=>root.getElementById(id),pi=Math.PI,tau=pi*2,abs=Math.abs,sin=Math.sin,cos=Math.cos;
const clamp=(n,l=0,h=1)=>Math.min(h,Math.max(l,n)),rand=generator(2909),mix=(a,b,t)=>a+(b-a)*t;
const stage=$('space'),sky=$('sky').getContext('2d'),bg=$('disk').getContext('2d'),light=$('motion').getContext('2d');

const groups=[],lookup=new Map(),E=[],roots=[],tree=[],seen=new Set();
const hues=[['#72dbff','#b394ff','#549aff','#61f4ce','#97acff','#65b3e9'],['#ffb86f','#ff878f','#f5a5ed','#ffd992','#e976ad','#ffaa91']];
for(const [s,key] of [[-1,'west'],[1,'east']]){
 const sizes=new Map();
 for(const [x,y,g] of data.points)if((x<0?-1:1)===s)sizes.set(g,(sizes.get(g)||0)+1);
 $(key).querySelector('b').textContent=Array.from(sizes.values()).reduce((a,v)=>a+v,0).toLocaleString('en-US');
 let j=0;
 for(const [g,count] of [...sizes].sort((a,b)=>b[1]-a[1])){
   lookup.set(s+':'+g,groups.length);
   groups.push([data.groupNames[g]||'其他',hues[s<0?0:1][j++%6],key,count]);
 }
}
const N=data.points.map(([x,y,cat],id)=>{
 const side=x<0?-1:1,g=lookup.get(side+':'+cat);
 return {id,x,y,g,tx:groups[g][1],side,phi:rand()*tau,speed:.7+.61*rand(),noise:rand(),adj:[],r:1,hub:false,name:data.labels[id],peak:-1e4};
});
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function link(u,v,power=0){
 if(u===v)return;
 const key=Math.min(u.id,v.id)*N.length+Math.max(u.id,v.id);if(seen.has(key))return;
 seen.add(key);
 const len=dist(u,v),a=u.x*v.x<0,dx=v.x-u.x,dy=v.y-u.y;
 let b=power===2 ? .0:(rand()-.5)*.51;
 const e={id:E.length,u,v,cross:a,power,len,energy:rand(),
   x1:u.x+dx*.32-dy*b,y1:u.y+dy*.32+dx*b,x2:u.x+dx*.68-dy*b,y2:u.y+dy*.68+dx*b};
 if(a&&power<2){
   const mid=.12*(u.y+v.y)+(rand()-.5)*52;
   e.x1=u.x*.16;e.x2=v.x*.16;e.y1=mid-dy*.12;e.y2=mid+dy*.12;
 }
 u.adj.push(e);v.adj.push(e);E.push(e);if(power>=2)tree.push(e)
}

// Draw only resolved links. Select a few well-spaced, high-degree stars on either side.
for(const [i,j] of data.edges)if(N[i]&&N[j])link(N[i],N[j]);
for(const side of [-1,1]){
 const ranked=N.filter(n=>n.side===side&&n.adj.length).sort((a,b)=>b.adj.length-a.adj.length||a.noise-b.noise);
 let quota=Math.min(11,Math.ceil(Math.sqrt(ranked.length)*.55));
 for(const n of ranked){
   if(roots.some(o=>o.side===side&&dist(n,o)<76))continue;
   roots.push(n);n.hub=true;if(--quota<=0)break
 }
}
for(const n of roots){
 const top=n.adj.slice().sort((a,b)=>a.len-b.len);
 let quota=3;
 for(const e of top){
  if(e.power===2)continue;
  if(quota>0&&(!e.cross||e.v.hub&&e.u.hub)){e.power=2;tree.push(e);quota--}
  else if(e.energy<.12)e.power=1
 }
}
for(const n of N){
 const d=n.adj.length;
 n.r=n.hub?clamp(1.9+Math.sqrt(d)*.29,3.35,5.5):(.66+Math.min(1.58,.052*d)+1.42*Math.pow(n.noise,3.1))*(N.length<90?1.9:1);
 n.flare=n.hub||n.noise>.948;
}
root.querySelector('.readings strong').textContent=N.length.toLocaleString('en-US');
if(!N.length)$('hint').textContent='当前库还没有 Markdown 笔记';
else if(!E.length)$('hint').textContent='双击打开笔记 · 添加笔记间的双链即可点亮星轨';
const pending=Array.isArray(data.pending)?data.pending.filter(Boolean).length:0;
if(pending)$('status').textContent='未建档 '+pending;
const bridges=E.filter(e=>e.cross&&e.len>95),regional=E.filter(e=>!e.cross&&e.len>72&&e.len<239);
$('edges').textContent=E.length.toLocaleString('en-US');$('cross').textContent=E.filter(e=>e.cross).length.toLocaleString('en-US');
const opts={star:true,arc:true,orbit:true};
let w=0,h=0,cx=0,cy=0,scale=1,fit=1,dpr=1,ox=0,oy=0,zoom=1,clock=1.1,last=0,stopped=settings.paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches,cosmic=true,immersive=false,draw=true,redraw=true;
let pick=-1,hover=-1,filter=-1,focus=null,focusEdges=[],drag,parX=0,parY=0,px=0,py=0,flashStart=-99,flashEdges=[],flashOrigin,launchTime=0,streams=[];
function bez(q,e){
 q.beginPath();q.moveTo(e.u.x,e.u.y);q.bezierCurveTo(e.x1,e.y1,e.x2,e.y2,e.v.x,e.v.y);q.stroke()
}
function along(e,t){
 const a=1-t,s=3*a*a*t,p=3*t*t*a;
 return [e.u.x*a*a*a+s*e.x1+p*e.x2+e.v.x*t*t*t,e.u.y*a*a*a+s*e.y1+p*e.y2+e.v.y*t*t*t]
}
function alpha(q,v){q.globalAlpha=clamp(v)}
function line(q,x,y,xx,yy){q.beginPath();q.moveTo(x,y);q.lineTo(xx,yy);q.stroke()}
function dot(q,x,y,r){q.beginPath();q.arc(x,y,r,0,tau);q.fill()}
function circle(q,x,y,r,s=0,e=tau){q.beginPath();q.arc(x,y,r,s,e);q.stroke()}
const sprites=new Map();
function rgba(col,opacity){const i=parseInt(col.slice(1),16);return 'rgba('+(i>>16)+','+(i>>8&255)+','+(i&255)+','+opacity+')'}
function mist(q,x,y,r,col,a=1,rx=1,angle=0){
 if(r<.01||a<.002)return;
 let b=sprites.get(col);
 if(!b){
   b=document.createElement('canvas');b.width=b.height=128;
   const k=b.getContext('2d'),g=k.createRadialGradient(64,64,0,64,64,64);
   for(let [p,l] of [[0,1],[.09,.85],[.22,.54],[.4,.28],[.68,.073],[.9,.01],[1,0]])g.addColorStop(p,rgba(col,l));
   k.fillStyle=g;k.fillRect(0,0,128,128);sprites.set(col,b)
 }
 alpha(q,a);
 if(!angle){q.drawImage(b,x-r,y-r*rx,r*2,r*rx*2)}
 else {q.save();q.translate(x,y);q.rotate(angle);q.drawImage(b,-r,-r*rx,r*2,r*rx*2);q.restore()}
}
function gem(q,x,y,r,col,l=1,rot=0){
 if(l<.02)return;
 mist(q,x,y,1.16*r,col,l*.65);
 mist(q,x,y,r*1.8,col,l*.49,.047);
 q.save();q.translate(x,y);q.rotate(rot);
 for(let j=0;j<8;j++){
   const R=r*(j%2 ? .38:j%4 ? .7:1),base=Math.max(.4,r*.056);
   alpha(q,l*(j%2 ? .58:.93));
   q.fillStyle=(j%2)?col:'#fffaff';q.beginPath();q.moveTo(-base,0);q.quadraticCurveTo(-base*.24,1,0,-R);q.quadraticCurveTo(base*.24,1,base,0);q.closePath();q.fill();q.rotate(pi/4)
 }
 q.restore();q.fillStyle='#ffffff';alpha(q,l);dot(q,x,y,Math.max(.6,r*.108))
}


const dust=[];
// A star's phase, period and colour stay stable across camera changes.
// Two small reusable sprites per hue keep full-frame shimmer inexpensive.
const starlight=new Map();
function starSprite(c,ray){
 const key=c+(ray?'+':'o');
 if(starlight.has(key))return starlight.get(key);
 const el=document.createElement('canvas');el.width=el.height=88;
 const q=el.getContext('2d');q.translate(44,44);
 const g=q.createRadialGradient(0,0,0,0,0,43);
 for(const [t,a] of [[0,1],[.038,1],[.09,.78],[.19,.39],[.37,.14],[.64,.045],[1,0]])g.addColorStop(t,rgba(c,a));
 q.fillStyle=g;q.fillRect(-44,-44,88,88);
 q.globalCompositeOperation='lighter';
 if(ray){
   q.rotate(.13);
   for(let j=0;j<4;j++){
     const length=j%2?33:43;
     const h=q.createLinearGradient(0,0,0,-length);
     h.addColorStop(0,'#ffffff');h.addColorStop(.33,rgba(c,.74));h.addColorStop(1,rgba(c,0));
     q.fillStyle=h;q.beginPath();q.moveTo(-3.8,0);q.quadraticCurveTo(-.7,-8,0,-length);q.quadraticCurveTo(.7,-8,3.8,0);q.fill();q.rotate(pi/2)
   }
 }
 q.fillStyle='#ffffff';dot(q,0,0,ray?3.55:5.6);
 starlight.set(key,el);return el
}
function addStar(x,y,size,tone,phase,lum,sc){
 const i=dust.length;
 const seed=generator(87317+137*i),giant=size>.996||i%57===0;
 const spark=giant||size>.985;
 dust.push({x,y,phase,spark,giant,
   glow:starSprite(tone,false),ray:spark?starSprite(tone,true):null,
   radius:(giant?10+5*seed():spark?6+4*seed():2.8+3.9*seed())*sc,
   alpha:.52+.47*lum,rate:tau/(2.7+seed()*5.2),glint:tau/(4.4+seed()*8.3),
   offset:seed()*tau,flicker:3.6+seed()*3.1});
}
function breatheSky(q){
 if(!opts.star)return;
 const time=clock,age=time-flashStart,nearby=age>=0&&age<2.8;
 const midX=cx+ox,midY=cy+oy,inv=1/Math.max(.001,scale);
 const attenuation=cosmic?1:.74;
 const legend=!immersive&&w>1060&&w/h>1.47&&h>590&&zoom<=1.12&&abs(ox)<=42&&abs(oy)<=45;
 const sideWidth=clamp(.038*w,24,80)+w*.008+clamp(.12*w,140,218)+20;
 const top=clamp(.049*h,24,72),bottom=h-(w>825?top+100:163);
 for(const b of dust){
   const x=b.x+px,y=b.y+py;
   if(x<-24||y<-24||x>w+24||y>h+24)continue;
   const dx=(x-midX)*inv,dy=(y-midY)*inv;
   const d=Math.sqrt(dx*dx+dy*dy*1.18),outside=clamp((d-295)/140);
   // The outer sky has the strongest breathing; the centre stays legible.
   const envelope=.5+.5*sin(time*b.rate+b.phase);
   const shimmer=.89+.11*sin(time*b.flicker+b.offset);
   const swell=envelope*envelope*shimmer;
   const crest=.5+.5*cos(time*b.glint+b.offset);
   const c2=crest*crest,c4=c2*c2,c8=c4*c4,burst=c8*c8*c8;
   const echo=nearby&&b.spark?Math.max(0,1-abs(age-.42-d*.00113-.09*sin(b.phase))/.65):0;
   const intensity=clamp((.055+1.08*swell+.58*burst+.43*echo)*b.alpha);
   const r=b.radius*(.54+.59*swell+.28*burst+.19*echo);
   let shade=1;
   if(!immersive){
     if((x<270||x>w-620)&&abs(y-top-22)<42)shade=.18;
     if(legend&&Math.min(x,w-x)<sideWidth&&abs(y-.495*h)<Math.min(.34*h,280))shade=.22;
     if(y>bottom&&(abs(x-w/2)<305||y>h-top-67))shade=.18;
   }
   const visible=attenuation*(.095+.905*outside)*shade;
   if(intensity*visible>.032){
     alpha(q,intensity*visible);q.drawImage(b.glow,x-r,y-r,r*2,r*2)
   }
   if(b.spark){
     const v=clamp(1.38*burst+(b.giant ? .64:.18)*swell+.44*echo)*visible;
     if(v>.08){
       const R=r*(1.28+.48*burst);
       alpha(q,v);q.drawImage(b.ray,x-R,y-R,R*2,R*2)
     }
   }
 }
}


function universe(){
 const q=sky,W=w+40,H=h+40,z=generator(7449),sc=clamp(h/960,.65,1.55);
 const m=512,seq=new Float32Array(m*m);
 for(let i=0;i<seq.length;i++)seq[i]=z();
 function noise(x,y){
   const X=Math.floor(x),Y=Math.floor(y),i=X&511,j=Y&511,k=(X+1)&511,b=(Y+1)&511;
   let u=x-X,v=y-Y;u*=u*(3-2*u);v*=v*(3-2*v);
   return mix(mix(seq[(j<<9)+i],seq[(j<<9)+k],u),mix(seq[(b<<9)+i],seq[(b<<9)+k],u),v)
 }
 function field(x,y){
   let total=0,k=.53;
   for(let i=0;i<7;i++){
     total+=noise(x,y)*k;const a=x*1.56-y*1.36+217;y=x*1.36+y*1.56+95;x=a;k*=.51;
   }
   return total
 }
 const b=document.createElement('canvas');b.width=Math.min(1230,Math.round(W*.55));b.height=Math.round(b.width*H/W);
 const dc=b.getContext('2d'),img=dc.createImageData(b.width,b.height),raw=img.data;
 for(let j=0,t=0;j<b.height;j++){
   for(let i=0;i<b.width;i++,t+=4){
     const x=(i-b.width*.5)/b.height,y=(j-b.height*.5)/b.height;
     const r=field(x*3+8.4,y*3+11.2),a=field(x*4+7+r*.95,y*4+1.42+r*.83);
     const v=abs(y+x*.28+.16*sin(4*x+1.45)+(r-.45)*.38);
     const lane=Math.exp(-v*v*17),body=Math.exp(-3.7*(x*x+y*y)),right=clamp(.46+1.3*x);
     const intensity=(.12+1.25*lane)*Math.pow(Math.max(0,a-.25),2.6)*(1.07+.18*z());
     raw[t]=2+body*4.6+intensity*mix(79,220,right)+z()*1.7;
     raw[t+1]=5+body*7+intensity*mix(156,59,right)+z()*1.3;
     raw[t+2]=14+body*16+intensity*mix(342,225,right)+z()*1.9;
     raw[t+3]=255
   }
 }
 dc.putImageData(img,0,0);
 q.setTransform(dpr,0,0,dpr,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.drawImage(b,0,0,W,H);
 q.globalCompositeOperation='lighter';
 const colors=['#7fbaff','#ddd9ef','#77dcff','#ffd9ba','#b1a4ff','#fef8dd'];
 dust.length=0;
 for(let i=0;i<Math.min(18000,W*H*.006);i++){
   let x=z()*W,y=z()*H;
   if(i%3===0)y=H*.5+(z()+z()+z()-1.5)*.3*h-(x-W*.5)*.23-sin(4*(x-W*.5)/h+1.45)*.125*h;
   const size=z(),color=colors[Math.floor(z()*6)],l=(.12+z()*.72)*(.4+.6*size);
   if(size>.983){
     mist(q,x,y,6*sc,color,l*.17);if(size>.997)z()
   }
   q.fillStyle=color;alpha(q,size>.948 ? l*.37:l);dot(q,x,y,(.22+.63*size**4)*sc);
   if(size>.948)addStar(x-20,y-20,size,color,size>.971?z()*tau:i*2.47,l,sc)
 }
 q.globalCompositeOperation='source-over';
 const g=q.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,Math.max(H,W)*.65);g.addColorStop(0,'#02071600');g.addColorStop(1,'#030611ab');
 q.globalAlpha=1;q.fillStyle=g;q.fillRect(0,0,W,H);
}
const rings=[
 [558,155,-.34,1,'#7cceff'],[533,217,.35,-1,'#f4bd90'],[464,385,-.51,1,'#afc1fa']
];
function ringpos(i,t){
 const [a,b,theta]=rings[i],x=a*cos(t),y=b*sin(t);
 return [x*cos(theta)-y*sin(theta),x*sin(theta)+y*cos(theta)]
}
function orbitGrid(q){
 q.save();
 q.lineWidth=.64;q.strokeStyle='#799dc4';alpha(q,.34);circle(q,0,0,408);
 q.setLineDash([1,5]);q.globalAlpha=.54;circle(q,0,0,415);q.setLineDash([]);
 q.strokeStyle='#a0c9df';q.fillStyle='#8faabe';q.font='9px Consolas,monospace';q.textAlign='center';q.textBaseline='middle';
 for(let i=0;i<360;i++){
    const a=pi*i/180,r=408,l=i%30===0?11:i%5===0?5:1.8;
    alpha(q,i%30===0 ? .8:i%5===0 ? .56:.26);q.lineWidth=i%30===0?1.3:.65;
    line(q,r*cos(a),r*sin(a),(r+l)*cos(a),(r+l)*sin(a));
    if(i%30===0&&abs(sin(a))<.84){
      q.globalAlpha=.82;q.fillText(String((90+i)%360).padStart(3,'0')+'°',439*cos(a),439*sin(a))
    }
 }
 for(const angle of [0,pi]){
   const t=angle===0?'#f4c59a':'#8bcfff';q.strokeStyle=t;q.lineWidth=1.35;alpha(q,.62);
   circle(q,0,0,426,angle-.25,angle+.25);
   q.lineWidth=.52;for(let i of [-1,1]){circle(q,0,0,426,angle+i*.48-.17,angle+i*.48+.17)}
   q.setLineDash([2,5]);line(q,463*cos(angle),0,704*cos(angle),0);q.setLineDash([]);
   q.fillStyle=t;dot(q,462*cos(angle),0,1.7);
 }
 q.lineWidth=.55;
 for(let i=0;i<rings.length;i++){
   const [a,b,theta,d,clr]=rings[i];
   q.strokeStyle=clr;q.setLineDash(i===0?[]:i===1?[1,3]:[3,5]);q.globalAlpha=(i===0 ? .5:.4);
   q.beginPath();q.ellipse(0,0,a,b,theta,0,tau);q.stroke();
   q.setLineDash([]);q.fillStyle=clr;
   for(let k=0;k<42;k++){
     const [x,y]=ringpos(i,k*tau/42);
     if(abs(x)<370&&abs(y)<330)continue;
     alpha(q,.7);dot(q,x,y,k%7===0?1.85:.8)
   }
 }
 q.restore()
}
function strokeShape(q,points){
 q.beginPath();
 for(let j=0;j<points.length;j++)q[j?'lineTo':'moveTo'](...points[j])
}
function clouds(q){
 const z=generator(36178);
 q.save();q.globalCompositeOperation='lighter';
 for(let side=0;side<2;side++){
   const s=side*2-1,half=outlines[side],cold=!side;
   const hot=cold?'#6fd8ff':'#ffb67d',deep=cold?'#086fea':'#e85368';
   const palette=cold?['#094caa','#353abc','#1c8acc','#1b5bd0']:['#8a2578','#c94056','#6b29af','#b94b23'];
   if(cosmic){
     mist(q,181*s,0,354,deep,.22,1.43);
     mist(q,93*s,-149,212,cold?'#233de2':'#ad49d2',.22,1.27);
     mist(q,172*s,171,227,cold?'#0053c6':'#9f3390',.31,1.14)
   }
   q.save();
   strokeShape(q,half[0]);q.closePath();
   q.globalCompositeOperation='source-over';
   q.fillStyle=cold?'#051331':'#160f27';alpha(q,cosmic ? .61:.74);q.fill();q.clip();
   q.globalCompositeOperation='lighter';
   if(cosmic){
     for(let t=0;t<780;t++){
        const x=(z()*405)*s,y=z()*712-351,sz=18+z()*93;
        mist(q,x,y,sz,palette[Math.floor(z()*4)],.017+z()*.077,.32+.61*z(),z()*pi)
     }
     for(let k=0;k<13000;k++){
        const x=z()*409*s,y=z()*730-365,lit=z();
        q.fillStyle=lit>.95?'#e8edff':hot;alpha(q,z()*.48+.1);dot(q,x,y,.16+lit**6*.45)
     }
   }
   q.restore();
   for(let k=0;k<half.length;k++){
     const edge=k===0,p=half[k];strokeShape(q,p);
     if(edge)q.closePath();
     q.globalCompositeOperation='source-over';q.strokeStyle='#040719';q.lineWidth=edge?1:10;alpha(q,edge ? .18:.56);q.stroke();
     q.globalCompositeOperation='lighter';
     for(const [l,a] of edge?[[29,.11],[11,.19],[4,.31],[.83,.95]]:[[13,.09],[4,.14],[.7,.58]]){
       q.lineWidth=l;q.strokeStyle=l>1?deep:hot;alpha(q,a*(cosmic?1:.63));q.stroke()
     }
     if(!cosmic&&!edge)continue;
     for(let rep=0;rep<(edge?9:5);rep++){
        const rot=z()*6,off=(z()-.5)*(edge?15:11);
        q.strokeStyle=rep%2===0?hot:cold?'#7c67f7':'#ff83b8';q.lineWidth=.24+z()*.43;
        alpha(q,(edge ? .43:.26)*(.48+.68*z()));
        const strand=[];
        for(let j=0;j<p.length;j++){
          const [x,y]=p[j],prev=p[Math.max(j-1,0)],next=p[Math.min(p.length-1,j+1)];
          const dx=next[0]-prev[0],dy=next[1]-prev[1],len=Math.hypot(dx,dy)||1;
          const d=(off+sin(j*.23+rot)*3+1.75*sin(j*.53+rot*2))*(edge?1:sin(pi*j/(p.length-1))**.64);
          const X=x+dy*d/len,Y=y-dx*d/len;
          strand.push([X,Y])
        }
        strokeShape(q,strand);q.stroke()
     }
     if(cosmic)for(let i=1;i<p.length;i++){
       const [x,y]=p[i],a=p[i-1];
       for(let t=0;t<(edge?13:3);t++){
         const u=z(),w=(edge?12:6)*z()**2;
         const X=mix(a[0],x,u)+(z()-.5)*w*2,Y=mix(a[1],y,u)+(z()-.5)*w*2;
         q.fillStyle=z()>.65?'#e0edff':hot;alpha(q,(edge ? .88:.63)*(.24+.76*z()));dot(q,X,Y,.16+z()**4*.62);
       }
     }
   }
 }
 if(cosmic){
   mist(q,0,0,34,'#bd83fb',.34,5.2);
   mist(q,-15,0,54,'#198cff',.44,3.7);
   mist(q,18,0,57,'#dd6843',.31,3.6)
 }
 q.restore()
}


let image=null;
function chart(){
 const b=document.createElement('canvas');b.width=2688;b.height=2220;
 const q=b.getContext('2d');q.translate(1344,1110);q.scale(2.4,2.4);q.lineJoin=q.lineCap='round';
 if(opts.orbit)orbitGrid(q);
 clouds(q);
 q.globalCompositeOperation='lighter';
 for(let e of E){
    const {u,v,power,cross,len}=e;
    q.strokeStyle=cross?'#eabb86':u.tx;
    q.lineWidth=power===2?1.1:power===1 ? .79:cosmic ? .55:.75;
    let a=power===2 ? .59:power===1 ? .215:cross ? .097:len>140 ? .065:.21;
    alpha(q,a*(power>=2?1:Math.min(1,Math.sqrt(2500/Math.max(1,E.length))))*(cosmic?1:power>=2?1.62:power===1?1.52:.53));bez(q,e)
 }
 for(let e of tree){
    q.strokeStyle=e.cross?'#ffd397':e.u.tx;q.lineWidth=3.1;alpha(q,.15);bez(q,e);
    q.strokeStyle='#f4f6ff';q.lineWidth=cosmic ? .66:1.32;alpha(q,cosmic ? .32:.83);bez(q,e)
 }
 for(const n of N){
    const {x,y,r,tx}=n;
    if(cosmic||n.hub)mist(q,x,y,(n.hub?14.5:r>1.51?6.5:4.8)*r,tx,n.hub ? .43:.31);
    q.fillStyle=tx;alpha(q,.78);dot(q,x,y,r*1.13);
    q.fillStyle='#f7faff';alpha(q,.85);dot(q,x,y,r*(cosmic ? .62:.77));
    if(n.flare&&opts.star){
      gem(q,x,y,r*(n.hub?5.5:3.3),tx,n.hub ? .78:.6,n.hub ? .05:.13);
    }
    if(!cosmic&&n.hub){
     q.strokeStyle=n.tx;q.lineWidth=.91;q.globalAlpha=.82;circle(q,x,y,10);q.setLineDash([1,3]);circle(q,x,y,14);q.setLineDash([])
    }
 }
 if(opts.star){
   mist(q,0,0,89,'#fff0c4',.56,.023);
   mist(q,0,0,74,'#efb961',.33,.25);
   gem(q,0,0,21,'#ffc888',.87)
 }
 q.globalCompositeOperation='source-over';
 if(!cosmic){
   q.font='10px Consolas,monospace';q.textAlign='center';q.textBaseline='middle';
   for(let i=0;i<roots.length;i+=2){
     const n=roots[i],x=n.x+24*n.side,y=n.y-24;
     const txt=(n.side===-1?'α':'β')+' '+String(i%11+1).padStart(2,'0');
     q.globalAlpha=.93;q.lineWidth=3.5;q.strokeStyle='#071026';q.strokeText(txt,x,y);
     q.fillStyle='#e4eefe';q.fillText(txt,x,y)
   }
 }
 return b
}
function prepare(q){
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,q.canvas.width,q.canvas.height);
 q.lineCap=q.lineJoin='round'
}
function camera(q){q.setTransform(dpr*scale,0,0,dpr*scale,(cx+ox)*dpr,(cy+oy)*dpr)}
function paint(){
 if(spatial){renderSpace();return}
 if(!image)image=chart();
 const q=bg;prepare(q);camera(q);
 q.globalAlpha=focus?(filter>=0&&pick<0&&hover<0 ? .35:.47):1;
 q.drawImage(image,-560,-462.5,1120,925);
 if(focus){
   q.globalCompositeOperation='lighter';
   for(let e of focusEdges){
     q.strokeStyle=e.cross?'#ffdaab':e.u.tx;q.lineWidth=(focus.size>100 ? .86:1.41);alpha(q,focus.size>100 ? .37:.75);bez(q,e)
   }
   for(let id of focus){
     const n=N[id];mist(q,n.x,n.y,n.r*6,n.tx,.55);
     q.fillStyle=n.tx;q.globalAlpha=.82;dot(q,n.x,n.y,n.r*1.4);
     q.fillStyle='#ffffff';q.globalAlpha=.96;dot(q,n.x,n.y,n.r*.85)
   }
 }
 q.globalAlpha=1;q.globalCompositeOperation='source-over';
 draw=false;redraw=true;tooltip()
}


// One foreground-time clock per view; no interval survives a pause or view disposal.
const intervals=[4,6,8,12];
let autoResonate=settings.autoResonate!==false;
let pulseSeconds=intervals.includes(settings.pulseSeconds)?settings.pulseSeconds:6;
let waitBeat=1.55,lastBeatFrame=null,beatCount=0,nextSide=-1;
const cursor=[0,0];
const centres=[-1,1].map(s=>roots.filter(n=>n.side===s&&n.adj.length));
const autoBtn=$('autopulse'),seconds=$('period');
function syncResonance(){
 autoBtn.setAttribute('aria-pressed',String(autoResonate));
 autoBtn.title=autoResonate?'关闭自动共鸣（B）':'开启自动共鸣（B）';
 $('resonator').classList.toggle('enabled',autoResonate);
 seconds.value=String(pulseSeconds);
 seconds.title='自动共鸣间隔：'+pulseSeconds+' 秒';
}
function restartBeat(){waitBeat=pulseSeconds;lastBeatFrame=null}
function sourceForBeat(){
 if(pick>=0)return pick;
 if(filter>=0&&focus?.size){
   const list=Array.from(focus);
   const hubs=list.filter(i=>N[i].adj.length);
   const pool=hubs.length?hubs:list;
   return pool[beatCount%pool.length];
 }
 const side=nextSide===-1?0:1;nextSide*=-1;
 const i=centres[side].length?side:1-side,pool=centres[i];
 if(pool.length)return pool[cursor[i]++%pool.length].id;
 return N.length?beatCount%N.length:-1;
}
function resonate(){
 if(!N.length)return;
 pulses(sourceForBeat());beatCount++
}
function tickResonance(now){
 if(!autoResonate||stopped||!N.length){lastBeatFrame=null;return}
 const delta=lastBeatFrame===null?0:Math.max(0,(now-lastBeatFrame)*.001);
 lastBeatFrame=now;
 // When a computer wakes, start from the remaining time instead of replaying missed waves.
 if(delta<1.5)waitBeat-=delta;
 if(waitBeat<=0&&!drag){resonate();lastBeatFrame=now}
}
autoBtn.onclick=()=>{
 autoResonate=!autoResonate;
 syncResonance();restartBeat();
 if(autoResonate){if(stopped){stopped=false;togglePause()}resonate()}
 save({autoResonate,paused:stopped})
};
seconds.onchange=()=>{
 const value=Number(seconds.value);if(!intervals.includes(value))return;
 pulseSeconds=value;restartBeat();syncResonance();save({pulseSeconds});
};
syncResonance();

function pulses(index=-1){
 const src=index<0?(roots[0]||N[0]):N[index];
 if(!src)return;
 restartBeat();flashOrigin=src;flashStart=clock;
 const best=new Float32Array(N.length).fill(Infinity),todo=[src];best[src.id]=0;
 for(let k=0;k<todo.length;k++){
  const a=todo[k];if(best[a.id]>3.2)continue;
  for(const e of a.adj){
    const b=e.u===a?e.v:e.u;
    if(!Number.isFinite(best[b.id])){best[b.id]=best[a.id]+.14+Math.min(e.len*.00136,.78);todo.push(b)}
  }
 }
 for(let n of N)n.peak=clock+best[n.id];
 const flareEdges=E.filter(e=>(e.u===src||e.v===src||e.power>=2||e.energy<.035)&&Math.min(best[e.u.id],best[e.v.id])<3.2).slice(0,480);
 flashEdges=flareEdges.map(e=>({e,reverse:best[e.u.id]>best[e.v.id],at:Math.min(best[e.u.id],best[e.v.id]),duration:.14+e.len*.0019}));
 redraw=true
}
function beam(q,e,t,reverse,electric,a){
 const u=reverse?1-t:t,p=along(e,u),sz=clamp(72/e.len,.12,.72),tail=Math.max(0,t-sz);
 const hue=e.cross?'#ffdba2':reverse?e.v.tx:e.u.tx;
 let [x,y]=along(e,reverse?1-tail:tail);
 const c=new Path2D();c.moveTo(x,y);
 const div=electric?14:11;
 for(let j=1;j<=div;j++){
   const k=j/div,d=mix(tail,t,k),[xx,yy]=along(e,reverse?1-d:d);
   const z=electric?sin(pi*k)*(2.5*sin(j*2.48+clock*8+e.id)+2.2*sin(j*5.38-clock*6)):0;
   const dx=xx-x,dy=yy-y,L=Math.hypot(dx,dy)||1;c.lineTo(xx-dy/L*z,yy+dx/L*z);x=xx;y=yy
 }
 const [ax,ay]=along(e,reverse?1-tail:tail);
 const grad=q.createLinearGradient(ax,ay,x,y);grad.addColorStop(0,rgba(hue,0));grad.addColorStop(.74,hue);grad.addColorStop(1,'#ffffff');
 q.strokeStyle=grad;
 for(const [width,strength] of [[7,.12],[3,.29],[electric?1.02:1.3,.96]]){
   alpha(q,a*strength);q.lineWidth=width;q.stroke(c)
 }
 if(electric){
   mist(q,x,y,11,hue,a*.87);q.fillStyle='#fffeef';alpha(q,a);dot(q,x,y,1.9)
 }else gem(q,p[0],p[1],9.3,hue,a,.09)
}
function transmissions(q){
 const locked=pick>=0||hover>=0;
 if(clock>=launchTime){
   const normal=locked ? .39:.205;
   launchTime=clock+normal*(.83+rand()*.33);
   const preferred=rand()<.31?bridges:regional;const pool=focus?focusEdges:preferred.length?preferred:E;
   if(pool.length&&(opts.star||opts.arc)){
     const e=pool[Math.floor(rand()*pool.length)];
     const elec=opts.arc&&(!opts.star||rand()<.47);
     const reverse=locked?e.v.id===(pick>=0?pick:hover):rand()<.5;
     streams.push({e,t:clock,span:(elec ? .56:.9)+Math.min(1.65,e.len/(elec?476:244)),reverse,elec})
   }
 }
 streams=streams.filter(s=>clock-s.t<s.span+.39);
 for(const s of streams){
   const t=(clock-s.t)/s.span;
   if(t>0&&t<1)beam(q,s.e,t,s.reverse,s.elec,clamp(Math.min(t*8,10*(1-t))));
   if(t>=1){
      const k=clamp((clock-s.t-s.span)/.39),n=s.reverse?s.e.u:s.e.v;
      q.strokeStyle=n.tx;q.lineWidth=.9;alpha(q,.73*(1-k));circle(q,n.x,n.y,n.r+k*12);
      if(opts.star)gem(q,n.x,n.y,10,n.tx,(1-k)*.75)
   }
 }
}
function orbital(q){
 for(let i=0;i<rings.length;i++){
   const t=[2.85,-2.55,.66][i]+clock*rings[i][3]*(.038+.006*i);
   for(let p=0;p<2;p++){
     const angle=t+p*pi, [x,y]=ringpos(i,angle);
     const l=clamp(Math.hypot(x/412,y/365)*4-3.1,.06,.95);
     q.lineWidth=.98;q.strokeStyle=rings[i][4];
     for(let j=0;j<20;j++){
       const a=angle-j*rings[i][3]*.008;
       alpha(q,l*(1-j/20)*.9);
       line(q,...ringpos(i,a),...ringpos(i,a-.008*rings[i][3]))
     }
     if(opts.star)gem(q,x,y,7.5,rings[i][4],l);
     q.fillStyle=rings[i][4];alpha(q,l);dot(q,x,y,i===2?1.9:2.2)
   }
 }
}
function glow(combine=false){
 const q=combine?bg:light;if(!combine)prepare(q);q.setTransform(dpr,0,0,dpr,0,0);q.globalCompositeOperation='lighter';
 if(spatial)skyDepth(q);
 breatheSky(q);
 camera(q);
 if(opts.orbit){if(spatial)orbitLights(q);else orbital(q)}
 const t=clock-flashStart;
 for(let n of N){
   if(focus&&!focus.has(n.id)&&t>3.4)continue;
   const k=clamp(.51+.49*sin(clock*n.speed*1.36+n.phi)),spark=k*k*(spatial ? .16+.84*n.depth:1);
   if(n.hub){
      mist(q,n.x,n.y,42,n.tx,.18*spark);
      if(opts.star)gem(q,n.x,n.y,n.r*(3.5+3.7*spark),n.tx,.38+.54*spark,.05)
   }else if(spark>.12){
      mist(q,n.x,n.y,n.r*4.7,n.tx,spark*.5);
      if(opts.star&&n.flare&&spark>.67)gem(q,n.x,n.y,n.r*4.2,n.tx,(spark-.67)*2)
   }
   const d=clock-n.peak;
   if(d>=0&&d<.9){
      const level=(1-d/.9)**2;
      mist(q,n.x,n.y,17,n.tx,level*.66);
      q.fillStyle='#fff9de';alpha(q,level*.85);dot(q,n.x,n.y,n.r*1.46);
      if(n.hub||n.flare)gem(q,n.x,n.y,14,n.tx,level)
   }
 }
 if(!spatial&&opts.star){
   const lvl=(.5+.5*sin(clock*1.19))**1.3;
   gem(q,0,0,18+12*lvl,'#ffe3a4',.52+.45*lvl);
   mist(q,0,0,124,'#ffe4ac',.41*lvl,.008)
 }
 transmissions(q);
 if(t>=0&&t<3.7){
   for(let f of flashEdges){
     const u=(t-f.at)/f.duration;
     if(u<=0||u>=1)continue;
     const l=clamp(Math.min(u*8,(1-u)*7));
     const [x,y]=along(f.e,f.reverse?1-u:u);
     q.globalAlpha=l*.5;q.lineWidth=1.04;q.strokeStyle=f.e.cross?'#ffe9ba':f.e.u.tx;
     bez(q,f.e);mist(q,x,y,8,f.e.u.tx,l);q.fillStyle='#ffffee';dot(q,x,y,1.65)
   }
   if(t<1.65){
     alpha(q,.6*(1-t/1.65)**2);q.lineWidth=.84;q.strokeStyle=flashOrigin.tx;circle(q,flashOrigin.x,flashOrigin.y,180*t)
   }
 }
 const active=pick>=0?pick:hover;
 if(active>=0){
   const n=N[active],R=n.r+8;
   alpha(q,.85);q.strokeStyle=n.tx;q.lineWidth=1.12;
   for(let j=0;j<3;j++){
      let a=clock*.33+j*tau/3;
      circle(q,n.x,n.y,R,a,a+1.52)
   }
   q.globalAlpha=.49;circle(q,n.x,n.y,R+4);gem(q,n.x,n.y,R*1.7,n.tx,.86)
 }
 q.globalAlpha=1;q.globalCompositeOperation='source-over';redraw=false
}


let homeHint=$('hint').textContent;
// Spatial mode. The model and camera remain in memory, never in the vault.
// Only N and E are pickable notes and links. The skin, rings and dust are decoration.
const flatHint=$('hint').textContent;
const front={yaw:.245,pitch:-.19};
let spatial=settings.space3!==false, spinning=settings.spin!==false;
let yaw=front.yaw,pitch=front.pitch,orbitHold=0,world=null,stillHover=0;
let cacheTip=-1;

function buildWorld(){
 const u=generator(317818);
 const body=[],veins=[],wisps=[],motes=[],nebula=[],crowns=[],skies=[],orbits=[];
 const wrap=(t,p)=>((t%p)+p)%p;
 // Make one solid per hemisphere: sample the artist's outline in polar coordinates.
 // The same section function places the cortex, sulci and actual notes on both faces.
 for(let si=0;si<2;si++){
  const side=si*2-1,curves=outlines[si],boundary=curves[0];
  const ink=si?'#ff9675':'#65ceff',shine=si?'#ffdab4':'#bcf8ff',deep=si?'#f33572':'#1977ff';
  const palette=si?['#ff9150','#fd3658','#c64fbf','#ffb577']:['#326afd','#198bfc','#2e43e2','#46d5ff'];
  const origin=152*side,radii=new Float32Array(720);
  for(let j=0;j<radii.length;j++){
    const a=tau*j/radii.length,dx=cos(a),dy=sin(a);let far=0;
    for(let k=0;k<boundary.length;k++){
     const p=boundary[k],b=boundary[(k+1)%boundary.length],vx=b[0]-p[0],vy=b[1]-p[1],det=dx*vy-dy*vx;
     if(abs(det)<1e-8)continue;
     const s=((p[0]-origin)*dy-p[1]*dx)/det;
     if(s>=-1e-6&&s<=1.000001)far=Math.max(far,((p[0]-origin)*vy-p[1]*vx)/det);
    }
    radii[j]=far||radii[j-1]||238;
  }
  function radius(a){
   const f=wrap(a/tau*720,720),i=f|0;
   return mix(radii[i],radii[(i+1)%720],f-i);
  }
  function place(x,y,z){
    const ridge=(10*sin(.031*y+.008*x)+7*sin(.046*y+.024*x)+9*cos(x*.023))*Math.max(0,1-Math.abs(z)/250);
    return {X:x+side*8,Y:y,Z:z+ridge,x:0,y:0,z:0,f:1}
  }
  function skin(x,y,face,d=1){
    const dx=x-origin,r=clamp(Math.hypot(dx,y)/radius(Math.atan2(y,dx)));
    const shape=Math.pow(Math.max(0,1-r*r),.475);
    const fold=6*sin(.041*x+.013*y)+5*cos(y*.064+1.4*sin(x*.04))+3*sin(.076*(x-y));
    const z=(232+fold-18*sin(.009*y)+8*sin(x*.008))*shape;
    return place(x,y,face*z*d);
  }
  function shellPoint(a,lat,d=1){
    const r=radius(a)*cos(lat);
    return skin(origin+cos(a)*r,sin(a)*r,lat<0?-1:1,d)
  }
  body.push({si,center:place(origin,0,0),ink,deep,shine,outline:[],skin:[]});
  const half=body[si];
  for(const n of N)if(n.side===side){
    const depth=(n.hub ? .95:.56+.48*Math.sqrt(n.noise));
    n.home=[n.x,n.y,n.r];n.loc=skin(n.x,n.y,(n.hub||u()<.55)?1:-1,depth);n.r0=n.r;
  }
  // Luminous grooves on both sides taper around the edge.
  for(let i=0;i<curves.length;i++){
    const curve=curves[i];
    for(const face of (i?[1,-1]:[1])){
      const pts=[];
      for(let j=0;j<curve.length;j++){
        const [x,y]=curve[j],p=i?skin(x,y,face,1.005):place(x,y,0);
        pts.push(p);
        if(j%3===0)wisps.push({p,ink,hot:!i,r:8+u()*12});
        if(j){
          const prev=pts[j-1],spread=i?3.5:2.7;
          for(let k=0;k<(i?1:2);k++){
            const s=u(),t=1-s,f=spread*u();
            const dust={X:s*prev.X+t*p.X+f*(u()-.5),Y:s*prev.Y+t*p.Y+f*(u()-.5),Z:s*prev.Z+t*p.Z+f*(u()-.5)};
            motes.push({p:dust,ink:((k+j)%4?ink:shine),r:.4+u()*.94,k:.62+u()*.37})
          }
        }
      }
      veins.push({pts,ink,shine,edge:!i,si});
    }
  }
  // Thin, changing contour lines give depth even at a 90-degree side view.
  for(let i=0;i<29;i++){
    const pts=[],lat=(i-14)*.101;
    if(i===14)continue;
    for(let j=0;j<=128;j++){
      const a=tau*j/128;
      const p=shellPoint(a,lat+.028*sin(6*a+lat*2)+.018*sin(11*a-lat));
      pts.push(p);if(j%4===0&&i%2===0)half.skin.push(p)
    }
    crowns.push({pts,ink,si,k:(i%4 ? .105:.19)})
  }
  for(let i=0;i<44;i++){
    const pts=[],a=tau*i/44;
    for(let j=0;j<=56;j++){
      const lat=(j/56-.5)*pi;
      pts.push(shellPoint(a+.057*sin(5*lat+3*a)+.026*sin(10*lat+a),lat))
    }
    crowns.push({pts,ink,si,k:i%5 ? .067:.145})
  }
  // At a grazing angle the visible side folds should continue over the equator.
  for(let j=0;j<7;j++){
    const pts=[];
    const baseY=(j-3)*77+(si?14:-10);
    for(let i=0;i<=53;i++){
      const t=i/53,lat=-.77+t*1.54;
      const wave=baseY+18*sin(t*6+j)+12*cos(t*10+j*.7)+9*sin(t*4+2*j);
      const angle=Math.asin(clamp(wave/355,-.95,.95));
      const p=shellPoint(si?angle:pi-angle,lat);
      pts.push(p);
    }
    veins.push({pts,ink,shine,edge:false,si,lateral:true})
  }
  for(let j=0;j<2850;j++){
   const a=u()*tau,lat=Math.asin(u()*2-1),p=shellPoint(a,lat,.965+u()*.053);
   motes.push({p,ink:(j%4?ink:shine),r:.32+u()**3*1.14,k:.2+.48*u()})
  }
  for(let j=0;j<146;j++){
   const a=u()*tau,lat=Math.asin(u()*2-1),p=shellPoint(a,lat,.72+.28*u());
   nebula.push({p,c:palette[j%4],r:40+u()*107,aspect:.42+u()*.51,alpha:.095+.077*u()})
  }
 }
 for(const e of E){
   e.home=[e.x1,e.y1,e.x2,e.y2];
   const from=e.u.loc,to=e.v.loc;
   // Retain the bend of each native link; cross-lobe arcs pass through the brain stem.
   const z=e.cross ? .18:.96;
   e.cp1={X:e.x1,Y:e.y1,Z:mix(from.Z,to.Z,.32)*z};
   e.cp2={X:e.x2,Y:e.y2,Z:mix(from.Z,to.Z,.68)*z};
 }
 for(let i=0;i<480;i++)skies.push({x:u(),y:u(),size:u(),d:u(),phase:tau*u()});
 for(let i=0;i<3;i++){
   const pts=[],r=[533,493,443][i],tilt=[.34,-.47,.93][i],rot=[-.29,.47,-.31][i];
   for(let j=0;j<=172;j++){
     const a=j/172*tau,x=r*cos(a),y=r*sin(a)*sin(tilt);
     pts.push({X:(x*cos(rot)-y*sin(rot)),Y:x*sin(rot)+y*cos(rot),Z:r*sin(a)*cos(tilt)})
   }
   orbits.push({pts,c:['#a0dfff','#ffbe8c','#9ca8fc'][i],s:[.22,-.151,.093][i]})
 }
 const links=E.filter(e=>e.power>=2||e.energy<Math.min(1,3250/Math.max(1,E.length)));
 motes.sort((a,b)=>a.ink===b.ink?0:a.ink<b.ink?-1:1);
 return {body,veins,wisps,motes,nebula,crowns,skies,orbits,links,wrap}
}
function unproject(){
 if(!world)return;
 for(const n of N){[n.x,n.y,n.r]=n.home}
 for(const e of E){[e.x1,e.y1,e.x2,e.y2]=e.home}
}
function projectWorld(){
 if(!world)world=buildWorld();
 const ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch);
 const focal=1550;
 function project(p){
   const x=p.X*ca+p.Z*sa,z=p.Z*ca-p.X*sa;
   const y=p.Y*cb-z*sb,depth=z*cb+p.Y*sb;
   p.f=focal/(focal-depth);p.z=depth;p.x=x*p.f;p.y=y*p.f;
 }
 for(const n of N){
   const p=n.loc;project(p);n.x=p.x;n.y=p.y;
   n.depth=clamp((p.z+310)/610);
   n.r=n.r0*p.f*(.72+.63*n.depth);
 }
 for(const e of E){
   project(e.cp1);project(e.cp2);
   e.x1=e.cp1.x;e.y1=e.cp1.y;e.x2=e.cp2.x;e.y2=e.cp2.y;
 }
 for(const b of world.body){project(b.center);for(const p of b.skin)project(p)}
 for(const layer of [world.veins,world.crowns])for(const item of layer)for(const p of item.pts)project(p);
 for(const item of world.motes)project(item.p);
 for(const item of world.nebula)project(item.p);
 // The orbital frame is suspended outside the brain and turns more slowly.
 const angle=.18*sin(yaw)+.19*pitch,cu=cos(angle),su=sin(angle);
 for(const o of world.orbits){
  for(const p of o.pts){
   const z=p.Z*cu+p.Y*su;
   p.z=z;p.f=1750/(1750-z*.44);p.x=p.X*p.f;p.y=(p.Y*cu-p.Z*su)*p.f
  }
 }
}
function drawOrbits(q,frontLayer){
 for(const o of world.orbits){
  const a=o.pts; q.beginPath();q.strokeStyle=o.c;q.lineWidth=frontLayer ? .75:.6;
  for(let j=1;j<a.length;j++)if((a[j].z>0)===frontLayer){q.moveTo(a[j-1].x,a[j-1].y);q.lineTo(a[j].x,a[j].y)}
  alpha(q,frontLayer ? .42:.19);q.stroke();
  q.fillStyle=o.c;
  for(let j=1;j<a.length;j+=3)if((a[j].z>0)===frontLayer){alpha(q,j%4===0 ? .78:.31);dot(q,a[j].x,a[j].y,j%4===0?1.22:.6)}
 }
}
function orbitLights(q){
 for(let i=0;i<world.orbits.length;i++){
   const o=world.orbits[i],a=o.pts;
   const sample=t=>{const pos=world.wrap(t/tau,1)*(a.length-1),j=Math.min(pos|0,a.length-2),f=pos-j;
     return {x:mix(a[j].x,a[j+1].x,f),y:mix(a[j].y,a[j+1].y,f),z:mix(a[j].z,a[j+1].z,f)}};
   const t=clock*o.s+i*2.14+.55,b=sample(t),v=b.z>0?1:.46;
   for(let k=1;k<22;k++){
     const c=sample(t-k*.016*Math.sign(o.s));q.fillStyle=o.c;alpha(q,v*(1-k/22)**2*.84);dot(q,c.x,c.y,1.58-k*.042)
   }
   gem(q,b.x,b.y,11,o.c,v,.14);mist(q,b.x,b.y,27,o.c,.46*v)
 }
}

function hull(ps){
 const pts=ps.slice().sort((a,b)=>a.x-b.x||a.y-b.y);
 const chain=[];
 function turn(a,b,p){return (b.x-a.x)*(p.y-a.y)-(p.x-a.x)*(b.y-a.y)}
 for(const p of pts){
   while(chain.length>1&&turn(chain.at(-2),chain.at(-1),p)<=0)chain.pop();chain.push(p)
 }
 const cutoff=chain.length;
 for(let i=pts.length-2;i>=0;i--){
   const p=pts[i];while(chain.length>cutoff&&turn(chain.at(-2),chain.at(-1),p)<=0)chain.pop();chain.push(p)
 }
 return chain
}
function renderSpace(){
 shell.classList.toggle('rear',cos(yaw)<0);
 shell.classList.toggle('edgeOn',abs(cos(yaw))<.17);
 projectWorld();
 const q=bg;prepare(q);camera(q);
 const {body,veins,crowns,motes,nebula,links}=world;
 const fast=(w*h>2550000||N.length>2600||drag?.rotate)&&zoom<=1.2;
 const lev=p=>clamp(.51+p.z/614,.045,1);
 const fade=focus ? .36:1;
 const headOn=Math.abs(cos(yaw)*cos(pitch));
 if(opts.orbit)drawOrbits(q,false);
 const order=body[0].center.z<body[1].center.z?[0,1]:[1,0];
 const sideLight=[.88+.12*clamp(.5-sin(yaw)),.88+.12*clamp(.5+sin(yaw))];
 // Silhouette and additive, volumetric haze. No images or external renderer.
 for(const k of order){
   const b=body[k],p=b.center,chain=hull(b.skin);
   q.globalCompositeOperation='lighter';
   mist(q,p.x,p.y,369*p.f,b.deep,.32*fade,1.24);
   q.beginPath();q.moveTo(chain[0].x,chain[0].y);
   for(let i=1;i<chain.length;i++)q.lineTo(chain[i].x,chain[i].y);
   q.closePath();q.globalCompositeOperation='source-over';
   q.fillStyle=k?'#190d27':'#031331';alpha(q,.68);q.fill();
   q.globalCompositeOperation='lighter';
   q.strokeStyle=b.ink;q.lineWidth=1;alpha(q,.28*fade);q.stroke();
   q.lineWidth=7;alpha(q,.039*fade);q.stroke();
 }
 for(let idx=0;idx<nebula.length;idx+=fast?2:1){
   const m=nebula[idx];
   const p=m.p;
   mist(q,p.x,p.y,m.r*p.f,m.c,m.alpha*(fast?1.76:1)*fade*(.35+lev(p)),m.aspect)
 }
 // Projected latitude, meridian and cortex strokes.
 for(const {pts,ink,k} of crowns){
   if(fast&&k<.08)continue;
   q.beginPath();q.strokeStyle=ink;q.lineWidth=.67;
   let z=0;q.moveTo(pts[0].x,pts[0].y);
   for(let j=1;j<pts.length;j++){const p=pts[j];q.lineTo(p.x,p.y);z+=p.z}
   alpha(q,fade*k*clamp(.74+z/(390*pts.length),.2,1.48));q.stroke()
 }
 for(const item of veins){
   const {pts,ink,shine,edge}=item;
   const stride=fast?24:edge?14:10;
   for(let j=0;j<pts.length-1;j+=stride){
     const p=pts[j],k=lev(p),fac=edge ? .12+.88*headOn:item.lateral?1.03-.91*headOn:1,v=fade*sideLight[item.si]*fac*clamp((edge ? .26:.074)+1.19*k*k,.045,1);
     q.beginPath();q.moveTo(p.x,p.y);
     for(let t=j+1;t<=Math.min(j+stride,pts.length-1);t++)q.lineTo(pts[t].x,pts[t].y);
     q.strokeStyle=ink;q.lineWidth=edge?8:5.6;alpha(q,v*.093);q.stroke();
     q.lineWidth=edge?2.8:2.1;alpha(q,v*.3);q.stroke();
     q.strokeStyle=shine;q.lineWidth=edge?1.04:.82;alpha(q,v*.89);q.stroke()
   }
 }
 for(let i=0;i<world.wisps.length;i+=fast?2:1){
   const m=world.wisps[i],p=m.p;mist(q,p.x,p.y,m.r*p.f,m.ink,(m.hot ? .24*headOn:.15)*(fast?1.65:1)*fade*(.09+lev(p)**2))
 }
 // Draw faint star dust in batches to avoid thousands of individual path fills.
 let hue=null;
 for(const m of motes){
    if(fast&&m.r<.96)continue;
    const p=m.p,r=m.r*p.f;
    if(m.ink!==hue){q.fillStyle=m.ink;hue=m.ink}
    alpha(q,m.k*fade*(.17+lev(p)**2));q.fillRect(p.x-r*.5,p.y-r*.5,r,r)
 }
 // All arcs represent existing connections. Only the background is thinned in dense vaults.
 const dim=Math.min(1,Math.sqrt((fast?2170:1370)/Math.max(1,links.length)))*(.74+.26*headOn);
 for(const e of links){
   if(fast&&links.length>1700&&e.power===0&&e.id%2)continue;
   const depth=.5*(e.u.depth+e.v.depth),top=e.power>=2,hub=e.power===1;
   q.strokeStyle=e.cross?'#ffd1a2':e.u.tx;
   q.lineWidth=top?1.21:hub ? .83:.59;
   const weight=top ? .63:hub ? .32:e.cross ? .097:e.len<118 ? .25:.113;
   alpha(q,fade*weight*(top?1:dim)*(.19+1.42*depth**2));bez(q,e)
 }
 if(focus){
   for(const e of focusEdges){
     q.strokeStyle=e.cross?'#ffce88':e.u.tx;q.lineWidth=focus.size>80 ? .94:1.34;
     alpha(q,Math.min(.85,6/Math.sqrt(1+focusEdges.length)));bez(q,e)
   }
 }
 if(opts.orbit)drawOrbits(q,true);
 // Front stars occlude rear stars. Glow and link intensity use camera-space depth.
 for(let a=0;a<3;a++){
   for(const n of N){
     if(Math.min(2,(n.depth*3)|0)!==a)continue;
     const v=focus?(focus.has(n.id)?1:.13):.18+.82*n.depth;
     const r=n.r*(focus?.has(n.id)?1.25:1),x=n.x,y=n.y;
     if(v>.28)mist(q,x,y,r*(n.hub?11:5.2),n.tx,v*(n.hub ? .57:.38));
     if(opts.star&&n.flare&&v>.36)gem(q,x,y,r*(n.hub?5.4:3.2),n.tx,.94*v,.095);
     q.fillStyle=n.tx;alpha(q,.95*v);dot(q,x,y,Math.max(.55,r*1.31));
     q.fillStyle='#fffefa';alpha(q,v);dot(q,x,y,Math.max(.53,r*.79));
   }
 }
 q.globalAlpha=1;q.globalCompositeOperation='source-over';
 draw=false;redraw=true;tooltip()
}
function skyDepth(q){
 for(const p of world.skies){
   const x=world.wrap(p.x*w-sin(yaw)*p.d*84+px*p.d+cos(clock*.07+p.phase)*4,w);
   const y=world.wrap(p.y*h+sin(pitch)*p.d*71+py*p.d+sin(clock*.05+p.phase)*4,h);
   const a=(opts.star ? .52+.48*sin(clock*(.72+1.27*p.size)+p.phase):.5)*p.d;
   q.fillStyle=p.size>.83?'#ffe6cb':'#bfd8ff';alpha(q,a*.79);const r=.49+1.29*p.size;
   q.fillRect(x,y,r,r);if(opts.star&&p.size>.973)gem(q,x,y,3.9*p.d+1.2,'#9dccff',a*.84,.05)
 }
}
const rateSelect=$('spinRate');
let spinRate=validSpinRate(settings.spinRate);
function syncSpinRate(){
 rateSelect.value=String(spinRate);
 // One orbit: integral of 1 / (a + b sin²(yaw)) over a whole turn.
 const secondsPerTurn=Math.round(tau/(Math.sqrt(.071*(.071+.095))*spinRate));
 rateSelect.title='自转速度：'+spinRate+'× · 约 '+secondsPerTurn+' 秒一圈'+(spinning?'':'（自转已关闭）');
}
rateSelect.onchange=()=>{
 const value=Number(rateSelect.value);
 if(!SPIN_RATES.includes(value)||value===spinRate){syncSpinRate();return}
 spinRate=value;
 syncSpinRate();
 save({spinRate});
};

function tickSpace(dt,now){
 if(!spatial)return;
 if(hover>=0&&now>stillHover&&spinning&&!drag&&pick<0&&!stopped){
    hover=-1;stage.style.cursor='grab';show();
 }
 if(!spinning||stopped||drag||pick>=0||hover>=0||now<orbitHold)return;
 const k=clamp((now-orbitHold)/710);
 yaw=(yaw+dt*(.071+.095*sin(yaw)**2)*k*spinRate)%tau;
 pitch+=dt*.011*cos(clock*.186)*k;
 pitch=clamp(pitch,-1.46,1.46);
 draw=true
}
function setSpin(){
 $('rotation').classList.toggle('enabled',spinning);
 syncSpinRate();
 $('spin').classList.toggle('on',spinning);
 $('spin').setAttribute('aria-pressed',String(spinning));
 $('spin').title=spinning?'关闭自动旋转（A）':'开启自动旋转（A）';
}
function switchView(space,cloud,store=true){
 if(spatial&&!space)unproject();
 spatial=space;
 shell.classList.toggle('inSpace',space);
 $('volume').classList.toggle('on',space);
 $('volume').setAttribute('aria-pressed',String(space));setSpin();
 mode(space||cloud);if(space){$('cloud').classList.remove('on');$('cloud').setAttribute('aria-pressed','false')}
 yaw=front.yaw;pitch=front.pitch;orbitHold=0;drag=null;
 flashEdges=[];flashStart=-99;streams=[];for(const n of N)n.peak=-1e4;
 homeHint=space&&N.length?'拖动旋转 · 滚轮缩放 · 双击打开笔记':flatHint;
 reset();layout();
 if(store)save({space3:space,flatCloud:cloud})
}
$('volume').onclick=()=>switchView(true,true);
$('spin').onclick=()=>{
 spinning=!spinning;setSpin();
 if(spinning){
   playOn();pick=hover=-1;orbitHold=0;show()
 }
 save({spin:spinning})
};


function tooltip(){
 const el=$('tip'),n=N[pick>=0?pick:hover];
 if(!n||immersive){el.style.display='none';cacheTip=-1;return}
 el.style.display='block';el.style.setProperty('--tone',n.tx);

 if(cacheTip!==n.id){cacheTip=n.id;
 el.replaceChildren();
 for(const [tag,value] of [['small',(n.side<0?'α':'β')+'  /  '+groups[n.g][0]],['strong',n.name],['p',n.adj.length+' 条关联 · '+n.adj.filter(e=>e.cross).length+' 条跨脑连接'+(data.pending?.[n.id]?' · 尚未建档':'')]]){
  const line=document.createElement(tag);line.textContent=value;el.appendChild(line)
 }
 }
 const x=cx+ox+n.x*scale,y=cy+oy+n.y*scale;
 el.style.left=clamp(x+19+el.offsetWidth>w?x-el.offsetWidth-18:x+19,5,w-el.offsetWidth-6)+'px';
 el.style.top=clamp(y-50,6,h-el.offsetHeight-8)+'px'
}
function show(){
 const chosen=pick>=0?pick:hover;
 streams=[];launchTime=clock;focus=null;focusEdges=[];
 if(chosen>=0){
   focus=new Set([chosen]);focusEdges=N[chosen].adj;
   for(let e of focusEdges){focus.add(e.u.id);focus.add(e.v.id)}
 }else if(filter>=0){
   focus=new Set(N.filter(n=>n.g===filter).map(n=>n.id));
   focusEdges=E.filter(e=>e.u.g===filter&&e.v.g===filter)
 }
 $('hint').textContent=pick>=0?'双击打开笔记 · 点击空白取消锁定':filter>=0?'再次点击分组或按 Esc 恢复全图':homeHint;
 root.querySelectorAll('.option').forEach((b,i)=>{
   b.classList.toggle('dim',filter>=0&&i!==filter);
   b.classList.toggle('selected',i===filter);
   b.setAttribute('aria-pressed',String(i===filter))
 });draw=true
}

groups.forEach(([name,c,key,count],i)=>{
 const btn=document.createElement('button');btn.className='option';btn.style.setProperty('--color',c);btn.title='聚焦'+name;

 for(const [cls,value] of [['mark','✦'],['word',name],['n',count]]){
  const el=document.createElement('span');el.className=cls;el.textContent=value;btn.appendChild(el)
 }
 $(key).querySelector('.options').append(btn);
 btn.onclick=()=>{pick=hover=-1;filter=filter===i?-1:i;show()}
});
function update(){
 scale=fit*zoom;
 shell.classList.toggle('closeup',zoom>1.12||abs(ox)>42||abs(oy)>45||immersive);
 $('reset').textContent=Math.round(100*zoom)+'%';draw=true
}
function layout(){
 w=stage.clientWidth;h=stage.clientHeight;if(!w||!h)return;
 dpr=Math.min(2,window.devicePixelRatio||1,Math.sqrt((spatial?2020000:5100000)/(w*h)));
 for(let q of [sky,bg,light]){
    const plus=q===sky?40:0;
    if(q.canvas.width!==Math.round((w+plus)*dpr))q.canvas.width=Math.round((w+plus)*dpr);if(q.canvas.height!==Math.round((h+plus)*dpr))q.canvas.height=Math.round((h+plus)*dpr);
 }
 const top=immersive?10:h<=590?42:w<=825?67:Math.max(83,.088*h);
 const bottom=immersive?10:h<=590?48:w<=825?162:Math.max(118,.142*h);
 cx=w*.5;cy=(h+top-bottom)/2;
 fit=Math.max(.075,Math.min((w-22)/854,(h-top-bottom)/744));
 if(!immersive&&w/h>1.47&&w>1060)fit=Math.min(fit,w*.70/1056);
 if(spatial)fit*=.935;
 const sizeKey=[w,h,dpr].join(',');if(sky.canvas.dataset.size!==sizeKey){universe();sky.canvas.dataset.size=sizeKey}update()
}
function nearest(e){
 let best=-1,D=Infinity;
 const x=((e.clientX-stage.getBoundingClientRect().left)-cx-ox)/scale,y=((e.clientY-stage.getBoundingClientRect().top)-cy-oy)/scale;
 for(let n of N){
   let d=(n.x-x)**2+(n.y-y)**2;
   const score=spatial?d/(.72+.55*n.depth):d;
   if(score<D&&d<(Math.max(n.r+3,7/scale))**2){best=n.id;D=score}
 }
 return best
}
function aim(level,x=cx,y=cy){
 let next=clamp(level,.55,5),k=next/zoom;
 ox=(x-cx)*(1-k)+ox*k;oy=(y-cy)*(1-k)+oy*k;
 zoom=next;update()
}
function reset(){
 if(spatial){yaw=front.yaw;pitch=front.pitch;orbitHold=window.performance.now()+1350}
 ox=oy=0;pick=hover=filter=-1;
 zoom=1;update();show()
}
function togglePause(){
 lastBeatFrame=null;
 shell.classList.toggle('paused',stopped);$('play').title=stopped?'播放（空格）':'暂停（空格）';$('play').setAttribute('aria-pressed',String(stopped));redraw=true
}
function playOn(){if(stopped){stopped=false;togglePause();save({paused:false})}}
function hide(){
 immersive=!immersive;shell.classList.toggle('immersive',immersive);
 if(immersive)pick=hover=filter=-1;
 layout();show()
}
function mode(v){
 cosmic=v;
 $('cloud').classList.toggle('on',v);$('lines').classList.toggle('on',!v);
 $('cloud').setAttribute('aria-pressed',String(v));$('lines').setAttribute('aria-pressed',String(!v));
 $('sky').style.opacity=cosmic?'1':'.52';image=null;draw=true
}
$('play').onclick=()=>{stopped=!stopped;togglePause();save({paused:stopped})};
$('imm').onclick=hide;$('return').onclick=hide;
$('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await host.requestFullscreen()}catch{hide()}};
$('plus').onclick=()=>aim(zoom*1.23);$('minus').onclick=()=>aim(zoom/1.23);$('reset').onclick=$('fit').onclick=reset;
$('cloud').onclick=()=>switchView(false,true);$('lines').onclick=()=>switchView(false,false);
for(const k of Object.keys(opts)){
 $(k).setAttribute('aria-pressed','true');$(k).onclick=()=>{
   opts[k]=!opts[k];$(k).classList.toggle('on',opts[k]);$(k).setAttribute('aria-pressed',String(opts[k]));
   streams=[];image=null;draw=true
 }
}
$('flare').onclick=()=>{
 playOn();const id=pick;hover=filter=pick=-1;show();pulses(id)
};
function localXY(e){
 const rect=stage.getBoundingClientRect();
 return [e.clientX-rect.left,e.clientY-rect.top]
}
stage.onpointerdown=e=>{
 if(e.button!==0||drag)return;
 shell.focus({preventScroll:true});
 const [x,y]=localXY(e);
 drag={x,y,ox,oy,yaw,pitch,m:false,rotate:spatial&&!e.shiftKey,id:e.pointerId};
 stage.setPointerCapture(e.pointerId);stage.style.cursor='grabbing'
};
stage.onpointermove=e=>{
 const [x,y]=localXY(e);
 parX=(x/w-.5)*18;parY=(y/h-.5)*16;
 if(drag){
   if(e.pointerId!==drag.id)return;
   const dx=x-drag.x,dy=y-drag.y;
   if(!drag.m&&Math.hypot(dx,dy)>4){
     drag.m=true;hover=-1;show();
   }
   if(drag.m){
     if(drag.rotate){
       const unit=pi/Math.max(270,Math.min(w,h)*.83);
       yaw=drag.yaw+unit*dx;pitch=clamp(drag.pitch-unit*dy,-1.46,1.46);
       draw=true
     }else{ox=drag.ox+dx;oy=drag.oy+dy;update()}
   }
   return
 }
 if(e.pointerType==='touch'||pick>=0||immersive||(!e.movementX&&!e.movementY))return;
 const i=nearest(e);
 if(i>=0)stillHover=window.performance.now()+1650;
 stage.style.cursor=i>=0?'pointer':'grab';
 if(i!==hover){hover=i;show()}
};
stage.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(!drag.m){
   const i=nearest(e);pick=i===pick?-1:i;hover=filter=-1;show();
   if(pick>=0&&!stopped)pulses(pick)
 }
 if(spatial){orbitHold=window.performance.now()+(drag.m?2300:430);draw=true}
 drag=null;stage.style.cursor='grab'
};
stage.onpointercancel=stage.onlostpointercapture=e=>{
 if(drag&&drag.id===e.pointerId){drag=null;stage.style.cursor='grab'}
};
stage.onpointerleave=()=>{if(hover>=0){hover=-1;show()}parX=parY=0};
stage.ondblclick=e=>{
 const i=nearest(e);if(i<0){reset();return}
 pick=i;hover=filter=-1;show();launch(i)
};
stage.addEventListener('wheel',e=>{
 e.preventDefault();e.stopPropagation();
 if(hover>=0){hover=-1;show()}
 if(spatial)orbitHold=window.performance.now()+2000;
 aim(zoom*Math.exp(-e.deltaY*.0012),...localXY(e))
},{passive:false});
shell.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||(e.target.tagName==='BUTTON'&&e.code==='Space'))return;
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(e.key==='Escape'){if(immersive)hide();else reset()}
 if(e.code==='Space'){e.preventDefault();$('play').click()}
 if(e.code==='KeyH')hide();
 if(e.code==='KeyR')$('flare').click();
 if(e.code==='KeyB')autoBtn.click();
 if(e.code==='KeyA'&&spatial)$('spin').click();
 if(e.key==='+')aim(zoom*1.2);if(e.key==='-')aim(zoom/1.2);
 if(spatial&&e.key.startsWith('Arrow')){
   e.preventDefault();e.stopPropagation();orbitHold=window.performance.now()+2600;
   if(e.key==='ArrowLeft')yaw-=.14;if(e.key==='ArrowRight')yaw+=.14;
   if(e.key==='ArrowDown')pitch-=.12;if(e.key==='ArrowUp')pitch+=.12;
   pitch=clamp(pitch,-1.46,1.46);hover=-1;show()
 }
});
let running=true,raf=0,resizeTimer=0,visible=true,merged=false;
function frame(ms){
 if(!running)return;
 raf=window.requestAnimationFrame(frame);
 const budget=spatial?(N.length>2600||E.length>14000?38:27):(N.length>2600?52:33);
 if(!w||!h||!visible||document.hidden){lastBeatFrame=null;return}
 if(!draw&&!redraw&&((ms-last)<budget||stopped))return;
 const dt=Math.min(.128,Math.max(0,(ms-last)/1000));
 if(!stopped){
   clock+=dt;px+=.078*(parX-px);py+=.078*(parY-py);
   $('sky').style.transform='translate('+px.toFixed(2)+'px,'+py.toFixed(2)+'px)'
 }
 tickSpace(dt,ms);tickResonance(ms);
 const merge=spatial&&draw&&!stopped&&spinning&&nowTurning(ms);
 if(merge!==merged){
   if(merge)prepare(light);
   else draw=true;
   merged=merge
 }
 last=ms;if(draw)paint();if(!stopped||redraw)glow(merged)
}
function nowTurning(ms){return !drag&&pick<0&&hover<0&&ms>=orbitHold}

const resize=new window.ResizeObserver(()=>{
 window.clearTimeout(resizeTimer);resizeTimer=window.setTimeout(()=>{if(running)layout()},100);
});
const visibility=new window.IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;if(!visible)lastBeatFrame=null});
switchView(spatial,settings.flatCloud!==false,false);togglePause();
if(w&&h){paint();glow()}
resize.observe(host);visibility.observe(host);raf=window.requestAnimationFrame(frame);
return {
 stop(){running=false;resize.disconnect();visibility.disconnect();window.clearTimeout(resizeTimer);window.cancelAnimationFrame(raf);image=null;world=null;starlight.clear();dust.length=0;sprites.clear();host.remove()},
 status(){return {n:N.length,e:E.length,mode:spatial?'space':cosmic?'nebula':'constellation',yaw,pitch,spinning,spinRate,paused:stopped,selected:pick,groups:groups.length,pending,autoResonate,pulseSeconds,beatCount,source:flashOrigin?.id??-1,stars:dust.length}},
 pointAt(i){const n=N[i];return [cx+ox+n.x*scale,cy+oy+n.y*scale]}
};
}

class TwinGraphView extends ItemView{
 constructor(leaf,plugin){
   super(leaf);this.plugin=plugin;this.map=null;this.closed=true;this.stamp=null;this.timer=null
 }
 getViewType(){return TYPE}
 getDisplayText(){return '双脑图谱'}
 getIcon(){return 'brain-circuit'}
 async onOpen(){
   this.closed=false;
   this.contentEl.style.cssText="padding:0;overflow:hidden;position:relative;";
   this.addAction("orbit","切换星图 / 经典双脑",()=>this.plugin.switchStyle());
   this.addAction('refresh-cw','刷新双脑图谱',()=>this.redraw(true));
   const later=()=>{
     if(this.closed)return;
     clearTimeout(this.timer);this.timer=setTimeout(()=>this.redraw(),800)
   };
   const cache=this.app.metadataCache,v=this.app.vault;
   this.registerEvent(cache.on('resolved',later));
   this.registerEvent(cache.on('resolve',later));
   this.registerEvent(v.on('create',later));
   this.registerEvent(v.on('rename',later));
   this.registerEvent(v.on('delete',later));
   this.app.workspace.onLayoutReady(later);
   this.redraw(true)
 }
 redraw(force=false){
   if(this.closed)return;
   let host;
   try{
     const snapshot=collect(this.app);
     if(!force&&snapshot.stamp===this.stamp)return;
     const data=layoutFor(snapshot,this.contentEl.ownerDocument);
     host=this.contentEl.createDiv();
     host.style.cssText="position:absolute;inset:0;width:100%;height:100%;overflow:hidden;";
     const launch=async i=>{
       const file=this.app.vault.getAbstractFileByPath(snapshot.paths[i]);
       if(!file||file.extension!=='md'){
         new Notice("笔记已经移动，请刷新图谱。");return
       }
       const ws=this.app.workspace;
       const open=ws.getLeavesOfType('markdown').find(l=>l.view?.file===file);
       if(open)await ws.revealLeaf(open);
       else await ws.getLeaf('tab').openFile(file)
     };
     const layer=(this.plugin.options.stellar===false?mount:mountStellar)(host,data,this.plugin.options,update=>this.plugin.storeOptions(update),launch);
     this.map?.stop();this.map=layer;this.stamp=snapshot.stamp;this.host=host
   }catch(error){
     host?.remove();console.warn('双脑图谱：视图初始化未完成。',error);
     new Notice('双脑图谱未能完成布局，请在库索引完成后刷新。')
   }
 }
 async onClose(){this.closed=true;clearTimeout(this.timer);this.map?.stop();this.map=null;this.stamp=null;this.host=null}
}
module.exports=class TwinBrainGraph extends Plugin{
 async onload(){
   const prefs=await this.loadData();
   this.options={autoResonate:prefs?.autoResonate!==false,pulseSeconds:[4,6,8,12].includes(prefs?.pulseSeconds)?prefs.pulseSeconds:6,space3:prefs?.space3!==false,spin:prefs?.spin!==false,spinRate:validSpinRate(prefs?.spinRate),flatCloud:prefs?.flatCloud!==false,stellar:prefs?.stellar!==false,dark:prefs?.dark!==false,mode:[0,1,2].includes(prefs?.mode)?prefs.mode:0,paused:prefs?.paused===true};
   this.registerView(TYPE,leaf=>new TwinGraphView(leaf,this));
   this.addRibbonIcon("brain-circuit","打开双脑图谱",()=>this.show());
   this.addCommand({id:'switch-style',name:'切换星图 / 经典双脑',callback:()=>this.switchStyle()});
   this.addCommand({id:'open',name:'打开双脑图谱',callback:()=>this.show()});
   this.addCommand({id:'refresh',name:'刷新双脑图谱',callback:async()=>{
     const leaf=await this.show();if(leaf.view instanceof TwinGraphView)leaf.view.redraw(true)
   }})
 }
 async switchStyle(){
   await this.storeOptions({stellar:this.options.stellar===false});
   const leaves=this.app.workspace.getLeavesOfType(TYPE);
   if(!leaves.length){await this.show();return}
   for(const l of leaves)l.view?.redraw?.(true)
 }
 async storeOptions(update){
   Object.assign(this.options,update);
   await this.saveData({autoResonate:this.options.autoResonate,pulseSeconds:this.options.pulseSeconds,space3:this.options.space3,spin:this.options.spin,spinRate:validSpinRate(this.options.spinRate),flatCloud:this.options.flatCloud,stellar:this.options.stellar,dark:this.options.dark,paused:this.options.paused,mode:this.options.mode})
 }
 async show(){
   const ws=this.app.workspace;
   let leaf=ws.getLeavesOfType(TYPE)[0];
   if(!leaf){leaf=ws.getLeaf('tab');await leaf.setViewState({type:TYPE,active:true})}
   await ws.revealLeaf(leaf);return leaf
 }
};
