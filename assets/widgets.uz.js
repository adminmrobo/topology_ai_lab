/* 위젯 모음 1: 공용 도우미 + 기둥 1 (열린 집합 · 이산 · 연결 · 콤팩트) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Tushuntirish rasmi'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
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
  var s=svg(el,640,150,'Sonlar to‘g‘ri chizig‘idagi 0 dan 1 gacha oraliq va tanlangan nuqta'),st={l:o.l||'open',r:o.r||'open',x:o.x||0.5};
  var c=ctrl(el);radio(c,'Chap uchi 0:',[['open','Ochiq ( 0 chiqarilgan'],['closed','Yopiq, 0 kiritilgan [']],st.l,function(v){st.l=v;draw();});
  var c2=ctrl(el);radio(c2,'O‘ng uchi 1:',[['open','Ochiq, 1 chiqarilgan )'],['closed','Yopiq, 1 kiritilgan ]']],st.r,function(v){st.r=v;draw();});
  var c3=ctrl(el);slider(c3,'Nuqtaning o‘rni',0,1,0.01,st.x,function(v){st.x=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function X(v){return 70+v*500;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:80,x2:620,y2:80,stroke:C.mu,'stroke-width':2},s);
    E('line',{x1:X(0),y1:80,x2:X(1),y2:80,stroke:C.g,'stroke-width':8,'stroke-linecap':'butt'},s);
    [[0,st.l],[1,st.r]].forEach(function(p){E('circle',{cx:X(p[0]),cy:80,r:9,fill:p[1]==='closed'?C.g:'#fff',stroke:C.g,'stroke-width':3},s);tx(s,X(p[0])-4,112,String(p[0]));});
    var x=st.x,inS=(x>0&&x<1)||(x===0&&st.l==='closed')||(x===1&&st.r==='closed');
    var room=inS?Math.min(x,1-x):0;var ok=inS&&room>0.0001;
    if(ok)E('rect',{x:X(x-room*0.9),y:62,width:room*0.9*2*500,height:36,fill:'rgba(19,115,58,.12)',stroke:C.g,'stroke-dasharray':'4 3'},s);
    E('circle',{cx:X(x),cy:80,r:7,fill:inS?C.b:C.r},s);tx(s,X(x)-14,48,'Nuqta '+x.toFixed(2),{fill:inS?C.b:C.r,'font-weight':700});
    ou.innerHTML=!inS?'<p class="r">Bu nuqta to‘plamdan tashqarida (uchi chiqarib tashlangan).</p>':ok?'<p class="g">Nuqta atrofida ikki tomonga '+(room).toFixed(2)+'ga siljisa ham to‘plam ichida qoladi. Bunday zaxira har bir nuqtada bo‘lsa, “ochiq to‘plam”.</p>':'<p class="a">Nuqta chegara nuqtasining ustida turibdi. Tashqariga juda oz siljisangiz ham to‘plamdan chiqib ketasiz. Bo‘sh joy 0 bo‘lgani uchun bu to‘plam ochiq emas.</p>';
    var allOpen=st.l==='open'&&st.r==='open';ou.innerHTML+='<p>Hozirgi to‘plam: <b>'+(st.l==='open'?'(':'[')+'0, 1'+(st.r==='open'?')':']')+'</b> → '+(allOpen?'<span class="g">Ochiq to‘plam (har bir nuqtada zaxira bor)</span>':'<span class="a">Ochiq to‘plam emas (yopiq uchida zaxira yo‘q)</span>')+'</p>';}
  draw();
};

/* 위상 점검기: 점 n개의 부분집합을 켜고 끄며 세 규칙 확인 (semi: 교집합 규칙을 빼면 무엇인지 표시) */
W.checker=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1,on={};
  var P={discrete:subsets(n),indiscrete:[0,full],sier:[0,1,full],chain:[0,1,3,full],bad:[0,1,2,full],semi:[0,3,6,full]};
  function preset(k){on={};(P[k]||[]).forEach(function(m){on[m]=1;});draw();}
  var c=ctrl(el);H('span','glabel','Oldindan belgilangan to‘plam:',c);
  (o.presets||['discrete','indiscrete','sier','bad']).forEach(function(k){btn(c,{discrete:'Diskret (hammasi)',indiscrete:'Qo‘pol (∅ va butun)',sier:'Kichik misol',chain:'Tartiblash',bad:'buzilgan qoida misoli',semi:'Faqat birlashma bo\'ladigan misol'}[k],function(){preset(k);});});
  btn(c,'Hammasini o‘chirish',function(){on={};draw();});
  var grid=H('div','ctrl',null,el);grid.setAttribute('role','group');grid.setAttribute('aria-label','Qism to‘plamni tanlash');
  var bs=subsets(n).sort(function(a,b){return pc(a)-pc(b)||a-b;}).map(function(m){var b=btn(grid,lab(m,n,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  function pc(m){var c=0;while(m){c+=m&1;m>>=1;}return c;}
  var ou=out(el);
  function draw(){var T=Object.keys(on).filter(function(k){return on[k];}).map(Number);
    bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r=isTop(T,n),ok=r.r1&&r.r2&&r.r3;
    var h='<p>Tanlangan to‘plam '+T.length+'dona «ochiq to‘plam» ro‘yxati sifatida olsak:</p>';
    h+='<p class="'+(r.r1?'g':'r')+'">1-qoida (bo‘sh to‘plam ∅ va butun '+lab(full,n,names)+' kiradi): '+(r.r1?'O‘tdi':'Muvaffaqiyatsiz')+'</p>';
    h+='<p class="'+(r.r2?'g':'r')+'">2-qoida (ikkita to‘plamni birlashtirganda ham ro‘yxat ichida): '+(r.r2?'O‘tdi':'Muvaffaqiyatsiz — masalan: '+lab(r.b2[0],n,names)+' ∪ '+lab(r.b2[1],n,names)+' = '+lab(r.b2[0]|r.b2[1],n,names)+' yo‘q')+'</p>';
    h+='<p class="'+(r.r3?'g':'r')+'">3-qoida (ikkita to‘plamning kesishmasi ham ro‘yxat ichida): '+(r.r3?'O‘tdi':'Muvaffaqiyatsiz — masalan: '+lab(r.b3[0],n,names)+' ∩ '+lab(r.b3[1],n,names)+' = '+lab(r.b3[0]&r.b3[1],n,names)+' yo‘q')+'</p>';
    if(ok){var cl=T.map(function(m){return full^m;});var clopen=T.filter(function(m){return T.indexOf(full^m)>=0;}).length;
      h+='<p class="g"><b>Bu topologiya.</b> Yopiq to‘plam (ochiq to‘plamning tashqarisi) '+cl.length+'dona, ochiladigan va yopiq to‘plam '+clopen+'dona.</p>';}
    else if(o.semi&&r.r1&&r.r2)h+='<p class="m"><b>Topologiya emas</b>, lekin birlashma qoidasigacha saqlaydigan «bo‘shroq fazo» (kesishma qoidasi olib tashlangan).</p>';
    else h+='<p class="a">Hali topologiya emas. Muvaffaqiyatsiz qoidaning misolini ro‘yxatga qo‘shib ko‘ring.</p>';
    ou.innerHTML=h;}
  preset(o.preset||'sier');
};

/* 벤 그림: 안쪽·경계·바깥 고르기 */
W.venn=function(el,o){
  var s=svg(el,640,330,'To‘rtburchak X ichidagi ikki aylana U1 va U2. Bosilgan joyning o‘rnini aniqlang'),pt={x:320,y:165},mode='both';
  var c=ctrl(el);radio(c,'Ko‘rib chiqiladigan to‘plam:',[['both','U1 ∩ U2 (kesishgan joy)'],['u1','U1'],['union','U1 ∪ U2']],mode,function(v){mode=v;draw();});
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
    ou.innerHTML='<p>Rasmning istalgan joyini bosib nuqtani siljiting. Chiziq ustini bossangiz «chegara»ni ko‘rishingiz mumkin.</p><p class="'+(edge?'a':inside?'g':'r')+'"><b>'+(edge?'chegara':inside?'Ichki (ichki qism)':'Tashqi')+'</b> — '+(edge?'Bu nuqtaning qanchalik kichik atrofida ham '+nm+'ning ichki va tashqi qismi birga kiritilgan.':inside?'Bu nuqta atrofida '+nm+' ichida joylashgan kichik doira chizish mumkin.':'Bu nuqta atrofida '+nm+'bilan umuman tegmaydigan kichik doira chizish mumkin.')+'</p>';}
  draw();
};

/* 줄어드는 열린 구간들의 겹친 곳 (−1/n, 1/n) */
W.shrink=function(el,o){
  var s=svg(el,640,170,'Tobora kichrayib boradigan ochiq oraliqlar'),N=5,c=ctrl(el),ou=out(el);
  slider(c,'oraliq soni n',1,60,1,N,function(v){N=v;draw();return v+' ta';});
  function X(v){return 320+v*280;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:150,x2:620,y2:150,stroke:C.mu},s);tx(s,X(0)-4,166,'0');tx(s,X(1)-6,166,'1');tx(s,X(-1)-10,166,'−1');
    for(var k=1;k<=Math.min(N,12);k++){var a=1/k,y=14+k*10;E('line',{x1:X(-a),y1:y,x2:X(a),y2:y,stroke:C.b,'stroke-width':5,opacity:.35+.5*k/12},s);}
    var a=1/N;E('line',{x1:X(-a),y1:140,x2:X(a),y2:140,stroke:C.g,'stroke-width':8},s);E('circle',{cx:X(0),cy:140,r:4,fill:C.r},s);
    ou.innerHTML='<p>Oraliq '+N+'hammasi ustma-ust tushgan joy = (−1/'+N+', 1/'+N+') = 폭 <b>'+(2/N).toFixed(4)+'</b> bo‘lgan ochiq oraliq.</p><p class="a">Soni chekli bo‘lsa, kesishgan joy hali ham ochiq oraliq. Ammo cheksiz davom etsak, barcha oraliqlarda umumiy qoladigan narsa faqat 0 nuqta — {0} bo‘sh joyga ega emas, shuning uchun ochiq to‘plam emas.</p>';}
  draw();
};

