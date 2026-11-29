/* 위젯 모음 1: 공용 도우미 + 기둥 1 (열린 집합 · 이산 · 연결 · 콤팩트) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Hình minh họa'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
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
  var s=svg(el,640,150,'Đoạn từ 0 đến 1 trên đường thẳng và điểm đã chọn'),st={l:o.l||'open',r:o.r||'open',x:o.x||0.5};
  var c=ctrl(el);radio(c,'Đầu mút trái 0:',[['open','Mở ( không chứa 0'],['closed','Đóng, chứa 0 [']],st.l,function(v){st.l=v;draw();});
  var c2=ctrl(el);radio(c2,'Đầu mút phải 1:',[['open','Mở, không chứa 1 )'],['closed','Đóng, chứa 1 ]']],st.r,function(v){st.r=v;draw();});
  var c3=ctrl(el);slider(c3,'Vị trí của điểm',0,1,0.01,st.x,function(v){st.x=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function X(v){return 70+v*500;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:80,x2:620,y2:80,stroke:C.mu,'stroke-width':2},s);
    E('line',{x1:X(0),y1:80,x2:X(1),y2:80,stroke:C.g,'stroke-width':8,'stroke-linecap':'butt'},s);
    [[0,st.l],[1,st.r]].forEach(function(p){E('circle',{cx:X(p[0]),cy:80,r:9,fill:p[1]==='closed'?C.g:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(p[0])-4,112,String(p[0]));});
    var x=st.x,inS=(x>0&&x<1)||(x===0&&st.l==='closed')||(x===1&&st.r==='closed');
    var room=inS?Math.min(x,1-x):0;var ok=inS&&room>0.0001;
    if(ok)E('rect',{x:X(x-room*0.9),y:62,width:room*0.9*2*500,height:36,fill:'rgba(19,115,58,.12)',stroke:C.g,'stroke-dasharray':'4 3'},s);
    E('circle',{cx:X(x),cy:80,r:7,fill:inS?C.b:C.r},s);tx(s,X(x)-14,48,'điểm '+x.toFixed(2),{fill:inS?C.b:C.r,'font-weight':700});
    ou.innerHTML=!inS?'<p class="r">Điểm này nằm ngoài tập (đầu mút bị bỏ).</p>':ok?'<p class="g">Quanh điểm, hai bên '+(room).toFixed(2)+'vẫn nằm trong tập hợp dù dịch chuyển bấy nhiêu. Nếu mọi điểm đều có khoảng dư như vậy thì đó là “tập mở”.</p>':'<p class="a">Điểm nằm ngay trên đầu mút. Chỉ cần di chuyển ra ngoài một chút là đã ra khỏi tập. Vì không có khoảng trống nào nên tập này không phải tập mở.</p>';
    var allOpen=st.l==='open'&&st.r==='open';ou.innerHTML+='<p>Tập hiện tại: <b>'+(st.l==='open'?'(':'[')+'0, 1'+(st.r==='open'?')':']')+'</b> → '+(allOpen?'<span class="g">Tập mở (mọi điểm đều có khoảng trống)</span>':'<span class="a">Không phải tập mở (không có khoảng trống tại đầu mút đóng)</span>')+'</p>';}
  draw();
};

/* 위상 점검기: 점 n개의 부분집합을 켜고 끄며 세 규칙 확인 (semi: 교집합 규칙을 빼면 무엇인지 표시) */
W.checker=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1,on={};
  var P={discrete:subsets(n),indiscrete:[0,full],sier:[0,1,full],chain:[0,1,3,full],bad:[0,1,2,full],semi:[0,3,6,full]};
  function preset(k){on={};(P[k]||[]).forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','Họ đã định trước:',c);
  (o.presets||['discrete','indiscrete','sier','bad']).forEach(function(k){btn(c,{discrete:'Rời rạc (tất cả)',indiscrete:'Thô (∅ và toàn bộ)',sier:'Ví dụ nhỏ',chain:'Xếp hàng',bad:'Ví dụ phá vỡ quy tắc',semi:'Ví dụ chỉ là hợp của các tập hợp'}[k],function(){preset(k);});});
  btn(c,'Tắt tất cả',function(){on={};draw();});
  var grid=H('div','ctrl',null,el);grid.setAttribute('role','group');grid.setAttribute('aria-label','Chọn tập con');
  var bs=subsets(n).sort(function(a,b){return pc(a)-pc(b)||a-b;}).map(function(m){var b=btn(grid,lab(m,n,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
  var ou=out(el);
  function draw(){var T=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r=isTop(T,n),ok=r.r1&&r.r2&&r.r3;
    var h='<p>Tập đã chọn '+T.length+'Nếu lấy “tập mở” làm danh sách thì:</p>';
    h+='<p class="'+(r.r1?'g':'r')+'">Quy tắc 1 (tập rỗng ∅ và toàn bộ '+lab(full,n,names)+'có chứa): '+(r.r1?'Đạt':'Thất bại')+'</p>';
    h+='<p class="'+(r.r2?'g':'r')+'">Quy tắc 2 (hợp của hai tập vẫn nằm trong danh sách): '+(r.r2?'Đạt':'Thất bại — ví dụ: '+lab(r.b2[0],n,names)+' ∪ '+lab(r.b2[1],n,names)+' = '+lab(r.b2[0]|r.b2[1],n,names)+'không có')+'</p>';
    h+='<p class="'+(r.r3?'g':'r')+'">Quy tắc 3 (phần giao của hai tập cũng nằm trong danh sách): '+(r.r3?'Đạt':'Thất bại — ví dụ: '+lab(r.b3[0],n,names)+' ∩ '+lab(r.b3[1],n,names)+' = '+lab(r.b3[0]&r.b3[1],n,names)+'không có')+'</p>';
    if(ok){var cl=T.map(function(m){return full^m;});var clopen=T.filter(function(m){return T.indexOf(full^m)>=0;}).length;
      h+='<p class="g"><b>Đây là tôpô.</b> Tập đóng (phần bù của tập mở) '+cl.length+'cái, tập vừa mở vừa đóng '+clopen+'cái.</p>';}
    else if(o.semi&&r.r1&&r.r2)h+='<p class="m"><b>Không phải tôpô</b>, nhưng là “không gian lỏng” chỉ giữ quy tắc hợp (bỏ quy tắc giao).</p>';
    else h+='<p class="a">Chưa phải là tôpô. Hãy thêm ví dụ về quy tắc không đạt vào danh sách.</p>';
    ou.innerHTML=h;}
  preset(o.preset||'sier');
};

/* 벤 그림: 안쪽·경계·바깥 고르기 */
W.venn=function(el,o){
  var s=svg(el,640,330,'Hai hình tròn U1 và U2 trong hình chữ nhật X. Xác định vị trí đã nhấn'),pt={x:320,y:165},mode='both';
  var c=ctrl(el);radio(c,'Tập hợp cần xem xét:',[['both','U1 ∩ U2 (phần giao)'],['u1','U1'],['union','U1 ∪ U2']],mode,function(v){mode=v;draw();});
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
    ou.innerHTML='<p>Bấm vào đâu đó trên hình để di chuyển điểm. Bấm lên đường thẳng để thấy “biên”.</p><p class="'+(edge?'a':inside?'g':'r')+'"><b>'+(edge?'Biên':inside?'Bên trong (nội bộ)':'Bên ngoài')+'</b> — '+(edge?'Dù quanh điểm này nhỏ đến đâu cũng có '+nm+'chứa cả bên trong và bên ngoài.':inside?'Quanh điểm này có '+nm+' có thể vẽ một vòng tròn nhỏ chỉ nằm trong đó.':'Quanh điểm này có '+nm+'có thể vẽ một vòng tròn nhỏ hoàn toàn không chạm vào.')+'</p>';}
  draw();
};

/* 줄어드는 열린 구간들의 겹친 곳 (−1/n, 1/n) */
W.shrink=function(el,o){
  var s=svg(el,640,170,'Các đoạn mở ngày càng thu hẹp'),N=5,c=ctrl(el),ou=out(el);
  slider(c,'số khoảng n',1,60,1,N,function(v){N=v;draw();return v+'cái';});
  function X(v){return 320+v*280;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:150,x2:620,y2:150,stroke:C.mu},s);tx(s,X(0)-4,166,'0');tx(s,X(1)-6,166,'1');tx(s,X(-1)-10,166,'−1');
    for(var k=1;k<=Math.min(N,12);k++){var a=1/k,y=14+k*10;E('line',{x1:X(-a),y1:y,x2:X(a),y2:y,stroke:C.b,'stroke-width':5,opacity:.35+.5*k/12},s);}
    var a=1/N;E('line',{x1:X(-a),y1:140,x2:X(a),y2:140,stroke:C.g,'stroke-width':8},s);E('circle',{cx:X(0),cy:140,r:4,fill:C.r},s);
    ou.innerHTML='<p>Khoảng '+N+'Chỗ tất cả các cái cùng chồng lên nhau = (−1/'+N+', 1/'+N+') = độ rộng <b>'+(2/N).toFixed(4)+'</b> là khoảng mở.</p><p class="a">Nếu số lượng hữu hạn thì phần giao vẫn là khoảng mở. Nhưng nếu tiếp tục mãi, phần chung của mọi khoảng chỉ còn lại điểm 0 — {0} không có khoảng trống nên không phải tập mở.</p>';}
  draw();
};

/* 구별 게임 + 가장 작은 이웃 */
W.tell=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1;
  var P=o.tops||{'이산':subsets(n),'밀착':[0,full],'중간':[0,1,3,full]};var cur=o.start||Object.keys(P)[0],a=0,b=1;
  var c=ctrl(el);radio(c,'Tôpô:',Object.keys(P).map(function(k){return [k,k];}),cur,function(v){cur=v;draw();});
  var c2=ctrl(el),pa,pb;H('span','glabel','Điểm A:',c2);pa=names.map(function(nm,i){return btn(c2,nm,function(){a=i;draw();},i===a);});
  H('span','glabel','Điểm B:',c2);pb=names.map(function(nm,i){return btn(c2,nm,function(){b=i;draw();},i===b);});
  var ou=out(el);
  function draw(){var T=P[cur];pa.forEach(function(x,i){x.setAttribute('aria-pressed',i===a?'true':'false');});pb.forEach(function(x,i){x.setAttribute('aria-pressed',i===b?'true':'false');});
    var minA=full;T.forEach(function(m){if(m>>a&1)minA&=m;});var minB=full;T.forEach(function(m){if(m>>b&1)minB&=m;});
    var h='<p>Danh sách tập mở: '+T.map(function(m){return lab(m,n,names);}).join(', ')+' ('+T.length+'cái)</p>';
    h+='<p>Điểm '+names[a]+'<b>láng giềng nhỏ nhất</b> của (phần giao chung của các tập mở chứa điểm đó) = <b>'+lab(minA,n,names)+'</b></p>';
    if(a===b)h+='<p class="a">Bạn đã chọn cùng một điểm. Hãy chọn hai điểm khác nhau.</p>';
    else{var w=T.filter(function(m){return (m>>a&1)&&!(m>>b&1);})[0];var w2=T.filter(function(m){return (m>>b&1)&&!(m>>a&1);})[0];
      h+=w!=null?'<p class="g">Đã phân biệt được: tập mở '+lab(w,n,names)+'là '+names[a]+'chứa '+names[b]+'thì không chứa.</p>':(w2!=null?'<p class="a">Chỉ phân biệt được một phía: '+names[a]+'chứa '+names[b]+'không có tập mở nào loại bỏ '+lab(w2,n,names)+') có.</p>':'<p class="r">Không phân biệt được: không tập mở nào tách được hai điểm. Dưới góc nhìn tôpô, hai điểm trông như “cùng một chỗ”.</p>');}
    ou.innerHTML=h;}
  draw();
};

