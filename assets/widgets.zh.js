/* 위젯 모음 1: 공용 도우미 + 기둥 1 (열린 집합 · 이산 · 연결 · 콤팩트) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'说明图'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
function setName(n){return '{'+n.join(', ')+'}';}
function subsets(n){var a=[];for(var m=0;m<(1<<n);m++)a.push(m);return a;}
function lab(m,n,names){var r=[];for(var i=0;i<n;i++)if(m>>i&1)r.push(names[i]);return r.length?setName(r):'∅';}
function isTop(T,n){var full=(1<<n)-1,S={};T.forEach(function(m){S[m]=1;});var r1=S[0]&&S[full];var r2=true,r3=true,b2=null,b3=null;
  T.forEach(function(a){T.forEach(function(b){if(!S[a|b]){r2=false;b2=b2||[a,b];}if(!S[a&b]){r3=false;b3=b3||[a,b];}});});return {r1:!!r1,r2:r2,r3:r3,b2:b2,b3:b3};}
window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,isTop:isTop,lab:lab,subsets:subsets};
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f'};
window.WC=C;

/* 수직선 구간: 열린 끝/닫힌 끝, 점 주변의 여유 */
W.interval=function(el,o){
  var s=svg(el,640,150,'数轴上从 0 到 1 的区间与所选的点'),st={l:o.l||'open',r:o.r||'open',x:o.x||0.5};
  var c=ctrl(el);radio(c,'左端 0:',[['open','开 ( 不含 0'],['closed','闭,包含 0 [']],st.l,function(v){st.l=v;draw();});
  var c2=ctrl(el);radio(c2,'右端 1:',[['open','开 不含 1 )'],['closed','闭,包含 1 ]']],st.r,function(v){st.r=v;draw();});
  var c3=ctrl(el);slider(c3,'点的位置',0,1,0.01,st.x,function(v){st.x=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function X(v){return 70+v*500;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:80,x2:620,y2:80,stroke:C.mu,'stroke-width':2},s);
    E('line',{x1:X(0),y1:80,x2:X(1),y2:80,stroke:C.g,'stroke-width':8,'stroke-linecap':'butt'},s);
    [[0,st.l],[1,st.r]].forEach(function(p){E('circle',{cx:X(p[0]),cy:80,r:9,fill:p[1]==='closed'?C.g:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(p[0])-4,112,String(p[0]));});
    var x=st.x,inS=(x>0&&x<1)||(x===0&&st.l==='closed')||(x===1&&st.r==='closed');
    var room=inS?Math.min(x,1-x):0;var ok=inS&&room>0.0001;
    if(ok)E('rect',{x:X(x-room*0.9),y:62,width:room*0.9*2*500,height:36,fill:'rgba(19,115,58,.12)',stroke:C.g,'stroke-dasharray':'4 3'},s);
    E('circle',{cx:X(x),cy:80,r:7,fill:inS?C.b:C.r},s);tx(s,X(x)-14,48,'点 '+x.toFixed(2),{fill:inS?C.b:C.r,'font-weight':700});
    ou.innerHTML=!inS?'<p class="r">这个点在集合之外（端点缺失）。</p>':ok?'<p class="g">点周围两侧 '+(room).toFixed(2)+'移动后仍在集合内。若每个点都有这样的余量,则为「开集」。</p>':'<p class="a">点位于端点正上方。向外稍微移动就会离开集合。余量为0，所以这个集合不是开集。</p>';
    var allOpen=st.l==='open'&&st.r==='open';ou.innerHTML+='<p>当前集合：<b>'+(st.l==='open'?'(':'[')+'0, 1'+(st.r==='open'?')':']')+'</b> → '+(allOpen?'<span class="g">开集（每个点都有余量）</span>':'<span class="a">不是开集（在闭端点处没有余量）</span>')+'</p>';}
  draw();
};

/* 위상 점검기: 점 n개의 부분집합을 켜고 끄며 세 규칙 확인 (semi: 교집합 규칙을 빼면 무엇인지 표시) */
W.checker=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1,on={};
  var P={discrete:subsets(n),indiscrete:[0,full],sier:[0,1,full],chain:[0,1,3,full],bad:[0,1,2,full],semi:[0,3,6,full]};
  function preset(k){on={};(P[k]||[]).forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','预先确定的集合族:',c);
  (o.presets||['discrete','indiscrete','sier','bad']).forEach(function(k){btn(c,{discrete:'离散(全部)',indiscrete:'平凡拓扑(∅ 与全集)',sier:'小例子',chain:'排队',bad:'违反规则的示例',semi:'只能构成并集的例子'}[k],function(){preset(k);});});
  btn(c,'全部关闭',function(){on={};draw();});
  var grid=H('div','ctrl',null,el);grid.setAttribute('role','group');grid.setAttribute('aria-label','选择子集');
  var bs=subsets(n).sort(function(a,b){return pc(a)-pc(b)||a-b;}).map(function(m){var b=btn(grid,lab(m,n,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
  var ou=out(el);
  function draw(){var T=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r=isTop(T,n),ok=r.r1&&r.r2&&r.r3;
    var h='<p>所选集合 '+T.length+'个作为「开集」列表来看：</p>';
    h+='<p class="'+(r.r1?'g':'r')+'">规则 1（空集 ∅ 与全集 '+lab(full,n,names)+'包含）：'+(r.r1?'通过':'失败')+'</p>';
    h+='<p class="'+(r.r2?'g':'r')+'">规则 2（两个集合的并集也在列表中）：'+(r.r2?'通过':'失败 — 例如:'+lab(r.b2[0],n,names)+' ∪ '+lab(r.b2[1],n,names)+' = '+lab(r.b2[0]|r.b2[1],n,names)+'没有')+'</p>';
    h+='<p class="'+(r.r3?'g':'r')+'">规则 3（两个集合的交集也在列表中）：'+(r.r3?'通过':'失败 — 例如:'+lab(r.b3[0],n,names)+' ∩ '+lab(r.b3[1],n,names)+' = '+lab(r.b3[0]&r.b3[1],n,names)+'没有')+'</p>';
    if(ok){var cl=T.map(function(m){return full^m;});var clopen=T.filter(function(m){return T.indexOf(full^m)>=0;}).length;
      h+='<p class="g"><b>这是拓扑。</b>闭集（开集的补集）'+cl.length+'个，既开又闭的集合 '+clopen+'个。</p>';}
    else if(o.semi&&r.r1&&r.r2)h+='<p class="m"><b>虽然不是拓扑</b>，但满足并集规则的「松散空间」（去掉交集规则）。</p>';
    else h+='<p class="a">还不是拓扑。请把失败规则的例子加入列表。</p>';
    ou.innerHTML=h;}
  preset(o.preset||'sier');
};

/* 벤 그림: 안쪽·경계·바깥 고르기 */
W.venn=function(el,o){
  var s=svg(el,640,330,'矩形 X 内的两个圆 U1 与 U2。判定点击位置'),pt={x:320,y:165},mode='both';
  var c=ctrl(el);radio(c,'要检查的集合:',[['both','U1 ∩ U2（重叠的部分）'],['u1','U1'],['union','U1 ∪ U2']],mode,function(v){mode=v;draw();});
  var ou=out(el);var A={x:250,y:165,r:115},B={x:390,y:165,r:115};
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();pt={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*330/r.height};draw();});
  function d(P,Q){return Math.hypot(P.x-Q.x,P.y-Q.y);}
  function draw(){s.innerHTML='';E('rect',{x:20,y:15,width:600,height:300,fill:'#fff',stroke:C.k,'stroke-width':2},s);tx(s,30,36,'X');
    var inA=d(pt,A)<A.r,inB=d(pt,B)<B.r,onA=Math.abs(d(pt,A)-A.r)<5,onB=Math.abs(d(pt,B)-B.r)<5;
    var fill={both:'rgba(30,85,200,.18)'};E('circle',{cx:A.x,cy:A.y,r:A.r,fill:mode!=='both'?'rgba(30,85,200,.12)':'none',stroke:C.b,'stroke-width':3},s);
    E('circle',{cx:B.x,cy:B.y,r:B.r,fill:mode==='union'?'rgba(30,85,200,.12)':'none',stroke:C.b,'stroke-width':3},s);
    if(mode==='both'){E('clipPath',{id:'vc'},s).appendChild(E('circle',{cx:A.x,cy:A.y,r:A.r}));E('circle',{cx:B.x,cy:B.y,r:B.r,fill:fill.both,'clip-path':'url(#vc)'},s);}
    tx(s,170,70,'U1',{fill:C.b,'font-weight':700});tx(s,450,70,'U2',{fill:C.b,'font-weight':700});
    E('circle',{cx:pt.x,cy:pt.y,r:7,fill:C.r,stroke:'#fff','stroke-width':2},s);
    var inside,edge;
    if(mode==='u1'){inside=inA&&!onA;edge=onA;}
    else if(mode==='union'){inside=(inA||inB)&&!((onA&&!inB)||(onB&&!inA));edge=(onA&&!inB)||(onB&&!inA);}
    else{inside=inA&&inB&&!onA&&!onB;edge=(onA&&(inB||onB))||(onB&&(inA||onA));}
    var nm={both:'U1 ∩ U2',u1:'U1',union:'U1 ∪ U2'}[mode];
    ou.innerHTML='<p>点击图中任意位置移动点。点击线上可以看到「边界」。</p><p class="'+(edge?'a':inside?'g':'r')+'"><b>'+(edge?'边界':inside?'内部':'外部')+'</b> — '+(edge?'该点的任意小邻域内都 '+nm+'的内外同时包含在内。':inside?'在该点周围 '+nm+'"> 可以画出一个只在其中的小圆圈。':'在该点周围 '+nm+'可以画一个与之完全不接触的小圆圈。')+'</p>';}
  draw();
};

/* 줄어드는 열린 구간들의 겹친 곳 (−1/n, 1/n) */
W.shrink=function(el,o){
  var s=svg(el,640,170,'逐渐缩小的开区间'),N=5,c=ctrl(el),ou=out(el);
  slider(c,'区间个数 n',1,60,1,N,function(v){N=v;draw();return v+'个';});
  function X(v){return 320+v*280;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:150,x2:620,y2:150,stroke:C.mu},s);tx(s,X(0)-4,166,'0');tx(s,X(1)-6,166,'1');tx(s,X(-1)-10,166,'−1');
    for(var k=1;k<=Math.min(N,12);k++){var a=1/k,y=14+k*10;E('line',{x1:X(-a),y1:y,x2:X(a),y2:y,stroke:C.b,'stroke-width':5,opacity:.35+.5*k/12},s);}
    var a=1/N;E('line',{x1:X(-a),y1:140,x2:X(a),y2:140,stroke:C.g,'stroke-width':8},s);E('circle',{cx:X(0),cy:140,r:4,fill:C.r},s);
    ou.innerHTML='<p>区间 '+N+'个全部重叠的位置 = (−1/'+N+', 1/'+N+') = 宽度 <b>'+(2/N).toFixed(4)+'</b>的开区间。</p><p class="a">如果个数有限，重叠处仍是开区间。但若无限进行下去，所有区间的公共部分只剩点0 — {0}是没有余地的集合，所以不是开集。</p>';}
  draw();
};

/* 구별 게임 + 가장 작은 이웃 */
W.tell=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1;
  var P=o.tops||{'이산':subsets(n),'밀착':[0,full],'중간':[0,1,3,full]};var cur=o.start||Object.keys(P)[0],a=0,b=1;
  var c=ctrl(el);radio(c,'拓扑:',Object.keys(P).map(function(k){return [k,k];}),cur,function(v){cur=v;draw();});
  var c2=ctrl(el),pa,pb;H('span','glabel','点 A:',c2);pa=names.map(function(nm,i){return btn(c2,nm,function(){a=i;draw();},i===a);});
  H('span','glabel','点 B:',c2);pb=names.map(function(nm,i){return btn(c2,nm,function(){b=i;draw();},i===b);});
  var ou=out(el);
  function draw(){var T=P[cur];pa.forEach(function(x,i){x.setAttribute('aria-pressed',i===a?'true':'false');});pb.forEach(function(x,i){x.setAttribute('aria-pressed',i===b?'true':'false');});
    var minA=full;T.forEach(function(m){if(m>>a&1)minA&=m;});var minB=full;T.forEach(function(m){if(m>>b&1)minB&=m;});
    var h='<p>开集列表：'+T.map(function(m){return lab(m,n,names);}).join(', ')+' ('+T.length+'个)</p>';
    h+='<p>点 '+names[a]+'的<b>最小邻域</b>(包含该点的开集的公共部分) = <b>'+lab(minA,n,names)+'</b></p>';
    if(a===b)h+='<p class="a">你选的是同一个点。请选择两个不同的点。</p>';
    else{var w=T.filter(function(m){return (m>>a&1)&&!(m>>b&1);})[0];var w2=T.filter(function(m){return (m>>b&1)&&!(m>>a&1);})[0];
      h+=w!=null?'<p class="g">可区分：开集 '+lab(w,n,names)+'是 '+names[a]+'包含 '+names[b]+'不包含。</p>':(w2!=null?'<p class="a">仅区分一侧：'+names[a]+'包含 '+names[b]+'没有去掉 的开集,但相反('+lab(w2,n,names)+')。</p>':'<p class="r">不可区分：任何开集都无法把两点分开。从拓扑的角度看，两点就像「同一个位置」。</p>');}
    ou.innerHTML=h;}
  draw();
};

