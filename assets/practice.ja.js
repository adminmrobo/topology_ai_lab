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
var PHOTOS={ring:{name:'輪ひとつ',truth:[1,1]},two:{name:'輪が2つ',truth:[2,2]},bar:{name:'対角線の棒',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'ピクセル写真館',ch:'05_digital_topology.html',chn:'第5章 ピクセル世界のつながり',
  st:{photo:'ring',mode:'44'},
  intro:'お客様が持ち込んだ白黒写真の<b>物体（黒い塊）</b>と<b>穴（物体に囲まれた白い塊）</b>を数える写真館です。写真の種類（緑）はお客様が決め、近傍ルール（青）はあなたが決めます。',
  controls:function(st){return grp('市場環境 · お客様の写真','env',btns('photo',[['ring','輪ひとつ'],['two','輪が2つ'],['bar','対角線の棒']],st.photo))+grp('あなたの決定 · 近傍ルール（黒い線 / 白い背景）','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','カリムスキー']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+'個','数えた物体の数（正解 '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+'個','数えた穴の数（正解 '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'正確':'不正解','お客様に渡す答え')+kpi('a',r.A.white+'個','白い背景の塊');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'写真と塗りつぶした領域');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'ルールごとの正解かどうか');tx(s2,10,16,'ルールごとに数えた (物体, 穴) — 緑 = 正解',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'カリム':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'正解のルールです。お客様の写真に合った答えを出しました。':'答えが違います。線と背景のルールが食い違っていないか確認してください。'],
    ['asst','report','物体 '+r.obj+'個、穴 '+r.holes+'個と数えました。'],['fly','magnify',st.mode==='88'||st.mode==='44'?'線と背景が同じルールだとパラドックスが生じることがあるよ。輪の写真で確かめてみて。':'ルールを変えても正解が保たれるか、別の写真で試してみてください。'],
    ['robo','calc',st.mode==='88'?'8/8なら最も多くつながるので最高ですね！':'数字が正解と同じならお客様大満足！']];},
  missions:[{t:'最適を探す：「輪が1つ」の写真で物体1個・穴1個を正確に数えるルールを見つける',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'落とし穴の観察：「輪一つ」の写真に4 / 4のルールを当てはめて、輪がばらばらに割れてしまう逆説を見てみましょう。',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'条件を変える：「輪が2つ」の写真でもカリムスキーのルールが正解（物体2、穴2）になるか確認',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'タイル工場',ch:'09_tiles_lattices.html',chn:'第9章 タイルと格子',
  st:{cost:500,deg:90},
  intro:'格子の判子（2種類の歩幅）で押して、床全体を覆うタイルを作って売る工場です。タイルの面積は1に揃え、<b>目地（タイルの縁）の長さが短いほどコストが安くなります</b>。目地の単価（緑）は市場が決め、2番目の歩幅の角度（青）はあなたが決めます。',
  controls:function(st){return grp('市場環境 · 目地の単価（円 / 長さ1）','env',rng('cost','単価',100,1000,50,st.cost))+grp('あなたの決定 · 二歩目の角度','dec',rng('deg','角度（度）',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'辺','タイルの形')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'面積1に合わせた周囲長（最小 '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'円','タイル1枚あたりの目地費用（周囲長の半分×単価）')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','最適より余分にかかる費用');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'原点のディリクレ領域（タイル）');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'角度ごとの周囲の曲線');tx(s2,8,16,'角度（60°〜90°）ごとの面積1の周囲',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'最適 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'正方形 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'ハニカムタイルが最も経済的です。判定：最適。':'まだ目地が長いです。角度を変えて曲線の最も低い所を探してください。'],
    ['asst','report','面積1を基準とした周囲長 '+r.c.norm.toFixed(3)+', タイル1枚あたりの目地コスト '+r.cost.toLocaleString()+'円です。'],['fly','magnify','単価を変えると最適な角度も変わるでしょうか？ 実際に変えてみてください。'],
    ['robo','calc',st.deg===90?'正方形が一番単純だから、一番安いですよね！':'辺が多いと目地が長くなりそうですが…？']];},
  missions:[{t:'最適を探す：目地の費用が最も少ない角度を見つける（最適±2°以内）',chk:function(st,r){return r.best;}},
    {t:'落とし穴の観察：正方形タイル（90°）が蜂の巣よりも高くつくことを確認してみましょう。',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'条件を変える：単価を基本値（500円）から変えても最適な角度が60°のままか確認',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'ぐるぐる駐車場',ch:'10_covering_spaces.html',chn:'第10章 被覆空間と道',
  st:{n:6,start:0,k:0,target:3},
  intro:'1周ごとに1階ずつ上がる丸い駐車場です。最上階の次はまた0階に戻ります（階数nの輪状駐車場＝n重の被覆）。車は床の地図の「何周回る」という命令だけを受け付けます。階数（緑）は建物が決め、出発階と回転数（青）はあなたが決めます。目標：<b>3階</b>に駐車。',
  controls:function(st){return grp('市場環境 · 駐車場の階数 n','env',rng('n','階数',2,10,1,st.n))+grp('あなたの決定 · 出発階と回転数','dec',rng('start','出発階',0,9,1,st.start)+rng('k','回転数 k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'階','到着階（目標3階）')+kpi('m',st.k+'回転','床で巻いた回数')+kpi(r.back?'a':'g',r.back?'元の位置':'別の階','出発階と比べる')+kpi('g',st.n+'通り','階の変換（デッキ変換）数');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'輪状駐車場の階層');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'緑が出発 · 赤が到着',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'回転数ごとの到着階');tx(s2,8,16,'回転数 k（−6〜12）ごとの到着階',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'3階への駐車に成功！持ち上げた長さが正確です。':'まだ3階ではありません。「回転数＝階の差」を思い出してください。'],
    ['asst','report',r.s+'階から出発、'+st.k+'回転 → '+r.end+'階に到着です。'],['fly','magnify',r.back&&st.k!==0?'床では元の位置に戻る輪なのに、階も元の位置ですね。階数の倍数だけ回ったからですね？':'階数を変えても「n回転で元の位置」が正しいか確認してみて。'],
    ['robo','calc',st.k!==0&&r.end===r.s?'やはり回ると元の位置です！':'一回りすると元の層に戻るはずですよね！']];},
  missions:[{t:'最適を探す：0階から出発して3階に駐車する',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'落とし穴の観察：床の上では元の位置に戻ってくる1周の輪が、上の階では別の層に着くことを確かめてみましょう。',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'条件を変える：階数を6以外の値に変え、回転数を階数と同じにすると元の位置に戻るか確認',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'傘のレンタル店',ch:'04_compactness.html',chn:'第4章 コンパクト',
  st:{closed:'open',N:5},
  intro:'雨の遊歩道の区間を傘で隙間なく覆うレンタル店です。n番目の傘は(1/n, 1.1)を覆い、閉区間のお客様には0を覆う傘(−0.1, 0.1)が必ず一緒に出ます。お客様の区間（緑）はお客様が決め、貸し出す傘の本数（青）はあなたが決めます。',
  controls:function(st){return grp('市場環境 · お客様の区間','env',btns('closed',[['open','(0, 1] — 0が抜けています'],['closed','[0, 1] — 0を含む']],st.closed))+grp('あなたの決定 · 貸し出す傘の本数','dec',rng('N','傘の本数 n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','覆われた割合')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'覆えていない隙間の長さ')+kpi('a',r.used+'個','実際に必要な傘の本数')+kpi(r.ok?'g':'r',r.ok?'完全に覆う':'隙間が残る','判定');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'区間と傘');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'傘の本数ごとの覆えない隙間');tx(s2,8,16,'傘の本数nごとの隙間の長さ（赤 = 現在）',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'有限個で完全に覆いました。コンパクトな区間だからこそ可能なことです。':'隙間が残っています。傘を増やせば解決するでしょうか、それとも区間が問題でしょうか？'],
    ['asst','report','傘 '+st.N+'個、覆えなかった隙間 '+r.gap.toFixed(4)+'です。'],['fly','magnify',r.cl?'閉区間では0を覆う傘が決定的だよ。':'0のすぐ隣は、いくら増やしても残るよ。200個でやってみて。'],
    ['robo','calc',r.cl?'傘2本で十分とは、余った傘は売らなければなりませんね。':'傘が200本あれば隙間は0になりますよね！']];},
  missions:[{t:'最適を探す：[0, 1]のお客様に傘を「実際に必要な2本」だけ使って完全に覆う（nは10以上）',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'落とし穴の観察：(0, 1] のお客さまに傘を100本以上配っても、すき間が残ることを確かめてみましょう。',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'条件を変える：(0, 1]で傘の本数を変えても（10本と200本の両方を試して）隙間が0にならないことを確認',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>ミッション</h3><ol class="missions"></ol><p class="note">学んだ場所をもう一度見る → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">合格 ✓</b> ':'<span class="note">挑戦中</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
