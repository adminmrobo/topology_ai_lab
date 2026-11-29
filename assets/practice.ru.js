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
var PHOTOS={ring:{name:'Одно кольцо',truth:[1,1]},two:{name:'Два кольца',truth:[2,2]},bar:{name:'Диагональный брусок',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'Пиксельное фотоателье',ch:'05_digital_topology.html',chn:'Chapter 05 Connectedness in the Pixel World',
  st:{photo:'ring',mode:'44'},
  intro:'Это фотоателье, которое считает на чёрно-белом снимке клиента <b>объекты (чёрные сгустки)</b> и <b>дыры (белые сгустки, окружённые объектом)</b>. Тип снимка (зелёный) задаёт клиент, а правило соседства (синий) — вы.',
  controls:function(st){return grp('Условия рынка · фотография клиента','env',btns('photo',[['ring','Одно кольцо'],['two','Два кольца'],['bar','Диагональный брусок']],st.photo))+grp('Моё решение · правило соседства (чёрная линия / белый фон)','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','Калимского']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+' pieces','Подсчитано объектов (верно '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+' pieces','Подсчитано дыр (верно '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'Точно':'Неверно','Ответ для клиента')+kpi('a',r.A.white+' pieces','Белый фоновый блок');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'Фотография и заполненная область');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'Правильность ответа по правилам');tx(s2,10,16,'Подсчитанные (объект, отверстие) по правилам — зелёный = правильно',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'Калим':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Это правильное правило. Ответ подобран под фотографию клиента.':'Ответ неверный. Проверьте, не противоречат ли правила линии и фона друг другу.'],
    ['asst','report','Объект '+r.obj+' pieces, holes '+r.holes+'шт.'],['fly','magnify',st.mode==='88'||st.mode==='44'?'Если линия и фон подчиняются одному правилу, может возникнуть парадокс. Проверьте на фото кольца.':'Проверь на других фотографиях, сохраняется ли правильный ответ при смене правила.'],
    ['robo','calc',st.mode==='88'?'8/8 соединяет больше всего, так что это лучший вариант!':'Если число совпадает с правильным, клиент доволен!']];},
  missions:[{t:'Поиск оптимума: найти правило, которое точно считает 1 объект и 1 дыру на снимке «одного кольца»',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'Наблюдение ловушки: применив правило 4 / 4 к снимку «одного кольца», увидеть парадокс, при котором кольцо распадается на части',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'Изменить условие: проверить, что на снимке «два кольца» правило Калимского также даёт верный ответ (2 объекта, 2 дыры)',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'Фабрика плитки',ch:'09_tiles_lattices.html',chn:'Chapter 09 Tiles and Grids',
  st:{cost:500,deg:90},
  intro:'Фабрика, которая штампует решётчатым штампом (два шага) плитку и продаёт её, покрывая весь пол. Площадь плитки равна 1, и <b>чем короче швы (границы плитки), тем меньше затраты</b>. Цена за шов (зелёный) задаётся рынком, а угол второго шага (синий) задаёте вы.',
  controls:function(st){return grp('Условия рынка · цена швов (руб. / длина 1)','env',rng('cost','Цена',100,1000,50,st.cost))+grp('Моё решение · угол второго шага','dec',rng('deg','Angle (degrees)',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'Сторона','Форма плитки')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'Периметр при площади 1 (минимум '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'Круг','Стоимость швов на одну плитку (половина периметра × цена)')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','Стоимость сверх оптимальной');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Область Дирихле начала координат (плитка)');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'Perimeter curve by angle');tx(s2,8,16,'Perimeter for area 1 by angle (60°~90°)',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'Оптимум 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'Квадрат 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'Шестиугольная плитка самая экономичная. Вердикт: оптимально.':'Швы ещё слишком длинные. Меняйте угол и найдите самую низкую точку кривой.'],
    ['asst','report','Периметр при площади 1 '+r.c.norm.toFixed(3)+', 타일당 줄눈 비용 '+r.cost.toLocaleString()+'окружность.'],['fly','magnify','Изменится ли оптимальный угол, если поменять цену? Попробуйте сами.'],
    ['robo','calc',st.deg===90?'Квадрат самый простой, значит и самый дешёвый!':'Чем больше сторон, тем длиннее швы… или нет?']];},
  missions:[{t:'Поиск оптимума: найти угол с наименьшей стоимостью швов (в пределах ±2° от оптимума)',chk:function(st,r){return r.best;}},
    {t:'Наблюдение ловушки: убедиться, что квадратная плитка (90°) дороже соты',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'Изменить условие: при смене цены с базовой (500 руб.) проверить, что оптимальный угол остаётся 60°',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'Кольцевая парковка',ch:'10_covering_spaces.html',chn:'Глава 10. Накрывающие пространства и пути',
  st:{n:6,start:0,k:0,target:3},
  intro:'Это круговая парковка, где на каждом обороте поднимаешься на этаж. После верхнего этажа снова 0-й (кольцевая парковка с n этажами = накрытие кратности n). Машина принимает только команды «сделать N оборотов» по плану пола. Число этажей (зелёный) задаёт здание, а начальный этаж и число оборотов (синий) выбираете вы. Цель: припарковаться на <b>3-м этаже</b>.',
  controls:function(st){return grp('Условия рынка · число этажей парковки n','env',rng('n','Число этажей',2,10,1,st.n))+grp('Моё решение · начальный этаж и число оборотов','dec',rng('start','Начальный этаж',0,9,1,st.start)+rng('k','Число оборотов k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'этаж','Конечный этаж (цель — 3-й этаж)')+kpi('m',st.k+'оборот','Число намотанных по основанию')+kpi(r.back?'a':'g',r.back?'На месте':'Другой этаж','Сравнение с начальным этажом')+kpi('g',st.n+' ways','Число смен этажа (преобразование деки)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Уровень кольцевой парковки');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'Зелёный старт · Красный финиш',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'Конечный этаж по числу оборотов');tx(s2,8,16,'Конечный этаж по числу оборотов k (−6…12)',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'Парковка на 3-м этаже удалась! Поднятый путь точен.':'Пока не 3-й этаж. Вспомните: «число оборотов = разность этажей».'],
    ['asst','report',r.s+'Старт с этажа, '+st.k+'оборот → '+r.end+'этаж.'],['fly','magnify',r.back&&st.k!==0?'По основанию это замкнутый путь, и этаж тоже вернулся на место. Значит, вы прошли кратное числу этажей?':'Проверьте, что при смене числа этажей правило «n оборотов — возврат на место» сохраняется.'],
    ['robo','calc',st.k!==0&&r.end===r.s?'И снова, после оборота возвращаемся на место!':'Пройдя полный круг, вы ведь окажетесь на исходном слое, верно!']];},
  missions:[{t:'Поиск оптимума: стартовать с 0-го этажа и припарковаться на 3-м',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'Наблюдение ловушки: на полу одно полное кольцо возвращается на место, а на верхнем слое оно приходит на другой слой',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'Изменить условие: сменить число этажей с 6 на другое значение и проверить, что при числе оборотов, равном числу этажей, машина возвращается на место',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'Прокат зонтов',ch:'04_compactness.html',chn:'Chapter 04 Compactness',
  st:{closed:'open',N:5},
  intro:'Это прокат зонтов, который без пробелов накрывает дорожку под дождём. Зонт номер n накрывает (1/n, 1.1), а клиенту с замкнутым отрезком обязательно выдаётся зонт (−0.1, 0.1), накрывающий 0. Отрезок клиента (зелёный) задаёт клиент, а количество зонтов (синий) выбираете вы.',
  controls:function(st){return grp('Условия рынка · отрезок клиента','env',btns('closed',[['open','(0, 1] — 0 빠짐'],['closed','[0, 1] — contains 0']],st.closed))+grp('Моё решение · количество выдаваемых зонтов','dec',rng('N','Число зонтов n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','Доля покрытия')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'Длина непокрытого промежутка')+kpi('a',r.used+' pieces','Фактически нужное число зонтов')+kpi(r.ok?'g':'r',r.ok?'Полностью покрыто':'Остался промежуток','Вердикт');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'Отрезки и зонт');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'Непокрытый промежуток по числу зонтов');tx(s2,8,16,'Длина промежутка по числу зонтов n (красный = сейчас)',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Покрыто полностью конечным числом зонтов. Это возможно, потому что отрезок компактен.':'Промежуток остался. Поможет ли увеличение зонтов или проблема в самом отрезке?'],
    ['asst','report','Зонт '+st.N+' pieces, uncovered gaps '+r.gap.toFixed(4)+'— это.'],['fly','magnify',r.cl?'На замкнутом отрезке решающим оказывается зонт, накрывающий 0.':'Even if you magnify it endlessly, there\'ll still be something right next to 0. Try it with 200 of them.'],
    ['robo','calc',r.cl?'Два зонта достаточно, значит лишние можно продать.':'С 200 зонтами промежуток станет нулевым!']];},
  missions:[{t:'Поиск оптимума: накрыть отрезок [0, 1] полностью, используя только «фактически нужные 2 зонта» (n ≥ 10)',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'Наблюдение ловушки: даже если гостю из (0, 1] дать 100 и более зонтов, остаётся зазор',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'Изменить условие: на (0, 1] проверить, что при смене числа зонтов (пробуем 10 и 200) промежуток не становится нулевым',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Задания</h3><ol class="missions"></ol><p class="note">Вернуться к пройденному → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Пройдено ✓</b> ':'<span class="note">Challenge in progress</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