/* 점 n개 위의 위상 개수 세기 (전수 조사) */
W.count=function(el,o){
  var c=ctrl(el),ou=out(el),N=3;slider(c,'Số điểm',1,4,1,N,function(v){N=v;run();return v+'cái';});
  var memo={};function cnt(n){if(memo[n])return memo[n];var subs=subsets(n),full=(1<<n)-1,c=0,mx=0,mn=99;
    var K=1<<subs.length;for(var mask=0;mask<K;mask++){if(!(mask&1)||!(mask>>full&1))continue;var T=[];for(var i=0;i<subs.length;i++)if(mask>>i&1)T.push(i);
      var S={},ok=true;T.forEach(function(m){S[m]=1;});for(var i2=0;i2<T.length&&ok;i2++)for(var j=0;j<T.length;j++){if(!S[T[i2]|T[j]]||!S[T[i2]&T[j]]){ok=false;break;}}
      if(ok){c++;mx=Math.max(mx,T.length);mn=Math.min(mn,T.length);}}
    return memo[n]={c:c,mx:mx,mn:mn,cand:K};}
  function run(){var r=cnt(N);ou.innerHTML='<p>Điểm '+N+'tập hợp có n phần tử, họ các tập con đều là 2^(2^'+N+') = '+r.cand.toLocaleString()+'cách. Trong số đó, tôpô thỏa mãn cả ba quy tắc là <b>'+r.c+'cách</b>.</p><p>Tôpô có ít tập mở nhất: '+r.mn+'cái (tô kín) · Tôpô có nhiều tập mở nhất: '+r.mx+'cái (rời rạc = 2^'+N+')</p>';}
  run();
};

/* 분리: 수직선 위 집합을 자르는 자리 */
W.separate=function(el,o){
  var s=svg(el,640,140,'Tập hợp trên đường thẳng và vị trí cắt'),sets={two:[[0,1],[2,3]],one:[[0,3]],dots:[[0,0],[0.6,0.6],[1.2,1.2],[1.8,1.8],[2.4,2.4],[3,3]]},cur=o.start||'two',cut=1.5;
  var c=ctrl(el);radio(c,'Tập hợp:',[['two','[0,1] ∪ [2,3]'],['one','[0,3] một cụm'],['dots','6 điểm rời rạc']],cur,function(v){cur=v;draw();});
  var c2=ctrl(el);slider(c2,'Vị trí cắt c',0.05,2.95,0.05,cut,function(v){cut=v;draw();return v.toFixed(2);});
  var ou=out(el);function X(v){return 60+v*170;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:70,x2:620,y2:70,stroke:C.rule,'stroke-width':2},s);
    sets[cur].forEach(function(p){if(p[0]===p[1])E('circle',{cx:X(p[0]),cy:70,r:8,fill:p[0]<cut?C.b:C.m},s);else E('line',{x1:X(p[0]),y1:70,x2:X(p[1]),y2:70,stroke:C.g,'stroke-width':10},s);});
    E('line',{x1:X(cut),y1:30,x2:X(cut),y2:110,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,X(cut)+4,28,'c='+cut.toFixed(2),{fill:C.r});
    [0,1,2,3].forEach(function(v){tx(s,X(v)-4,130,String(v),{fill:C.mu});});
    var hit=sets[cur].some(function(p){return p[0]<cut&&cut<p[1]||Math.abs(p[0]-cut)<1e-9;});
    var L=sets[cur].some(function(p){return p[0]<cut;}),R=sets[cur].some(function(p){return p[1]>cut;});
    var good=!hit&&L&&R;
    ou.innerHTML=good?'<p class="g"><b>Tách thành công.</b> Đường cắt không chạm vào tập, nên nhóm bên trái và nhóm bên phải trở thành hai cụm “mở trong tập đó”. Tập này không liên thông.</p>':hit?'<p class="r">Đường cắt đi qua tập. Điểm ở chỗ bị cắt, dù đặt vào bên nào thì bên đó cũng không thành cụm mở.</p>':'<p class="a">Một phía bị rỗng. Tách rời cần hai cụm đều không rỗng.</p>';
    if(cur==='one')ou.innerHTML+='<p class="m">[0,3] cắt ở đâu cũng thất bại → nó <b>liên thông</b>.</p>';
    if(cur==='dots')ou.innerHTML+='<p class="m">Các điểm trong không gian rời rạc cắt được ở bất kỳ đâu giữa các điểm → chỉ những cụm một điểm là liên thông (hoàn toàn rời rạc).</p>';}
  draw();
};

/* 구멍 피하기: 평면에서 구멍(점) 여러 개를 피해 꺾은선으로 잇기 */
function holesData(n,seed){var R=LAB.rng(seed),a=[];for(var i=0;i<n;i++)a.push({x:40+R()*560,y:20+R()*300});return a;}
function segHit(P,Q,h,r){var dx=Q.x-P.x,dy=Q.y-P.y,L=dx*dx+dy*dy;var t=Math.max(0,Math.min(1,((h.x-P.x)*dx+(h.y-P.y)*dy)/L));var x=P.x+t*dx-h.x,y=P.y+t*dy-h.y;return x*x+y*y<r*r;}
function pathHits(P,B,Q,H,r){var c=0;H.forEach(function(h){if(segHit(P,B,h,r)||segHit(B,Q,h,r))c++;});return c;}
W.holes=function(el,o){
  var n=o.n||150,r=o.r||2.2,Hs=holesData(n,o.seed||11),P={x:30,y:170},Q={x:610,y:170},B={x:320,y:60};
  var s=svg(el,640,340,'Các lỗ trên mặt phẳng và đường gấp khúc nối hai điểm'),ou=out(el),drag=false;
  var c=ctrl(el);btn(c,'Quay về bằng đường thẳng',function(){B={x:320,y:170};draw();});btn(c,'Tự động tìm đường trống',function(){for(var k=0;k<400;k++){var cand={x:320,y:10+k*0.8};if(pathHits(P,cand,Q,Hs,r)===0){B=cand;break;}}draw();});
  function pos(e){var q=s.getBoundingClientRect();return {x:(e.clientX-q.left)*640/q.width,y:(e.clientY-q.top)*340/q.height};}
  s.addEventListener('pointerdown',function(e){drag=true;B=pos(e);draw();s.setPointerCapture&&s.setPointerCapture(e.pointerId);});
  s.addEventListener('pointermove',function(e){if(drag){B=pos(e);draw();}});s.addEventListener('pointerup',function(){drag=false;});
  function draw(){s.innerHTML='';Hs.forEach(function(h){E('circle',{cx:h.x,cy:h.y,r:Math.max(1.6,r),fill:'#fff',stroke:C.mu,'stroke-width':1},s);});
    var k=pathHits(P,B,Q,Hs,r);E('polyline',{points:P.x+','+P.y+' '+B.x+','+B.y+' '+Q.x+','+Q.y,fill:'none',stroke:k?C.r:C.g,'stroke-width':3},s);
    [[P,'P'],[Q,'Q']].forEach(function(z){E('circle',{cx:z[0].x,cy:z[0].y,r:7,fill:C.b},s);tx(s,z[0].x-4,z[0].y-12,z[1],{fill:C.b,'font-weight':700});});
    E('circle',{cx:B.x,cy:B.y,r:9,fill:'#fff',stroke:C.a,'stroke-width':3},s);
    ou.innerHTML='<p>Lỗ '+n+'cái · Kéo điểm gấp (vòng tròn vàng) hoặc bấm vào hình để di chuyển.</p><p class="'+(k?'r':'g')+'">'+(k?'Đường này có lỗ '+k+'cái thì mắc kẹt.':'Bạn đã tìm được <b>đường không giẫm lên lỗ nào</b>. Chỉ cần đổi nhẹ chỗ rẽ là lại có đường khác.')+'</p>';}
  draw();
};
DUELS.holes=function(){var Hs=holesData(1000,29),P={x:30,y:170},Q={x:610,y:170},ok=0,tot=0;for(var y=-400;y<=740;y+=2){tot++;if(pathHits(P,{x:320,y:y},Q,Hs,0.3)===0)ok++;}
  return {fly:ok>0,robo:ok===0,report:'Rải 1.000 lỗ, và điểm gấp theo chiều dọc '+tot+'chỗ rồi. Đường không giẫm lên lỗ nào là <b>'+ok+'cái</b>.'};};