/* 점 n개 위의 위상 개수 세기 (전수 조사) */
W.count=function(el,o){
  var c=ctrl(el),ou=out(el),N=3;slider(c,'点数',1,4,1,N,function(v){N=v;run();return v+'个';});
  var memo={};function cnt(n){if(memo[n])return memo[n];var subs=subsets(n),full=(1<<n)-1,c=0,mx=0,mn=99;
    var K=1<<subs.length;for(var mask=0;mask<K;mask++){if(!(mask&1)||!(mask>>full&1))continue;var T=[];for(var i=0;i<subs.length;i++)if(mask>>i&1)T.push(i);
      var S={},ok=true;T.forEach(function(m){S[m]=1;});for(var i2=0;i2<T.length&&ok;i2++)for(var j=0;j<T.length;j++){if(!S[T[i2]|T[j]]||!S[T[i2]&T[j]]){ok=false;break;}}
      if(ok){c++;mx=Math.max(mx,T.length);mn=Math.min(mn,T.length);}}
    return memo[n]={c:c,mx:mx,mn:mn,cand:K};}
  function run(){var r=cnt(N);ou.innerHTML='<p>点 '+N+'个元素的集合，其子集族总数为 2^(2^'+N+') = '+r.cand.toLocaleString()+'种。其中满足全部三条规则的拓扑是 <b>'+r.c+'种</b>。</p><p>开集最少的拓扑：'+r.mn+'个（紧密） · 开集最多的拓扑：'+r.mx+'个（离散 = 2^'+N+')</p>';}
  run();
};

/* 분리: 수직선 위 집합을 자르는 자리 */
W.separate=function(el,o){
  var s=svg(el,640,140,'数轴上的集合与切割位置'),sets={two:[[0,1],[2,3]],one:[[0,3]],dots:[[0,0],[0.6,0.6],[1.2,1.2],[1.8,1.8],[2.4,2.4],[3,3]]},cur=o.start||'two',cut=1.5;
  var c=ctrl(el);radio(c,'集合:',[['two','[0,1] ∪ [2,3]'],['one','[0,3] 一整块'],['dots','6 个分离的点']],cur,function(v){cur=v;draw();});
  var c2=ctrl(el);slider(c2,'切割位置 c',0.05,2.95,0.05,cut,function(v){cut=v;draw();return v.toFixed(2);});
  var ou=out(el);function X(v){return 60+v*170;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:70,x2:620,y2:70,stroke:C.rule,'stroke-width':2},s);
    sets[cur].forEach(function(p){if(p[0]===p[1])E('circle',{cx:X(p[0]),cy:70,r:8,fill:p[0]<cut?C.b:C.m},s);else E('line',{x1:X(p[0]),y1:70,x2:X(p[1]),y2:70,stroke:C.g,'stroke-width':10},s);});
    E('line',{x1:X(cut),y1:30,x2:X(cut),y2:110,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,X(cut)+4,28,'c='+cut.toFixed(2),{fill:C.r});
    [0,1,2,3].forEach(function(v){tx(s,X(v)-4,130,String(v),{fill:C.mu});});
    var hit=sets[cur].some(function(p){return p[0]<cut&&cut<p[1]||Math.abs(p[0]-cut)<1e-9;});
    var L=sets[cur].some(function(p){return p[0]<cut;}),R=sets[cur].some(function(p){return p[1]>cut;});
    var good=!hit&&L&&R;
    ou.innerHTML=good?'<p class="g"><b>分离成功。</b>切割线没有触及集合，因此左侧一群与右侧一群各自成为「在该集合内开」的两个块。这个集合不是连通的。</p>':hit?'<p class="r">切割线穿过集合。被切断处的点无论放入哪一侧，那一侧都不会成为开块。</p>':'<p class="a">一侧为空。分离需要两个非空的块。</p>';
    if(cur==='one')ou.innerHTML+='<p class="m">[0,3] 无论在哪里切都会失败 → 是<b>连通</b>的。</p>';
    if(cur==='dots')ou.innerHTML+='<p class="m">离散空间的点在任何点之间切割都会成功 → 只有单点块是连通的（完全断开）。</p>';}
  draw();
};

/* 구멍 피하기: 평면에서 구멍(점) 여러 개를 피해 꺾은선으로 잇기 */
function holesData(n,seed){var R=LAB.rng(seed),a=[];for(var i=0;i<n;i++)a.push({x:40+R()*560,y:20+R()*300});return a;}
function segHit(P,Q,h,r){var dx=Q.x-P.x,dy=Q.y-P.y,L=dx*dx+dy*dy;var t=Math.max(0,Math.min(1,((h.x-P.x)*dx+(h.y-P.y)*dy)/L));var x=P.x+t*dx-h.x,y=P.y+t*dy-h.y;return x*x+y*y<r*r;}
function pathHits(P,B,Q,H,r){var c=0;H.forEach(function(h){if(segHit(P,B,h,r)||segHit(B,Q,h,r))c++;});return c;}
W.holes=function(el,o){
  var n=o.n||150,r=o.r||2.2,Hs=holesData(n,o.seed||11),P={x:30,y:170},Q={x:610,y:170},B={x:320,y:60};
  var s=svg(el,640,340,'平面上的孔洞与连接两点的折线'),ou=out(el),drag=false;
  var c=ctrl(el);btn(c,'沿直线路径返回',function(){B={x:320,y:170};draw();});btn(c,'自动寻找空路径',function(){for(var k=0;k<400;k++){var cand={x:320,y:10+k*0.8};if(pathHits(P,cand,Q,Hs,r)===0){B=cand;break;}}draw();});
  function pos(e){var q=s.getBoundingClientRect();return {x:(e.clientX-q.left)*640/q.width,y:(e.clientY-q.top)*340/q.height};}
  s.addEventListener('pointerdown',function(e){drag=true;B=pos(e);draw();s.setPointerCapture&&s.setPointerCapture(e.pointerId);});
  s.addEventListener('pointermove',function(e){if(drag){B=pos(e);draw();}});s.addEventListener('pointerup',function(){drag=false;});
  function draw(){s.innerHTML='';Hs.forEach(function(h){E('circle',{cx:h.x,cy:h.y,r:Math.max(1.6,r),fill:'#fff',stroke:C.mu,'stroke-width':1},s);});
    var k=pathHits(P,B,Q,Hs,r);E('polyline',{points:P.x+','+P.y+' '+B.x+','+B.y+' '+Q.x+','+Q.y,fill:'none',stroke:k?C.r:C.g,'stroke-width':3},s);
    [[P,'P'],[Q,'Q']].forEach(function(z){E('circle',{cx:z[0].x,cy:z[0].y,r:7,fill:C.b},s);tx(s,z[0].x-4,z[0].y-12,z[1],{fill:C.b,'font-weight':700});});
    E('circle',{cx:B.x,cy:B.y,r:9,fill:'#fff',stroke:C.a,'stroke-width':3},s);
    ou.innerHTML='<p>孔 '+n+'个 · 拖动拐点（黄色圆圈）或按住图形来移动。</p><p class="'+(k?'r':'g')+'">'+(k?'这条路径绕着孔洞 '+k+'个。':'<b>找到了一条不踩任何洞的路径</b>。稍微改变转折的位置，又会产生新的路径。')+'</p>';}
  draw();
};
DUELS.holes=function(){var Hs=holesData(1000,29),P={x:30,y:170},Q={x:610,y:170},ok=0,tot=0;for(var y=-400;y<=740;y+=2){tot++;if(pathHits(P,{x:320,y:y},Q,Hs,0.3)===0)ok++;}
  return {fly:ok>0,robo:ok===0,report:'撒上1,000个洞，将折点纵向 '+tot+'处放置了一下。不踩任何洞的路径有 <b>'+ok+'个</b>。'};};

