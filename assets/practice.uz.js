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
var PHOTOS={ring:{name:'bitta halqa',truth:[1,1]},two:{name:'ikki halqa',truth:[2,2]},bar:{name:'Diagonal tayoqcha',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'Piksel foto studiyasi',ch:'05_digital_topology.html',chn:'Chapter 05 Connectedness in the Pixel World',
  st:{photo:'ring',mode:'44'},
  intro:'Mijoz olib kelgan qora-oq rasmda <b>ob’ektlar (qora bo‘laklar)</b> va <b>teshiklar (ob’ekt ichida qolgan oq bo‘laklar)</b>ni sanab beradigan foto studiya. Rasm turi (yashil) mijoz tomonidan, qo‘shnilik qoidasi (ko‘k) esa siz tomonidan belgilanadi.',
  controls:function(st){return grp('Bozor sharoiti · mijozning rasmi','env',btns('photo',[['ring','bitta halqa'],['two','ikki halqa'],['bar','Diagonal tayoqcha']],st.photo))+grp('Mening qarorim · qo‘shnilik qoidasi (qora chiziq / oq fon)','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','Kalimsky']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+' ta','Sanalgan ob’ektlar soni (to‘g‘ri javob '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+' ta','Sanalgan teshiklar soni (to‘g‘ri javob '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'Aniq':'Noto‘g‘ri','Mijozga beriladigan javob')+kpi('a',r.A.white+' ta','Oq fonli bo\'lak');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'Rasm va to‘ldirilgan soha');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'qoidalar bo‘yicha to‘g‘ri javob');tx(s2,10,16,'qoidalar bo‘yicha sanalgan (jism, teshik) — yashil = to‘g‘ri javob',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'Kalim':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'To‘g‘ri qoida. Mijoz rasmiga mos javob berildi.':'Javob noto‘g‘ri. Chiziq va fon qoidalari bir-biriga zid emasmi, tekshirib ko‘ring.'],
    ['asst','report','Ob’ekt '+r.obj+' ta, teshik '+r.holes+'dona bilan sanadik.'],['fly','magnify',st.mode==='88'||st.mode==='44'?'Chiziq va fon bir xil qoidaga ega bo‘lsa, paradoks paydo bo‘lishi mumkin. Halqa rasmida tekshirib ko‘ring.':'Qoidani o‘zgartirganda ham to‘g‘ri javob saqlanishini boshqa rasmlar bilan sinab ko‘ring.'],
    ['robo','calc',st.mode==='88'?'8/8 bo‘lsa eng ko‘p bog‘laydi, bu eng yaxshi!':'Raqam to‘g‘ri javobga teng bo‘lsa, mijoz mamnun!']];},
  missions:[{t:'Optimalni topish: “bitta halqa” rasmida 1 ta ob’ekt va 1 ta teshikni aniq sanaydigan qoidani toping',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'Tuzoqni kuzatish: «Bitta halqa» suratiga 4 / 4 qoidasini qo\'llab, halqaning bo\'laklarga bo\'linish paradoksini ko\'ring',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'Shartni o‘zgartirish: “ikki halqa” rasmida ham Kalimsky qoidasi to‘g‘ri javob (ob’ekt 2, teshik 2) berishini tekshiring',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'Plitka zavodi',ch:'09_tiles_lattices.html',chn:'Chapter 09 Tiles and Grids',
  st:{cost:500,deg:90},
  intro:'Panjara muhrlari (ikki xil qadam) bilan polning butun yuzasini qoplaydigan plitalar yasab sotadigan zavod. Plita yuzasi 1 ga teng, <b>chok (plita chegarasi) uzunligi qancha qisqa bo‘lsa, xarajat shuncha kam bo‘ladi</b>. Chok narxi (yashil) bozor tomonidan belgilanadi, ikkinchi qadamning burchagi (ko‘k) esa siz tomonidan tanlanadi.',
  controls:function(st){return grp('Bozor sharoiti · chok birlik narxi (so‘m / uzunlik 1)','env',rng('cost','Birlik narxi',100,1000,50,st.cost))+grp('Mening qarorim · ikkinchi qadamning burchagi','dec',rng('deg','Burchak (daraja)',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'Tomon','Plitka shakli')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'Yuzasi 1 ga moslangan perimetr (eng kichik '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'Aylana','Bitta plitka uchun chok xarajati (perimetrning yarmi × birlik narx)')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','Optimaldan ortiqcha xarajat');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Koordinata boshining Dirichlet sohasi (plitka)');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'Burchak bo‘yicha atrof egri chizig‘i');tx(s2,8,16,'Burchak (60°~90°) bo‘yicha yuzi 1 bo‘lgan atrof',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'Optimal 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'Kvadrat 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'Asal katakli plitka eng tejamkor. Natija: optimal.':'Chok hali uzun. Burchakni o‘zgartirib, egri chiziqning eng past nuqtasini toping.'],
    ['asst','report','Yuzasi 1 bo‘lgandagi perimetr '+r.c.norm.toFixed(3)+', 타일당 줄눈 비용 '+r.cost.toLocaleString()+'aylana.'],['fly','magnify','Birlik narxni o‘zgartirsak, optimal burchak ham o‘zgaradimi? O‘zingiz o‘zgartirib ko‘ring.'],
    ['robo','calc',st.deg===90?'Kvadrat eng sodda, demak eng arzon bo‘lsa kerak-da!':'Tomonlar ko‘p bo‘lsa, chok uzun bo‘lishi kerak-ku…?']];},
  missions:[{t:'Optimalni topish: chok xarajati eng kam bo‘lgan burchakni toping (optimal ±2° ichida)',chk:function(st,r){return r.best;}},
    {t:'Tuzoqni kuzatish: Kvadrat plitka (90°) asal katakchasidan qimmatroq ekanini tekshiring',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'Shartni o‘zgartirish: birlik narxni standart (500 so‘m) dan o‘zgartirsak ham optimal burchak 60° ekanini tekshiring',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'Aylanma avtoturargoh',ch:'10_covering_spaces.html',chn:'10-bob. Qoplama fazolar va yo‘llar',
  st:{n:6,start:0,k:0,target:3},
  intro:'Har bir aylanishda bir qavat ko‘tariladigan dumaloq avtoturargoh. Eng yuqori qavatdan keyin yana 0-qavat (n qavatli halqasimon turargoh = n qatlamli qoplama). Mashina faqat taglik xaritasidagi “necha marta aylanish” buyrug‘ini oladi. Qavatlar soni (yashil) binoning, boshlang‘ich qavat va g‘ildiraklar soni (ko‘k) esa sizning tanlovingiz. Maqsad: <b>3-qavat</b>ga park qilish.',
  controls:function(st){return grp('Bozor sharoiti · avtoturargohning qavatlar soni n','env',rng('n','Qavatlar soni',2,10,1,st.n))+grp('Mening qarorim · boshlang‘ich qavat va g‘ildiraklar soni','dec',rng('start','Boshlang‘ich qavat',0,9,1,st.start)+rng('k','G‘ildiraklar soni k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'Qavat','Yakuniy qavat (maqsad 3-qavat)')+kpi('m',st.k+'G‘ildirak','Taglikda o‘ralgan son')+kpi(r.back?'a':'g',r.back?'O‘z joyida':'Boshqa qavat','Boshlang‘ich qavat bilan solishtirish')+kpi('g',st.n+' ta','Qavat almashtirish (deck transformation) soni');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'halqasimon avtoturargohning qavati');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'Yashil boshlanish · qizil yakun',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'G‘ildiraklar soni bo‘yicha yakuniy qavat');tx(s2,8,16,'G‘ildiraklar soni k (−6~12) bo‘yicha yakuniy qavat',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'3-qavatga parkovka muvaffaqiyatli! Ko‘tarilgan yo‘l aniq.':'Hali 3-qavatda emassiz. “G‘ildiraklar soni = qavatlar farqi” ni eslang.'],
    ['asst','report',r.s+'Qavatdan boshlash, '+st.k+'G‘ildirak → '+r.end+'qavatga yetdingiz.'],['fly','magnify',r.back&&st.k!==0?'Taglikda o‘z joyiga qaytuvchi halqa, qavat ham joyida. Qavatlar sonining karralisicha aylandingizmi?':'Qavatlar sonini o‘zgartirsak ham “n aylanish — o‘z joyida” to‘g‘rimi, tekshirib ko‘ring.'],
    ['robo','calc',st.k!==0&&r.end===r.s?'Yana aylansak ham o‘z joyida!':'Bir aylansangiz, asl qavat bo\'lib qolasiz-ku!']];},
  missions:[{t:'Optimalni topish: 0-qavatdan boshlab 3-qavatga park qilish',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'Tuzoqni kuzatish: Pastki qavatda bir aylanib o\'z joyiga qaytadigan halqa, yuqori qavatda boshqa qavatga yetib borishini ko\'ring',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'Shartni o‘zgartirish: qavatlar sonini 6 dan boshqa qiymatga o‘zgartirib, g‘ildiraklar sonini qavatlar soniga teng qilsak o‘z joyida bo‘lishini tekshiring',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'Soyabon ijara do‘koni',ch:'04_compactness.html',chn:'Chapter 04 Compactness',
  st:{closed:'open',N:5},
  intro:'Yomg‘irli yo‘lakdagi oraliqni soyabonlar bilan zich qoplaydigan ijara do‘koni. n-chi soyabon (1/n, 1.1) ni qoplaydi, yopiq oraliqli mijozga esa 0 ni qoplaydigan (−0.1, 0.1) soyabon albatta birga beriladi. Mijozning oralig‘i (yashil) mijoz tomonidan, ijaraga beriladigan soyabonlar soni (ko‘k) esa siz tomonidan belgilanadi.',
  controls:function(st){return grp('Bozor sharoiti · mijozning oralig‘i','env',btns('closed',[['open','(0, 1] — 0 빠짐'],['closed','[0, 1] — 0 kiradi']],st.closed))+grp('Mening qarorim · ijaraga beriladigan soyabonlar soni','dec',rng('N','Soyabonlar soni n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','Qoplangan ulush')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'Qoplanmagan bo‘shliq uzunligi')+kpi('a',r.used+' ta','Haqiqatan kerak bo‘lgan soyabonlar soni')+kpi(r.ok?'g':'r',r.ok?'To‘liq qoplandi':'Bo‘shliq qoldi','Natija');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'oraliq va soyabon');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'Soyabonlar soni bo‘yicha qoplanmagan bo‘shliq');tx(s2,8,16,'Soyabonlar soni n bo‘yicha bo‘shliq uzunligi (qizil = hozir)',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Chekli sondagi soyabonlar bilan to‘liq qoplandi. Bu ixcham oraliq tufayli mumkin.':'Bo‘shliq qoldi. Soyabonlarni ko‘paytirsak hal bo‘ladimi, yoki oraliq muammomi?'],
    ['asst','report','Soyabon '+st.N+' ta, qoplanmagan bo‘shliq '+r.gap.toFixed(4)+'ga teng.'],['fly','magnify',r.cl?'Yopiq oraliqda 0 ni qoplaydigan soyabon hal qiluvchi bo‘ladi.':'No matter how much you enlarge the area right next to 0, there will still be something left. Try it with 200 of them.'],
    ['robo','calc',r.cl?'2 ta soyabon yetarli ekan, ortiqcha soyabonlarni sotish kerak.':'200 ta soyabon bo‘lsa, bo‘shliq 0 bo‘ladi-ku!']];},
  missions:[{t:'Optimalni topish: [0, 1] mijozni faqat “haqiqatan kerak bo‘lgan 2 ta” soyabon bilan to‘liq qoplang (n 10 dan katta)',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'Tuzoqni kuzatish: (0, 1] mehmonga 100 ta yoki undan ko\'p soyabon bersangiz ham bo\'shliq qolishini ko\'ring',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'Shartni o‘zgartirish: (0, 1] da soyabonlar sonini o‘zgartirsak ham (10 ta va 200 ta ni sinab), bo‘shliq 0 bo‘lmasligini tekshiring',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Topshiriqlar</h3><ol class="missions"></ol><p class="note">O‘tilgan joyni qayta ko‘rish → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">O‘tdi ✓</b> ':'<span class="note">Sinov ustida</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