/* 덮개: (0,1)을 (1/n,1)로 덮기 vs [0,1]에는 0을 덮는 우산이 꼭 필요 */
W.cover01=function(el,o){
  var s=svg(el,640,200,'Các “ô” (khoảng) phủ đoạn giữa 0 và 1'),N=o.N||5,closedSet=!!o.closed;
  var c=ctrl(el);slider(c,'Số ô n',2,100,1,N,function(v){N=v;draw();return v+'cái';});
  var c2=ctrl(el);radio(c2,'Tập hợp phủ:',[['open','(0, 1) — bỏ hai đầu mút'],['closed','[0, 1] — chứa cả hai đầu mút']],closedSet?'closed':'open',function(v){closedSet=v==='closed';draw();});
  var ou=out(el);function X(v){return 50+v*540;}
  function draw(){s.innerHTML='';var top=closedSet?1.08:1;
    E('line',{x1:X(0),y1:172,x2:X(1),y2:172,stroke:C.k,'stroke-width':4},s);
    E('circle',{cx:X(0),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:X(1),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    tx(s,X(0)-4,194,'0');tx(s,X(1)-4,194,'1');
    for(var k=2;k<=Math.min(N,14);k++){var y=12+(k-2)*10;E('line',{x1:X(1/k),y1:y,x2:X(top),y2:y,stroke:C.b,'stroke-width':6,opacity:.45},s);}
    if(N>14)tx(s,X(0.45),164,'… ô '+(N-13)+'cái nữa',{fill:C.mu});
    if(closedSet){E('line',{x1:X(-0.08),y1:152,x2:X(0.1),y2:152,stroke:C.a,'stroke-width':8},s);tx(s,X(-0.06),144,'Ô phủ điểm 0',{fill:C.a,'font-size':12});}
    if(!closedSet){E('rect',{x:X(0),y:164,width:540/N,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>Ô '+N+'Chỗ cái phủ: (1/'+N+', 1). Phần chưa phủ: <b>(0, '+(1/N).toFixed(4)+']</b> — độ dài '+(1/N).toFixed(4)+'.</p><p class="r">Dù tăng n bao nhiêu, vẫn còn sót phần sát cạnh 0. Trong họ “ô” này không thể chọn hữu hạn ô để phủ hết (0, 1) → <b>(0, 1) không compact</b>.</p>';}
    else{var need=N>=10;if(!need)E('rect',{x:X(0.1),y:164,width:(1/N-0.1)*540,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>Để phủ [0, 1] thì nhất thiết họ phải có “ô” (−0.08, 0.1) chứa 0. Ô đó phủ trọn vẹn vùng quanh 0.</p>'+(need?'<p class="g"><b>Đã phủ kín bằng hữu hạn ô:</b> 1 ô phía 0 + 1 ô (1/10, 1.08) = <b>2 ô</b> là đủ. Đoạn đóng [0, 1] dù gặp họ ô nào cũng luôn chọn được hữu hạn ô như vậy → compact.</p>':'<p class="a">Khe hở còn lại [0.1, '+(1/N).toFixed(3)+']. Hãy tăng n lên từ 10 trở lên.</p>');}
  }
  draw();
};
DUELS.cover01=function(){var N=100,g=1/N;return {fly:g>0,robo:g<=0,report:'Gộp 99 chiếc “ô” (1/2, 1), (1/3, 1), …, (1/100, 1) thì được (1/100, 1). Phần chưa phủ là (0, 0.01] — còn lại độ dài <b>0.01</b>.'};};

/* 반으로 자르기: 닫힌 상자 안의 무한히 많은 점 */
W.bisect=function(el,o){
  var s=svg(el,360,360,'Hình cắt đôi hình vuông và đi theo phía có nhiều điểm tụ lại'),R=LAB.rng(5),pts=[],k=0,box;
  for(var i=0;i<600;i++){var t=R(),a=R()*6.283,rr=Math.pow(R(),2)*0.35;pts.push({x:0.62+rr*Math.cos(a)*0.9,y:0.31+rr*Math.sin(a)*0.7});}
  pts=pts.map(function(p){return {x:Math.min(.999,Math.max(0,p.x)),y:Math.min(.999,Math.max(0,p.y))};});
  var c=ctrl(el);btn(c,'Chia bốn phần thêm một lần nữa',function(){if(k<8){k++;step();draw();}});btn(c,'Về đầu',function(){k=0;box={x:0,y:0,w:1};draw();});
  var ou=out(el);box={x:0,y:0,w:1};
  function cnt(b){return pts.filter(function(p){return p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.w;}).length;}
  function step(){var h=box.w/2,best=null,bc=-1;[[0,0],[h,0],[0,h],[h,h]].forEach(function(d){var b={x:box.x+d[0],y:box.y+d[1],w:h},c2=cnt(b);if(c2>bc){bc=c2;best=b;}});box=best;}
  function draw(){s.innerHTML='';E('rect',{x:10,y:10,width:340,height:340,fill:'#fff',stroke:C.k,'stroke-width':2},s);
    pts.forEach(function(p){E('circle',{cx:10+p.x*340,cy:10+p.y*340,r:1.6,fill:C.mu},s);});
    E('rect',{x:10+box.x*340,y:10+box.y*340,width:Math.max(1,box.w*340),height:Math.max(1,box.w*340),fill:'rgba(19,115,58,.15)',stroke:C.g,'stroke-width':2},s);
    ou.innerHTML='<p>'+k+'lần chia 4 → một cạnh hộp 1/'+Math.pow(2,k)+' = <b>'+box.w.toFixed(4)+'</b>. Điểm trong hộp này '+cnt(box)+'cái (tổng cộng 600 cái).</p><p class="g">Nếu liên tục chọn mảnh chứa nhiều điểm nhất và cắt tiếp, các hộp sẽ dồn về một điểm. Điểm đó nằm trong [0,1]² bao gồm cả biên của hộp lớn ban đầu. Nếu hộp đã bỏ biên thì điểm đó có thể nằm ngoài hộp (trên biên).</p>';}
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
  var N=o.N||11,B=ring(N,o.k||4),mode=o.mode||'44',s=svg(el,440,440,'Bảng vẽ pixel: vòng đen và nền trắng');
  var c=ctrl(el);radio(c,'Quy tắc láng giềng (đường đen / nền trắng):',(o.kh?[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['kh','Kalimsky']]:[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8']]),mode,function(v){mode=v;draw();});
  var c2=ctrl(el);btn(c2,'Quay lại vòng hình thoi',function(){B=ring(N,o.k||4);draw();});H('span','note','Nhấn vào pixel để đổi giữa đen và trắng.',c2);
  var ou=out(el),cs=400/N;
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*440/r.width-20)/cs),y=Math.floor(((e.clientY-r.top)*440/r.height-20)/cs);if(x<0||y<0||x>=N||y>=N)return;var k=x+','+y;B[k]=!B[k];if(!B[k])delete B[k];draw();});
  function draw(){s.innerHTML='';var A=analyze(N,B,mode),ins={};A.inside.forEach(function(p){ins[p[0]+','+p[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y,pure=(x%2)===(y%2);
      E('rect',{x:20+x*cs,y:20+y*cs,width:cs-1,height:cs-1,fill:B[k]?C.k:ins[k]?(A.leaks?'rgba(201,48,44,.25)':'rgba(19,115,58,.22)'):'#fff',stroke:C.rule},s);
      if(mode==='kh'){var tpe=(x%2===1&&y%2===1)?'Mở':(x%2===0&&y%2===0)?'Đóng':'';if(tpe)tx(s,20+x*cs+cs/2-6,20+y*cs+cs/2+5,tpe,{'font-size':11,fill:B[k]?'#fff':C.mu});}}
    var ringOk=A.black===1,sep=!A.leaks;
    var nm=mode==='kh'?'Quy tắc Kalimsky':'Đường đen '+mode[0]+'-láng giềng / nền trắng '+mode[1]+'-láng giềng';
    ou.innerHTML='<p><b>'+nm+'</b> → cụm vòng đen '+A.black+'cái, cụm nền trắng '+A.white+'cái</p>'+
      '<p class="'+(ringOk?'g':'r')+'">Vòng '+(ringOk?'Chúng được nối thành một hàng.':'Trông như bị đứt thành nhiều mảnh.')+'</p>'+
      '<p class="'+(sep?'g':'r')+'">Phần trong vòng (chỗ đã tô màu) '+(sep?'Bị chặn với bên ngoài.':'Nối với bên ngoài qua khe chéo.')+'</p>'+
      ((ringOk&&sep)?'<p class="g"><b>Không mâu thuẫn:</b> vòng đóng liền mạch chia mặt phẳng thành trong và ngoài. Kết quả giống như đường tròn trên giấy.</p>':(!ringOk&&sep)?'<p class="r"><b>Nghịch lý:</b> vòng bị đứt nhưng trong và ngoài vẫn bị ngăn cách.</p>':(ringOk&&!sep)?'<p class="r"><b>Nghịch lý:</b> vòng vẫn liền mạch nhưng phần trong lại bị rò ra ngoài.</p>':'<p class="a">Vòng bị đứt và phần trong cũng bị rò.</p>');}
  draw();
};
DUELS.pixel=function(){var N=11,B=ring(N,4),a=analyze(N,B,'88'),k=analyze(N,B,'kh');
  var good=function(r){return r.black===1&&!r.leaks;};
  return {fly:good(k),robo:good(a),report:'Quy tắc 8/8: cụm vòng '+a.black+'cái, phần trong '+(a.leaks?'Mẫu':'Bị chặn')+'. Quy tắc Kalimsky: cụm vòng '+k.black+'cái, phần trong '+(k.leaks?'Mẫu':'Bị chặn')+'.'};};

/* 칼림스키 직선: 홀수 = 열린 점, 짝수 = 닫힌 점 */
W.khline=function(el,o){
  var s=svg(el,640,170,'Đường thẳng Kalimsky với số nguyên từ −6 đến 6'),sel=0,ou;
  function X(n){return 320+n*46;}
  function draw(){s.innerHTML='';for(var n=-6;n<6;n++){var up=(n%2!==0),y1=up?50:110,y2=(n+1)%2!==0?50:110;E('line',{x1:X(n),y1:y1,x2:X(n+1),y2:y2,stroke:C.rule,'stroke-width':3},s);}
    var nb=Math.abs(sel%2)===1?[sel]:[sel-1,sel,sel+1];
    for(var n2=-6;n2<=6;n2++){var odd=Math.abs(n2%2)===1,y=odd?50:110,on=nb.indexOf(n2)>=0;
      var g=E('g',{tabindex:0,role:'button','aria-label':'điểm '+n2},s);E('circle',{cx:X(n2),cy:y,r:14,fill:on?C.g:(odd?'#fff':C.k),stroke:on?C.g:C.k,'stroke-width':2},g);
      tx(g,X(n2)-(n2<0?9:4),y+(odd?-22:34),String(n2),{fill:C.k});
      (function(v){g.addEventListener('click',function(){sel=v;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){sel=v;draw();}});})(n2);}
    ou.innerHTML='<p>Điểm <b>'+sel+'</b> bạn đã bấm. '+(Math.abs(sel%2)===1?'Số lẻ = <b>điểm mở</b>. Lân cận nhỏ nhất là {'+sel+'} chỉ có chính nó.':'Số chẵn = <b>điểm đóng</b>. Láng giềng nhỏ nhất là {'+(sel-1)+', '+sel+', '+(sel+1)+'} — kéo cả các số lẻ hai bên về.')+'</p><p class="note">Hàng trên là số lẻ (điểm mở), hàng dưới là số chẵn (điểm đóng). Đường zig-zag thể hiện “sát bên nên dính liền”.</p>';}
  ou=out(el);draw();
};

/* 순서 그림(하세 그림): 위로 닫힌 집합 = 열린 집합 */
W.poset=function(el,o){
  var P=o.P||{nodes:[['a',80,40],['b',200,40],['c',320,40],['d',140,130],['e',260,130]],up:[['d','a'],['d','b'],['e','b'],['e','c']]};
  var s=svg(el,400,180,'Hình thứ tự trên dưới của các điểm'),on={},ou;
  var c=ctrl(el);btn(c,'Tắt tất cả',function(){on={};draw();});btn(c,'Đếm tất cả tập mở',function(){countAll();});
  function above(x){var r=[x],q=[x];while(q.length){var a=q.pop();P.up.forEach(function(e){if(e[0]===a&&r.indexOf(e[1])<0){r.push(e[1]);q.push(e[1]);}});}return r;}
  function isUp(S){return S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});});}
  function countAll(){var ns=P.nodes.map(function(n){return n[0];}),k=0,list=[];for(var m=0;m<(1<<ns.length);m++){var S=ns.filter(function(_,i){return m>>i&1;});if(isUp(S)){k++;list.push(S.length?'{'+S.join(',')+'}':'∅');}}
    ou.innerHTML='<p>Các tập đóng lên trên (= tập mở) đều là <b>'+k+'cái</b>: '+list.join(' ')+'</p>';}
  function draw(){s.innerHTML='';var pos={};P.nodes.forEach(function(n){pos[n[0]]=n;});
    P.up.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];E('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:C.mu,'stroke-width':2},s);});
    var S=Object.keys(on).filter(function(k){return on[k];});
    P.nodes.forEach(function(n){var g=E('g',{tabindex:0,role:'button','aria-label':'điểm '+n[0]},s);E('circle',{cx:n[1],cy:n[2],r:18,fill:on[n[0]]?C.g:'#fff',stroke:C.k,'stroke-width':2},g);tx(g,n[1]-5,n[2]+5,n[0],{fill:on[n[0]]?'#fff':C.k,'font-weight':700});
      g.addEventListener('click',function(){on[n[0]]=!on[n[0]];draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){on[n[0]]=!on[n[0]];draw();}});});
    var ok=isUp(S),miss=[];S.forEach(function(x){above(x).forEach(function(y){if(S.indexOf(y)<0&&miss.indexOf(y)<0)miss.push(y);});});
    ou.innerHTML='<p>Điểm đã chọn: '+(S.length?'{'+S.join(', ')+'}':'Không có (∅)')+'</p><p class="'+(ok?'g':'r')+'">'+(ok?'<b>Đóng lên trên</b> — chứa mọi điểm phía trên các điểm đã chọn. Tập này là tập mở.':'Điểm phía trên '+miss.join(', ')+'đã bị thiếu. Để thành tập mở, cần đưa vào mọi điểm nối lên phía trên.')+'</p>';}
  ou=out(el);draw();
};
DUELS.khseg=function(){var ns=['0','1','2'],up=[['0','1'],['2','1']];function above(x){var r=[x];up.forEach(function(e){if(e[0]===x)r.push(e[1]);});return r;}var k=0;for(var m=0;m<8;m++){var S=ns.filter(function(_,i){return m>>i&1;});if(S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});}))k++;}
  return {fly:k===5,robo:k===8,report:'Khi đếm từng tập đóng theo hướng lên trên trên đoạn Kalimsky {0, 1, 2} thì được ∅, {1}, {0,1}, {1,2}, {0,1,2} — <b>'+k+'cái</b>.'};};