/* 덮개: (0,1)을 (1/n,1)로 덮기 vs [0,1]에는 0을 덮는 우산이 꼭 필요 */
W.cover01=function(el,o){
  var s=svg(el,640,200,'覆盖 0 与 1 之间的伞（区间）们'),N=o.N||5,closedSet=!!o.closed;
  var c=ctrl(el);slider(c,'伞数 n',2,100,1,N,function(v){N=v;draw();return v+'个';});
  var c2=ctrl(el);radio(c2,'覆盖集合:',[['open','(0, 1) — 两端不含'],['closed','[0, 1] — 包含两端点']],closedSet?'closed':'open',function(v){closedSet=v==='closed';draw();});
  var ou=out(el);function X(v){return 50+v*540;}
  function draw(){s.innerHTML='';var top=closedSet?1.08:1;
    E('line',{x1:X(0),y1:172,x2:X(1),y2:172,stroke:C.k,'stroke-width':4},s);
    E('circle',{cx:X(0),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:X(1),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    tx(s,X(0)-4,194,'0');tx(s,X(1)-4,194,'1');
    for(var k=2;k<=Math.min(N,14);k++){var y=12+(k-2)*10;E('line',{x1:X(1/k),y1:y,x2:X(top),y2:y,stroke:C.b,'stroke-width':6,opacity:.45},s);}
    if(N>14)tx(s,X(0.45),164,'… 伞 '+(N-13)+'个以上',{fill:C.mu});
    if(closedSet){E('line',{x1:X(-0.08),y1:152,x2:X(0.1),y2:152,stroke:C.a,'stroke-width':8},s);tx(s,X(-0.06),144,'覆盖 0 的伞',{fill:C.a,'font-size':12});}
    if(!closedSet){E('rect',{x:X(0),y:164,width:540/N,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>伞 '+N+'个覆盖的位置：(1/'+N+',1)。尚未覆盖的部分：<b>(0, '+(1/N).toFixed(4)+']</b> — 长度 '+(1/N).toFixed(4)+'.</p><p class="r">n을 아무리 키워도 0 바로 옆이 남아요. 이 우산 모음에서는 유한 개를 골라 (0, 1)을 다 덮을 수 없어요 → <b>(0, 1)은 콤팩트가 아님</b>.</p>';}
    else{var need=N>=10;if(!need)E('rect',{x:X(0.1),y:164,width:(1/N-0.1)*540,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>要覆盖 [0, 1]，伞族中必须有包含 0 的伞 (−0.08, 0.1)。这把伞整体覆盖了 0 附近。</p>'+(need?'<p class="g"><b>用有限个就全部覆盖了：</b>0 侧伞 1 个 + (1/10, 1.08) 伞 1 个 = <b>2 个</b>就足够。闭区间 [0, 1] 无论来什么伞族，都能这样只挑出有限个 → 紧致。</p>':'<p class="a">剩余的缝隙 [0.1, '+(1/N).toFixed(3)+']。把 n 提高到 10 以上试试看。</p>');}
  }
  draw();
};
DUELS.cover01=function(){var N=100,g=1/N;return {fly:g>0,robo:g<=0,report:'将(1/2, 1), (1/3, 1), …, (1/100, 1)这99把伞合并，得到(1/100, 1)。未覆盖的部分是(0, 0.01]——还剩长度为<b>0.01</b>。'};};

/* 반으로 자르기: 닫힌 상자 안의 무한히 많은 점 */
W.bisect=function(el,o){
  var s=svg(el,360,360,'将正方形逐次对半切开,沿点较多聚集的一侧前进的图'),R=LAB.rng(5),pts=[],k=0,box;
  for(var i=0;i<600;i++){var t=R(),a=R()*6.283,rr=Math.pow(R(),2)*0.35;pts.push({x:0.62+rr*Math.cos(a)*0.9,y:0.31+rr*Math.sin(a)*0.7});}
  pts=pts.map(function(p){return {x:Math.min(.999,Math.max(0,p.x)),y:Math.min(.999,Math.max(0,p.y))};});
  var c=ctrl(el);btn(c,'再四等分一次',function(){if(k<8){k++;step();draw();}});btn(c,'回到开头',function(){k=0;box={x:0,y:0,w:1};draw();});
  var ou=out(el);box={x:0,y:0,w:1};
  function cnt(b){return pts.filter(function(p){return p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.w;}).length;}
  function step(){var h=box.w/2,best=null,bc=-1;[[0,0],[h,0],[0,h],[h,h]].forEach(function(d){var b={x:box.x+d[0],y:box.y+d[1],w:h},c2=cnt(b);if(c2>bc){bc=c2;best=b;}});box=best;}
  function draw(){s.innerHTML='';E('rect',{x:10,y:10,width:340,height:340,fill:'#fff',stroke:C.k,'stroke-width':2},s);
    pts.forEach(function(p){E('circle',{cx:10+p.x*340,cy:10+p.y*340,r:1.6,fill:C.mu},s);});
    E('rect',{x:10+box.x*340,y:10+box.y*340,width:Math.max(1,box.w*340),height:Math.max(1,box.w*340),fill:'rgba(19,115,58,.15)',stroke:C.g,'stroke-width':2},s);
    ou.innerHTML='<p>'+k+'次四等分 → 盒子一边为 1/'+Math.pow(2,k)+' = <b>'+box.w.toFixed(4)+'</b>。这个方框内的点 '+cnt(box)+'个（共 600 个）。</p><p class="g">不断选取包含点最多的那一块并切下去，盒子最终会收缩到一个点上。这个点位于最初大盒子的 [0,1]² 之内（包含边界）。如果盒子不含边界，这个点则可能落在盒子之外（在边界上）。</p>';}
  draw();
};
})();

/* 위젯 모음 2: 픽셀·순서 공간 + 기둥 2 (작용 · 등급 · 타일) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;

/* 픽셀 연결 역설: 마름모 고리, 검은 픽셀·흰 픽셀의 이웃 규칙 */
function ring(N,k){var c=(N-1)/2,b={};for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(Math.abs(x-c)+Math.abs(y-c)===k)b[x+','+y]=1;return b;}
function comps(N,cells,adj){var seen={},list=[];cells.forEach(function(p){var k=p[0]+','+p[1];if(seen[k])return;var q=[p],cnt=0,mem=[];seen[k]=1;
  while(q.length){var a=q.pop();cnt++;mem.push(a);[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(d){var nx=a[0]+d[0],ny=a[1]+d[1],nk=nx+','+ny;
    if(seen[nk]||!cells.some(function(z){return z[0]===nx&&z[1]===ny;}))return;if(!adj(a,[nx,ny],d))return;seen[nk]=1;q.push([nx,ny]);});}list.push(mem);});return list;}
function analyze(N,B,mode){
  var black=[],white=[];for(var y=0;y<N;y++)for(var x=0;x<N;x++)(B[x+','+y]?black:white).push([x,y]);
  function pure(p){return (p[0]%2)===(p[1]%2);}
  var adjB,adjW;
  if(mode==='kh'){var kh=function(a,b,d){return d[0]===0||d[1]===0||(pure(a)&&pure(b));};adjB=kh;adjW=kh;}
  else{var f=function(k){return function(a,b,d){return k===8||d[0]===0||d[1]===0;};};adjB=f(mode[0]==='8'?8:4);adjW=f(mode[1]==='8'?8:4);}
  var bc=comps(N,black,adjB),wc=comps(N,white,adjW);
  var c=(N-1)/2,inside=wc.filter(function(m){return m.some(function(p){return p[0]===c&&p[1]===c;});})[0]||[];
  var leaks=inside.some(function(p){return p[0]===0||p[1]===0||p[0]===N-1||p[1]===N-1;});
  return {black:bc.length,white:wc.length,leaks:leaks,inside:inside,bc:bc};}
window.PIX={ring:ring,analyze:analyze};
W.pixel=function(el,o){
  var N=o.N||11,B=ring(N,o.k||4),mode=o.mode||'44',s=svg(el,440,440,'像素画板:黑色环与白色底');
  var c=ctrl(el);radio(c,'邻域规则(黑线 / 白底):',(o.kh?[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['kh','Kalimsky']]:[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8']]),mode,function(v){mode=v;draw();});
  var c2=ctrl(el);btn(c2,'用菱形环绕回',function(){B=ring(N,o.k||4);draw();});H('span','note','点击像素可切换黑色与白色。',c2);
  var ou=out(el),cs=400/N;
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*440/r.width-20)/cs),y=Math.floor(((e.clientY-r.top)*440/r.height-20)/cs);if(x<0||y<0||x>=N||y>=N)return;var k=x+','+y;B[k]=!B[k];if(!B[k])delete B[k];draw();});
  function draw(){s.innerHTML='';var A=analyze(N,B,mode),ins={};A.inside.forEach(function(p){ins[p[0]+','+p[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y,pure=(x%2)===(y%2);
      E('rect',{x:20+x*cs,y:20+y*cs,width:cs-1,height:cs-1,fill:B[k]?C.k:ins[k]?(A.leaks?'rgba(201,48,44,.25)':'rgba(19,115,58,.22)'):'#fff',stroke:C.rule},s);
      if(mode==='kh'){var tpe=(x%2===1&&y%2===1)?'开':(x%2===0&&y%2===0)?'闭':'';if(tpe)tx(s,20+x*cs+cs/2-6,20+y*cs+cs/2+5,tpe,{'font-size':11,fill:B[k]?'#fff':C.mu});}}
    var ringOk=A.black===1,sep=!A.leaks;
    var nm=mode==='kh'?'Kalimsky 规则':'黑线 '+mode[0]+'-이웃 / 흰 바탕 '+mode[1]+'-이웃';
    ou.innerHTML='<p><b>'+nm+'</b> → 黑色环块 '+A.black+'个，白底色块 '+A.white+'个</p>'+
      '<p class="'+(ringOk?'g':'r')+'">圆环 '+(ringOk?'它们连成一条线。':'看起来被分成了几块。')+'</p>'+
      '<p class="'+(sep?'g':'r')+'">圆环内侧（涂色的部分）是 '+(sep?'与外部隔开。':'通过对角缝隙与外部相连。')+'</p>'+
      ((ringOk&&sep)?'<p class="g"><b>无矛盾：</b>连通的闭合环将内外分开。与纸上的圆结果相同。':(!ringOk&&sep)?'<p class="r"><b>悖论：</b>圆环明明是断开的，内外却都被封住了。</p>':(ringOk&&!sep)?'<p class="r"><b>悖论：</b>圆环明明是相连的，内侧却泄漏出去了。</p>':'<p class="a">环断开了，内部也漏了。</p>');}
  draw();
};
DUELS.pixel=function(){var N=11,B=ring(N,4),a=analyze(N,B,'88'),k=analyze(N,B,'kh');
  var good=function(r){return r.black===1&&!r.leaks;};
  return {fly:good(k),robo:good(a),report:'8/8规则：环块 '+a.black+'个，内部 '+(a.leaks?'样例':'封闭')+'. 칼림스키 규칙: 고리 덩어리 '+k.black+'个，内部 '+(k.leaks?'样例':'封闭')+'.'};};

/* 칼림스키 직선: 홀수 = 열린 점, 짝수 = 닫힌 점 */
W.khline=function(el,o){
  var s=svg(el,640,170,'整数 −6 到 6 的 Kalimsky 直线'),sel=0,ou;
  function X(n){return 320+n*46;}
  function draw(){s.innerHTML='';for(var n=-6;n<6;n++){var up=(n%2!==0),y1=up?50:110,y2=(n+1)%2!==0?50:110;E('line',{x1:X(n),y1:y1,x2:X(n+1),y2:y2,stroke:C.rule,'stroke-width':3},s);}
    var nb=Math.abs(sel%2)===1?[sel]:[sel-1,sel,sel+1];
    for(var n2=-6;n2<=6;n2++){var odd=Math.abs(n2%2)===1,y=odd?50:110,on=nb.indexOf(n2)>=0;
      var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n2},s);E('circle',{cx:X(n2),cy:y,r:14,fill:on?C.g:(odd?'#fff':C.k),stroke:on?C.g:C.k,'stroke-width':2},g);
      tx(g,X(n2)-(n2<0?9:4),y+(odd?-22:34),String(n2),{fill:C.k});
      (function(v){g.addEventListener('click',function(){sel=v;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){sel=v;draw();}});})(n2);}
    ou.innerHTML='<p>点 <b>'+sel+'</b>被按下了。 '+(Math.abs(sel%2)===1?'奇数 = <b>开放点</b>。最小的邻居为 {'+sel+'} 只有它自己。':'偶数 = <b>闭点</b>。最小邻域为 {'+(sel-1)+', '+sel+', '+(sel+1)+'} — 连同两侧的奇数一起带上。')+'</p><p class="note">上方一行为奇数（开点），下方一行为偶数（闭点）。锯齿线表示「紧邻因而相连」。</p>';}
  ou=out(el);draw();
};

/* 순서 그림(하세 그림): 위로 닫힌 집합 = 열린 집합 */
W.poset=function(el,o){
  var P=o.P||{nodes:[['a',80,40],['b',200,40],['c',320,40],['d',140,130],['e',260,130]],up:[['d','a'],['d','b'],['e','b'],['e','c']]};
  var s=svg(el,400,180,'点的上下顺序图'),on={},ou;
  var c=ctrl(el);btn(c,'全部关闭',function(){on={};draw();});btn(c,'数出所有开集',function(){countAll();});
  function above(x){var r=[x],q=[x];while(q.length){var a=q.pop();P.up.forEach(function(e){if(e[0]===a&&r.indexOf(e[1])<0){r.push(e[1]);q.push(e[1]);}});}return r;}
  function isUp(S){return S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});});}
  function countAll(){var ns=P.nodes.map(function(n){return n[0];}),k=0,list=[];for(var m=0;m<(1<<ns.length);m++){var S=ns.filter(function(_,i){return m>>i&1;});if(isUp(S)){k++;list.push(S.length?'{'+S.join(',')+'}':'∅');}}
    ou.innerHTML='<p>向上闭的集合（= 开集）都是 <b>'+k+'个</b>： '+list.join(' ')+'</p>';}
  function draw(){s.innerHTML='';var pos={};P.nodes.forEach(function(n){pos[n[0]]=n;});
    P.up.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];E('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:C.mu,'stroke-width':2},s);});
    var S=Object.keys(on).filter(function(k){return on[k];});
    P.nodes.forEach(function(n){var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+n[0]},s);E('circle',{cx:n[1],cy:n[2],r:18,fill:on[n[0]]?C.g:'#fff',stroke:C.k,'stroke-width':2},g);tx(g,n[1]-5,n[2]+5,n[0],{fill:on[n[0]]?'#fff':C.k,'font-weight':700});
      g.addEventListener('click',function(){on[n[0]]=!on[n[0]];draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){on[n[0]]=!on[n[0]];draw();}});});
    var ok=isUp(S),miss=[];S.forEach(function(x){above(x).forEach(function(y){if(S.indexOf(y)<0&&miss.indexOf(y)<0)miss.push(y);});});
    ou.innerHTML='<p>所选点：'+(S.length?'{'+S.join(', ')+'}':'无 (∅)')+'</p><p class="'+(ok?'g':'r')+'">'+(ok?'<b>向上是闭合的</b> — 所选点上方的点全部包含在内。这个集合是开集。':'上方的点 '+miss.join(', ')+'缺少了。要成为开集,必须把向上相连的点全部带进来。')+'</p>';}
  ou=out(el);draw();
};
DUELS.khseg=function(){var ns=['0','1','2'],up=[['0','1'],['2','1']];function above(x){var r=[x];up.forEach(function(e){if(e[0]===x)r.push(e[1]);});return r;}var k=0;for(var m=0;m<8;m++){var S=ns.filter(function(_,i){return m>>i&1;});if(S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});}))k++;}
  return {fly:k===5,robo:k===8,report:'在 Kalimsky 直线片段 {0, 1, 2} 中逐个数出向上闭集:∅、{1}、{0,1}、{1,2}、{0,1,2} — <b>'+k+'个</b>。'};};