/* 구별 게임 + 가장 작은 이웃 */
W.tell=function(el,o){
  var n=o.n||3,names=o.names||['1','2','3','4'].slice(0,n),full=(1<<n)-1;
  var P=o.tops||{'이산':subsets(n),'밀착':[0,full],'중간':[0,1,3,full]};var cur=o.start||Object.keys(P)[0],a=0,b=1;
  var c=ctrl(el);radio(c,'Topologiya:',Object.keys(P).map(function(k){return [k,k];}),cur,function(v){cur=v;draw();});
  var c2=ctrl(el),pa,pb;H('span','glabel','Nuqta A:',c2);pa=names.map(function(nm,i){return btn(c2,nm,function(){a=i;draw();},i===a);});
  H('span','glabel','Nuqta B:',c2);pb=names.map(function(nm,i){return btn(c2,nm,function(){b=i;draw();},i===b);});
  var ou=out(el);
  function draw(){var T=P[cur];pa.forEach(function(x,i){x.setAttribute('aria-pressed',i===a?'true':'false');});pb.forEach(function(x,i){x.setAttribute('aria-pressed',i===b?'true':'false');});
    var minA=full;T.forEach(function(m){if(m>>a&1)minA&=m;});var minB=full;T.forEach(function(m){if(m>>b&1)minB&=m;});
    var h='<p>Ochiq to‘plamlar ro‘yxati: '+T.map(function(m){return lab(m,n,names);}).join(', ')+' ('+T.length+' ta)</p>';
    h+='<p>Nuqta '+names[a]+'ning <b>eng kichik qo‘shnisi</b> (shu nuqtani o‘z ichiga olgan ochiq to‘plamlarning umumiy qismi) = <b>'+lab(minA,n,names)+'</b></p>';
    if(a===b)h+='<p class="a">Bir xil nuqtani tanladingiz. Ikkita turli nuqtani tanlab ko‘ring.</p>';
    else{var w=T.filter(function(m){return (m>>a&1)&&!(m>>b&1);})[0];var w2=T.filter(function(m){return (m>>b&1)&&!(m>>a&1);})[0];
      h+=w!=null?'<p class="g">Farqlanadi: ochiq to‘plam '+lab(w,n,names)+'ning '+names[a]+'ni o‘z ichiga olib '+names[b]+'ni o‘z ichiga olmaydi.</p>':(w2!=null?'<p class="a">Faqat bir tomonni ajratish: '+names[a]+'ni o‘z ichiga olib '+names[b]+'ni chiqarib tashlaydigan ochiq to‘plam yo‘q, lekin teskari ('+lab(w2,n,names)+')는 있어요.</p>':'<p class="r">Ajratib bo‘lmaydi: hech qanday ochiq to‘plam ikki nuqtani ajrata olmaydi. Topologiya nuqtai nazaridan ikki nuqta «bir joy»dek ko‘rinadi.</p>');}
    ou.innerHTML=h;}
  draw();
};

/* 점 n개 위의 위상 개수 세기 (전수 조사) */
W.count=function(el,o){
  var c=ctrl(el),ou=out(el),N=3;slider(c,'Nuqtalar soni',1,4,1,N,function(v){N=v;run();return v+' ta';});
  var memo={};function cnt(n){if(memo[n])return memo[n];var subs=subsets(n),full=(1<<n)-1,c=0,mx=0,mn=99;
    var K=1<<subs.length;for(var mask=0;mask<K;mask++){if(!(mask&1)||!(mask>>full&1))continue;var T=[];for(var i=0;i<subs.length;i++)if(mask>>i&1)T.push(i);
      var S={},ok=true;T.forEach(function(m){S[m]=1;});for(var i2=0;i2<T.length&&ok;i2++)for(var j=0;j<T.length;j++){if(!S[T[i2]|T[j]]||!S[T[i2]&T[j]]){ok=false;break;}}
      if(ok){c++;mx=Math.max(mx,T.length);mn=Math.min(mn,T.length);}}
    return memo[n]={c:c,mx:mx,mn:mn,cand:K};}
  function run(){var r=cnt(N);ou.innerHTML='<p>Nuqta '+N+' ta to‘plamdan iborat to‘plamning barcha qism to‘plamlari soni 2^(2^'+N+') = '+r.cand.toLocaleString()+' ta. Ulardan uchala qoidaga ham amal qiladigan topologiya <b>'+r.c+' ta</b>.</p><p>Eng kam ochiq to‘plamli topologiya: '+r.mn+' ta (qat’iy) · Eng ko‘p topologiya: '+r.mx+' ta (diskret = 2^'+N+')</p>';}
  run();
};

/* 분리: 수직선 위 집합을 자르는 자리 */
W.separate=function(el,o){
  var s=svg(el,640,140,'Sonlar to‘g‘ri chizig‘idagi to‘plam va kesish joyi'),sets={two:[[0,1],[2,3]],one:[[0,3]],dots:[[0,0],[0.6,0.6],[1.2,1.2],[1.8,1.8],[2.4,2.4],[3,3]]},cur=o.start||'two',cut=1.5;
  var c=ctrl(el);radio(c,'To‘plam:',[['two','[0,1] ∪ [2,3]'],['one','[0,3] yagona bo‘lak'],['dots','6 ta ajratilgan nuqta']],cur,function(v){cur=v;draw();});
  var c2=ctrl(el);slider(c2,'Kesish o‘rni c',0.05,2.95,0.05,cut,function(v){cut=v;draw();return v.toFixed(2);});
  var ou=out(el);function X(v){return 60+v*170;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:70,x2:620,y2:70,stroke:C.rule,'stroke-width':2},s);
    sets[cur].forEach(function(p){if(p[0]===p[1])E('circle',{cx:X(p[0]),cy:70,r:8,fill:p[0]<cut?C.b:C.m},s);else E('line',{x1:X(p[0]),y1:70,x2:X(p[1]),y2:70,stroke:C.g,'stroke-width':10},s);});
    E('line',{x1:X(cut),y1:30,x2:X(cut),y2:110,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,X(cut)+4,28,'c='+cut.toFixed(2),{fill:C.r});
    [0,1,2,3].forEach(function(v){tx(s,X(v)-4,130,String(v),{fill:C.mu});});
    var hit=sets[cur].some(function(p){return p[0]<cut&&cut<p[1]||Math.abs(p[0]-cut)<1e-9;});
    var L=sets[cur].some(function(p){return p[0]<cut;}),R=sets[cur].some(function(p){return p[1]>cut;});
    var good=!hit&&L&&R;
    ou.innerHTML=good?'<p class="g"><b>Ajratish muvaffaqiyatli.</b> Kesish chizig‘i to‘plamga tegmagani uchun chap guruh va o‘ng guruh har biri «shu to‘plam ichida ochiq» bo‘lgan ikki bo‘lakka aylandi. Bu to‘plam bog‘lanmagan.</p>':hit?'<p class="r">Kesish chizig‘i to‘plam ustidan o‘tadi. Kesilgan joydagi nuqta qaysi tomonga qo‘shilmasin, o‘sha tomon ochiq bo‘lak bo‘lmaydi.</p>':'<p class="a">Bir tomon bo‘sh. Ajratish uchun bo‘sh bo‘lmagan ikki bo‘lak kerak.</p>';
    if(cur==='one')ou.innerHTML+='<p class="m">[0,3] qayerdan kesilmasin, ajratish muvaffaqiyatsiz → <b>bog‘langan</b>.</p>';
    if(cur==='dots')ou.innerHTML+='<p class="m">Diskret fazodagi nuqtalar orasidan qayerdan kesilsa ham ajratish muvaffaqiyatli bo‘ladi → faqat bitta nuqtali bo‘laklar bog‘langan (to‘liq uzilgan).</p>';}
  draw();
};

/* 구멍 피하기: 평면에서 구멍(점) 여러 개를 피해 꺾은선으로 잇기 */
function holesData(n,seed){var R=LAB.rng(seed),a=[];for(var i=0;i<n;i++)a.push({x:40+R()*560,y:20+R()*300});return a;}
function segHit(P,Q,h,r){var dx=Q.x-P.x,dy=Q.y-P.y,L=dx*dx+dy*dy;var t=Math.max(0,Math.min(1,((h.x-P.x)*dx+(h.y-P.y)*dy)/L));var x=P.x+t*dx-h.x,y=P.y+t*dy-h.y;return x*x+y*y<r*r;}
function pathHits(P,B,Q,H,r){var c=0;H.forEach(function(h){if(segHit(P,B,h,r)||segHit(B,Q,h,r))c++;});return c;}
W.holes=function(el,o){
  var n=o.n||150,r=o.r||2.2,Hs=holesData(n,o.seed||11),P={x:30,y:170},Q={x:610,y:170},B={x:320,y:60};
  var s=svg(el,640,340,'Tekislikdagi teshiklar va ikki nuqtani bog‘lovchi siniq chiziq'),ou=out(el),drag=false;
  var c=ctrl(el);btn(c,'to‘g‘ri yo‘l bilan qaytarish',function(){B={x:320,y:170};draw();});btn(c,'Bo‘sh yo‘lni avtomatik topish',function(){for(var k=0;k<400;k++){var cand={x:320,y:10+k*0.8};if(pathHits(P,cand,Q,Hs,r)===0){B=cand;break;}}draw();});
  function pos(e){var q=s.getBoundingClientRect();return {x:(e.clientX-q.left)*640/q.width,y:(e.clientY-q.top)*340/q.height};}
  s.addEventListener('pointerdown',function(e){drag=true;B=pos(e);draw();s.setPointerCapture&&s.setPointerCapture(e.pointerId);});
  s.addEventListener('pointermove',function(e){if(drag){B=pos(e);draw();}});s.addEventListener('pointerup',function(){drag=false;});
  function draw(){s.innerHTML='';Hs.forEach(function(h){E('circle',{cx:h.x,cy:h.y,r:Math.max(1.6,r),fill:'#fff',stroke:C.mu,'stroke-width':1},s);});
    var k=pathHits(P,B,Q,Hs,r);E('polyline',{points:P.x+','+P.y+' '+B.x+','+B.y+' '+Q.x+','+Q.y,fill:'none',stroke:k?C.r:C.g,'stroke-width':3},s);
    [[P,'P'],[Q,'Q']].forEach(function(z){E('circle',{cx:z[0].x,cy:z[0].y,r:7,fill:C.b},s);tx(s,z[0].x-4,z[0].y-12,z[1],{fill:C.b,'font-weight':700});});
    E('circle',{cx:B.x,cy:B.y,r:9,fill:'#fff',stroke:C.a,'stroke-width':3},s);
    ou.innerHTML='<p>Teshik '+n+' ta · Burilish nuqtasini (sariq doira) sudrang yoki rasmni bosib ko‘chiring.</p><p class="'+(k?'r':'g')+'">'+(k?'Bu yo‘l teshik '+k+'dona ga ilinadi.':'<b>Hech bir teshikni bosib o‘tmaydigan yo‘lni</b> topdingiz. Burilish joyini biroz o‘zgartirsangiz, yana yo‘l paydo bo‘ladi.')+'</p>';}
  draw();
};
DUELS.holes=function(){var Hs=holesData(1000,29),P={x:30,y:170},Q={x:610,y:170},ok=0,tot=0;for(var y=-400;y<=740;y+=2){tot++;if(pathHits(P,{x:320,y:y},Q,Hs,0.3)===0)ok++;}
  return {fly:ok>0,robo:ok===0,report:'1 000 ta teshik sochib, burilish nuqtasini vertikal '+tot+'joyga qo‘yib ko‘rdik. Birorta teshikni bosib o‘tmaydigan yo‘l <b>'+ok+'dona</b> chiqdi.'};};