/* 작용: 수직선 평행이동 / 정사각형 회전 / 수직선을 원으로 감기 */
W.action=function(el,o){
  var mode=o.mode||'line',st={x:0.3,step:1,p:{x:250,y:120},t:0.5};
  var s=svg(el,640,mode==='rot4'?300:200,'Hình tác động của nhóm'),ou;
  var c=ctrl(el);
  if(mode==='line'){slider(c,'điểm x',-1,1,0.05,st.x,function(v){st.x=v;draw();return v.toFixed(2);});radio(c,'Một bước đóng dấu:',[[1,'1 (số nguyên ℤ)'],[2,'2 (chỉ số chẵn)'],[0.5,'0.5']],1,function(v){st.step=+v;draw();});}
  if(mode==='rot4'){H('span','note','Nhấn vào hình để di chuyển điểm. Nếu nhấn vào giữa thì điều gì sẽ xảy ra?',c);btn(c,'Đưa điểm về giữa',function(){st.p={x:320,y:150};draw();});}
  if(mode==='wrap'){slider(c,'Mức độ quấn',0,1,0.01,st.t,function(v){st.t=v;draw();return Math.round(v*100)+'%';});}
  ou=out(el);
  if(mode==='rot4')s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();st.p={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*300/r.height};draw();});
  function draw(){s.innerHTML='';
    if(mode==='line'){var X=function(v){return 320+v*60;};E('line',{x1:10,y1:100,x2:630,y2:100,stroke:C.mu,'stroke-width':2},s);
      for(var n=-5;n<=5;n++)tx(s,X(n)-4,130,String(n),{fill:C.mu,'font-size':11});
      var pts=[];for(var k=-12;k<=12;k++){var v=st.x+k*st.step;if(v>-5.2&&v<5.2)pts.push(v);}
      pts.forEach(function(v){E('circle',{cx:X(v),cy:100,r:v===st.x?9:6,fill:v===st.x?C.r:C.b},s);});
      ou.innerHTML='<p>Điểm đỏ x = '+st.x.toFixed(2)+'tại “'+st.step+'lần đóng dấu “dịch chuyển bằng ” (qua lại nhiều lần) = <b>quỹ đạo</b>. Trong màn hình có '+pts.length+'cái.</p><p class="g">Khoảng cách giữa các điểm '+st.step+'cách quãng từng bước → cụm dấu này là “rời rạc”. Dù nhìn gần đến đâu, các điểm quỹ đạo cũng không dồn sát lại.</p>';}
    if(mode==='rot4'){var cx=320,cy=150;E('rect',{x:cx-130,y:cy-130,width:260,height:260,fill:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:cx,cy:cy,r:4,fill:C.k},s);
      var dx=st.p.x-cx,dy=st.p.y-cy,cen=Math.hypot(dx,dy)<6,orb=[];for(var r=0;r<4;r++){var a=r*Math.PI/2,x=cx+dx*Math.cos(a)-dy*Math.sin(a),y=cy+dx*Math.sin(a)+dy*Math.cos(a);orb.push([x,y]);}
      orb.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:i?7:9,fill:i?C.b:C.r},s);if(i)E('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:C.rule,'stroke-dasharray':'3 3'},s);});
      ou.innerHTML=cen?'<p class="r"><b>Điểm chính giữa:</b> cả 4 con dấu 0°, 90°, 180°, 270° đều giữ nguyên điểm này. Kích thước nhóm ổn định (họ các con dấu giữ nguyên tại chỗ) = <b>4</b>, kích thước quỹ đạo = 1.</p><p class="a">Vì có điểm đứng yên nên tác động này không phải “tác động tự do”.</p>':'<p>Bốn vị trí khi xoay chấm đỏ mỗi lần 90° là quỹ đạo. Nhóm ổn định = {phép quay 0°} duy nhất → kích thước <b>1</b>, kích thước quỹ đạo 4.</p><p class="g">Kích thước quỹ đạo × kích thước nhóm ổn định = 4 × 1 = 4 = tổng số con dấu.</p>';}
    if(mode==='wrap'){var t=st.t,R=70,cx2=320,cy2=100,L=3;
      for(var i=0;i<=300;i++){}
      var pts2=[];for(var j=0;j<=300;j++){var u=j/300*L,ang=u*2*Math.PI-Math.PI/2,xs=320+(u-1.5)*180,ys=170;var xc=cx2+R*Math.cos(ang)*(1+0.08*u),yc=cy2+R*Math.sin(ang)*(1+0.08*u);pts2.push([xs*(1-t)+xc*t,ys*(1-t)+yc*t]);}
      E('polyline',{points:pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':3},s);
      [0,1,2,3].forEach(function(k){var p=pts2[k*100];E('circle',{cx:p[0],cy:p[1],r:6,fill:C.r},s);tx(s,p[0]+6,p[1]-6,String(k),{fill:C.r});});
      [0.4,1.4,2.4].forEach(function(u){var p=pts2[Math.round(u*100)];E('circle',{cx:p[0],cy:p[1],r:5,fill:C.g},s);});
      ou.innerHTML='<p>Đoạn thẳng [0, 3] đang được quấn quanh đường tròn chu vi 1. Mức quấn '+Math.round(t*100)+'%.</p><p class="g">Khi cuộn hết, 0·1·2·3 (màu đỏ) dồn về một điểm, và 0.4·1.4·2.4 (màu xanh lá) dồn về một điểm. Coi các điểm nối với nhau bằng con dấu “dịch 1” thành một điểm = <b>không gian thương ℝ/ℤ = đường tròn</b>.</p>';}
  }
  draw();
};
DUELS.rot4=function(){var fixed=0;for(var r=0;r<4;r++)fixed++;return {fly:true,robo:false,report:'Khi đóng dấu 0°, 90°, 180°, 270° lần lượt lên điểm ở chính giữa, <b>cả 4 lần</b> điểm đều nằm yên tại chỗ. Kích thước nhóm ổn định là 4.'};};