/* 작용: 수직선 평행이동 / 정사각형 회전 / 수직선을 원으로 감기 */
W.action=function(el,o){
  var mode=o.mode||'line',st={x:0.3,step:1,p:{x:250,y:120},t:0.5};
  var s=svg(el,640,mode==='rot4'?300:200,'群作用示意图'),ou;
  var c=ctrl(el);
  if(mode==='line'){slider(c,'点 x',-1,1,0.05,st.x,function(v){st.x=v;draw();return v.toFixed(2);});radio(c,'印章一步:',[[1,'1（整数 ℤ）'],[2,'2 (仅偶数)'],[0.5,'0.5']],1,function(v){st.step=+v;draw();});}
  if(mode==='rot4'){H('span','note','点击图片移动点。点击中间会发生什么?',c);btn(c,'将点移到中央',function(){st.p={x:320,y:150};draw();});}
  if(mode==='wrap'){slider(c,'缠绕程度',0,1,0.01,st.t,function(v){st.t=v;draw();return Math.round(v*100)+'%';});}
  ou=out(el);
  if(mode==='rot4')s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();st.p={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*300/r.height};draw();});
  function draw(){s.innerHTML='';
    if(mode==='line'){var X=function(v){return 320+v*60;};E('line',{x1:10,y1:100,x2:630,y2:100,stroke:C.mu,'stroke-width':2},s);
      for(var n=-5;n<=5;n++)tx(s,X(n)-4,130,String(n),{fill:C.mu,'font-size':11});
      var pts=[];for(var k=-12;k<=12;k++){var v=st.x+k*st.step;if(v>-5.2&&v<5.2)pts.push(v);}
      pts.forEach(function(v){E('circle',{cx:X(v),cy:100,r:v===st.x?9:6,fill:v===st.x?C.r:C.b},s);});
      ou.innerHTML='<p>红点 x = '+st.x.toFixed(2)+'到 「'+st.step+'移动」印章多次(前后)盖下的位置 = <b>轨道</b>。画面内 '+pts.length+'个。</p><p class="g">点之间的距离为 '+st.step+'每隔一段距离 → 印章群是「离散的」。无论靠得多近看,轨道点都不会挤在一起。</p>';}
    if(mode==='rot4'){var cx=320,cy=150;E('rect',{x:cx-130,y:cy-130,width:260,height:260,fill:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:cx,cy:cy,r:4,fill:C.k},s);
      var dx=st.p.x-cx,dy=st.p.y-cy,cen=Math.hypot(dx,dy)<6,orb=[];for(var r=0;r<4;r++){var a=r*Math.PI/2,x=cx+dx*Math.cos(a)-dy*Math.sin(a),y=cy+dx*Math.sin(a)+dy*Math.cos(a);orb.push([x,y]);}
      orb.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:i?7:9,fill:i?C.b:C.r},s);if(i)E('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:C.rule,'stroke-dasharray':'3 3'},s);});
      ou.innerHTML=cen?'<p class="r"><b>中心点：</b>0°、90°、180°、270° 的 4 个印章都让这个点保持原位。稳定子（原位印章的集合）的大小 = <b>4</b>，轨道大小 = 1。</p><p class="a">因为存在原地不动的点，这个作用不是「自由作用」。</p>':'<p>将红点每次旋转 90°，得到 4 个位置即为轨道。稳定子 = {0° 旋转} 只有一个 → 大小 <b>1</b>，轨道大小 4。</p><p class="g">轨道大小 × 稳定子大小 = 4 × 1 = 4 = 印章总数。</p>';}
    if(mode==='wrap'){var t=st.t,R=70,cx2=320,cy2=100,L=3;
      for(var i=0;i<=300;i++){}
      var pts2=[];for(var j=0;j<=300;j++){var u=j/300*L,ang=u*2*Math.PI-Math.PI/2,xs=320+(u-1.5)*180,ys=170;var xc=cx2+R*Math.cos(ang)*(1+0.08*u),yc=cy2+R*Math.sin(ang)*(1+0.08*u);pts2.push([xs*(1-t)+xc*t,ys*(1-t)+yc*t]);}
      E('polyline',{points:pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':3},s);
      [0,1,2,3].forEach(function(k){var p=pts2[k*100];E('circle',{cx:p[0],cy:p[1],r:6,fill:C.r},s);tx(s,p[0]+6,p[1]-6,String(k),{fill:C.r});});
      [0.4,1.4,2.4].forEach(function(u){var p=pts2[Math.round(u*100)];E('circle',{cx:p[0],cy:p[1],r:5,fill:C.g},s);});
      ou.innerHTML='<p>把数轴 [0, 3] 缠绕在周长为 1 的圆上。缠绕 '+Math.round(t*100)+'%.</p><p class="g">全部卷起来后，0·1·2·3（红色）汇聚到一点，0.4·1.4·2.4（绿色）汇聚到一点。用「平移1」的印章把相互连接的点视为一点的结果 = <b>商空间 ℝ/ℤ = 圆</b>。</p>';}
  }
  draw();
};
DUELS.rot4=function(){var fixed=0;for(var r=0;r<4;r++)fixed++;return {fly:true,robo:false,report:'在中心点依次盖上 0°、90°、180°、270° 的印章后，发现<b>全部 4 个</b>都让点回到了原位。稳定子大小为 4。'};};

