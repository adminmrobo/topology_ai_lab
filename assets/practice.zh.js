/* 실전 연습장: 위상수학 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,tx=U.tx;
var root=document.getElementById('sim');if(!root)return;
var SC={};
function kpi(cls,val,label){return '<div class="kpi '+cls+'"><b>'+val+'</b><span>'+label+'</span></div>';}
function sayH(who,mood,text){return '<div class="say" data-who="'+who+'"><img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><b class="name">'+Cast.names[who]+'</b><p>'+text+'</p></div></div>';}
function grp(title,cls,inner){return '<div class="cgrp '+cls+'"><div class="ct">'+title+'</div>'+inner+'</div>';}
function btns(id,opts,cur){return '<div class="ctrl" data-k="'+id+'">'+opts.map(function(o){return '<button type="button" class="bt" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(cur))+'">'+o[1]+'</button>';}).join('')+'</div>';}
function rng(id,label,min,max,step,val){return '<div class="ctrl"><span class="glabel">'+label+'</span><input type="range" data-k="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" aria-label="'+label+'"><span class="val" data-v="'+id+'"></span></div>';}

/* ① 픽셀 사진관 */
var PHOTOS={ring:{name:'一个环',truth:[1,1]},two:{name:'两个环',truth:[2,2]},bar:{name:'对角线条',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'像素照相馆',ch:'05_digital_topology.html',chn:'第05章 像素世界的连通性',
  st:{photo:'ring',mode:'44'},
  intro:'这是一家照相馆,负责数出顾客带来的黑白照片中的<b>物体(黑色块)</b>与<b>孔洞(被物体包围的白色块)</b>。照片类型(绿色)由顾客决定,邻域规则(蓝色)由你决定。',
  controls:function(st){return grp('市场环境 · 顾客的照片','env',btns('photo',[['ring','一个环'],['two','两个环'],['bar','对角线条']],st.photo))+grp('我的决定 · 邻域规则(黑线 / 白底)','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','Kalimsky']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+'个','数出的物体数(正确答案 '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+'个','数出的孔洞数(正确答案 '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'正确':'错误','交给顾客的答案')+kpi('a',r.A.white+'个','白色底块');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'照片与填充区域');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'各规则的正确与否');tx(s2,10,16,'按规则统计的（物体，洞）——绿色 = 正确',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'Kalimsky':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'这是正确的规则。已给出符合顾客照片的答案。':'答案错误。请看线与底的规则是否相互矛盾。'],
    ['asst','report','物体 '+r.obj+'个，洞 '+r.holes+'个进行了计数。'],['fly','magnify',st.mode==='88'||st.mode==='44'?'如果线与底遵循相同的规则,可能会出现悖论。用环形照片来验证一下吧。':'请用其他照片测试一下，改变规则后答案是否依然成立。'],
    ['robo','calc',st.mode==='88'?'8/8时连接最多，最好！':'数字与正确答案相同,顾客就满意了!']];},
  missions:[{t:'寻找最优:在「一个环」照片中找到准确数出 1 个物体、1 个孔洞的规则',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'陷阱观察：在「一个圆环」的照片上套用 4 / 4 规则，看看圆环被切碎的悖论。',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'改变条件:确认在「两个环」照片中 Kalimsky 规则也是正确答案(物体 2,孔洞 2)',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'瓷砖工厂',ch:'09_tiles_lattices.html',chn:'第09章 瓷砖与网格',
  st:{cost:500,deg:90},
  intro:'这是一家用网格印章（两种步长）盖出图案、制作并销售铺满地面的瓷砖的工厂。瓷砖面积统一为1，<b>接缝（瓷砖边界）越短，成本越低</b>。接缝单价（绿色）由市场决定，第二步的角度（蓝色）由您来决定。',
  controls:function(st){return grp('市场环境 · 接缝单价(元 / 长度 1)','env',rng('cost','单价',100,1000,50,st.cost))+grp('我的决定 · 第二步的角度','dec',rng('deg','角度（度）',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'边','瓷砖形状')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'调整为面积 1 的周长(最小 '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'圆','每块瓷砖的接缝成本(周长的一半 × 单价)')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','比最优多出的成本');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'原点的狄利克雷域(瓷砖)');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'各角度的周长曲线');tx(s2,8,16,'面积为 1 时各角度（60°~90°）的周长',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'最优 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'正方形 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'蜂窝瓷砖最经济。判定:最优。':'接缝还是太长。请改变角度,找到曲线的最低点。'],
    ['asst','report','面积为 1 时的周长 '+r.c.norm.toFixed(3)+', 타일당 줄눈 비용 '+r.cost.toLocaleString()+'是圆。'],['fly','magnify','改变单价后最优角度会变吗?自己试试看。'],
    ['robo','calc',st.deg===90?'正方形最简单,应该最便宜吧!':'边数多的话,接缝会不会很长……?']];},
  missions:[{t:'寻找最优:找到接缝成本最低的角度(最优 ±2° 以内)',chk:function(st,r){return r.best;}},
    {t:'陷阱观察：确认正方形瓷砖（90°）比蜂窝更昂贵。',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'改变条件:把单价从默认值(500 元)改掉后,确认最优角度仍为 60°',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'螺旋停车场',ch:'10_covering_spaces.html',chn:'第10章 覆盖空间与道路',
  st:{n:6,start:0,k:0,target:3},
  intro:'这是一座每圈上升一层的环形停车场。最上层之后又回到 0 层(层数为 n 的环形停车场 = n 重覆盖)。车辆只接受底面地图上「绕几圈」的指令。层数(绿色)由建筑决定,出发层与圈数(蓝色)由你决定。目标:停到 <b>3 层</b>。',
  controls:function(st){return grp('市场环境 · 停车场层数 n','env',rng('n','层数',2,10,1,st.n))+grp('我的决定 · 出发层与圈数','dec',rng('start','出发层',0,9,1,st.start)+rng('k','圈数 k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'层','到达层(目标 3 层)')+kpi('m',st.k+'圈','在底面绕过的圈数')+kpi(r.back?'a':'g',r.back?'原位':'其他层','与出发层比较')+kpi('g',st.n+'种','换层(deck 变换)数');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'环形停车场的层');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'绿色出发 · 红色到达',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'各圈数对应的到达层');tx(s2,8,16,'各圈数 k(−6~12)对应的到达层',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'3层停车成功！抬起的长度正确。':'还没到 3 层。请想想「圈数 = 层差」。'],
    ['asst','report',r.s+'出发到第层， '+st.k+'圈 → '+r.end+'层到达。'],['fly','magnify',r.back&&st.k!==0?'底面上是原地闭环,层也回到原位。绕过的圈数是层数的倍数吧?':'改变层数后,也确认「绕 n 圈回到原位」是否成立。'],
    ['robo','calc',st.k!==0&&r.end===r.s?'果然绕一圈就回到原位!':'转一圈就会回到原来的层吧!']];},
  missions:[{t:'寻找最优:从 0 层出发,停到 3 层',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'陷阱观察：在地面上绕一圈会回到原位的圆环，在上层却会到达另一层。',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'改变条件:把层数改为非 6 的值,并使圈数与层数相同,确认是否回到原位',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'雨伞租赁店',ch:'04_compactness.html',chn:'第04章 紧致性',
  st:{closed:'open',N:5},
  intro:'这是一家雨伞租赁店,负责用雨伞无缝覆盖雨天的散步路段。第 n 把伞覆盖 (1/n, 1.1),对于闭区间的顾客,必须一同提供覆盖 0 的伞(−0.1, 0.1)。顾客的区间(绿色)由顾客决定,借出的伞数(蓝色)由你决定。',
  controls:function(st){return grp('市场环境 · 顾客的区间','env',btns('closed',[['open','(0, 1] — 不含0'],['closed','[0, 1] — 包含 0']],st.closed))+grp('我的决定 · 借出的伞数','dec',rng('N','伞数 n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','覆盖比例')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'未覆盖的缝隙长度')+kpi('a',r.used+'个','实际需要的伞数')+kpi(r.ok?'g':'r',r.ok?'完全覆盖':'缝隙残留','判定');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'区间与伞');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'各伞数下未覆盖的缝隙');tx(s2,8,16,'各伞数 n 对应的缝隙长度(红色 = 当前)',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'用有限个完全覆盖了。因为是紧致区间,所以才能做到。':'缝隙仍然存在。增加雨伞就能解决吗,还是区间本身有问题?'],
    ['asst','report','伞 '+st.N+'个，未覆盖的缝隙 '+r.gap.toFixed(4)+'。'],['fly','magnify',r.cl?'在闭区间上,覆盖 0 的伞起着决定性作用。':'无论把 0 旁边放大多少，都还会剩下一些东西吧。试试用 200 个来做吧。'],
    ['robo','calc',r.cl?'只用 2 把伞就够了,剩下的伞得卖掉了。':'200 把伞的话,缝隙应该就变成 0 了吧!']];},
  missions:[{t:'寻找最优:为 [0, 1] 的顾客仅用「实际需要的 2 把伞」完全覆盖(n 为 10 以上)',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'陷阱观察：即使给 (0, 1] 的客人 100 把以上的伞，也会看到仍有缝隙留下。',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'改变条件:在 (0, 1] 上改变伞数(10 把与 200 把都尝试),确认缝隙不会变为 0',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>任务</h3><ol class="missions"></ol><p class="note">回顾学过的内容 → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">通过 ✓</b> ':'<span class="note">挑战中</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