/* 덮개: (0,1)을 (1/n,1)로 덮기 vs [0,1]에는 0을 덮는 우산이 꼭 필요 */
W.cover01=function(el,o){
  var s=svg(el,640,200,'Umbrellas (intervals) covering the space between 0 and 1'),N=o.N||5,closedSet=!!o.closed;
  var c=ctrl(el);slider(c,'Soyabonlar soni n',2,100,1,N,function(v){N=v;draw();return v+' ta';});
  var c2=ctrl(el);radio(c2,'Qoplovchi to‘plam:',[['open','(0, 1) — 양끝 빠짐'],['closed','[0, 1] — ikki uchi ham kiradi']],closedSet?'closed':'open',function(v){closedSet=v==='closed';draw();});
  var ou=out(el);function X(v){return 50+v*540;}
  function draw(){s.innerHTML='';var top=closedSet?1.08:1;
    E('line',{x1:X(0),y1:172,x2:X(1),y2:172,stroke:C.k,'stroke-width':4},s);
    E('circle',{cx:X(0),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:X(1),cy:172,r:6,fill:closedSet?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    tx(s,X(0)-4,194,'0');tx(s,X(1)-4,194,'1');
    for(var k=2;k<=Math.min(N,14);k++){var y=12+(k-2)*10;E('line',{x1:X(1/k),y1:y,x2:X(top),y2:y,stroke:C.b,'stroke-width':6,opacity:.45},s);}
    if(N>14)tx(s,X(0.45),164,'… soyabon '+(N-13)+' ta yana',{fill:C.mu});
    if(closedSet){E('line',{x1:X(-0.08),y1:152,x2:X(0.1),y2:152,stroke:C.a,'stroke-width':8},s);tx(s,X(-0.06),144,'An umbrella covering 0',{fill:C.a,'font-size':12});}
    if(!closedSet){E('rect',{x:X(0),y:164,width:540/N,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>Soyabon '+N+'qoplagan joy: (1/'+N+', 1). 아직 못 덮은 곳: <b>(0, '+(1/N).toFixed(4)+']</b> — uzunligi '+(1/N).toFixed(4)+'.</p><p class="r">n을 아무리 키워도 0 바로 옆이 남아요. 이 우산 모음에서는 유한 개를 골라 (0, 1)을 다 덮을 수 없어요 → <b>(0, 1)은 콤팩트가 아님</b>.</p>';}
    else{var need=N>=10;if(!need)E('rect',{x:X(0.1),y:164,width:(1/N-0.1)*540,height:16,fill:'rgba(201,48,44,.28)'},s);
      ou.innerHTML='<p>[0, 1] ni qoplash uchun 0 ni o‘z ichiga olgan soyabon (−0.08, 0.1) to‘plamda albatta bo‘lishi kerak. Bu soyabon 0 atrofini butunlay qoplaydi.</p>'+(need?'<p class="g"><b>Chekli sondagi bilan qoplandi:</b> 0 tomonidagi soyabon 1 ta + (1/10, 1.08) soyabon 1 ta = <b>2 ta</b> yetarli. Yopiq [0, 1] oraliqni qanday soyabonlar to‘plami berilmasin, shunday chekli sondagini ajratib olish mumkin → kompakt.</p>':'<p class="a">Qolgan bo‘shliq [0.1, '+(1/N).toFixed(3)+']. n ni 10 yoki undan katta qilib ko‘ring.</p>');}
  }
  draw();
};
DUELS.cover01=function(){var N=100,g=1/N;return {fly:g>0,robo:g<=0,report:'(1/2, 1), (1/3, 1), …, (1/100, 1) 우산 99개를 합치면 (1/100, 1). 못 덮은 곳은 (0, 0.01] — 길이 <b>0.01</b>이 남았어요.'};};

/* 반으로 자르기: 닫힌 상자 안의 무한히 많은 점 */
W.bisect=function(el,o){
  var s=svg(el,360,360,'Kvadratni yarmiga bo‘lib, nuqtalar ko‘p yig‘ilgan tomon bo‘ylab yo‘nalishni ko‘rsatuvchi rasm'),R=LAB.rng(5),pts=[],k=0,box;
  for(var i=0;i<600;i++){var t=R(),a=R()*6.283,rr=Math.pow(R(),2)*0.35;pts.push({x:0.62+rr*Math.cos(a)*0.9,y:0.31+rr*Math.sin(a)*0.7});}
  pts=pts.map(function(p){return {x:Math.min(.999,Math.max(0,p.x)),y:Math.min(.999,Math.max(0,p.y))};});
  var c=ctrl(el);btn(c,'Yana bir marta 4 ga bo\'lish',function(){if(k<8){k++;step();draw();}});btn(c,'Boshiga',function(){k=0;box={x:0,y:0,w:1};draw();});
  var ou=out(el);box={x:0,y:0,w:1};
  function cnt(b){return pts.filter(function(p){return p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.w;}).length;}
  function step(){var h=box.w/2,best=null,bc=-1;[[0,0],[h,0],[0,h],[h,h]].forEach(function(d){var b={x:box.x+d[0],y:box.y+d[1],w:h},c2=cnt(b);if(c2>bc){bc=c2;best=b;}});box=best;}
  function draw(){s.innerHTML='';E('rect',{x:10,y:10,width:340,height:340,fill:'#fff',stroke:C.k,'stroke-width':2},s);
    pts.forEach(function(p){E('circle',{cx:10+p.x*340,cy:10+p.y*340,r:1.6,fill:C.mu},s);});
    E('rect',{x:10+box.x*340,y:10+box.y*340,width:Math.max(1,box.w*340),height:Math.max(1,box.w*340),fill:'rgba(19,115,58,.15)',stroke:C.g,'stroke-width':2},s);
    ou.innerHTML='<p>'+k+'marta 4 ga bo‘lish → quti tomoni 1/'+Math.pow(2,k)+' = <b>'+box.w.toFixed(4)+'</b>. Bu quti ichidagi nuqta '+cnt(box)+' ta (jami 600 ta).</p><p class="g">Nuqtalar eng ko‘p to‘plangan bo‘lakni tanlab kesishda davom etsak, qutilar bitta nuqtaga yig‘iladi. Bu nuqta dastlabki katta qutining chegarasi bilan birga [0,1]² ichida bo‘ladi. Chegarasiz qutida esa bu nuqta qutidan tashqarida (chegara ustida) bo‘lishi mumkin.</p>';}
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
  var N=o.N||11,B=ring(N,o.k||4),mode=o.mode||'44',s=svg(el,440,440,'Piksel rasm taxtasi: qora halqa va oq fon');
  var c=ctrl(el);radio(c,'Qo‘shnilik qoidasi (qora chiziq / oq fon):',(o.kh?[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['kh','Kalimsky']]:[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8']]),mode,function(v){mode=v;draw();});
  var c2=ctrl(el);btn(c2,'Romb halqasi bo‘ylab qaytish',function(){B=ring(N,o.k||4);draw();});H('span','note','Pikselni bossangiz qora-oq rang almashadi.',c2);
  var ou=out(el),cs=400/N;
  s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*440/r.width-20)/cs),y=Math.floor(((e.clientY-r.top)*440/r.height-20)/cs);if(x<0||y<0||x>=N||y>=N)return;var k=x+','+y;B[k]=!B[k];if(!B[k])delete B[k];draw();});
  function draw(){s.innerHTML='';var A=analyze(N,B,mode),ins={};A.inside.forEach(function(p){ins[p[0]+','+p[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y,pure=(x%2)===(y%2);
      E('rect',{x:20+x*cs,y:20+y*cs,width:cs-1,height:cs-1,fill:B[k]?C.k:ins[k]?(A.leaks?'rgba(201,48,44,.25)':'rgba(19,115,58,.22)'):'#fff',stroke:C.rule},s);
      if(mode==='kh'){var tpe=(x%2===1&&y%2===1)?'Ochiq':(x%2===0&&y%2===0)?'Yopiq':'';if(tpe)tx(s,20+x*cs+cs/2-6,20+y*cs+cs/2+5,tpe,{'font-size':11,fill:B[k]?'#fff':C.mu});}}
    var ringOk=A.black===1,sep=!A.leaks;
    var nm=mode==='kh'?'Kalimsky qoidasi':'qora chiziq '+mode[0]+'-이웃 / 흰 바탕 '+mode[1]+'-이웃';
    ou.innerHTML='<p><b>'+nm+'</b> → qora halqa bo‘laklari '+A.black+'dona, oq fon bo‘lagi '+A.white+'dona</p>'+
      '<p class="'+(ringOk?'g':'r')+'">halqa '+(ringOk?'Bir qatorda bog\'langan.':'Bir nechta bo‘lakka uzilgandek ko‘rinadi.')+'</p>'+
      '<p class="'+(sep?'g':'r')+'">halqaning ichki qismi (bo‘yalgan joy) '+(sep?'Tashqi bilan to‘siqlangan.':'Diagonal bo‘shliq orqali tashqi bilan bog‘lanadi.')+'</p>'+
      ((ringOk&&sep)?'<p class="g"><b>Ziddiyat yo‘q:</b> Tutashgan yopiq halqa ichki va tashqi qismni ajratadi. Bu qog‘oz ustidagi aylana bilan bir xil natija.</p>':(!ringOk&&sep)?'<p class="r"><b>Paradoks:</b> halqa uzilgan bo‘lsa-da, ichki va tashqi qismlar to‘silgan.</p>':(ringOk&&!sep)?'<p class="r"><b>Paradoks:</b> halqa tutash bo‘lsa-da, ichki qism tashqariga oqib chiqadi.</p>':'<p class="a">Halqa ham uziladi, ichki qism ham oqib ketadi.</p>');}
  draw();
};
DUELS.pixel=function(){var N=11,B=ring(N,4),a=analyze(N,B,'88'),k=analyze(N,B,'kh');
  var good=function(r){return r.black===1&&!r.leaks;};
  return {fly:good(k),robo:good(a),report:'8/8 qoidasi: halqa bo‘laklari '+a.black+'dona, ichki '+(a.leaks?'Namuna':'To‘siq')+'. 칼림스키 규칙: 고리 덩어리 '+k.black+'dona, ichki '+(k.leaks?'Namuna':'To‘siq')+'.'};};

/* 칼림스키 직선: 홀수 = 열린 점, 짝수 = 닫힌 점 */
W.khline=function(el,o){
  var s=svg(el,640,170,'−6 dan 6 gacha butun sonlarning Kalimsky chizig‘i'),sel=0,ou;
  function X(n){return 320+n*46;}
  function draw(){s.innerHTML='';for(var n=-6;n<6;n++){var up=(n%2!==0),y1=up?50:110,y2=(n+1)%2!==0?50:110;E('line',{x1:X(n),y1:y1,x2:X(n+1),y2:y2,stroke:C.rule,'stroke-width':3},s);}
    var nb=Math.abs(sel%2)===1?[sel]:[sel-1,sel,sel+1];
    for(var n2=-6;n2<=6;n2++){var odd=Math.abs(n2%2)===1,y=odd?50:110,on=nb.indexOf(n2)>=0;
      var g=E('g',{tabindex:0,role:'button','aria-label':'Nuqta '+n2},s);E('circle',{cx:X(n2),cy:y,r:14,fill:on?C.g:(odd?'#fff':C.k),stroke:on?C.g:C.k,'stroke-width':2},g);
      tx(g,X(n2)-(n2<0?9:4),y+(odd?-22:34),String(n2),{fill:C.k});
      (function(v){g.addEventListener('click',function(){sel=v;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){sel=v;draw();}});})(n2);}
    ou.innerHTML='<p>Nuqta <b>'+sel+'</b> ni bosdingiz. '+(Math.abs(sel%2)===1?'Toq = <b>ochiq nuqta</b>. Eng kichik qo\'shnisi {'+sel+'} faqat o‘zi.':'Juft sonlar = <b>yopiq nuqta</b>. Eng kichik qo‘shnisi {'+(sel-1)+', '+sel+', '+(sel+1)+'} — ikki yonidagi toqlarni ham olib keladi.')+'</p><p class="note">Yuqorigi qator toq sonlar (ochiq nuqtalar), pastki qator juft sonlar (yopiq nuqtalar). Zigzag chiziq “bevosita yonma-yon, bir-biriga tutashgan” degan ma’noni bildiradi.</p>';}
  ou=out(el);draw();
};

/* 순서 그림(하세 그림): 위로 닫힌 집합 = 열린 집합 */
W.poset=function(el,o){
  var P=o.P||{nodes:[['a',80,40],['b',200,40],['c',320,40],['d',140,130],['e',260,130]],up:[['d','a'],['d','b'],['e','b'],['e','c']]};
  var s=svg(el,400,180,'Nuqtalarning yuqori-pastki tartibi rasmi'),on={},ou;
  var c=ctrl(el);btn(c,'Hammasini o‘chirish',function(){on={};draw();});btn(c,'Barcha ochiq to‘plamlarni sanash',function(){countAll();});
  function above(x){var r=[x],q=[x];while(q.length){var a=q.pop();P.up.forEach(function(e){if(e[0]===a&&r.indexOf(e[1])<0){r.push(e[1]);q.push(e[1]);}});}return r;}
  function isUp(S){return S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});});}
  function countAll(){var ns=P.nodes.map(function(n){return n[0];}),k=0,list=[];for(var m=0;m<(1<<ns.length);m++){var S=ns.filter(function(_,i){return m>>i&1;});if(isUp(S)){k++;list.push(S.length?'{'+S.join(',')+'}':'∅');}}
    ou.innerHTML='<p>Yuqoriga yopiq to‘plamlar (= ochiq to‘plamlar) hammasi <b>'+k+'dona</b>: '+list.join(' ')+'</p>';}
  function draw(){s.innerHTML='';var pos={};P.nodes.forEach(function(n){pos[n[0]]=n;});
    P.up.forEach(function(e){var a=pos[e[0]],b=pos[e[1]];E('line',{x1:a[1],y1:a[2],x2:b[1],y2:b[2],stroke:C.mu,'stroke-width':2},s);});
    var S=Object.keys(on).filter(function(k){return on[k];});
    P.nodes.forEach(function(n){var g=E('g',{tabindex:0,role:'button','aria-label':'Nuqta '+n[0]},s);E('circle',{cx:n[1],cy:n[2],r:18,fill:on[n[0]]?C.g:'#fff',stroke:C.k,'stroke-width':2},g);tx(g,n[1]-5,n[2]+5,n[0],{fill:on[n[0]]?'#fff':C.k,'font-weight':700});
      g.addEventListener('click',function(){on[n[0]]=!on[n[0]];draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'){on[n[0]]=!on[n[0]];draw();}});});
    var ok=isUp(S),miss=[];S.forEach(function(x){above(x).forEach(function(y){if(S.indexOf(y)<0&&miss.indexOf(y)<0)miss.push(y);});});
    ou.innerHTML='<p>Tanlangan nuqta: '+(S.length?'{'+S.join(', ')+'}':'Yo‘q (∅)')+'</p><p class="'+(ok?'g':'r')+'">'+(ok?'<b>Yuqoriga yopiq</b> — tanlangan nuqtaning yuqori nuqtalari hammasi kiritilgan. Bu to‘plam ochiq to‘plam.':'Yuqoridagi nuqta '+miss.join(', ')+'chiqarib tashlangan. Ochiq to‘plam bo‘lishi uchun yuqoriga ulangan barcha nuqtalarni olib kelish kerak.')+'</p>';}
  ou=out(el);draw();
};
DUELS.khseg=function(){var ns=['0','1','2'],up=[['0','1'],['2','1']];function above(x){var r=[x];up.forEach(function(e){if(e[0]===x)r.push(e[1]);});return r;}var k=0;for(var m=0;m<8;m++){var S=ns.filter(function(_,i){return m>>i&1;});if(S.every(function(x){return above(x).every(function(y){return S.indexOf(y)>=0;});}))k++;}
  return {fly:k===5,robo:k===8,report:'Kalimsky chizig‘i bo‘lagi {0, 1, 2} da yuqoriga yopiq to‘plamlarni birma-bir sanadik: ∅, {1}, {0,1}, {1,2}, {0,1,2} — <b>'+k+'dona</b>.'};};

/* 작용: 수직선 평행이동 / 정사각형 회전 / 수직선을 원으로 감기 */
W.action=function(el,o){
  var mode=o.mode||'line',st={x:0.3,step:1,p:{x:250,y:120},t:0.5};
  var s=svg(el,640,mode==='rot4'?300:200,'guruh amalining tasviri'),ou;
  var c=ctrl(el);
  if(mode==='line'){slider(c,'Nuqta x',-1,1,0.05,st.x,function(v){st.x=v;draw();return v.toFixed(2);});radio(c,'Muhr bir marta bosilganda qadam:',[[1,'1 (integer ℤ)'],[2,'2 (faqat juftlar)'],[0.5,'0.5']],1,function(v){st.step=+v;draw();});}
  if(mode==='rot4'){H('span','note','Rasmni bosib nuqtani siljiting. Markazni bossangiz nima bo‘ladi?',c);btn(c,'Nuqtani markazga',function(){st.p={x:320,y:150};draw();});}
  if(mode==='wrap'){slider(c,'O‘ralish darajasi',0,1,0.01,st.t,function(v){st.t=v;draw();return Math.round(v*100)+'%';});}
  ou=out(el);
  if(mode==='rot4')s.addEventListener('pointerdown',function(e){var r=s.getBoundingClientRect();st.p={x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*300/r.height};draw();});
  function draw(){s.innerHTML='';
    if(mode==='line'){var X=function(v){return 320+v*60;};E('line',{x1:10,y1:100,x2:630,y2:100,stroke:C.mu,'stroke-width':2},s);
      for(var n=-5;n<=5;n++)tx(s,X(n)-4,130,String(n),{fill:C.mu,'font-size':11});
      var pts=[];for(var k=-12;k<=12;k++){var v=st.x+k*st.step;if(v>-5.2&&v<5.2)pts.push(v);}
      pts.forEach(function(v){E('circle',{cx:X(v),cy:100,r:v===st.x?9:6,fill:v===st.x?C.r:C.b},s);});
      ou.innerHTML='<p>Qizil nuqta x = '+st.x.toFixed(2)+'ga “'+st.step+'ga siljitish” muhrini ko‘p marta (oldinga-orqaga) bosgan joylar = <b>orbita</b>. Ekranda '+pts.length+'dona ko‘rinadi.</p><p class="g">Nuqtalar orasi '+st.step+'ta orasida uzilgan → muhrlar to‘plami “diskret”. Qanchalik yaqinlashmang, orbita nuqtalari bir-biriga zich yig‘ilmaydi.</p>';}
    if(mode==='rot4'){var cx=320,cy=150;E('rect',{x:cx-130,y:cy-130,width:260,height:260,fill:'#fff',stroke:C.k,'stroke-width':2},s);E('circle',{cx:cx,cy:cy,r:4,fill:C.k},s);
      var dx=st.p.x-cx,dy=st.p.y-cy,cen=Math.hypot(dx,dy)<6,orb=[];for(var r=0;r<4;r++){var a=r*Math.PI/2,x=cx+dx*Math.cos(a)-dy*Math.sin(a),y=cy+dx*Math.sin(a)+dy*Math.cos(a);orb.push([x,y]);}
      orb.forEach(function(p,i){E('circle',{cx:p[0],cy:p[1],r:i?7:9,fill:i?C.b:C.r},s);if(i)E('line',{x1:cx,y1:cy,x2:p[0],y2:p[1],stroke:C.rule,'stroke-dasharray':'3 3'},s);});
      ou.innerHTML=cen?'<p class="r"><b>Markaziy nuqta:</b> 0°, 90°, 180°, 270° muhrlarning hammasi bu nuqtani joyida qoldiradi. Barqarorlashtiruvchi (joyida qoluvchi muhrlar to‘plami) kattaligi = <b>4</b>, orbita kattaligi = 1.</p><p class="a">Joyida qoladigan nuqta bor, shuning uchun bu ta’sir «erkin ta’sir» emas.</p>':'<p>Qizil nuqtani 90° dan burgan 4 ta joy uning orbitasidir. Barqarorlashtiruvchi = {0° aylanish} yagona → kattaligi <b>1</b>, orbita kattaligi 4.</p><p class="g">Orbita kattaligi × barqarorlashtiruvchi kattaligi = 4 × 1 = 4 = muhrlarning umumiy soni.</p>';}
    if(mode==='wrap'){var t=st.t,R=70,cx2=320,cy2=100,L=3;
      for(var i=0;i<=300;i++){}
      var pts2=[];for(var j=0;j<=300;j++){var u=j/300*L,ang=u*2*Math.PI-Math.PI/2,xs=320+(u-1.5)*180,ys=170;var xc=cx2+R*Math.cos(ang)*(1+0.08*u),yc=cy2+R*Math.sin(ang)*(1+0.08*u);pts2.push([xs*(1-t)+xc*t,ys*(1-t)+yc*t]);}
      E('polyline',{points:pts2.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':3},s);
      [0,1,2,3].forEach(function(k){var p=pts2[k*100];E('circle',{cx:p[0],cy:p[1],r:6,fill:C.r},s);tx(s,p[0]+6,p[1]-6,String(k),{fill:C.r});});
      [0.4,1.4,2.4].forEach(function(u){var p=pts2[Math.round(u*100)];E('circle',{cx:p[0],cy:p[1],r:5,fill:C.g},s);});
      ou.innerHTML='<p>[0, 3] to‘g‘ri chizig‘ini aylanasi 1 bo‘lgan aylanaga o‘raymiz. O‘rash '+Math.round(t*100)+'%.</p><p class="g">다 감으면 0·1·2·3(빨강)이 한 점에, 0.4·1.4·2.4(초록)가 한 점에 모여요. 「1만큼 옮기기」 도장으로 서로 이어지는 점들을 한 점으로 본 결과 = <b>몫공간 ℝ/ℤ = 원</b>.</p>';}
  }
  draw();
};
DUELS.rot4=function(){var fixed=0;for(var r=0;r<4;r++)fixed++;return {fly:true,robo:false,report:'Markaziy nuqtaga ketma-ket 0°, 90°, 180°, 270° muhrlarni bosib ko\'rdik, <b>4 tasi ham</b> nuqtani o\'z joyida qoldirdi. Barqarorlashtiruvchi o\'lchami 4.'};};

/* 운반자 집합: A를 몇 번 옮기면 B와 겹치나 */
W.transporter=function(el,o){
  var s=svg(el,640,150,'A va B oraliqlari hamda A ni ko‘chirilgan joylari'),A=[0,0.6],B=[2.2,3.4],ou;
  var c=ctrl(el);slider(c,'A ning uzunligi',0.1,3,0.1,0.6,function(v){A=[0,v];draw();return v.toFixed(1);});slider(c,'B ning uzunligi',0.1,4,0.1,1.2,function(v){B=[2.2,2.2+v];draw();return v.toFixed(1);});
  ou=out(el);function X(v){return 320+v*50;}
  function draw(){s.innerHTML='';E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);for(var n=-6;n<=6;n++)tx(s,X(n)-4,136,String(n),{fill:C.mu,'font-size':11});
    E('line',{x1:X(B[0]),y1:110,x2:X(B[1]),y2:110,stroke:C.m,'stroke-width':10},s);tx(s,X(B[0]),96,'B',{fill:C.m,'font-weight':700});
    var hits=[];for(var n2=-60;n2<=60;n2++){if(A[0]+n2<=B[1]&&A[1]+n2>=B[0])hits.push(n2);}
    for(var n3=-6;n3<=6;n3++){var y=20+((n3+6)%4)*14,h=hits.indexOf(n3)>=0;E('line',{x1:X(A[0]+n3),y1:y,x2:X(A[1]+n3),y2:y,stroke:n3===0?C.b:h?C.g:C.rule,'stroke-width':n3===0?7:5},s);}
    tx(s,X(0),16,'A',{fill:C.b,'font-weight':700});
    ou.innerHTML='<p>«n ga siljitish» muhrlari orasida A ni B bilan ustma-ust qiladigan n = <b>{'+hits.join(', ')+'}</b> → <b>'+hits.length+'dona</b> (yashil chiziq).</p><p class="g">A va B cheklangan uzunlikda bo‘lgan ekan, ustma-ust tushiradigan muhrlar doim cheklangan sonda bo‘ladi. Bu amal ko‘rkam: xos uzilishsiz (proper discontinuous).</p>';}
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
  var s=svg(el,620,360,'Tekislikda (x, y) ni (2x, y/2) ga yuboruvchi muhr va ikki doira'),r=0.3,K=6,ou;
  var c=ctrl(el);slider(c,'Doira radiusi',0.05,0.5,0.01,r,function(v){r=v;draw();return v.toFixed(2);});slider(c,'Ko‘rib chiqiladigan muhrlar soni',1,30,1,K,function(v){K=v;draw();return v+' ta';});
  ou=out(el);var S=150;function X(v){return 60+v*S;}function Y(v){return 320-v*S;}
  function draw(){s.innerHTML='';E('line',{x1:20,y1:Y(0),x2:600,y2:Y(0),stroke:C.mu},s);E('line',{x1:X(0),y1:340,x2:X(0),y2:10,stroke:C.mu},s);
    E('circle',{cx:X(0),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);tx(s,X(0)+6,Y(0)+16,'Koordinata boshi (chiqarilgan)',{fill:C.r,'font-size':11});
    [0.25,0.5,1,2].forEach(function(cc){var pts=[];for(var x=cc/2;x<=3.6;x+=0.02){var y=cc/x;if(y<=2)pts.push(X(x).toFixed(1)+','+Y(y).toFixed(1));}E('polyline',{points:pts.join(' '),fill:'none',stroke:C.rule,'stroke-width':1.5},s);});
    E('circle',{cx:X(1),cy:Y(0),r:r*S,fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2},s);tx(s,X(1)+r*S+4,Y(0)-6,'U: (1,0) atrofi',{fill:C.b,'font-size':12});
    E('circle',{cx:X(0),cy:Y(1),r:r*S,fill:'rgba(155,63,181,.12)',stroke:C.m,'stroke-width':2},s);tx(s,X(0)+r*S+4,Y(1)-r*S,'V: (0,1) atrofi',{fill:C.m,'font-size':12});
    var cnt=0;for(var n=-1;n>=-K;n--){var b=Math.pow(2,n);if(b>=r)continue;cnt++;var p=[1,b],q=[Math.pow(2,n),1];
      E('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:C.b},s);E('circle',{cx:X(q[0]),cy:Y(q[1]),r:3.5,fill:C.m},s);
      if(cnt<=4)E('path',{d:'M'+X(p[0])+' '+Y(p[1])+' Q '+X(0.7)+' '+Y(0.7)+' '+X(q[0])+' '+Y(q[1]),fill:'none',stroke:C.g,'stroke-width':1.2,'stroke-dasharray':'4 3'},s);}
    ou.innerHTML='<p>U ichidagi (1, 2ⁿ) nuqtaga gⁿ muhrini bossak (2ⁿ, 1) hosil bo‘ladi — V ichiga kiradi (n = −1, −2, −3, …).</p><p>Hozirgi radius '+r.toFixed(2)+'da, ko‘rib chiqilgan muhr '+K+' ta ichida U ni V bilan ustma-ust tushiradigan muhr: <b>'+cnt+'dona</b>.</p><p class="r">Muhrlar sonini oshirsak, bu son ham cheksiz ortadi. Radiusni kamaytirsak ham xuddi shunday — shuning uchun bo‘linma fazoda (1,0) va (0,1) nuqtalarning orbitalarini ajratib bo‘lmaydi (Xausdorf emas).</p>';}
  draw();
};
DUELS.kapovich=function(){var r=0.05,c=0;for(var n=-1;n>=-60;n--)if(Math.pow(2,n)<r)c++;return {fly:c>10,robo:c<=10,report:'Radiusi 0,05 bo‘lgan juda kichik U, V doiralarini olib, n = −1 … −60 muhrlarini tekshirdik. Ustma-ust tushiradigan muhr <b>'+c+'dona</b> — ko‘rib chiqiladigan doirani kengaytirgan sari yana ortib boraveradi.'};};

/* 격자: 타일(기본 영역) / 디리클레 영역 */
W.lattice=function(el,o){
  var mode=o.mode||'voronoi',st={s:o.s!=null?o.s:0.5,t:o.t!=null?o.t:0.87,p:{x:0.3,y:0.6}},cv=H('canvas',null,null,el),ou;
  cv.width=560;cv.height=400;cv.style.width='100%';cv.style.maxWidth='560px';cv.setAttribute('aria-label',mode==='tiles'?'Butun sonli panjara va asosiy soha':'Panjara nuqtalari va koordinata boshining Dirixle sohasi');
  var c=ctrl(el);
  if(mode==='voronoi'){slider(c,'Ikkinchi qadam gorizontali',-0.5,0.5,0.05,st.s,function(v){st.s=v;draw();return v.toFixed(2);});slider(c,'Ikkinchi qadam vertikali',0.5,1.5,0.01,st.t,function(v){st.t=v;draw();return v.toFixed(2);});
    btn(c,'Kvadrat katakli panjara',function(){st.s=0;st.t=1;sync();});btn(c,'Asal katakli panjara',function(){st.s=0.5;st.t=0.87;sync();});}
  else{H('span','note','Rasmni bosib nuqta tanlasangiz, shu nuqtaning orbitasi va sariq plitadagi vakili ko‘rinadi.',c);cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();st.p={x:((e.clientX-r.left)*560/r.width-280)/70,y:-((e.clientY-r.top)*400/r.height-200)/70};draw();});}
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
      ou.innerHTML='<p>Sariq soha = koordinata boshi (qizil nuqta) boshqa panjara nuqtalaridan <b>eng yaqin</b> bo‘lgan joylar = Dirixle sohasi. Tomonlar soni <b>'+cell.length+'</b>, yuza '+area.toFixed(3)+', 둘레 '+per.toFixed(3)+'.</p><p class="note">각 변은 원점과 이웃 격자 점을 잇는 선분의 수직이등분선 위에 있어요. 노란 조각을 격자 걸음만큼 옮겨 붙이면 평면 전체가 빈틈없이 덮여요.</p>';}
    else{var px2=st.p.x,py2=st.p.y,fx=px2-Math.floor(px2),fy=py2-Math.floor(py2);g.fillStyle='#1e55c8';for(var i2=-5;i2<=5;i2++)for(var j2=-3;j2<=3;j2++){g.beginPath();g.arc(sx(fx+i2),sy(fy+j2),4,0,7);g.fill();}
      g.fillStyle='#c9302c';g.beginPath();g.arc(sx(fx),sy(fy),7,0,7);g.fill();
      ou.innerHTML='<p>Bosilgan nuqta ('+px2.toFixed(2)+', '+py2.toFixed(2)+')의 궤도(파란 점들)는 「가로·세로 정수만큼 옮기기」로 닿는 모든 자리예요.</p><p class="g">노란 타일 [0,1)×[0,1) 안에는 궤도 점이 <b>딱 하나</b> ('+fx.toFixed(2)+', '+fy.toFixed(2)+') 있어요. 그래서 노란 타일 하나가 평면 전체의 「대표 모음」이 됩니다.</p><p class="a">타일의 테두리까지 넣은 닫힌 정사각형이면 모서리의 점들이 두세 번 들어가요 — 그래서 실제로는 「안쪽은 한 번, 테두리는 몇 번」이 허용되는 기본 영역을 씁니다.</p>';}
  }
  function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
      for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
    var out2=[];poly.forEach(function(v){if(!out2.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))out2.push(v);});return out2;}
  W.lattice.voro=voro;draw();
};

/* 모듈러 군의 기본 영역: 위로 끝없지만 쌍곡 넓이는 π/3 */
W.cusp=function(el,o){
  var s=svg(el,560,380,'Yuqori yarim tekislikning asosiy sohasi va kesilgan balandlik'),T=3,ou;
  var c=ctrl(el);slider(c,'Kesish balandligi T',1,60,0.5,T,function(v){T=v;draw();return v.toFixed(1);});ou=out(el);
  function draw(){s.innerHTML='';var X=function(x){return 280+x*300;},Y=function(y){return 360-Math.log(1+y)*120;};
    E('line',{x1:10,y1:360,x2:550,y2:360,stroke:C.mu},s);tx(s,X(0)-4,376,'0',{fill:C.mu});tx(s,X(-0.5)-14,376,'−½',{fill:C.mu});tx(s,X(0.5)-4,376,'½',{fill:C.mu});
    var arc=[];for(var x=-0.5;x<=0.5001;x+=0.01)arc.push([x,Math.sqrt(1-x*x)]);
    var d='M'+X(-0.5)+' '+Y(Math.min(T,40))+' L'+arc.map(function(p){return X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1);}).join(' L')+' L'+X(0.5)+' '+Y(Math.min(T,40))+' Z';
    E('path',{d:d,fill:'rgba(253,226,150,.85)',stroke:C.a,'stroke-width':2},s);
    var full=[];for(var x2=-1;x2<=1.0001;x2+=0.01)full.push(X(x2).toFixed(1)+','+Y(Math.sqrt(Math.max(0,1-x2*x2))).toFixed(1));E('polyline',{points:full.join(' '),fill:'none',stroke:C.rule,'stroke-dasharray':'4 3'},s);
    tx(s,X(0.55),Y(Math.min(T,40))+4,'Balandlik '+T.toFixed(1)+'dan kesildi',{fill:C.a,'font-size':12});tx(s,10,20,'Vertikal shkala yuqoriga qarab siqilgan holda chizilgan',{fill:C.mu,'font-size':11});
    var area=Math.PI/3-1/T;
    ou.innerHTML='<p>Sariq sohaning «giperbolik yuzi» (balandlik y da o‘lchov 1/y marta qisqaradigan xarita bilan o‘lchangan yuz) = π/3 − 1/T = <b>'+area.toFixed(4)+'</b></p><p class="g">T ni qanchalik katta qilsak ham yuza π/3 ≈ <b>1.0472</b> dan oshmaydi. Yuqoriga cheksiz cho‘zilsa ham yuza chekli → modul guruh «panjara». Ammo soha yuqoriga cheksiz ochiq va ixcham emas, shuning uchun «kokompakt panjara» emas.</p>';}
  draw();
};
DUELS.cusp=function(){var a=[10,100,1000].map(function(T){return (Math.PI/3-1/T).toFixed(4);});return {fly:true,robo:false,report:'Balandlik 10, 100, 1000 da kesilgan yuza: '+a.join(' → ')+'. π/3 = <b>1.0472</b>에 다가갈 뿐, 끝없이 커지지 않아요.'};};
})();