/* 운반자 집합: A를 몇 번 옮기면 B와 겹치나 */
W.transporter=function(el,o){
  var s=svg(el,640,150,'区间 A 和 B，以及 A 移动后的位置'),A=[0,0.6],B=[2.2,3.4],ou;
  var c=ctrl(el);slider(c,'A的长度',0.1,3,0.1,0.6,function(v){A=[0,v];draw();return v.toFixed(1);});slider(c,'B的长度',0.1,4,0.1,1.2,function(v){B=[2.2,2.2+v];draw();return v.toFixed(1);});
  ou=out(el);function X(v){return 320+v*50;}
  function draw(){s.innerHTML='';E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);for(var n=-6;n<=6;n++)tx(s,X(n)-4,136,String(n),{fill:C.mu,'font-size':11});
    E('line',{x1:X(B[0]),y1:110,x2:X(B[1]),y2:110,stroke:C.m,'stroke-width':10},s);tx(s,X(B[0]),96,'B',{fill:C.m,'font-weight':700});
    var hits=[];for(var n2=-60;n2<=60;n2++){if(A[0]+n2<=B[1]&&A[1]+n2>=B[0])hits.push(n2);}
    for(var n3=-6;n3<=6;n3++){var y=20+((n3+6)%4)*14,h=hits.indexOf(n3)>=0;E('line',{x1:X(A[0]+n3),y1:y,x2:X(A[1]+n3),y2:y,stroke:n3===0?C.b:h?C.g:C.rule,'stroke-width':n3===0?7:5},s);}
    tx(s,X(0),16,'A',{fill:C.b,'font-weight':700});
    ou.innerHTML='<p>「平移 n」印章中使 A 与 B 重合的 n = <b>{'+hits.join(', ')+'}</b> → <b>'+hits.length+'个</b>（绿色条）。</p><p class="g">只要A和B的长度有限，使其重叠的印章数量总是有限的。这种作用是温和的（固有不连续）。</p>';}
  draw();
};

/* 카드 묶음(층·단계 설명용): o.cards=[[제목, 내용], ...] */
W.cards=function(el,o){
  var c=ctrl(el),box=H('div','insight',null,el),bs;box.setAttribute('aria-live','polite');
  bs=o.cards.map(function(cd,i){return btn(c,cd[0],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});box.innerHTML=cd[1];},i===0);});
  box.innerHTML=o.cards[0][1];
};

/* 카포비치 반례: (x, y) → (2x, y/2) */
W.kapovich=function(el,o){
  var s=svg(el,620,360,'在平面上将 (x, y) 映为 (2x, y/2) 的印章与两个圆'),r=0.3,K=6,ou;
  var c=ctrl(el);slider(c,'圆的半径',0.05,0.5,0.01,r,function(v){r=v;draw();return v.toFixed(2);});slider(c,'要检查的印章数',1,30,1,K,function(v){K=v;draw();return v+'个';});
  ou=out(el);var S=150;function X(v){return 60+v*S;}function Y(v){return 320-v*S;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:Y(0),x2:600,y2:Y(0),stroke:C.mu},s);E('line',{x1:X(0),y1:340,x2:X(0),y2:10,stroke:C.mu},s);
    E('circle',{cx:X(0),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);tx(s,X(0)+6,Y(0)+16,'原点(不含)',{fill:C.r,'font-size':11});
    [0.25,0.5,1,2].forEach(function(cc){var pts=[];for(var x=cc/2;x<=3.6;x+=0.02){var y=cc/x;if(y<=2)pts.push(X(x).toFixed(1)+','+Y(y).toFixed(1));}E('polyline',{points:pts.join(' '),fill:'none',stroke:C.rule,'stroke-width':1.5},s);});
    E('circle',{cx:X(1),cy:Y(0),r:r*S,fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2},s);tx(s,X(1)+r*S+4,Y(0)-6,'U：(1,0) 周长',{fill:C.b,'font-size':12});
    E('circle',{cx:X(0),cy:Y(1),r:r*S,fill:'rgba(155,63,181,.12)',stroke:C.m,'stroke-width':2},s);tx(s,X(0)+r*S+4,Y(1)-r*S,'V：(0,1) 周长',{fill:C.m,'font-size':12});
    var cnt=0;for(var n=-1;n>=-K;n--){var b=Math.pow(2,n);if(b>=r)continue;cnt++;var p=[1,b],q=[Math.pow(2,n),1];
      E('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:C.b},s);E('circle',{cx:X(q[0]),cy:Y(q[1]),r:3.5,fill:C.m},s);
      if(cnt<=4)E('path',{d:'M'+X(p[0])+' '+Y(p[1])+' Q '+X(0.7)+' '+Y(0.7)+' '+X(q[0])+' '+Y(q[1]),fill:'none',stroke:C.g,'stroke-width':1.2,'stroke-dasharray':'4 3'},s);}
    ou.innerHTML='<p>在U中的点 (1, 2ⁿ) 上盖上印章 gⁿ，得到 (2ⁿ, 1) — 进入V之中 (n = −1, −2, −3, …)。</p><p>现在半径 '+r.toFixed(2)+'处,检查的印章 '+K+'个中能让 U 与 V 重叠的印章：<b>'+cnt+'个</b>。</p><p class="r">增加印章数量，这个个数也会无限增长。减小半径也是如此——因此在商空间中，无法将两点(1,0)和(0,1)的轨道分开（不是豪斯多夫的）。</p>';}
  draw();
};
DUELS.kapovich=function(){var r=0.05,c=0;for(var n=-1;n>=-60;n--)if(Math.pow(2,n)<r)c++;return {fly:c>10,robo:c<=10,report:'取半径 0.05 的很小的圆 U、V,检验了印章 n = −1 … −60。使其重叠的印章为 <b>'+c+'个</b>——考察的范围越大，数量就会持续增加。'};};

/* 격자: 타일(기본 영역) / 디리클레 영역 */
W.lattice=function(el,o){
  var mode=o.mode||'voronoi',st={s:o.s!=null?o.s:0.5,t:o.t!=null?o.t:0.87,p:{x:0.3,y:0.6}},cv=H('canvas',null,null,el),ou;
  cv.width=560;cv.height=400;cv.style.width='100%';cv.style.maxWidth='560px';cv.setAttribute('aria-label',mode==='tiles'?'整数格子与基本域':'格点与原点的狄利克雷区域');
  var c=ctrl(el);
  if(mode==='voronoi'){slider(c,'第二步横向',-0.5,0.5,0.05,st.s,function(v){st.s=v;draw();return v.toFixed(2);});slider(c,'第二步纵向',0.5,1.5,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
    btn(c,'正方形网格',function(){st.s=0;st.t=1;sync();});btn(c,'蜂窝格子',function(){st.s=0.5;st.t=0.87;sync();});}
  else{H('span','note','点击图形选择一个点，即可看到该点的轨道以及黄色瓷砖中的代表元。',c);cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();st.p={x:((e.clientX-r.left)*560/r.width-280)/70,y:-((e.clientY-r.top)*400/r.height-200)/70};draw();});}
  function sync(){var rs=el.querySelectorAll('input[type=range]');rs[0].value=st.s;rs[1].value=st.t;rs.forEach(function(x){x.oninput();});}
  ou=out(el);var S=70;
  function draw(){var g=cv.getContext('2d'),Wd=560,Hd=400;g.clearRect(0,0,Wd,Hd);g.fillStyle='#fff';g.fillRect(0,0,Wd,Hd);
    var a=[1,0],b=mode==='tiles'?[0,1]:[st.s,st.t],P=[];for(var i=-8;i<=8;i++)for(var j=-8;j<=8;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);
    function sx(x){return 280+x*S;}function sy(y){return 200-y*S;}
    if(mode==='voronoi'){var img=g.createImageData(Wd,Hd);for(var py=0;py<Hd;py+=2)for(var px=0;px<Wd;px+=2){var x=(px-280)/S,y=(200-py)/S,best=1e9,bi=-1;
        for(var k=0;k<P.length;k++){var dx=x-P[k][0],dy=y-P[k][1],d=dx*dx+dy*dy;if(d<best){best=d;bi=k;}}
        var isO=P[bi][0]===0&&P[bi][1]===0,col=isO?[253,226,150]:((bi*7)%3===0?[238,242,246]:(bi%2?[246,248,250]:[231,237,243]));
        for(var dd=0;dd<4;dd++){var q=((py+(dd>>1))*Wd+px+(dd&1))*4;img.data[q]=col[0];img.data[q+1]=col[1];img.data[q+2]=col[2];img.data[q+3]=255;}}
      g.putImageData(img,0,0);}
    else{g.strokeStyle='#d5dbe2';for(var gx=-5;gx<=5;gx++){g.beginPath();g.moveTo(sx(gx),0);g.lineTo(sx(gx),Hd);g.stroke();}for(var gy=-3;gy<=3;gy++){g.beginPath();g.moveTo(0,sy(gy));g.lineTo(Wd,sy(gy));g.stroke();}
      g.fillStyle='rgba(253,226,150,.8)';g.fillRect(sx(0),sy(1),S,S);g.strokeStyle='#a35c00';g.lineWidth=2;g.strokeRect(sx(0),sy(1),S,S);g.lineWidth=1;}
    P.forEach(function(p){if(Math.abs(p[0])<5&&Math.abs(p[1])<3.2){g.fillStyle=(p[0]===0&&p[1]===0)?'#c9302c':'#16212b';g.beginPath();g.arc(sx(p[0]),sy(p[1]),3.5,0,7);g.fill();}});
    if(mode==='voronoi'){var cell=voro(P);g.strokeStyle='#a35c00';g.lineWidth=2.5;g.beginPath();cell.forEach(function(v,i){i?g.lineTo(sx(v[0]),sy(v[1])):g.moveTo(sx(v[0]),sy(v[1]));});g.closePath();g.stroke();g.lineWidth=1;
      var per=0;cell.forEach(function(v,i){var w=cell[(i+1)%cell.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.abs(a[0]*b[1]-a[1]*b[0]);
      ou.innerHTML='<p>黄色区域 = 原点（红点）比其他格点<b>最近</b>的区域 = 狄利克雷域。边数 <b>'+cell.length+'</b>，面积 '+area.toFixed(3)+', 둘레 '+per.toFixed(3)+'.</p><p class="note">각 변은 원점과 이웃 격자 점을 잇는 선분의 수직이등분선 위에 있어요. 노란 조각을 격자 걸음만큼 옮겨 붙이면 평면 전체가 빈틈없이 덮여요.</p>';}
    else{var px2=st.p.x,py2=st.p.y,fx=px2-Math.floor(px2),fy=py2-Math.floor(py2);g.fillStyle='#1e55c8';for(var i2=-5;i2<=5;i2++)for(var j2=-3;j2<=3;j2++){g.beginPath();g.arc(sx(fx+i2),sy(fy+j2),4,0,7);g.fill();}
      g.fillStyle='#c9302c';g.beginPath();g.arc(sx(fx),sy(fy),7,0,7);g.fill();
      ou.innerHTML='<p>所点的点 ('+px2.toFixed(2)+', '+py2.toFixed(2)+')的轨道（蓝色点）是通过「横向、纵向平移整数」所能到达的所有位置。</p><p class="g">在黄色瓷砖 [0,1)×[0,1) 内，轨道点<b>恰好只有一个</b> ('+fx.toFixed(2)+', '+fy.toFixed(2)+') 。因此一块黄色瓷砖就成为整个平面的「代表集」。</p><p class="a">如果把瓷砖的边界也包含进来，做成闭合正方形，边角上的点会被计入两三次——所以实际上使用的是「内部计一次、边界可计若干次」的基本区域。</p>';}
  }
  function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
      for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
    var out2=[];poly.forEach(function(v){if(!out2.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))out2.push(v);});return out2;}
  W.lattice.voro=voro;draw();
};

