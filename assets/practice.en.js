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
var PHOTOS={ring:{name:'one ring',truth:[1,1]},two:{name:'two rings',truth:[2,2]},bar:{name:'Diagonal bar',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'Pixel photo studio',ch:'05_digital_topology.html',chn:'Chapter 05 Connectedness in the Pixel World',
  st:{photo:'ring',mode:'44'},
  intro:'This is a photo studio that counts <b>objects (black blobs)</b> and <b>holes (white regions enclosed by objects)</b> in black-and-white photos brought by customers. The customer chooses the photo type (green), and you choose the neighborhood rule (blue).',
  controls:function(st){return grp('Market setting · Customer\'s photo','env',btns('photo',[['ring','one ring'],['two','two rings'],['bar','Diagonal bar']],st.photo))+grp('My choice · Neighborhood rule (black line / white background)','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','Kalimsky']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+' open sets','Counted objects (correct answer '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+' open sets','Counted holes (correct answer '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'Correct':'Incorrect','Answer to give the customer')+kpi('a',r.A.white+' open sets','White background blobs');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'Photo and filled region');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'Correctness by rule');tx(s2,10,16,'(object, hole) counted by rule — green = correct',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'Kalimsky':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'That is the correct rule. I gave the answer that matches the customer\'s photo.':'The answer is wrong. Check whether the rules for the lines and the background conflict with each other.'],
    ['asst','report','Objects '+r.obj+' pieces, holes '+r.holes+'pieces counted.'],['fly','magnify',st.mode==='88'||st.mode==='44'?'If the rules for lines and background are the same, a paradox can arise. Check with the loop photo.':'Test with other photos whether the answer holds even when you change the rule.'],
    ['robo','calc',st.mode==='88'?'8/8 connects the most, so it\'s the best!':'If the number matches the correct answer, the customer is satisfied!']];},
  missions:[{t:'Find the optimum: find the rule that correctly counts 1 object and 1 hole in the “one loop” photo',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'Trap observation: apply the 4 / 4 rule to the "single ring" picture and see the paradox where the ring breaks into pieces.',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'Change the condition: check that the Kalimsky rule also gives the correct answer (2 objects, 2 holes) for the “two loops” photo',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'Tile factory',ch:'09_tiles_lattices.html',chn:'Chapter 09 Tiles and Grids',
  st:{cost:500,deg:90},
  intro:'This is a factory that stamps a grid (two kinds of steps) to make tiles that cover the entire floor and sells them. The tile area is set to 1, and <b>the shorter the grout (tile border) length, the lower the cost</b>. The grout unit price (green) is set by the market, and the angle of the second step (blue) is chosen by you.',
  controls:function(st){return grp('Market setting · Grout unit price (won / length 1)','env',rng('cost','Unit price',100,1000,50,st.cost))+grp('My choice · Angle of the second step','dec',rng('deg','Angle (degrees)',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'sides','Tile shape')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'Perimeter scaled to area 1 (minimum '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'circle','Grout cost per tile (half the perimeter × unit price)')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','Extra cost compared to the optimum');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Dirichlet domain (tile) at the origin');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'Perimeter curve by angle');tx(s2,8,16,'Perimeter for area 1 by angle (60°–90°)',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'Optimal 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'Square 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'Honeycomb tiles are the most economical. Verdict: optimal.':'The grout is still too long. Change the angle to find the lowest point of the curve.'],
    ['asst','report','Perimeter for area 1 '+r.c.norm.toFixed(3)+', grout cost per tile '+r.cost.toLocaleString()+'It is a circle.'],['fly','magnify','Will the optimal angle change if you change the unit price? Try it yourself.'],
    ['robo','calc',st.deg===90?'The square is the simplest, so it should be the cheapest!':'More sides might mean longer grout lines…?']];},
  missions:[{t:'Find the optimum: find the angle with the lowest grout cost (within ±2° of the optimum)',chk:function(st,r){return r.best;}},
    {t:'Trap observation: check that square tiles (90°) cost more than the honeycomb.',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'Change the condition: check that the optimal angle is still 60° after changing the unit price from the default (500 won)',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'Spiral parking garage',ch:'10_covering_spaces.html',chn:'Chapter 10: Covering Spaces and Paths',
  st:{n:6,start:0,k:0,target:3},
  intro:'This is a circular parking garage where each floor rises one turn. After the top floor, it returns to floor 0 (a loop-shaped parking garage with n floors = an n-fold covering). Cars only accept the command “go around N times” from the ground map. The number of floors (green) is set by the building, and you choose the starting floor and the number of turns (blue). Goal: park on the <b>3rd floor</b>.',
  controls:function(st){return grp('Market setting · Number of parking floors n','env',rng('n','Number of floors',2,10,1,st.n))+grp('My choice · Starting floor and number of turns','dec',rng('start','Starting floor',0,9,1,st.start)+rng('k','Number of turns k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'floor','Destination floor (goal: 3rd floor)')+kpi('m',st.k+'turns','Number of turns wound on the ground')+kpi(r.back?'a':'g',r.back?'Back in place':'Other floor','Compare with the starting floor')+kpi('g',st.n+' ways','Number of floor changes (deck transformations)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'levels of the ring-shaped parking lot');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'Green start · Red destination',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'Destination floor by number of turns');tx(s2,8,16,'Destination floor by number of turns k (−6 to 12)',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'3rd floor parking successful! The lifted path is exactly right.':'Not yet on the 3rd floor. Remember: “number of turns = floor difference.”'],
    ['asst','report',r.s+'Starting from floor '+st.k+'turns → '+r.end+' arrival floor.'],['fly','magnify',r.back&&st.k!==0?'The loop returns to its place on the ground, and the floor also returns to its place. You turned a multiple of the number of floors, right?':'Check whether “n turns returns to the starting position” still holds when you change the number of floors.'],
    ['robo','calc',st.k!==0&&r.end===r.s?'As expected, turning returns it to its place!':'Going around once should bring you back to the original layer, right!']];},
  missions:[{t:'Find the optimum: start from floor 0 and park on floor 3',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'Trap observation: on the floor, a one-lap loop returns to its place, but on the upper floor it arrives at a different layer.',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'Change the condition: change the number of floors to a value other than 6, and check that setting the number of turns equal to the number of floors returns to the starting position',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'Umbrella rental shop',ch:'04_compactness.html',chn:'Chapter 04 Compactness',
  st:{closed:'open',N:5},
  intro:'This is an umbrella rental shop that seamlessly covers a rainy walkway interval with umbrellas. Umbrella n covers (1/n, 1.1), and for customers with a closed interval, the umbrella (−0.1, 0.1) that covers 0 must be included. The customer chooses the interval (green), and you choose how many umbrellas to lend (blue).',
  controls:function(st){return grp('Market setting · Customer\'s interval','env',btns('closed',[['open','(0, 1] — 0 excluded'],['closed','[0, 1] — contains 0']],st.closed))+grp('My choice · Number of umbrellas to lend','dec',rng('N','Number of umbrellas n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','Covered ratio')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'Length of uncovered gap')+kpi('a',r.used+' open sets','Number of umbrellas actually needed')+kpi(r.ok?'g':'r',r.ok?'Completely covered':'Gap remains','Verdict');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'intervals and umbrellas');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'Uncovered gap by number of umbrellas');tx(s2,8,16,'Gap length by umbrella count n (red = current)',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Completely covered with a finite number of sets. This is possible because the interval is compact.':'A gap remains. Will adding umbrellas solve it, or is the interval the problem?'],
    ['asst','report','Umbrella '+st.N+' pieces, uncovered gaps '+r.gap.toFixed(4)+' .'],['fly','magnify',r.cl?'On a closed interval, the umbrella covering 0 is crucial.':'No matter how much you zoom in, there will still be stuff right next to 0. Try it with 200 of them.'],
    ['robo','calc',r.cl?'Two umbrellas are enough, so I\'ll sell the spare ones.':'With 200 umbrellas, the gap would be 0!']];},
  missions:[{t:'Find the optimum: fully cover the customer\'s [0, 1] using only the “actually needed 2 umbrellas” (n is 10 or more)',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'Trap observation: even if the guests in (0, 1] are given 100 or more umbrellas, you still see gaps remaining.',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'Change the condition: confirm that the gap does not become 0 even when changing the number of umbrellas on (0, 1] (tried both 10 and 200)',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Missions</h3><ol class="missions"></ol><p class="note">Review what you learned → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Passed ✓</b> ':'<span class="note">Challenge in progress</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