/* 운반자 집합: A를 몇 번 옮기면 B와 겹치나 */
W.transporter=function(el,o){
  var s=svg(el,640,150,'Khoảng A và B, cùng các vị trí khi dịch A'),A=[0,0.6],B=[2.2,3.4],ou;
  var c=ctrl(el);slider(c,'Độ dài của A',0.1,3,0.1,0.6,function(v){A=[0,v];draw();return v.toFixed(1);});slider(c,'Độ dài của B',0.1,4,0.1,1.2,function(v){B=[2.2,2.2+v];draw();return v.toFixed(1);});
  ou=out(el);function X(v){return 320+v*50;}
  function draw(){s.innerHTML='';E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);for(var n=-6;n<=6;n++)tx(s,X(n)-4,136,String(n),{fill:C.mu,'font-size':11});
    E('line',{x1:X(B[0]),y1:110,x2:X(B[1]),y2:110,stroke:C.m,'stroke-width':10},s);tx(s,X(B[0]),96,'B',{fill:C.m,'font-weight':700});
    var hits=[];for(var n2=-60;n2<=60;n2++){if(A[0]+n2<=B[1]&&A[1]+n2>=B[0])hits.push(n2);}
    for(var n3=-6;n3<=6;n3++){var y=20+((n3+6)%4)*14,h=hits.indexOf(n3)>=0;E('line',{x1:X(A[0]+n3),y1:y,x2:X(A[1]+n3),y2:y,stroke:n3===0?C.b:h?C.g:C.rule,'stroke-width':n3===0?7:5},s);}
    tx(s,X(0),16,'A',{fill:C.b,'font-weight':700});
    ou.innerHTML='<p>Trong các con dấu “dịch n”, những n làm A trùng với B = <b>{'+hits.join(', ')+'}</b> → <b>'+hits.length+'cái</b> (thanh xanh lá).</p><p class="g">Miễn là A và B có độ dài hữu hạn, số con dấu làm chúng trùng nhau luôn hữu hạn. Tác động này rất “ngoan” (không liên tục đúng nghĩa).</p>';}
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
  var s=svg(el,620,360,'Dấu biến (x, y) thành (2x, y/2) trên mặt phẳng và hai hình tròn'),r=0.3,K=6,ou;
  var c=ctrl(el);slider(c,'Bán kính hình tròn',0.05,0.5,0.01,r,function(v){r=v;draw();return v.toFixed(2);});slider(c,'Số dấu cần xem xét',1,30,1,K,function(v){K=v;draw();return v+'cái';});
  ou=out(el);var S=150;function X(v){return 60+v*S;}function Y(v){return 320-v*S;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:Y(0),x2:600,y2:Y(0),stroke:C.mu},s);E('line',{x1:X(0),y1:340,x2:X(0),y2:10,stroke:C.mu},s);
    E('circle',{cx:X(0),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);tx(s,X(0)+6,Y(0)+16,'Gốc (không chứa)',{fill:C.r,'font-size':11});
    [0.25,0.5,1,2].forEach(function(cc){var pts=[];for(var x=cc/2;x<=3.6;x+=0.02){var y=cc/x;if(y<=2)pts.push(X(x).toFixed(1)+','+Y(y).toFixed(1));}E('polyline',{points:pts.join(' '),fill:'none',stroke:C.rule,'stroke-width':1.5},s);});
    E('circle',{cx:X(1),cy:Y(0),r:r*S,fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2},s);tx(s,X(1)+r*S+4,Y(0)-6,'U: chu vi của (1,0)',{fill:C.b,'font-size':12});
    E('circle',{cx:X(0),cy:Y(1),r:r*S,fill:'rgba(155,63,181,.12)',stroke:C.m,'stroke-width':2},s);tx(s,X(0)+r*S+4,Y(1)-r*S,'V: chu vi của (0,1)',{fill:C.m,'font-size':12});
    var cnt=0;for(var n=-1;n>=-K;n--){var b=Math.pow(2,n);if(b>=r)continue;cnt++;var p=[1,b],q=[Math.pow(2,n),1];
      E('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:C.b},s);E('circle',{cx:X(q[0]),cy:Y(q[1]),r:3.5,fill:C.m},s);
      if(cnt<=4)E('path',{d:'M'+X(p[0])+' '+Y(p[1])+' Q '+X(0.7)+' '+Y(0.7)+' '+X(q[0])+' '+Y(q[1]),fill:'none',stroke:C.g,'stroke-width':1.2,'stroke-dasharray':'4 3'},s);}
    ou.innerHTML='<p>Đóng dấu gⁿ lên điểm (1, 2ⁿ) trong U thì được (2ⁿ, 1) — nằm trong V (n = −1, −2, −3, …).</p><p>Bán kính hiện tại '+r.toFixed(2)+'tại đó, dấu đã xem xét '+K+'cái trong số đó là con dấu làm U trùng với V: <b>'+cnt+'cái</b>.</p><p class="r">Tăng số con dấu thì số lượng này cũng tăng mãi. Thu nhỏ bán kính cũng vậy — nên trong không gian thương không thể tách quỹ đạo của hai điểm (1,0) và (0,1) ra (không Hausdorff).</p>';}
  draw();
};
DUELS.kapovich=function(){var r=0.05,c=0;for(var n=-1;n>=-60;n--)if(Math.pow(2,n)<r)c++;return {fly:c>10,robo:c<=10,report:'Chọn hai hình tròn nhỏ U, V có bán kính 0.05 và kiểm tra các dấu n = −1 … −60. Số dấu làm chúng chồng lên nhau là <b>'+c+'cái</b> — càng mở rộng phạm vi xem xét thì số lượng càng tăng.'};};

/* 격자: 타일(기본 영역) / 디리클레 영역 */
W.lattice=function(el,o){
  var mode=o.mode||'voronoi',st={s:o.s!=null?o.s:0.5,t:o.t!=null?o.t:0.87,p:{x:0.3,y:0.6}},cv=H('canvas',null,null,el),ou;
  cv.width=560;cv.height=400;cv.style.width='100%';cv.style.maxWidth='560px';cv.setAttribute('aria-label',mode==='tiles'?'Lưới số nguyên và miền cơ bản':'Miền Dirichlet của điểm lưới và gốc tọa độ');
  var c=ctrl(el);
  if(mode==='voronoi'){slider(c,'Bước thứ hai theo chiều ngang',-0.5,0.5,0.05,st.s,function(v){st.s=v;draw();return v.toFixed(2);});slider(c,'Bước thứ hai theo chiều dọc',0.5,1.5,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
    btn(c,'Lưới hình vuông',function(){st.s=0;st.t=1;sync();});btn(c,'Lưới tổ ong',function(){st.s=0.5;st.t=0.87;sync();});}
  else{H('span','note','Bấm vào hình để chọn điểm, sẽ hiện quỹ đạo của điểm đó và đại diện trong ô vàng.',c);cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();st.p={x:((e.clientX-r.left)*560/r.width-280)/70,y:-((e.clientY-r.top)*400/r.height-200)/70};draw();});}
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
      ou.innerHTML='<p>Vùng vàng = nơi gốc tọa độ (chấm đỏ) <b>gần nhất</b> so với các điểm lưới khác = miền Dirichlet. Số cạnh <b>'+cell.length+'</b>, diện tích '+area.toFixed(3)+', chu vi '+per.toFixed(3)+'.</p><p class="note">Mỗi cạnh nằm trên đường trung trực của đoạn nối gốc tọa độ với điểm lưới láng giềng. Dịch ô vàng theo các bước lưới rồi ghép lại thì phủ kín cả mặt phẳng.</p>';}
    else{var px2=st.p.x,py2=st.p.y,fx=px2-Math.floor(px2),fy=py2-Math.floor(py2);g.fillStyle='#1e55c8';for(var i2=-5;i2<=5;i2++)for(var j2=-3;j2<=3;j2++){g.beginPath();g.arc(sx(fx+i2),sy(fy+j2),4,0,7);g.fill();}
      g.fillStyle='#c9302c';g.beginPath();g.arc(sx(fx),sy(fy),7,0,7);g.fill();
      ou.innerHTML='<p>Điểm đã bấm ('+px2.toFixed(2)+', '+py2.toFixed(2)+')の quỹ đạo (các chấm xanh) là mọi vị trí đạt tới bằng cách “dịch theo số nguyên ngang và dọc”.</p><p class="g">Trong ô vàng [0,1)×[0,1) có <b>đúng một</b> điểm quỹ đạo ('+fx.toFixed(2)+', '+fy.toFixed(2)+') có. Vì vậy một ô vàng là “tập đại diện” cho cả mặt phẳng.</p><p class="a">Nếu lấy hình vuông đóng gồm cả biên, các điểm ở góc sẽ được tính hai-ba lần — nên thực tế người ta dùng miền cơ bản cho phép “phần trong tính một lần, biên tính vài lần”.</p>';}
  }
  function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
      for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
    var out2=[];poly.forEach(function(v){if(!out2.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))out2.push(v);});return out2;}
  W.lattice.voro=voro;draw();
};

/* 모듈러 군의 기본 영역: 위로 끝없지만 쌍곡 넓이는 π/3 */
W.cusp=function(el,o){
  var s=svg(el,560,380,'Miền cơ bản của nửa mặt phẳng trên và chiều cao cắt ra'),T=3,ou;
  var c=ctrl(el);slider(c,'Chiều cao cắt T',1,60,0.5,T,function(v){T=v;draw();return v.toFixed(1);});ou=out(el);
  function draw(){s.innerHTML='';var X=function(x){return 280+x*300;},Y=function(y){return 360-Math.log(1+y)*120;};
    E('line',{x1:10,y1:360,x2:550,y2:360,stroke:C.mu},s);tx(s,X(0)-4,376,'0',{fill:C.mu});tx(s,X(-0.5)-14,376,'−½',{fill:C.mu});tx(s,X(0.5)-4,376,'½',{fill:C.mu});
    var arc=[];for(var x=-0.5;x<=0.5001;x+=0.01)arc.push([x,Math.sqrt(1-x*x)]);
    var d='M'+X(-0.5)+' '+Y(Math.min(T,40))+' L'+arc.map(function(p){return X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);}).join(' L')+' L'+X(0.5)+' '+Y(Math.min(T,40))+' Z';
    E('path',{d:d,fill:'rgba(253,226,150,.85)',stroke:C.a,'stroke-width':2},s);
    var full=[];for(var x2=-1;x2<=1.0001;x2+=0.01)full.push(X(x2).toFixed(1)+','+Y(Math.sqrt(Math.max(0,1-x2*x2))).toFixed(1));E('polyline',{points:full.join(' '),fill:'none',stroke:C.rule,'stroke-dasharray':'4 3'},s);
    tx(s,X(0.55),Y(Math.min(T,40))+4,'Chiều cao '+T.toFixed(1)+'cắt tại',{fill:C.a,'font-size':12});tx(s,10,20,'Vạch chia dọc được vẽ nén dần khi đi lên',{fill:C.mu,'font-size':11});
    var area=Math.PI/3-1/T;
    ou.innerHTML='<p>“Diện tích hypebolic” của vùng vàng (đo bằng bản đồ mà thước co lại theo 1/y ở độ cao y) = π/3 − 1/T = <b>'+area.toFixed(4)+'</b></p><p class="g">Dù tăng T bao nhiêu, diện tích cũng không vượt quá π/3 ≈ <b>1.0472</b>. Dù vươn lên vô hạn nhưng diện tích vẫn hữu hạn → nhóm modular là “lưới”. Tuy nhiên miền mở ra vô hạn phía trên, không compact, nên không phải “lưới đồng compact”.</p>';}
  draw();
};
DUELS.cusp=function(){var a=[10,100,1000].map(function(T){return (Math.PI/3-1/T).toFixed(4);});return {fly:true,robo:false,report:'Diện tích cắt ở chiều cao 10, 100, 1000: '+a.join(' → ')+'. Chỉ tiến gần π/3 = <b>1.0472</b>, không tăng mãi.'};};
})();