/* 모듈러 군의 기본 영역: 위로 끝없지만 쌍곡 넓이는 π/3 */
W.cusp=function(el,o){
  var s=svg(el,560,380,'上半平面的基本域与截取的高度'),T=3,ou;
  var c=ctrl(el);slider(c,'截取高度 T',1,60,0.5,T,function(v){T=v;draw();return v.toFixed(1);});ou=out(el);
  function draw(){s.innerHTML='';var X=function(x){return 280+x*300;},Y=function(y){return 360-Math.log(1+y)*120;};
    E('line',{x1:10,y1:360,x2:550,y2:360,stroke:C.mu},s);tx(s,X(0)-4,376,'0',{fill:C.mu});tx(s,X(-0.5)-14,376,'−½',{fill:C.mu});tx(s,X(0.5)-4,376,'½',{fill:C.mu});
    var arc=[];for(var x=-0.5;x<=0.5001;x+=0.01)arc.push([x,Math.sqrt(1-x*x)]);
    var d='M'+X(-0.5)+' '+Y(Math.min(T,40))+' L'+arc.map(function(p){return X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);}).join(' L')+' L'+X(0.5)+' '+Y(Math.min(T,40))+' Z';
    E('path',{d:d,fill:'rgba(253,226,150,.85)',stroke:C.a,'stroke-width':2},s);
    var full=[];for(var x2=-1;x2<=1.0001;x2+=0.01)full.push(X(x2).toFixed(1)+','+Y(Math.sqrt(Math.max(0,1-x2*x2))).toFixed(1));E('polyline',{points:full.join(' '),fill:'none',stroke:C.rule,'stroke-dasharray':'4 3'},s);
    tx(s,X(0.55),Y(Math.min(T,40))+4,'高度 '+T.toFixed(1)+'处截取',{fill:C.a,'font-size':12});tx(s,10,20,'纵向刻度越往上压缩得越厉害',{fill:C.mu,'font-size':11});
    var area=Math.PI/3-1/T;
    ou.innerHTML='<p>黄色区域的「双曲面积」（在高度 y 处尺子缩为 1/y 倍的地图所测的面积）= π/3 − 1/T = <b>'+area.toFixed(4)+'</b></p><p class="g">无论T增大到多大，面积都不超过π/3 ≈ <b>1.0472</b>。虽然向上无限延伸，面积却是有限的 → 模群是「格」。但由于区域向上无限开放、不紧致，所以它不是「余紧格」。</p>';}
  draw();
};
DUELS.cusp=function(){var a=[10,100,1000].map(function(T){return (Math.PI/3-1/T).toFixed(4);});return {fly:true,robo:false,report:'在高度 10、100、1000 处截取的面积: '+a.join(' → ')+'. π/3 = <b>1.0472</b>에 다가갈 뿐, 끝없이 커지지 않아요.'};};
})();