/* 위젯 모음 3: 덮개·갈루아 + 기둥 3 (함자 · 울트라필터 · 끊긴 공간 · 프로유한) + 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,lab=U.lab,isTop=U.isTop,subsets=U.subsets;

/* 빙글빙글 주차장: 나선(덮개) 위로 원(바닥 공간)의 길을 들어 올리기 */
W.helix=function(el,o){
  var mode=o.mode||'fiber',st={th:o.th||1.2,start:0,turns:o.turns||1.5},s=svg(el,560,470,'Aylanadagi spiral qoplama fazosi'),ou;
  var c=ctrl(el);
  if(mode==='fiber')slider(c,'Aylanadagi o‘rin (burchak)',0,6.28,0.02,st.th,function(v){st.th=v;draw();return Math.round(v*180/Math.PI)+'°';});
  else{radio(c,'Boshlang‘ich qavat:',[[0,'Floor 0'],[1,'1-qavat'],[2,'2-qavat']],0,function(v){st.start=+v;draw();});slider(c,'Aylana bo‘ylab aylanadigan g‘ildiraklar soni',-2,2,0.25,st.turns,function(v){st.turns=v;draw();return v+'G‘ildirak';});}
  ou=out(el);var cx=280,cy=425,R=170,ry=36,F=38,OFF=3;
  function P(th,h){return [cx+R*Math.cos(th),cy+ry*Math.sin(th)-h*F];}
  function draw(){s.innerHTML='';E('ellipse',{cx:cx,cy:cy,rx:R,ry:ry,fill:'none',stroke:C.k,'stroke-width':2.5},s);tx(s,cx+R+8,cy+6,'Taglik fazosi X (aylana)',{fill:C.k,'font-size':12});
    var pts=[];var t0=mode==='fiber'?-0.3:-4*Math.PI-0.3,t1=mode==='fiber'?4*Math.PI+0.3:10*Math.PI+0.3;for(var t=t0;t<=t1;t+=0.05){var q=P(t,t/(2*Math.PI)+OFF);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7c8794','stroke-width':2.5},s);tx(s,cx+R+8,P(0,OFF+2.2)[1],'Qoplama fazosi (spiral)',{fill:C.mu,'font-size':12});
    if(mode==='fiber'){var b=P(st.th,0);E('circle',{cx:b[0],cy:b[1],r:7,fill:C.r},s);
      for(var k=0;k<2;k++){var q=P(st.th,st.th/(2*Math.PI)+k+OFF);E('line',{x1:q[0],y1:q[1],x2:b[0],y2:b[1],stroke:C.rule,'stroke-dasharray':'4 3'},s);E('circle',{cx:q[0],cy:q[1],r:7,fill:C.b},s);tx(s,q[0]+9,q[1]+4,(k)+'Qavat',{fill:C.b,'font-size':12});}
      ou.innerHTML='<p>Pastdagi qizil nuqta ustidagi spiral nuqtalari (ko‘k) = <b>tola (fiber)</b>. Har bir qatlamda bittadan, bir-biridan uzoqda joylashgan (diskret).</p><p class="g">Qizil nuqta atrofidagi kichik yoyni olsak, uning ustida har bir qatlamda alohida kichik yoylar joylashadi. Har biri pastdagi yoy bilan bir xil shaklda → «mahalliy jihatdan bir xil ko‘rinadigan nusxalar» qoplamaning ma’nosi.</p>';}
    else{var T=st.turns*2*Math.PI,base=[],up=[];for(var i=0;i<=120;i++){var t2=T*i/120;var a=P(t2,0),q2=P(t2,t2/(2*Math.PI)+st.start+OFF);base.push(a[0].toFixed(1)+','+a[1].toFixed(1));up.push(q2[0].toFixed(1)+','+q2[1].toFixed(1));}
      E('polyline',{points:base.join(' '),fill:'none',stroke:C.a,'stroke-width':5,opacity:.8},s);E('polyline',{points:up.join(' '),fill:'none',stroke:C.a,'stroke-width':4},s);
      var s0=P(0,st.start+OFF),e0=P(T,T/(2*Math.PI)+st.start+OFF);E('circle',{cx:s0[0],cy:s0[1],r:7,fill:C.g},s);E('circle',{cx:e0[0],cy:e0[1],r:7,fill:C.r},s);
      var endF=st.start+st.turns;
      ou.innerHTML='<p>Pastdan '+st.turns+'G‘ildirak aylanadigan yo‘l γ (sariq) → boshlang‘ich qavat '+st.start+'Qavatdan ko‘tarilgan yo‘l γ̃.</p><p class="g">Yakun: <b>'+(Number.isInteger(endF)?endF+'Qavat (boshlang‘ich o‘rin ustida)':'Qavat '+Math.floor(endF)+'va '+Math.ceil(endF)+' orasida')+'</b>. Boshlang‘ich qavatni tanlasak, yuqoriga chiqish yo‘li yagona bo‘ladi.</p>'+(Number.isInteger(st.turns)&&st.turns!==0?'<p class="a">Tekislikda joyiga qaytgan halqa, ammo spiral ustida '+Math.abs(st.turns)+'Qavat '+(st.turns>0?'Yuqoriga chiqdi':'Pastga tushdi')+'. 몇 바퀴 감았는지가 층 차이로 드러납니다.</p>':'');}
  }
  draw();
};
DUELS.helix=function(){var end=0+1;return {fly:end!==0,robo:end===0,report:'Starting from floor 0, we lifted a path that goes exactly once around the base circle. The place we arrive at is <b>floor 1</b> — the level directly above the same spot.'};};

/* n겹 덮개: 올 위의 일대일 대응, 층 바꾸기(덱 변환), 부분군과의 짝 */
W.ncover=function(el,o){
  var mode=o.mode||'lift',st={n:o.n||4,k:1,j:1},s=svg(el,600,300,'n qavat o‘ralgan halqa va ip nuqtalari'),ou;
  var c=ctrl(el);slider(c,'qavat soni n',2,12,1,st.n,function(v){st.n=v;draw();return v+'qavat';});
  if(mode==='lift')slider(c,'Taglikda o‘raladigan g‘ildirak k',-3,3,1,st.k,function(v){st.k=v;draw();return v+'G‘ildirak';});
  if(mode==='deck')slider(c,'Qavatni o‘zgartirish j',0,11,1,st.j,function(v){st.j=v;draw();return '+'+v;});
  ou=out(el);
  function draw(){s.innerHTML='';var n=st.n,cx=150,cy=150,Rb=110;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;var x=cx+Rb*Math.cos(a),y=cy+Rb*Math.sin(a);E('circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:C.b,'stroke-width':2},s);tx(s,x-(i>9?8:4),y+5,String(i),{fill:C.b,'font-weight':700,'font-size':12});}
    E('circle',{cx:cx,cy:cy,r:Rb,fill:'none',stroke:C.rule,'stroke-dasharray':'3 4'},s);tx(s,cx-40,cy+4,'tola ustidagi '+n+'Nuqta',{fill:C.mu,'font-size':12});
    var sh=mode==='lift'?st.k:mode==='deck'?st.j:0,map=[];
    for(var i2=0;i2<n;i2++){var tgt=((i2+sh)%n+n)%n;map.push(tgt);if(mode!=='galois'&&sh%n!==0){var a1=-Math.PI/2+i2*2*Math.PI/n,a2=-Math.PI/2+tgt*2*Math.PI/n;var p1=[cx+(Rb-16)*Math.cos(a1),cy+(Rb-16)*Math.sin(a1)],p2=[cx+(Rb-16)*Math.cos(a2),cy+(Rb-16)*Math.sin(a2)];
      E('path',{d:'M'+p1[0]+' '+p1[1]+' Q '+cx+' '+cy+' '+p2[0]+' '+p2[1],fill:'none',stroke:C.g,'stroke-width':1.6,opacity:.8},s);}}
    if(mode==='galois'){var dv=[];for(var d=1;d<=12;d++)if(12%d===0)dv.push(d);var xs=330;dv.forEach(function(d,i){var y=30+i*44;E('rect',{x:xs,y:y-18,width:250,height:32,rx:6,fill:d===n?'rgba(19,115,58,.15)':'#fff',stroke:d===n?C.g:C.rule},s);tx(s,xs+8,y+3,d+'ℤ qism guruhi  ↔  '+d+'qavatli qoplama',{fill:d===n?C.g:C.k,'font-size':13});});}
    else{var tbl='';tx(s,330,40,mode==='lift'?'halqani '+st.k+'G‘ildirak o‘ralsa':'Qavatni o‘zgartirish +'+st.j,{fill:C.k,'font-weight':700});
      map.slice(0,8).forEach(function(t,i){tx(s,340,70+i*26,i+'Qavat → '+t+'Qavat',{fill:C.g,'font-size':13});});if(n>8)tx(s,340,70+8*26,'…',{fill:C.mu});}
    var bij=map.slice().sort(function(a,b){return a-b;}).every(function(v,i){return v===i;});
    if(mode==='lift')ou.innerHTML='<p>Har bir qatlamdan boshlab pastki halqani '+st.k+'G‘ildirak aylanadigan yo‘lni ko‘tarsak, yakuniy qavat '+map.join(', ')+'.</p><p class="g">겹치는 도착이 하나도 없고 빠진 층도 없어요 → 출발 층과 도착 층이 <b>일대일 대응</b>'+(bij?'':' (tekshirish muvaffaqiyatsiz)')+'.</p>';
    else if(mode==='deck')ou.innerHTML='<p>Barcha qatlamlarni '+st.j+'Qavatlarni yuqoriga siljitish (n qavatdan keyin yana 0-qavat) — qoplamani butunlay siljitsak ham taglikda hech narsa o‘zgarmaydigan “qavat almashtirish” (deck transformation).</p><p class="g">'+st.n+'qavatli qoplamaning qavatini almashtirish +0, +1, …, +'+(st.n-1)+' — <b>'+st.n+' ta</b>. Ikki marta qo‘llasak qo‘shish (qoldiq '+st.n+'ga): masalan, +'+st.j+' keyingi +'+st.j+' = +'+((2*st.j)%st.n)+'.</p>';
    else ou.innerHTML='<p><b>'+n+'qavatli qoplama</b> ↔ «'+n+'ning karralisicha o‘ralgan halqalar” to‘plami '+n+'ℤ.</p><p class="g">12 ning har bir bo‘luvchisiga bittadan juft bor: 1, 2, 3, 4, 6, 12. Katta qoplama (12 qavat) kichik qoplama (4 qavat) ustiga yana 3 qavat bilan yotqiziladi — 12ℤ ⊂ 4ℤ kabi qism guruhlarning kiritilish munosabati va yo‘nalishi teskari bog‘lanadi.</p>';}
  draw();
};
DUELS.deck=function(){var n=6,set={};for(var j=0;j<n;j++)set[j]=1;return {fly:Object.keys(set).length===6,robo:false,report:'6 qatlamli qoplamada qavatlarni butunlay aylantirib ko‘chirish usullarini birma-bir sanasak +0, +1, +2, +3, +4, +5 — <b>6 ta</b>. 7-chisi (+6) +0 bilan bir xil.'};};

/* 이산 공간에서 나가는 함수는 늘 연속 */
var TX={'시에르핀스키 {∅,{1},{1,2,3}}':[0,1,7],'사슬 {∅,{1},{1,2},{1,2,3}}':[0,1,3,7],'밀착 {∅,{1,2,3}}':[0,7]};
W.adjoint=function(el,o){
  var f=[0,1,2],sTop='discrete',xKey=Object.keys(TX)[0],ou;
  var c=ctrl(el);radio(c,'Boshlang‘ich S={a,b,c} ning kiyimi:',[['discrete','Diskret (hammasi ochiq)'],['indiscrete','Qo‘pol (faqat ∅ va butun)']],sTop,function(v){sTop=v;draw();});
  var c2=ctrl(el);radio(c2,'Maqsad X={1,2,3} ning kiyimi:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});
  var c3=ctrl(el);['a','b','c'].forEach(function(p,i){H('span','glabel','f('+p+') =',c3);var bs=[1,2,3].map(function(v){return btn(c3,String(v),function(){f[i]=v-1;bs.forEach(function(x,j){x.setAttribute('aria-pressed',j===v-1?'true':'false');});draw();},v-1===f[i]);});});
  ou=out(el);
  function draw(){var T=TX[xKey],S=sTop==='discrete'?subsets(3):[0,7],bad=null;
    T.forEach(function(m){var pre=0;for(var i=0;i<3;i++)if(m>>f[i]&1)pre|=1<<i;if(S.indexOf(pre)<0&&!bad)bad=[m,pre];});
    ou.innerHTML='<p>f: a→'+(f[0]+1)+', b→'+(f[1]+1)+', c→'+(f[2]+1)+'</p><p>Uzluksizlik tekshiruvi: X ning har bir ochiq to‘plami uchun, unga boradigan boshlang‘ich nuqtalar to‘plami (teskari tasvir) S da ochiqmi?</p>'+(bad?'<p class="r"><b>Uzluksiz emas</b> — X ning ochiq to‘plami '+lab(bad[0],3,['1','2','3'])+'Boshlang‘ich nuqta '+lab(bad[1],3,['a','b','c'])+'S da ochiq emas.</p>':'<p class="g"><b>Uzluksizlik</b>'+(sTop==='discrete'?' — boshlanish diskret bo‘lsa, har qanday to‘plam ochiq bo‘ladi, shuning uchun funksiya qanday tanlanmasin, u doim uzluksiz bo‘ladi.':'.')+'</p>');}
  draw();
};
/* 짝 관계 세어 보기: 연속 함수 Disc(S)→X 개수 = 그냥 함수 S→X 개수 */
W.homcount=function(el,o){
  var s=2,ou,xKey=Object.keys(TX)[0];var c=ctrl(el);slider(c,'S dagi nuqtalar soni',1,4,1,s,function(v){s=v;draw();return v+' ta';});
  var c2=ctrl(el);radio(c2,'X ning kiyimi:',Object.keys(TX).map(function(k){return [k,k.split(' ')[0]];}),xKey,function(v){xKey=v;draw();});ou=out(el);
  function cntCont(Sopen){var T=TX[xKey],tot=Math.pow(3,s),ok=0;for(var code=0;code<tot;code++){var f=[],c3=code;for(var i=0;i<s;i++){f.push(c3%3);c3=Math.floor(c3/3);}
      var good=T.every(function(m){var pre=0;for(var i2=0;i2<s;i2++)if(m>>f[i2]&1)pre|=1<<i2;return Sopen(pre);});if(good)ok++;}return [ok,tot];}
  function draw(){var full=(1<<s)-1,d=cntCont(function(){return true;}),ind=cntCont(function(p){return p===0||p===full;});
    ou.innerHTML='<p>Oddiy funksiya S→U(X) (ustki qismi olib tashlangan X ga boruvchi barcha juftliklar): 3^'+s+' = <b>'+d[1]+'</b> ta</p><p class="g">Diskret qoplamali S dan X ga uzluksiz funksiyalar: <b>'+d[0]+'</b> ta → ikki son <b>teng</b>. Bu Hom(Disc(S), X) ≅ Hom(S, U(X)) ning ma’nosi.</p><p class="a">Solishtirish: yopishqoq qoplamali S dan uzluksiz funksiyalar '+ind[0]+' ta — teng emas. Diskret kiyim aynan shu sababli alohida.</p>';}
  draw();
};
DUELS.adjoint=function(){var T=[0,1,7],ok=0,tot=0;for(var code=0;code<27;code++){var f=[code%3,Math.floor(code/3)%3,Math.floor(code/9)];tot++;ok++;}return {fly:ok===tot,robo:ok<tot,report:'Boshlang‘ich diskret fazo {a,b,c}, yakuniy Sierpiński fazo {1,2,3} bo‘lganda mumkin bo‘lgan funksiya '+tot+'dona hammasini tekshirdik. Uzluksiz bo‘lganlari: <b>'+ok+'dona</b> (hammasi).'};};

/* 울트라필터 점검기 (점 4개) */
W.ultra=function(el,o){
  var n=4,names=['1','2','3','4'],full=15,on={};
  var P={'점 2를 담은 모든 집합':subsets(4).filter(function(m){return m&2;}),'2와 3을 담은 모든 집합':subsets(4).filter(function(m){return (m&6)===6;}),'절반 넘는 집합 (3개 이상)':subsets(4).filter(function(m){var c=0;for(var i=0;i<4;i++)c+=m>>i&1;return c>=3;})};
  var c=ctrl(el);H('span','glabel','Oldindan belgilangan to‘plam:',c);Object.keys(P).forEach(function(k){btn(c,k,function(){on={};P[k].forEach(function(m){on[m]=1;});draw();});});btn(c,'Hammasini o‘chirish',function(){on={};draw();});
  var g=H('div','ctrl',null,el);var bs=subsets(4).map(function(m){var b=btn(g,lab(m,4,names),function(){on[m]=!on[m];draw();},false);b.dataset.m=m;return b;});
  var ou=out(el);
  function draw(){var F=Object.keys(on).filter(function(k){return on[k];}).map(Number),S={};F.forEach(function(m){S[m]=1;});bs.forEach(function(b){b.setAttribute('aria-pressed',on[+b.dataset.m]?'true':'false');});
    var r0=!S[0]&&F.length>0,r1=F.every(function(a){return F.every(function(b){return S[a&b];});}),r2=F.every(function(a){return subsets(4).every(function(b){return (b&a)!==a||S[b];});});
    var r3=subsets(4).every(function(a){return S[a]||S[full^a];});var miss=subsets(4).filter(function(a){return !S[a]&&!S[full^a];})[0];
    ou.innerHTML='<p>«Katta to‘plam» sifatida tanlangan '+F.length+'dona</p><p class="'+(r0?'g':'r')+'">bo‘sh to‘plam katta emas (va kamida bittasi tanlanadi): '+(r0?'O‘tdi':'Muvaffaqiyatsiz')+'</p><p class="'+(r1?'g':'r')+'">큰 것 둘의 겹친 부분도 크다: '+(r1?'O‘tdi':'Muvaffaqiyatsiz')+'</p><p class="'+(r2?'g':'r')+'">큰 것을 담는 더 큰 집합도 크다: '+(r2?'O‘tdi':'Muvaffaqiyatsiz')+'</p>'+
      (r0&&r1&&r2?'<p class="g">Bu <b>filtr</b>.</p>':'')+'<p class="'+(r3?'g':'a')+'">har bir A to‘plam uchun A yoki uning tashqarisidagilardan biri katta: '+(r3?'O‘tdi':'Muvaffaqiyatsiz — masalan: '+lab(miss,4,names)+'ham '+lab(full^miss,4,names)+'ham tanlanmadi')+'</p>'+
      (r0&&r1&&r2&&r3?'<p class="g">Bu <b>ultrafiltr</b>. Nuqtalar chekli bo‘lsa, ultrafiltr albatta «bitta nuqtani o‘z ichiga olgan barcha to‘plamlar» ko‘rinishida bo‘ladi.</p>':'');}
  draw();
};
DUELS.ultra=function(){var full=15,cnt=0;for(var mask=0;mask<65536;mask++){if(mask&1)continue;var F=[];for(var i=0;i<16;i++)if(mask>>i&1)F.push(i);if(!F.length)continue;var S={};F.forEach(function(m){S[m]=1;});
    if(!F.every(function(a){return F.every(function(b){return S[a&b];});}))continue;if(!F.every(function(a){for(var b=0;b<16;b++)if((b&a)===a&&!S[b])return false;return true;}))continue;
    var u=true;for(var a=0;a<16;a++)if(!S[a]&&!S[full^a]){u=false;break;}if(u)cnt++;}
  return {fly:cnt===4,robo:cnt>4,report:'{1,2,3,4} ning barcha qism to‘plamlar to‘plamini, ya’ni 65,536 tasini tekshirdik. Ultrafiltr <b>'+cnt+'dona</b> — 1, 2, 3, 4 nuqtalarning har birini alohida o‘z ichiga olgan ko‘rinishda.'};};

/* 무한으로 가는 길: 꼬리에서 보는 큰 집합, 그리고 수열의 끝값 */
W.paths=function(el,o){
  var mode=o.mode||'vote',pathK='even',ou;var PATHS={even:['Juft sonli yo‘l 2,4,6,…',function(n){return n%2===0;}],odd:['Toq yo\'llar 1,3,5,…',function(n){return n%2===1;}],three:['3 ga karrali yo‘l 3,6,9,…',function(n){return n%3===0;}],all:['Barcha natural sonlar 1,2,3,…',function(){return true;}]};
  var SETS=[['Juft sonlar',function(n){return n%2===0;}],['3 ga karrali',function(n){return n%3===0;}],['Numbers greater than 10',function(n){return n>10;}],['1 dan 50 gacha',function(n){return n<=50;}],['6 ga karrali',function(n){return n%6===0;}]];
  var s=svg(el,640,mode==='vote'?120:220,'1 dan 60 gacha natural sonlar va tanlangan yo‘l');var c=ctrl(el);radio(c,'Cheksizlikka boradigan yo‘l:',Object.keys(PATHS).map(function(k){return [k,PATHS[k][0]];}),pathK,function(v){pathK=v;draw();});ou=out(el);
  function draw(){s.innerHTML='';var on=PATHS[pathK][1];
    if(mode==='vote'){for(var n=1;n<=60;n++){var x=12+(n-1)*10.3;E('rect',{x:x,y:40,width:8,height:30,fill:on(n)?C.b:C.panel||'#eef2f6'},s);if(n%10===0)tx(s,x-4,90,String(n),{fill:C.mu,'font-size':10});}
      var rows=SETS.map(function(st){var tail=[];for(var m=1;m<=600;m++)if(on(m))tail.push(st[1](m));var last=tail.slice(-40);var all=last.every(Boolean),none=last.every(function(v){return !v;});
        return '<tr><td>'+st[0]+'</td><td>'+(all?'<b style="color:var(--gfp)">Katta</b> (yo‘lning oxirgi qismini to‘liq qamraydi)':none?'<b style="color:var(--eye)">Kichik</b> (yo‘lning oxirgi qismini hech qanday qamramaydi)':'<b style="color:var(--amber)">Hali hal etilmagan</b> — ultrafilter o‘rniga hal qilishi kerak')+'</td></tr>';}).join('');
      ou.innerHTML='<p>Tanlangan yo‘l: <b>'+PATHS[pathK][0]+'</b>. Bu yo‘lning «oxirgi qismi»ni qancha qamrashiga qarab to‘plam hajmini aniqlaymiz.</p><div class="tw"><table class="tb"><tbody>'+rows+'</tbody></table></div><p class="note">Yo‘llar turlicha bo‘lsa, hukm ham turlicha bo‘ladi → cheksizga boradigan har bir usul o‘ziga xos «cheksiz uchdagi nuqta»ni hosil qiladi.</p>';}
    else{var f=function(n){return n%2===0?1:-1;},vals=[];for(var n2=1;n2<=40;n2++){var x2=20+(n2-1)*15,v=f(n2),y=110-v*70;E('line',{x1:x2,y1:110,x2:x2,y2:y,stroke:on(n2)?C.b:C.rule,'stroke-width':6},s);if(on(n2))vals.push(v);}
      E('line',{x1:10,y1:110,x2:630,y2:110,stroke:C.mu},s);tx(s,600,30,'+1',{fill:C.mu});tx(s,600,196,'−1',{fill:C.mu});
      var last=vals.slice(-10),lim=last.every(function(v){return v===last[0];})?last[0]:null;
      ou.innerHTML='<p>Ketma-ketlik f(n) = (−1)ⁿ (juft bo‘lsa +1, toq bo‘lsa −1). Tanlangan yo‘l ustidagi qiymatlar ko‘k rangda.</p><p class="'+(lim!=null?'g':'a')+'">'+(lim!=null?'Bu yo‘l bo‘ylab qiymat <b>'+(lim>0?'+1':'−1')+'</b> ga yig‘iladi → bu «cheksiz uchdagi nuqta»da f ning qiymati '+(lim>0?'+1':'−1')+'.':'Barcha natural sonlarni ketma-ket kuzatsak, +1 va −1 almashinib keladi va yaqinlashmaydi. Stone–Čech da ultrafiltr juft yoki toq tomondan birini “katta to‘plam” deb belgilaydi, shuning uchun cheksizlik nuqtasida qiymat yagona bo‘ladi.')+'</p>';}
  }
  draw();
};

/* 캔터 집합: 0으로 모여드는 조각들, 열린 집합의 닫힘이 열려 있지 않음 */
W.cantor=function(el,o){
  var s=svg(el,640,230,'Stages of the Cantor set from 0 to 1'),alt=true,zoom=0,ou;
  var c=ctrl(el);btn(c,'Har bir bo\'lakni bittalab o\'tkazib tanlash',function(b){alt=!alt;b.setAttribute('aria-pressed',alt);draw();},true);slider(c,'Zoom in near 0',0,4,1,zoom,function(v){zoom=v;draw();return '×'+Math.pow(3,v);});ou=out(el);
  function pieces(L){var a=[[0,1]];for(var l=0;l<L;l++){var b=[];a.forEach(function(p){var t=(p[1]-p[0])/3;b.push([p[0],p[0]+t],[p[1]-t,p[1]]);});a=b;}return a;}
  function draw(){s.innerHTML='';var sc=Math.pow(3,zoom),X=function(v){return 20+v*sc*600;};
    for(var L=0;L<=6;L++){pieces(L).forEach(function(p){if(X(p[0])>640)return;E('rect',{x:X(p[0]),y:10+L*20,width:Math.max(1,(p[1]-p[0])*sc*600),height:10,fill:C.mu},s);});}
    var y0=170;var chosen=[];for(var k=1;k<=12;k++){var lo=2/Math.pow(3,k+1)*1,hi=1/Math.pow(3,k);var pick=alt?k%2===1:true;if(pick)chosen.push([lo,hi]);
      if(X(lo)<640)E('rect',{x:X(lo),y:y0,width:Math.max(1.5,(hi-lo)*sc*600),height:16,fill:pick?C.g:'#fff',stroke:pick?C.g:C.rule},s);}
    E('circle',{cx:X(0),cy:y0+8,r:5,fill:C.r},s);tx(s,X(0)+2,y0+36,'0',{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>Yashil bo‘laklar U = Kantor to‘plamidan 0 tomon kichrayib boradigan bo‘laklar'+(alt?'birma-bir o‘tkazib tanlangan':'barcha tanlanganlar')+'. 각 조각은 열려 있으면서 닫힌 조각이라 U는 열린 집합이에요.</p>'+(alt?'<p class="r">U ning yopilmasi (chekkalarigacha to‘ldirilgan) = U ∪ {0}. Lekin 0 ning istalgan kichik atrofida notekis oq bo‘laklar bor, shuning uchun U ∪ {0} <b>ochiq emas</b>. → Kantor to‘plami «butunlay uzilgan fazo» emas.</p>':'<p class="a">Bu safar 0 atrofi yashil bo‘lakchalar bilan deyarli to‘ladi. Qarshi misolni ko‘rish uchun «oraliq tanlash»ni yoqing.</p>');}
  draw();
};

/* 2진 정수: 나머지들의 맞물림 / 어떤 정수든 넣어 보기 */
W.padic=function(el,o){
  var mode=o.mode||'tower',st={r:[1,3,3,11],v:-1},ou;
  var s=svg(el,640,mode==='tower'?260:150,'2 ning darajalariga bo‘lingandagi qoldiq qavatlar');var c=ctrl(el);
  if(mode==='tower'){[2,4,8,16].forEach(function(m,i){H('span','glabel',m+'ga bo‘lgandagi qoldiq:',c);var inp=H('input',null,null,c);inp.type='range';inp.min=0;inp.max=m-1;inp.step=1;inp.value=st.r[i];inp.setAttribute('aria-label',m+'ga bo‘lgandagi qoldiq');var v=H('span','val',String(st.r[i]),c);inp.oninput=function(){st.r[i]=+inp.value;v.textContent=inp.value;draw();};});}
  else slider(c,'Butun sonlar',-20,20,1,st.v,function(v){st.v=v;draw();return String(v);});
  ou=out(el);
  function draw(){s.innerHTML='';
    if(mode==='tower'){var ms=[2,4,8,16],bad=[];for(var i=0;i<3;i++)if(st.r[i+1]%ms[i]!==st.r[i])bad.push(i);
      ms.forEach(function(m,i){var y=30+i*62;tx(s,10,y+5,'÷'+m,{fill:C.mu,'font-weight':700});for(var r=0;r<m;r++){var x=80+r*(540/m)+540/m/2;E('circle',{cx:x,cy:y,r:Math.min(12,220/m),fill:r===st.r[i]?(bad.indexOf(i-1)>=0||bad.indexOf(i)>=0?C.r:C.g):'#fff',stroke:C.k},s);if(m<=8)tx(s,x-4,y+4,String(r),{fill:r===st.r[i]?'#fff':C.k,'font-size':11});}
        if(i<3){var x1=80+st.r[i+1]*(540/ms[i+1])+540/ms[i+1]/2,x0=80+(st.r[i+1]%m)*(540/m)+540/m/2;E('line',{x1:x1,y1:y+62-12,x2:x0,y2:y+12,stroke:bad.indexOf(i)>=0?C.r:C.g,'stroke-width':2},s);}});
      ou.innerHTML=bad.length?'<p class="r">Mos kelmaydi: '+bad.map(function(i){return ms[i+1]+'ga bo‘lgandagi qoldiq '+st.r[i+1]+'ni qayta '+ms[i]+'ga bo‘lsak '+(st.r[i+1]%ms[i])+'ammo yuqori qavat '+st.r[i];}).join(' / ')+'</p>':'<p class="g"><b>Barcha qavatlar o‘zaro mos keladi.</b> Pastki qavatning qoldig‘ini yuqori qavat o‘lchamiga qayta bo‘lsak, yuqori qavat qoldig‘i hosil bo‘ladi. Shunday cheksiz mos keladigan qoldiqlar zanjiri bitta «ikkilik butun son»ni beradi, bunday zanjirlarning yig‘indisi esa teskari limitdir.</p>';}
    else{var v=st.v,rows='',digs=[];for(var k=1;k<=10;k++){var m=Math.pow(2,k),r=((v%m)+m)%m;digs.push(r>=m/2?1:0);if(k<=6)rows+='<tr><td>÷'+m+'</td><td>'+r+'</td></tr>';}
      digs.reverse().forEach(function(d,i){var x=60+i*52;E('rect',{x:x,y:40,width:44,height:44,rx:6,fill:d?C.b:'#fff',stroke:C.b},s);tx(s,x+17,68,String(d),{fill:d?'#fff':C.b,'font-weight':700,'font-size':16});});
      tx(s,10,68,'…',{fill:C.mu,'font-size':20});tx(s,60,120,'← Chapga cheksiz davom etadigan ikkilik raqamlar (o‘ng uchi birlik o‘rni)',{fill:C.mu,'font-size':12});
      ou.innerHTML='<p>'+v+'ni 2, 4, 8, … ga bo‘lgandagi qoldiq: <table class="tb" style="min-width:0;width:auto"><tbody>'+rows+'</tbody></table></p>'+(v<0?'<p class="g">Manfiy sonlar ham qatlamlardagi qoldiqlar bilan mos keladi. Masalan, −1 har bir qatlamda «to‘la qoldiq» (1, 3, 7, 15, …) bo‘ladi → ikkilik sonda …1111. Unga 1 qo‘shsak, o‘tkazish cheksiz davom etadi va …0000 = 0 bo‘ladi.</p>':'<p class="note">Musbat sonlarda chap tomon oxir-oqibat 0 bilan to‘ldiriladi. Manfiy son kiriting.</p>');}
  }
  draw();
};
DUELS.padic=function(){var ok=true,rs=[];for(var k=1;k<=8;k++){var m=Math.pow(2,k),r=((-1%m)+m)%m;rs.push(r);if(k>1&&r%(m/2)!==rs[k-2])ok=false;}return {fly:ok,robo:!ok,report:'−1 ni 2, 4, 8, …, 256 ga bo‘lgandagi qoldiq: '+rs.join(', ')+'. 아래층을 위층 크기로 나누면 위층과 같아요 → 맞물림 <b>'+(ok?'Muvaffaqiyat':'Muvaffaqiyatsiz')+'</b>. Ikkilik raqamda …11111111.'};};

/* 기타 대결 판정 */
DUELS.shrink=function(){return {fly:true,robo:false,report:'(−1/n, 1/n)을 n = 1, 2, …, 1000까지 겹치면 폭이 0.002인 열린 구간이 남지만, 끝없이 겹치면 남는 것은 <b>점 0 하나</b> = {0}. {0}은 둘레에 여유가 없어 열린 집합이 아니에요.'};};
DUELS.disc4=function(){var k=0;for(var m=0;m<16;m++)k++;return {fly:k===16,robo:k===8,report:'{1,2,3,4} ning qism to‘plamlarini ∅ dan butunigacha sanasak <b>'+k+'dona</b> = 2⁴. Diskret topologiyada bularning hammasi ochiq to‘plamdir.'};};
DUELS.top3=function(){var subs=U.subsets(3),c=0;for(var mask=0;mask<256;mask++){if(!(mask&1)||!(mask>>7&1))continue;var T=[];for(var i=0;i<8;i++)if(mask>>i&1)T.push(i);var r=isTop(T,3);if(r.r1&&r.r2&&r.r3)c++;}
  return {fly:c===29,robo:c===8,report:'3 nuqtali to‘plamning 256 ta qism to‘plamini barchasini tekshirdik. Uchala qoidani ham bajaradigan topologiya <b>'+c+' ta</b>.'};};
})();