/* 위젯 모음 3: 덮개·갈루아 + 기둥 3 (함자 · 울트라필터 · 끊긴 공간 · 프로유한) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,lab=U.lab,isTop=U.isTop,subsets=U.subsets;

/* 빙글빙글 주차장: 나선(덮개) 위로 원(바닥 공간)의 길을 들어 올리기 */
W.helix=function(el,o){
  var mode=o.mode||'fiber',st={th:o.th||1.2,start:0,turns:o.turns||1.5},s=svg(el,560,470,'Không gian phủ xoắn ốc trên đường tròn'),ou;
  var c=ctrl(el);
  if(mode==='fiber')slider(c,'Vị trí trên đường tròn (góc)',0,6.28,0.02,st.th,function(v){st.th=v;draw();return Math.round(v*180/Math.PI)+'°';});
  else{radio(c,'Tầng xuất phát:',[[0,'Tầng 0'],[1,'Tầng 1'],[2,'Tầng 2']],0,function(v){st.start=+v;draw();});slider(c,'Số vòng bánh quay quanh đường tròn',-2,2,0.25,st.turns,function(v){st.turns=v;draw();return v+'Bánh xe';});}
  ou=out(el);var cx=280,cy=425,R=170,ry=36,F=38,OFF=3;
  function P(th,h){return [cx+R*Math.cos(th),cy+ry*Math.sin(th)-h*F];}
  function draw(){s.innerHTML='';E('ellipse',{cx:cx,cy:cy,rx:R,ry:ry,fill:'none',stroke:C.k,'stroke-width':2.5},s);tx(s,cx+R+8,cy+6,'Không gian nền X (đường tròn)',{fill:C.k,'font-size':12});
    var pts=[];var t0=mode==='fiber'?-0.3:-4*Math.PI-0.3,t1=mode==='fiber'?4*Math.PI+0.3:10*Math.PI+0.3;for(var t=t0;t<=t1;t+=0.05){var q=P(t,t/(2*Math.PI)+OFF);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7c8794','stroke-width':2.5},s);tx(s,cx+R+8,P(0,OFF+2.2)[1],'Không gian phủ (xoắn ốc)',{fill:C.mu,'font-size':12});
    if(mode==='fiber'){var b=P(st.th,0);E('circle',{cx:b[0],cy:b[1],r:7,fill:C.r},s);
      for(var k=0;k<2;k++){var q=P(st.th,st.th/(2*Math.PI)+k+OFF);E('line',{x1:q[0],y1:q[1],x2:b[0],y2:b[1],stroke:C.rule,'stroke-dasharray':'4 3'},s);E('circle',{cx:q[0],cy:q[1],r:7,fill:C.b},s);tx(s,q[0]+9,q[1]+4,(k)+'tầng',{fill:C.b,'font-size':12});}
      ou.innerHTML='<p>Các điểm trên đường xoắn ốc ngay phía trên chấm đỏ ở đáy (màu xanh) = <b>thớ (fiber)</b>. Mỗi tầng một điểm, cách nhau rời rạc.</p><p class="g">Lấy một cung nhỏ quanh chấm đỏ, thì trên đó nằm các cung nhỏ tách rời theo từng tầng. Mỗi cái có hình dạng giống hệt cung bên dưới → “các bản sao giống hệt nhau cục bộ” chính là ý nghĩa của lớp phủ.</p>';}
    else{var T=st.turns*2*Math.PI,base=[],up=[];for(var i=0;i<=120;i++){var t2=T*i/120;var a=P(t2,0),q2=P(t2,t2/(2*Math.PI)+st.start+OFF);base.push(a[0].toFixed(1)+','+a[1].toFixed(1));up.push(q2[0].toFixed(1)+','+q2[1].toFixed(1));}
      E('polyline',{points:base.join(' '),fill:'none',stroke:C.a,'stroke-width':5,opacity:.8},s);E('polyline',{points:up.join(' '),fill:'none',stroke:C.a,'stroke-width':4},s);
      var s0=P(0,st.start+OFF),e0=P(T,T/(2*Math.PI)+st.start+OFF);E('circle',{cx:s0[0],cy:s0[1],r:7,fill:C.g},s);E('circle',{cx:e0[0],cy:e0[1],r:7,fill:C.r},s);
      var endF=st.start+st.turns;
      ou.innerHTML='<p>Từ đáy '+st.turns+'Đường quay bánh xe γ (vàng) → tầng xuất phát '+st.start+'đường γ̃ nâng lên từ tầng.</p><p class="g">Đích: <b>'+(Number.isInteger(endF)?endF+'tầng (ngay phía trên vị trí xuất phát)':'tầng '+Math.floor(endF)+'và '+Math.ceil(endF)+' giữa')+'</b>. Khi đã chọn tầng xuất phát thì đường đi lên chỉ có đúng một.</p>'+(Number.isInteger(st.turns)&&st.turns!==0?'<p class="a">Trên đáy đó là vòng quay về chỗ cũ, nhưng trên đường xoắn ốc thì '+Math.abs(st.turns)+'tầng '+(st.turns>0?'Đã đi lên':'Đã đi xuống')+'. Số vòng quấn được thể hiện qua chênh lệch tầng.</p>':'');}
  }
  draw();
};
DUELS.helix=function(){var end=0+1;return {fly:end!==0,robo:end===0,report:'Bạn đã nhấc lên một đường xuất phát từ tầng 0 và đi đúng một vòng quanh đường tròn đáy. Điểm đến là <b>tầng 1</b> — tầng ngay phía trên của cùng vị trí.'};};

/* n겹 덮개: 올 위의 일대일 대응, 층 바꾸기(덱 변환), 부분군과의 짝 */
W.ncover=function(el,o){
  var mode=o.mode||'lift',st={n:o.n||4,k:1,j:1},s=svg(el,600,300,'Vòng quấn n lớp và các điểm của thớ'),ou;
  var c=ctrl(el);slider(c,'số lớp n',2,12,1,st.n,function(v){st.n=v;draw();return v+'lớp';});
  if(mode==='lift')slider(c,'Số vòng bánh k cuốn trên nền',-3,3,1,st.k,function(v){st.k=v;draw();return v+'Bánh xe';});
  if(mode==='deck')slider(c,'Đổi tầng j',0,11,1,st.j,function(v){st.j=v;draw();return '+'+v;});
  ou=out(el);
  function draw(){s.innerHTML='';var n=st.n,cx=150,cy=150,Rb=110;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;var x=cx+Rb*Math.cos(a),y=cy+Rb*Math.sin(a);E('circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:C.b,'stroke-width':2},s);tx(s,x-(i>9?8:4),y+5,String(i),{fill:C.b,'font-weight':700,'font-size':12});}
    E('circle',{cx:cx,cy:cy,r:Rb,fill:'none',stroke:C.rule,'stroke-dasharray':'3 4'},s);tx(s,cx-40,cy+4,'trên sợi '+n+'điểm',{fill:C.mu,'font-size':12});
    var sh=mode==='lift'?st.k:mode==='deck'?st.j:0,map=[];
    for(var i2=0;i2<n;i2++){var tgt=((i2+sh)%n+n)%n;map.push(tgt);if(mode!=='galois'&&sh%n!==0){var a1=-Math.PI/2+i2*2*Math.PI/n,a2=-Math.PI/2+tgt*2*Math.PI/n;var p1=[cx+(Rb-16)*Math.cos(a1),cy+(Rb-16)*Math.sin(a1)],p2=[cx+(Rb-16)*Math.cos(a2),cy+(Rb-16)*Math.sin(a2)];
      E('path',{d:'M'+p1[0]+' '+p1[1]+' Q '+cx+' '+cy+' '+p2[0]+' '+p2[1],fill:'none',stroke:C.g,'stroke-width':1.6,opacity:.8},s);}}
    if(mode==='galois'){var dv=[];for(var d=1;d<=12;d++)if(12%d===0)dv.push(d);var xs=330;dv.forEach(function(d,i){var y=30+i*44;E('rect',{x:xs,y:y-18,width:250,height:32,rx:6,fill:d===n?'rgba(19,115,58,.15)':'#fff',stroke:d===n?C.g:C.rule},s);tx(s,xs+8,y+3,d+'ℤ nhóm con  ↔  '+d+'lớp phủ',{fill:d===n?C.g:C.k,'font-size':13});});}
    else{var tbl='';tx(s,330,40,mode==='lift'?'Vòng '+st.k+'Nếu cuốn bánh xe':'Đổi tầng +'+st.j,{fill:C.k,'font-weight':700});
      map.slice(0,8).forEach(function(t,i){tx(s,340,70+i*26,i+'tầng → '+t+'tầng',{fill:C.g,'font-size':13});});if(n>8)tx(s,340,70+8*26,'…',{fill:C.mu});}
    var bij=map.slice().sort(function(a,b){return a-b;}).every(function(v,i){return v===i;});
    if(mode==='lift')ou.innerHTML='<p>Xuất phát từ mỗi tầng và vòng quanh vòng đáy '+st.k+'Nâng đường quay bánh xe lên, tầng đích sẽ là '+map.join(', ')+'.</p><p class="g">Không có điểm đến nào bị trùng và cũng không thiếu tầng nào → tầng xuất phát và tầng đến <b>tương ứng một-một</b>'+(bij?'':' (xác nhận thất bại)')+'.</p>';
    else if(mode==='deck')ou.innerHTML='<p>Mọi tầng '+st.j+'Việc dịch chuyển lên trên theo từng tầng (lên trên tầng n lại về tầng 0) là “đổi tầng” (biến đổi deck): dù trượt cả lớp phủ thì trên nền cũng không thay đổi gì.</p><p class="g">'+st.n+'Đổi tầng trong lớp phủ lớp thì là +0, +1, …, +'+(st.n-1)+' — <b>'+st.n+'cách</b>. Làm hai lần thì là cộng (số dư '+st.n+'thành): ví dụ) +'+st.j+' Tiếp theo +'+st.j+' = +'+((2*st.j)%st.n)+'.</p>';
    else ou.innerHTML='<p><b>'+n+'lớp phủ</b> ↔ “'+n+'Họ các “vòng cuốn bội số của '+n+'ℤ.</p><p class="g">Mỗi ước của 12 có một cặp: 1, 2, 3, 4, 6, 12. Lớp phủ lớn (12 lớp) lại chồng thêm 3 lớp lên lớp phủ nhỏ (4 lớp) — quan hệ bao hàm giữa các nhóm con khớp với nhau theo chiều ngược lại, như 12ℤ ⊂ 4ℤ.</p>';}
  draw();
};
DUELS.deck=function(){var n=6,set={};for(var j=0;j<n;j++)set[j]=1;return {fly:Object.keys(set).length===6,robo:false,report:'Với lớp phủ 6 lớp, nếu đếm từng cách xoay nguyên cả tầng thì là +0, +1, +2, +3, +4, +5 — <b>6 cách</b>. Cách thứ 7 (+6) trùng với +0.'};};

/* 이산 공간에서 나가는 함수는 늘 연속 */
var TX={'시에르핀스키 {∅,{1},{1,2,3}}':[0,1,7],'사슬 {∅,{1},{1,2},{1,2,3}}':[0,1,3,7],'밀착 {∅,{1,2,3}}':[0,7]};
W.adjoint=function(el,o){
  var f=[0,1,2],sTop='discrete',xKey=Object.keys(TX)[0],ou;
  var c=ctrl(el);radio(c,'Các tập mở trên xuất phát S={a,b,c}:',[['discrete','Rời rạc (mọi tập đều mở)'],['indiscrete','Thô (chỉ ∅ và toàn bộ)']],sTop,function(v){sTop=v;draw();});
  var c2=ctrl(el);radio(c2,'Các tập mở trên đích X={1,2,3}:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});
  var c3=ctrl(el);['a','b','c'].forEach(function(p,i){H('span','glabel','f('+p+') =',c3);var bs=[1,2,3].map(function(v){return btn(c3,String(v),function(){f[i]=v-1;bs.forEach(function(x,j){x.setAttribute('aria-pressed',j===v-1?'true':'false');});draw();},v-1===f[i]);});});
  ou=out(el);
  function draw(){var T=TX[xKey],S=sTop==='discrete'?subsets(3):[0,7],bad=null;
    T.forEach(function(m){var pre=0;for(var i=0;i<3;i++)if(m>>f[i]&1)pre|=1<<i;if(S.indexOf(pre)<0&&!bad)bad=[m,pre];});
    ou.innerHTML='<p>f: a→'+(f[0]+1)+', b→'+(f[1]+1)+', c→'+(f[2]+1)+'</p><p>Kiểm tra liên tục: với mỗi tập mở của X, tập các điểm xuất phát dẫn tới nó (ảnh ngược) có mở trong S không?</p>'+(bad?'<p class="r"><b>Không liên tục</b> — tập mở của X '+lab(bad[0],3,['1','2','3'])+'Điểm xuất phát đến '+lab(bad[1],3,['a','b','c'])+'không mở trong S.</p>':'<p class="g"><b>Liên tục</b>'+(sTop==='discrete'?' — Nếu điểm xuất phát là rời rạc thì mọi tập con đều mở, nên hàm nào cũng liên tục.':'.')+'</p>');}
  draw();
};
/* 짝 관계 세어 보기: 연속 함수 Disc(S)→X 개수 = 그냥 함수 S→X 개수 */
W.homcount=function(el,o){
  var s=2,ou,xKey=Object.keys(TX)[0];var c=ctrl(el);slider(c,'Số điểm của S',1,4,1,s,function(v){s=v;draw();return v+'cái';});
  var c2=ctrl(el);radio(c2,'Cấu trúc của X:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});ou=out(el);
  function cntCont(Sopen){var T=TX[xKey],tot=Math.pow(3,s),ok=0;for(var code=0;code<tot;code++){var f=[],c3=code;for(var i=0;i<s;i++){f.push(c3%3);c3=Math.floor(c3/3);}
      var good=T.every(function(m){var pre=0;for(var i2=0;i2<s;i2++)if(m>>f[i2]&1)pre|=1<<i2;return Sopen(pre);});if(good)ok++;}return [ok,tot];}
  function draw(){var full=(1<<s)-1,d=cntCont(function(){return true;}),ind=cntCont(function(p){return p===0||p===full;});
    ou.innerHTML='<p>Hàm thường S→U(X) (mọi cách ghép đến X đã bỏ cấu trúc): 3^'+s+' = <b>'+d[1]+'</b> cái</p><p class="g">Các hàm liên tục từ S mang cấu trúc rời rạc đến X: <b>'+d[0]+'</b> cái → hai số <b>bằng nhau</b>. Đây chính là ý nghĩa của Hom(Disc(S), X) ≅ Hom(S, U(X)).</p><p class="a">So sánh: các hàm liên tục từ S mang cấu trúc tô kín đi tới '+ind[0]+'cái — không bằng nhau. Đó là lý do cấu trúc rời rạc đặc biệt.</p>';}
  draw();
};
DUELS.adjoint=function(){var T=[0,1,7],ok=0,tot=0;for(var code=0;code<27;code++){var f=[code%3,Math.floor(code/3)%3,Math.floor(code/9)];tot++;ok++;}return {fly:ok===tot,robo:ok<tot,report:'Khi xuất phát là không gian rời rạc {a,b,c} và đích là không gian Sierpiński {1,2,3}, hàm khả dĩ '+tot+'cái đã được kiểm tra toàn bộ. Những cái liên tục: <b>'+ok+'cái</b> (tất cả).'};};

/* 울트라필터 점검기 (점 4개) */
W.ultra=function(el,o){
  var n=4,names=['1','2','3','4'],full=15,on={};
  var P={'점 2를 담은 모든 집합':subsets(4).filter(function(m){return m&2;}),'2와 3을 담은 모든 집합':subsets(4).filter(function(m){return (m&6)===6;}),'절반 넘는 집합 (3개 이상)':subsets(4).filter(function(m){var c=0;for(var i=0;i<4;i++)c+=m>>i&1;return c>=3;})};
  var c=ctrl(el);H('span','glabel','Họ đã định trước:',c);Object.keys(P).forEach(function(k){btn(c,k,function(){on={};P[k].forEach(function(m){on[m]=1;});draw();});});btn(c,'Tắt tất cả',function(){on={};draw();});
  var g=H('div','ctrl',null,el);var bs=subsets(4).map(function(m){var b=btn(g,lab(m,4,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var F=Object.keys(on).filter(function(k){return on[k];}).map(Number),S={};F.forEach(function(m){S[m]=1;});bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r0=!S[0]&&F.length>0,r1=F.every(function(a){return F.every(function(b){return S[a&b];});}),r2=F.every(function(a){return subsets(4).every(function(b){return (b&a)!==a||S[b];});});
    var r3=subsets(4).every(function(a){return S[a]||S[full^a];});var miss=subsets(4).filter(function(a){return !S[a]&&!S[full^a];})[0];
    ou.innerHTML='<p>Những gì được chọn làm “tập lớn” '+F.length+'cái</p><p class="'+(r0?'g':'r')+'">Tập rỗng không “lớn” (và phải chọn ít nhất một phần tử): '+(r0?'Đạt':'Thất bại')+'</p><p class="'+(r1?'g':'r')+'">Phần giao của hai tập “lớn” cũng “lớn”: '+(r1?'Đạt':'Thất bại')+'</p><p class="'+(r2?'g':'r')+'">Tập chứa một tập “lớn” cũng “lớn”: '+(r2?'Đạt':'Thất bại')+'</p>'+
      (r0&&r1&&r2?'<p class="g">Đây là <b>bộ lọc (filter)</b>.</p>':'')+'<p class="'+(r3?'g':'a')+'">Với mọi tập A, hoặc A hoặc phần bù của A là “lớn”: '+(r3?'Đạt':'Thất bại — ví dụ: '+lab(miss,4,names)+'độ '+lab(full^miss,4,names)+'Chưa chọn độ nào')+'</p>'+
      (r0&&r1&&r2&&r3?'<p class="g">Đây là <b>ultrafilter</b>. Nếu số điểm hữu hạn thì ultrafilter nhất thiết có dạng “mọi tập chứa một điểm nào đó”.</p>':'');}
  draw();
};
DUELS.ultra=function(){var full=15,cnt=0;for(var mask=0;mask<65536;mask++){if(mask&1)continue;var F=[];for(var i=0;i<16;i++)if(mask>>i&1)F.push(i);if(!F.length)continue;var S={};F.forEach(function(m){S[m]=1;});
    if(!F.every(function(a){return F.every(function(b){return S[a&b];});}))continue;if(!F.every(function(a){for(var b=0;b<16;b++)if((b&a)===a&&!S[b])return false;return true;}))continue;
    var u=true;for(var a=0;a<16;a++)if(!S[a]&&!S[full^a]){u=false;break;}if(u)cnt++;}
  return {fly:cnt===4,robo:cnt>4,report:'Đã kiểm tra toàn bộ 65.536 họ tập con của {1,2,3,4}. Ultrafilter là <b>'+cnt+'cái</b> — dạng chứa từng điểm 1, 2, 3, 4.'};};

/* 무한으로 가는 길: 꼬리에서 보는 큰 집합, 그리고 수열의 끝값 */
W.paths=function(el,o){
  var mode=o.mode||'vote',pathK='even',ou;var PATHS={even:['Đường số chẵn 2, 4, 6, …',function(n){return n%2===0;}],odd:['Các đường lẻ 1, 3, 5, …',function(n){return n%2===1;}],three:['Đường bội số của 3: 3, 6, 9, …',function(n){return n%3===0;}],all:['Mọi số tự nhiên 1, 2, 3, …',function(){return true;}]};
  var SETS=[['Số chẵn',function(n){return n%2===0;}],['Bội số của 3',function(n){return n%3===0;}],['Số lớn hơn 10',function(n){return n>10;}],['Từ 1 đến 50',function(n){return n<=50;}],['Bội số của 6',function(n){return n%6===0;}]];
  var s=svg(el,640,mode==='vote'?120:220,'Số tự nhiên từ 1 đến 60 và đường đã chọn');var c=ctrl(el);radio(c,'Đường đi ra vô cực:',Object.keys(PATHS).map(function(k){return [k,PATHS[k][0]];}),pathK,function(v){pathK=v;draw();});ou=out(el);
  function draw(){s.innerHTML='';var on=PATHS[pathK][1];
    if(mode==='vote'){for(var n=1;n<=60;n++){var x=12+(n-1)*10.3;E('rect',{x:x,y:40,width:8,height:30,fill:on(n)?C.b:C.panel||'#eef2f6'},s);if(n%10===0)tx(s,x-4,90,String(n),{fill:C.mu,'font-size':10});}
      var rows=SETS.map(function(st){var tail=[];for(var m=1;m<=600;m++)if(on(m))tail.push(st[1](m));var last=tail.slice(-40);var all=last.every(Boolean),none=last.every(function(v){return !v;});
        return '<tr><td>'+st[0]+'</td><td>'+(all?'<b style="color:var(--gfp)">Lớn</b> (chứa toàn bộ phần đuôi của đường)':none?'<b style="color:var(--eye)">Nhỏ</b> (không chứa phần đuôi nào của đường)':'<b style="color:var(--amber)">Chưa được quyết định</b> — cần ultrafilter quyết định thay')+'</td></tr>';}).join('');
      ou.innerHTML='<p>Đường đã chọn: <b>'+PATHS[pathK][0]+'</b>. Kích thước tập được xét bằng việc nó chứa bao nhiêu “phần đuôi” của đường này.</p><div class="tw"><table class="tb"><tbody>'+rows+'</tbody></table></div><p class="note">Độ dài khác nhau thì kết luận cũng khác → mỗi cách tiến ra vô hạn sinh ra một “điểm ở vô cực” khác nhau.</p>';}
    else{var f=function(n){return n%2===0?1:-1;},vals=[];for(var n2=1;n2<=40;n2++){var x2=20+(n2-1)*15,v=f(n2),y=110-v*70;E('line',{x1:x2,y1:110,x2:x2,y2:y,stroke:on(n2)?C.b:C.rule,'stroke-width':6},s);if(on(n2))vals.push(v);}
      E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);tx(s,600,30,'+1',{fill:C.mu});tx(s,600,196,'−1',{fill:C.mu});
      var last=vals.slice(-10),lim=last.every(function(v){return v===last[0];})?last[0]:null;
      ou.innerHTML='<p>Dãy f(n) = (−1)ⁿ (chẵn thì +1, lẻ thì −1). Chỉ những giá trị trên đường đã chọn được tô xanh.</p><p class="'+(lim!=null?'g':'a')+'">'+(lim!=null?'Đi theo đường này thì giá trị là <b>'+(lim>0?'+1':'−1')+'</b> hội tụ về → tại “điểm ở vô cực” này, giá trị của f là '+(lim>0?'+1':'−1')+'.':'Khi đi theo mọi số tự nhiên, +1 và −1 xen kẽ nhau nên không hội tụ. Trong Stone-Čech, ultrafilter chọn một trong hai phía chẵn hoặc lẻ làm “tập lớn”, nên tại mọi điểm ở vô cực giá trị đều được xác định duy nhất.')+'</p>';}
  }
  draw();
};

/* 캔터 집합: 0으로 모여드는 조각들, 열린 집합의 닫힘이 열려 있지 않음 */
W.cantor=function(el,o){
  var s=svg(el,640,230,'Các bước của tập Cantor từ 0 đến 1'),alt=true,zoom=0,ou;
  var c=ctrl(el);btn(c,'Chọn cách bỏ qua từng mảnh một',function(b){alt=!alt;b.setAttribute('aria-pressed',alt);draw();},true);slider(c,'Phóng to gần 0',0,4,1,zoom,function(v){zoom=v;draw();return '×'+Math.pow(3,v);});ou=out(el);
  function pieces(L){var a=[[0,1]];for(var l=0;l<L;l++){var b=[];a.forEach(function(p){var t=(p[1]-p[0])/3;b.push([p[0],p[0]+t],[p[1]-t,p[1]]);});a=b;}return a;}
  function draw(){s.innerHTML='';var sc=Math.pow(3,zoom),X=function(v){return 20+v*sc*600;};
    for(var L=0;L<=6;L++){pieces(L).forEach(function(p){if(X(p[0])>640)return;E('rect',{x:X(p[0]),y:10+L*20,width:Math.max(1,(p[1]-p[0])*sc*600),height:10,fill:C.mu},s);});}
    var y0=170;var chosen=[];for(var k=1;k<=12;k++){var lo=2/Math.pow(3,k+1)*1,hi=1/Math.pow(3,k);var pick=alt?k%2===1:true;if(pick)chosen.push([lo,hi]);
      if(X(lo)<640)E('rect',{x:X(lo),y:y0,width:Math.max(1.5,(hi-lo)*sc*600),height:16,fill:pick?C.g:'#fff',stroke:pick?C.g:C.rule},s);}
    E('circle',{cx:X(0),cy:y0+8,r:5,fill:C.r},s);tx(s,X(0)+2,y0+36,'0',{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>Các mảnh xanh lá U = các mảnh co dần về 0 trong tập Cantor'+(alt?'chọn cách bỏ qua từng cái một':'chọn tất cả')+'. Mỗi mảnh vừa mở vừa đóng nên U là tập mở.</p>'+(alt?'<p class="r">Bao đóng của U (lấp đầy đến tận biên) = U ∪ {0}. Nhưng quanh 0 dù nhỏ đến đâu cũng chứa mảnh trắng không được chọn, nên U ∪ {0} <b>không mở</b>. → Tập Cantor không phải “không gian rời rạc hoàn toàn”.</p>':'<p class="a">Lần này quanh điểm 0 gần như được lấp đầy bởi các mảnh xanh lá. Để thấy phản ví dụ, hãy bật “chọn xen kẽ”.</p>');}
  draw();
};

/* 2진 정수: 나머지들의 맞물림 / 어떤 정수든 넣어 보기 */
W.padic=function(el,o){
  var mode=o.mode||'tower',st={r:[1,3,3,11],v:-1},ou;
  var s=svg(el,640,mode==='tower'?260:150,'Các tầng theo số dư khi chia cho lũy thừa của 2');var c=ctrl(el);
  if(mode==='tower'){[2,4,8,16].forEach(function(m,i){H('span','glabel',m+'số dư khi chia cho:',c);var inp=H('input',null,null,c);inp.type='range';inp.min=0;inp.max=m-1;inp.step=1;inp.value=st.r[i];inp.setAttribute('aria-label',m+'số dư khi chia cho ');var v=H('span','val',String(st.r[i]),c);inp.oninput=function(){st.r[i]=+inp.value;v.textContent=inp.value;draw();};});}
  else slider(c,'Số nguyên',-20,20,1,st.v,function(v){st.v=v;draw();return String(v);});
  ou=out(el);
  function draw(){s.innerHTML='';
    if(mode==='tower'){var ms=[2,4,8,16],bad=[];for(var i=0;i<3;i++)if(st.r[i+1]%ms[i]!==st.r[i])bad.push(i);
      ms.forEach(function(m,i){var y=30+i*62;tx(s,10,y+5,'÷'+m,{fill:C.mu,'font-weight':700});for(var r=0;r<m;r++){var x=80+r*(540/m)+540/m/2;E('circle',{cx:x,cy:y,r:Math.min(12,220/m),fill:r===st.r[i]?(bad.indexOf(i-1)>=0||bad.indexOf(i)>=0?C.r:C.g):'#fff',stroke:C.k},s);if(m<=8)tx(s,x-4,y+4,String(r),{fill:r===st.r[i]?'#fff':C.k,'font-size':11});}
        if(i<3){var x1=80+st.r[i+1]*(540/ms[i+1])+540/ms[i+1]/2,x0=80+(st.r[i+1]%m)*(540/m)+540/m/2;E('line',{x1:x1,y1:y+62-12,x2:x0,y2:y+12,stroke:bad.indexOf(i)>=0?C.r:C.g,'stroke-width':2},s);}});
      ou.innerHTML=bad.length?'<p class="r">Không khớp nhau: '+bad.map(function(i){return ms[i+1]+'số dư khi chia cho '+st.r[i+1]+'lại '+ms[i]+'chia cho '+(st.r[i+1]%ms[i])+'nhưng tầng trên là '+st.r[i];}).join(' / ')+'</p>':'<p class="g"><b>Mọi tầng đều khớp với nhau.</b> Chia lại phần dư của tầng dưới theo kích thước tầng trên thì được phần dư của tầng trên. Một dãy các phần dư khớp nhau mãi như vậy chính là một “số nguyên nhị phân”, và tập hợp mọi dãy như thế là giới hạn ngược.</p>';}
    else{var v=st.v,rows='',digs=[];for(var k=1;k<=10;k++){var m=Math.pow(2,k),r=((v%m)+m)%m;digs.push(r>=m/2?1:0);if(k<=6)rows+='<tr><td>÷'+m+'</td><td>'+r+'</td></tr>';}
      digs.reverse().forEach(function(d,i){var x=60+i*52;E('rect',{x:x,y:40,width:44,height:44,rx:6,fill:d?C.b:'#fff',stroke:C.b},s);tx(s,x+17,68,String(d),{fill:d?'#fff':C.b,'font-weight':700,'font-size':16});});
      tx(s,10,68,'…',{fill:C.mu,'font-size':20});tx(s,60,120,'← Dãy số nhị phân kéo dài vô hạn sang trái (đầu bên phải là hàng đơn vị)',{fill:C.mu,'font-size':12});
      ou.innerHTML='<p>'+v+'số dư khi chia cho 2, 4, 8, …: <table class="tb" style="min-width:0;width:auto"><tbody>'+rows+'</tbody></table></p>'+(v<0?'<p class="g">Các dãy phần dư của số âm cũng khớp rất tốt. Ví dụ −1 ở mọi tầng đều là “phần dư đầy” (1, 3, 7, 15, …) → nhị phân …1111. Cộng thêm 1 thì nhớ dồn vô hạn về phía trước và thành …0000 = 0.</p>':'<p class="note">Với số dương, phía trái cuối cùng được lấp bằng 0. Hãy thử nhập số âm.</p>');}
  }
  draw();
};
DUELS.padic=function(){var ok=true,rs=[];for(var k=1;k<=8;k++){var m=Math.pow(2,k),r=((-1%m)+m)%m;rs.push(r);if(k>1&&r%(m/2)!==rs[k-2])ok=false;}return {fly:ok,robo:!ok,report:'Số dư của −1 khi chia cho 2, 4, 8, …, 256: '+rs.join(', ')+'. Chia tầng dưới theo kích thước tầng trên thì được tầng trên → sự khớp <b>'+(ok?'Thành công':'Thất bại')+'</b>. Dưới dạng nhị phân là …11111111.'};};

/* 기타 대결 판정 */
DUELS.shrink=function(){return {fly:true,robo:false,report:'Chồng các khoảng (−1/n, 1/n) với n = 1, 2, …, 1000 thì còn lại khoảng mở có độ rộng 0.002; nhưng nếu chồng mãi không dừng thì chỉ còn <b>điểm 0</b> = {0}. {0} không có khoảng trống xung quanh nên không phải tập mở.'};};
DUELS.disc4=function(){var k=0;for(var m=0;m<16;m++)k++;return {fly:k===16,robo:k===8,report:'Nếu đếm từng tập con của {1,2,3,4} từ ∅ đến toàn bộ thì được <b>'+k+'cái</b> = 2⁴. Trong tôpô rời rạc, tất cả đều là tập mở.'};};
DUELS.top3=function(){var subs=U.subsets(3),c=0;for(var mask=0;mask<256;mask++){if(!(mask&1)||!(mask>>7&1))continue;var T=[];for(var i=0;i<8;i++)if(mask>>i&1)T.push(i);var r=isTop(T,3);if(r.r1&&r.r2&&r.r3)c++;}
  return {fly:c===29,robo:c===8,report:'Đã kiểm tra toàn bộ 256 họ tập con của tập 3 điểm. Tôpô thỏa mãn cả ba quy tắc là <b>'+c+'cách</b>.'};};
})();