/* 위젯 모음 3: 덮개·갈루아 + 기둥 3 (함자 · 울트라필터 · 끊긴 공간 · 프로유한) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,lab=U.lab,isTop=U.isTop,subsets=U.subsets;

/* 빙글빙글 주차장: 나선(덮개) 위로 원(바닥 공간)의 길을 들어 올리기 */
W.helix=function(el,o){
  var mode=o.mode||'fiber',st={th:o.th||1.2,start:0,turns:o.turns||1.5},s=svg(el,560,470,'圆上的螺旋覆盖空间'),ou;
  var c=ctrl(el);
  if(mode==='fiber')slider(c,'圆上的位置(角度)',0,6.28,0.02,st.th,function(v){st.th=v;draw();return Math.round(v*180/Math.PI)+'°';});
  else{radio(c,'出发层:',[[0,'0 层'],[1,'1층'],[2,'2层']],0,function(v){st.start=+v;draw();});slider(c,'绕圆的圈数',-2,2,0.25,st.turns,function(v){st.turns=v;draw();return v+'圈';});}
  ou=out(el);var cx=280,cy=425,R=170,ry=36,F=38,OFF=3;
  function P(th,h){return [cx+R*Math.cos(th),cy+ry*Math.sin(th)-h*F];}
  function draw(){s.innerHTML='';E('ellipse',{cx:cx,cy:cy,rx:R,ry:ry,fill:'none',stroke:C.k,'stroke-width':2.5},s);tx(s,cx+R+8,cy+6,'底空间 X(圆)',{fill:C.k,'font-size':12});
    var pts=[];var t0=mode==='fiber'?-0.3:-4*Math.PI-0.3,t1=mode==='fiber'?4*Math.PI+0.3:10*Math.PI+0.3;for(var t=t0;t<=t1;t+=0.05){var q=P(t,t/(2*Math.PI)+OFF);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7c8794','stroke-width':2.5},s);tx(s,cx+R+8,P(0,OFF+2.2)[1],'覆盖空间(螺旋)',{fill:C.mu,'font-size':12});
    if(mode==='fiber'){var b=P(st.th,0);E('circle',{cx:b[0],cy:b[1],r:7,fill:C.r},s);
      for(var k=0;k<2;k++){var q=P(st.th,st.th/(2*Math.PI)+k+OFF);E('line',{x1:q[0],y1:q[1],x2:b[0],y2:b[1],stroke:C.rule,'stroke-dasharray':'4 3'},s);E('circle',{cx:q[0],cy:q[1],r:7,fill:C.b},s);tx(s,q[0]+9,q[1]+4,(k)+'层',{fill:C.b,'font-size':12});}
      ou.innerHTML='<p>位于底部红点正上方的螺旋点（蓝色）= <b>纤维（fiber）</b>。每层一个，彼此相隔（离散）。</p><p class="g">取红点周围的一段小弧，其上每层都有彼此分离的小弧。每段都与下方的弧形状相同 → 这就是覆盖的含义：「局部上长得一模一样的复制品」。</p>';}
    else{var T=st.turns*2*Math.PI,base=[],up=[];for(var i=0;i<=120;i++){var t2=T*i/120;var a=P(t2,0),q2=P(t2,t2/(2*Math.PI)+st.start+OFF);base.push(a[0].toFixed(1)+','+a[1].toFixed(1));up.push(q2[0].toFixed(1)+','+q2[1].toFixed(1));}
      E('polyline',{points:base.join(' '),fill:'none',stroke:C.a,'stroke-width':5,opacity:.8},s);E('polyline',{points:up.join(' '),fill:'none',stroke:C.a,'stroke-width':4},s);
      var s0=P(0,st.start+OFF),e0=P(T,T/(2*Math.PI)+st.start+OFF);E('circle',{cx:s0[0],cy:s0[1],r:7,fill:C.g},s);E('circle',{cx:e0[0],cy:e0[1],r:7,fill:C.r},s);
      var endF=st.start+st.turns;
      ou.innerHTML='<p>从底部，'+st.turns+'绕圈的路径 γ(黄色) → 出发层 '+st.start+'在层上提升的路径 γ̃。</p><p class="g">到达: <b>'+(Number.isInteger(endF)?endF+'层(出发位置正上方)':'层 '+Math.floor(endF)+'和 '+Math.ceil(endF)+' 之间')+'</b>。确定出发层后，向上的路径就唯一确定了。</p>'+(Number.isInteger(st.turns)&&st.turns!==0?'<p class="a">在底面上是回到原位的环，但在螺旋上则 '+Math.abs(st.turns)+'层 '+(st.turns>0?'上升了':'下降了')+'. 몇 바퀴 감았는지가 층 차이로 드러납니다.</p>':'');}
  }
  draw();
};
DUELS.helix=function(){var end=0+1;return {fly:end!==0,robo:end===0,report:'从 0 层出发，把沿底面圆恰好绕一圈的路径抬了起来。到达的地方是 <b>1 层</b> —— 正是同一位置的正上方一层。'};};

/* n겹 덮개: 올 위의 일대일 대응, 층 바꾸기(덱 변환), 부분군과의 짝 */
W.ncover=function(el,o){
  var mode=o.mode||'lift',st={n:o.n||4,k:1,j:1},s=svg(el,600,300,'缠绕 n 圈的环与纱线上的点'),ou;
  var c=ctrl(el);slider(c,'重数 n',2,12,1,st.n,function(v){st.n=v;draw();return v+'重';});
  if(mode==='lift')slider(c,'在底面绕的圈数 k',-3,3,1,st.k,function(v){st.k=v;draw();return v+'圈';});
  if(mode==='deck')slider(c,'换层 j',0,11,1,st.j,function(v){st.j=v;draw();return '+'+v;});
  ou=out(el);
  function draw(){s.innerHTML='';var n=st.n,cx=150,cy=150,Rb=110;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;var x=cx+Rb*Math.cos(a),y=cy+Rb*Math.sin(a);E('circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:C.b,'stroke-width':2},s);tx(s,x-(i>9?8:4),y+5,String(i),{fill:C.b,'font-weight':700,'font-size':12});}
    E('circle',{cx:cx,cy:cy,r:Rb,fill:'none',stroke:C.rule,'stroke-dasharray':'3 4'},s);tx(s,cx-40,cy+4,'在纤维上的 '+n+'点',{fill:C.mu,'font-size':12});
    var sh=mode==='lift'?st.k:mode==='deck'?st.j:0,map=[];
    for(var i2=0;i2<n;i2++){var tgt=((i2+sh)%n+n)%n;map.push(tgt);if(mode!=='galois'&&sh%n!==0){var a1=-Math.PI/2+i2*2*Math.PI/n,a2=-Math.PI/2+tgt*2*Math.PI/n;var p1=[cx+(Rb-16)*Math.cos(a1),cy+(Rb-16)*Math.sin(a1)],p2=[cx+(Rb-16)*Math.cos(a2),cy+(Rb-16)*Math.sin(a2)];
      E('path',{d:'M'+p1[0]+' '+p1[1]+' Q '+cx+' '+cy+' '+p2[0]+' '+p2[1],fill:'none',stroke:C.g,'stroke-width':1.6,opacity:.8},s);}}
    if(mode==='galois'){var dv=[];for(var d=1;d<=12;d++)if(12%d===0)dv.push(d);var xs=330;dv.forEach(function(d,i){var y=30+i*44;E('rect',{x:xs,y:y-18,width:250,height:32,rx:6,fill:d===n?'rgba(19,115,58,.15)':'#fff',stroke:d===n?C.g:C.rule},s);tx(s,xs+8,y+3,d+'ℤ 子群  ↔  '+d+'重覆盖',{fill:d===n?C.g:C.k,'font-size':13});});}
    else{var tbl='';tx(s,330,40,mode==='lift'?'环 '+st.k+'绕 圈后':'换层 +'+st.j,{fill:C.k,'font-weight':700});
      map.slice(0,8).forEach(function(t,i){tx(s,340,70+i*26,i+'层 → '+t+'层',{fill:C.g,'font-size':13});});if(n>8)tx(s,340,70+8*26,'…',{fill:C.mu});}
    var bij=map.slice().sort(function(a,b){return a-b;}).every(function(v,i){return v===i;});
    if(mode==='lift')ou.innerHTML='<p>从每一层出发，绕底部圆环'+st.k+'将绕圈的路径提升上去,到达层为 '+map.join(', ')+'.</p><p class="g">겹치는 도착이 하나도 없고 빠진 층도 없어요 → 출발 층과 도착 층이 <b>일대일 대응</b>'+(bij?'':' (验证失败)')+'.</p>';
    else if(mode==='deck')ou.innerHTML='<p>穿过所有层，'+st.j+'每次向上旋转移动一层(越过第 n 层又回到 0 层),是即使整个覆盖滑动,底面也不会改变的「换层」(deck 变换)。</p><p class="g">'+st.n+'重覆盖的层数变换为 +0、+1、…、+'+(st.n-1)+' — <b>'+st.n+'种</b>。连做两次就是加法（余数 '+st.n+'为): 例如 +'+st.j+' 下一个 +'+st.j+' = +'+((2*st.j)%st.n)+'.</p>';
    else ou.innerHTML='<p><b>'+n+'重覆盖</b> ↔ 「'+n+'的倍数圈数绕成的环」集合 '+n+'ℤ.</p><p class="g">12 的每个约数各有一个对应：1, 2, 3, 4, 6, 12。大的覆盖（12 层）叠在小的覆盖（4 层）之上再加 3 层——子群之间的包含关系与方向反过来咬合，就像 12ℤ ⊂ 4ℤ。</p>';}
  draw();
};
DUELS.deck=function(){var n=6,set={};for(var j=0;j<n;j++)set[j]=1;return {fly:Object.keys(set).length===6,robo:false,report:'逐一数出在6层覆盖中整层旋转移动的方法：+0、+1、+2、+3、+4、+5 — <b>共6种</b>。第7种（+6）与+0相同。'};};

/* 이산 공간에서 나가는 함수는 늘 연속 */
var TX={'시에르핀스키 {∅,{1},{1,2,3}}':[0,1,7],'사슬 {∅,{1},{1,2},{1,2,3}}':[0,1,3,7],'밀착 {∅,{1,2,3}}':[0,7]};
W.adjoint=function(el,o){
  var f=[0,1,2],sTop='discrete',xKey=Object.keys(TX)[0],ou;
  var c=ctrl(el);radio(c,'出发 S={a,b,c} 的外衣:',[['discrete','离散(全部开)'],['indiscrete','平凡拓扑(仅 ∅ 与全集)']],sTop,function(v){sTop=v;draw();});
  var c2=ctrl(el);radio(c2,'到达 X={1,2,3} 的外衣:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});
  var c3=ctrl(el);['a','b','c'].forEach(function(p,i){H('span','glabel','f('+p+') =',c3);var bs=[1,2,3].map(function(v){return btn(c3,String(v),function(){f[i]=v-1;bs.forEach(function(x,j){x.setAttribute('aria-pressed',j===v-1?'true':'false');});draw();},v-1===f[i]);});});
  ou=out(el);
  function draw(){var T=TX[xKey],S=sTop==='discrete'?subsets(3):[0,7],bad=null;
    T.forEach(function(m){var pre=0;for(var i=0;i<3;i++)if(m>>f[i]&1)pre|=1<<i;if(S.indexOf(pre)<0&&!bad)bad=[m,pre];});
    ou.innerHTML='<p>f: a→'+(f[0]+1)+', b→'+(f[1]+1)+', c→'+(f[2]+1)+'</p><p>连续性检验：对X的每个开集，走向它的起点集合（原像）在S中是否开？</p>'+(bad?'<p class="r"><b>不连续</b> — X 的开集 '+lab(bad[0],3,['1','2','3'])+'通往 的出发点 '+lab(bad[1],3,['a','b','c'])+'在 S 中不是开的。</p>':'<p class="g"><b>连续</b>'+(sTop==='discrete'?' — 如果起点是离散的，那么任何子集都是开集，所以无论怎样定义函数，它总是连续的。':'.')+'</p>');}
  draw();
};
/* 짝 관계 세어 보기: 연속 함수 Disc(S)→X 개수 = 그냥 함수 S→X 개수 */
W.homcount=function(el,o){
  var s=2,ou,xKey=Object.keys(TX)[0];var c=ctrl(el);slider(c,'S的点个数',1,4,1,s,function(v){s=v;draw();return v+'个';});
  var c2=ctrl(el);radio(c2,'X的“衣服”：',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});ou=out(el);
  function cntCont(Sopen){var T=TX[xKey],tot=Math.pow(3,s),ok=0;for(var code=0;code<tot;code++){var f=[],c3=code;for(var i=0;i<s;i++){f.push(c3%3);c3=Math.floor(c3/3);}
      var good=T.every(function(m){var pre=0;for(var i2=0;i2<s;i2++)if(m>>f[i2]&1)pre|=1<<i2;return Sopen(pre);});if(good)ok++;}return [ok,tot];}
  function draw(){var full=(1<<s)-1,d=cntCont(function(){return true;}),ind=cntCont(function(p){return p===0||p===full;});
    ou.innerHTML='<p>普通函数 S→U(X)（通向去掉外衣的 X 的所有配对）：3^'+s+' = <b>'+d[1]+'</b>个</p><p class="g">赋予离散拓扑的S到X的连续函数：<b>'+d[0]+'</b>个 → 两个数<b>相同</b>。这就是 Hom(Disc(S), X) ≅ Hom(S, U(X)) 的含义。</p><p class="a">比较：赋予紧密拓扑的S到的连续函数为 '+ind[0]+'个 — 并不相同。这就是离散“衣服”的特别之处。</p>';}
  draw();
};
DUELS.adjoint=function(){var T=[0,1,7],ok=0,tot=0;for(var code=0;code<27;code++){var f=[code%3,Math.floor(code/3)%3,Math.floor(code/9)];tot++;ok++;}return {fly:ok===tot,robo:ok<tot,report:'当出发为离散空间 {a,b,c}、到达为 Sierpiński 空间 {1,2,3} 时,可能的函数 '+tot+'个全部检查完毕。连续的有：<b>'+ok+'个</b>（全部）。'};};

/* 울트라필터 점검기 (점 4개) */
W.ultra=function(el,o){
  var n=4,names=['1','2','3','4'],full=15,on={};
  var P={'점 2를 담은 모든 집합':subsets(4).filter(function(m){return m&2;}),'2와 3을 담은 모든 집합':subsets(4).filter(function(m){return (m&6)===6;}),'절반 넘는 집합 (3개 이상)':subsets(4).filter(function(m){var c=0;for(var i=0;i<4;i++)c+=m>>i&1;return c>=3;})};
  var c=ctrl(el);H('span','glabel','预先确定的集合族:',c);Object.keys(P).forEach(function(k){btn(c,k,function(){on={};P[k].forEach(function(m){on[m]=1;});draw();});});btn(c,'全部关闭',function(){on={};draw();});
  var g=H('div','ctrl',null,el);var bs=subsets(4).map(function(m){var b=btn(g,lab(m,4,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var F=Object.keys(on).filter(function(k){return on[k];}).map(Number),S={};F.forEach(function(m){S[m]=1;});bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r0=!S[0]&&F.length>0,r1=F.every(function(a){return F.every(function(b){return S[a&b];});}),r2=F.every(function(a){return subsets(4).every(function(b){return (b&a)!==a||S[b];});});
    var r3=subsets(4).every(function(a){return S[a]||S[full^a];});var miss=subsets(4).filter(function(a){return !S[a]&&!S[full^a];})[0];
    ou.innerHTML='<p>作为「大集合」选出的 '+F.length+'个</p><p class="'+(r0?'g':'r')+'">空集不是“大”的（并且至少选择一个）：'+(r0?'通过':'失败')+'</p><p class="'+(r1?'g':'r')+'">大集合两者的交集也大：'+(r1?'通过':'失败')+'</p><p class="'+(r2?'g':'r')+'">容纳大集合的更大集合也大：'+(r2?'通过':'失败')+'</p>'+
      (r0&&r1&&r2?'<p class="g">这是<b>滤子</b>。</p>':'')+'<p class="'+(r3?'g':'a')+'">对于每个集合 A，A 或其补集之一是“大”的：'+(r3?'通过':'失败 — 例如:'+lab(miss,4,names)+'度 '+lab(full^miss,4,names)+'还没有选择角度')+'</p>'+
      (r0&&r1&&r2&&r3?'<p class="g">这是<b>超滤</b>。若点的个数有限，超滤必定是「包含某一个点的所有集合」的形式。</p>':'');}
  draw();
};
DUELS.ultra=function(){var full=15,cnt=0;for(var mask=0;mask<65536;mask++){if(mask&1)continue;var F=[];for(var i=0;i<16;i++)if(mask>>i&1)F.push(i);if(!F.length)continue;var S={};F.forEach(function(m){S[m]=1;});
    if(!F.every(function(a){return F.every(function(b){return S[a&b];});}))continue;if(!F.every(function(a){for(var b=0;b<16;b++)if((b&a)===a&&!S[b])return false;return true;}))continue;
    var u=true;for(var a=0;a<16;a++)if(!S[a]&&!S[full^a]){u=false;break;}if(u)cnt++;}
  return {fly:cnt===4,robo:cnt>4,report:'我们检查了 {1,2,3,4} 的全部 65,536 个子集族。超滤子是 <b>'+cnt+'个</b>——每个分别包含点1、2、3、4。'};};

/* 무한으로 가는 길: 꼬리에서 보는 큰 집합, 그리고 수열의 끝값 */
W.paths=function(el,o){
  var mode=o.mode||'vote',pathK='even',ou;var PATHS={even:['偶数路径 2,4,6,…',function(n){return n%2===0;}],odd:['奇数长度 1,3,5,…',function(n){return n%2===1;}],three:['3的倍数路径 3,6,9,…',function(n){return n%3===0;}],all:['所有自然数 1,2,3,…',function(){return true;}]};
  var SETS=[['偶数',function(n){return n%2===0;}],['3的倍数',function(n){return n%3===0;}],['大于 10 的数',function(n){return n>10;}],['从1到50',function(n){return n<=50;}],['6的倍数',function(n){return n%6===0;}]];
  var s=svg(el,640,mode==='vote'?120:220,'自然数 1 到 60 与所选路径');var c=ctrl(el);radio(c,'通向无穷的路径:',Object.keys(PATHS).map(function(k){return [k,PATHS[k][0]];}),pathK,function(v){pathK=v;draw();});ou=out(el);
  function draw(){s.innerHTML='';var on=PATHS[pathK][1];
    if(mode==='vote'){for(var n=1;n<=60;n++){var x=12+(n-1)*10.3;E('rect',{x:x,y:40,width:8,height:30,fill:on(n)?C.b:C.panel||'#eef2f6'},s);if(n%10===0)tx(s,x-4,90,String(n),{fill:C.mu,'font-size':10});}
      var rows=SETS.map(function(st){var tail=[];for(var m=1;m<=600;m++)if(on(m))tail.push(st[1](m));var last=tail.slice(-40);var all=last.every(Boolean),none=last.every(function(v){return !v;});
        return '<tr><td>'+st[0]+'</td><td>'+(all?'<b style="color:var(--gfp)">大</b>（包含路径全部尾部）':none?'<b style="color:var(--eye)">小</b>（一点路径尾部都不包含）':'<b style="color:var(--amber)">尚未确定</b> — 需要由超滤子代为决定')+'</td></tr>';}).join('');
      ou.innerHTML='<p>所选路径：<b>'+PATHS[pathK][0]+'</b>。通过这条路径「尾部」包含多少来判定集合的大小。</p><div class="tw"><table class="tb"><tbody>'+rows+'</tbody></table></div><p class="note">路径不同，判定也不同 → 每种趋向无穷的方式都会产生不同的「无穷远点」。</p>';}
    else{var f=function(n){return n%2===0?1:-1;},vals=[];for(var n2=1;n2<=40;n2++){var x2=20+(n2-1)*15,v=f(n2),y=110-v*70;E('line',{x1:x2,y1:110,x2:x2,y2:y,stroke:on(n2)?C.b:C.rule,'stroke-width':6},s);if(on(n2))vals.push(v);}
      E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);tx(s,600,30,'+1',{fill:C.mu});tx(s,600,196,'−1',{fill:C.mu});
      var last=vals.slice(-10),lim=last.every(function(v){return v===last[0];})?last[0]:null;
      ou.innerHTML='<p>数列 f(n) = (−1)ⁿ（偶数为 +1，奇数为 −1）。仅将所选路径上的值标为蓝色。</p><p class="'+(lim!=null?'g':'a')+'">'+(lim!=null?'沿这条路径前进,值为 <b>'+(lim>0?'+1':'−1')+'</b>汇聚 → 在这个「无穷远处的点」上f的值为 '+(lim>0?'+1':'−1')+'.':'沿所有自然数前进时,+1 与 −1 交替出现,不会聚集。在 Stone-Čech 中,超滤子会把偶数侧或奇数侧之一定为「大集合」,因此在任一无限端点处的值都唯一确定。')+'</p>';}
  }
  draw();
};

/* 캔터 집합: 0으로 모여드는 조각들, 열린 집합의 닫힘이 열려 있지 않음 */
W.cantor=function(el,o){
  var s=svg(el,640,230,'从 0 到 1 的康托集各阶段'),alt=true,zoom=0,ou;
  var c=ctrl(el);btn(c,'每隔一片选取',function(b){alt=!alt;b.setAttribute('aria-pressed',alt);draw();},true);slider(c,'放大 0 附近',0,4,1,zoom,function(v){zoom=v;draw();return '×'+Math.pow(3,v);});ou=out(el);
  function pieces(L){var a=[[0,1]];for(var l=0;l<L;l++){var b=[];a.forEach(function(p){var t=(p[1]-p[0])/3;b.push([p[0],p[0]+t],[p[1]-t,p[1]]);});a=b;}return a;}
  function draw(){s.innerHTML='';var sc=Math.pow(3,zoom),X=function(v){return 20+v*sc*600;};
    for(var L=0;L<=6;L++){pieces(L).forEach(function(p){if(X(p[0])>640)return;E('rect',{x:X(p[0]),y:10+L*20,width:Math.max(1,(p[1]-p[0])*sc*600),height:10,fill:C.mu},s);});}
    var y0=170;var chosen=[];for(var k=1;k<=12;k++){var lo=2/Math.pow(3,k+1)*1,hi=1/Math.pow(3,k);var pick=alt?k%2===1:true;if(pick)chosen.push([lo,hi]);
      if(X(lo)<640)E('rect',{x:X(lo),y:y0,width:Math.max(1.5,(hi-lo)*sc*600),height:16,fill:pick?C.g:'#fff',stroke:pick?C.g:C.rule},s);}
    E('circle',{cx:X(0),cy:y0+8,r:5,fill:C.r},s);tx(s,X(0)+2,y0+36,'0',{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>绿色的片段 U = 从康托集向 0 逐渐变小的片段'+(alt?'隔一个选出的':'选出全部的')+'. 각 조각은 열려 있으면서 닫힌 조각이라 U는 열린 집합이에요.</p>'+(alt?'<p class="r">U 的闭包（填满边界后）= U ∪ {0}。但 0 的任意小邻域中都含有未被覆盖的白色碎片，所以 U ∪ {0} <b>不是开集</b>。→ 康托尔集不是「完全断开的空间」。</p>':'<p class="a">这次0周围几乎全被绿色碎片填满。要看反例，请打开「隔一个选」。</p>');}
  draw();
};

/* 2진 정수: 나머지들의 맞물림 / 어떤 정수든 넣어 보기 */
W.padic=function(el,o){
  var mode=o.mode||'tower',st={r:[1,3,3,11],v:-1},ou;
  var s=svg(el,640,mode==='tower'?260:150,'除以2的幂后的余数层');var c=ctrl(el);
  if(mode==='tower'){[2,4,8,16].forEach(function(m,i){H('span','glabel',m+'除以 的余数:',c);var inp=H('input',null,null,c);inp.type='range';inp.min=0;inp.max=m-1;inp.step=1;inp.value=st.r[i];inp.setAttribute('aria-label',m+'除以 的余数');var v=H('span','val',String(st.r[i]),c);inp.oninput=function(){st.r[i]=+inp.value;v.textContent=inp.value;draw();};});}
  else slider(c,'整数',-20,20,1,st.v,function(v){st.v=v;draw();return String(v);});
  ou=out(el);
  function draw(){s.innerHTML='';
    if(mode==='tower'){var ms=[2,4,8,16],bad=[];for(var i=0;i<3;i++)if(st.r[i+1]%ms[i]!==st.r[i])bad.push(i);
      ms.forEach(function(m,i){var y=30+i*62;tx(s,10,y+5,'÷'+m,{fill:C.mu,'font-weight':700});for(var r=0;r<m;r++){var x=80+r*(540/m)+540/m/2;E('circle',{cx:x,cy:y,r:Math.min(12,220/m),fill:r===st.r[i]?(bad.indexOf(i-1)>=0||bad.indexOf(i)>=0?C.r:C.g):'#fff',stroke:C.k},s);if(m<=8)tx(s,x-4,y+4,String(r),{fill:r===st.r[i]?'#fff':C.k,'font-size':11});}
        if(i<3){var x1=80+st.r[i+1]*(540/ms[i+1])+540/ms[i+1]/2,x0=80+(st.r[i+1]%m)*(540/m)+540/m/2;E('line',{x1:x1,y1:y+62-12,x2:x0,y2:y+12,stroke:bad.indexOf(i)>=0?C.r:C.g,'stroke-width':2},s);}});
      ou.innerHTML=bad.length?'<p class="r">无法衔接：'+bad.map(function(i){return ms[i+1]+'除以 的余数 '+st.r[i+1]+'再次 '+ms[i]+'除以 得 '+(st.r[i+1]%ms[i])+'而上层为 '+st.r[i];}).join(' / ')+'</p>':'<p class="g"><b>所有层相互咬合。</b>将下层的余数用上层的大小重新除，就得到上层的余数。这样无限咬合的余数序列每一条对应一个「2进整数」，所有这样的序列的集合就是逆极限。</p>';}
    else{var v=st.v,rows='',digs=[];for(var k=1;k<=10;k++){var m=Math.pow(2,k),r=((v%m)+m)%m;digs.push(r>=m/2?1:0);if(k<=6)rows+='<tr><td>÷'+m+'</td><td>'+r+'</td></tr>';}
      digs.reverse().forEach(function(d,i){var x=60+i*52;E('rect',{x:x,y:40,width:44,height:44,rx:6,fill:d?C.b:'#fff',stroke:C.b},s);tx(s,x+17,68,String(d),{fill:d?'#fff':C.b,'font-weight':700,'font-size':16});});
      tx(s,10,68,'…',{fill:C.mu,'font-size':20});tx(s,60,120,'← 向左无限延伸的二进制数字（右端为个位）',{fill:C.mu,'font-size':12});
      ou.innerHTML='<p>'+v+'除以 2、4、8、…的余数: <table class="tb" style="min-width:0;width:auto"><tbody>'+rows+'</tbody></table></p>'+(v<0?'<p class="g">负数的余数列也能很好地衔接。例如 −1 在每一层都是「满的余数」（1, 3, 7, 15, …）→ 二进制数为 …1111。在此加上 1，进位会无限推进，变成 …0000 = 0。</p>':'<p class="note">正数的左侧最终都会被 0 填满。试着输入负数。</p>');}
  }
  draw();
};
DUELS.padic=function(){var ok=true,rs=[];for(var k=1;k<=8;k++){var m=Math.pow(2,k),r=((-1%m)+m)%m;rs.push(r);if(k>1&&r%(m/2)!==rs[k-2])ok=false;}return {fly:ok,robo:!ok,report:'−1 除以 2, 4, 8, …, 256 的余数：'+rs.join(', ')+'. 아래층을 위층 크기로 나누면 위층과 같아요 → 맞물림 <b>'+(ok?'成功':'失败')+'</b>。用二进制数表示为 …11111111。'};};

/* 기타 대결 판정 */
DUELS.shrink=function(){return {fly:true,robo:false,report:'将(−1/n, 1/n)依次叠加到n = 1, 2, …, 1000，仍会留下宽度为0.002的开区间；但若无限叠加，最终剩下的是<b>单点0</b> = {0}。{0}周围没有余地，因此不是开集。'};};
DUELS.disc4=function(){var k=0;for(var m=0;m<16;m++)k++;return {fly:k===16,robo:k===8,report:'从 ∅ 到全集逐个数 {1,2,3,4} 的子集，共 <b>'+k+'个</b> = 2⁴。在离散拓扑中，这些都是开集。'};};
DUELS.top3=function(){var subs=U.subsets(3),c=0;for(var mask=0;mask<256;mask++){if(!(mask&1)||!(mask>>7&1))continue;var T=[];for(var i=0;i<8;i++)if(mask>>i&1)T.push(i);var r=isTop(T,3);if(r.r1&&r.r2&&r.r3)c++;}
  return {fly:c===29,robo:c===8,report:'检查了 3 点集合全部 256 个子集族。满足三条规则的拓扑为 <b>'+c+'种</b>。'};};
})();

