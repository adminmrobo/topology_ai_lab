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
var PHOTOS={ring:{name:'Một vòng',truth:[1,1]},two:{name:'Hai vòng',truth:[2,2]},bar:{name:'Thanh chéo',truth:[1,0]}};
function photo(k){var N=13,B={};
  if(k==='ring'){B=PIX.ring(N,4);}
  if(k==='two'){var c1=[3,5],c2=[9,5];for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(Math.abs(x-c1[0])+Math.abs(y-c1[1])===2||Math.abs(x-c2[0])+Math.abs(y-c2[1])===2)B[x+','+y]=1;}}
  if(k==='bar'){for(var i=1;i<12;i++)B[i+','+i]=1;}
  return {N:N,B:B};}
SC.pixel={title:'Tiệm ảnh pixel',ch:'05_digital_topology.html',chn:'Chương 05 Liên thông trong thế giới điểm ảnh',
  st:{photo:'ring',mode:'44'},
  intro:'Đây là tiệm ảnh đếm <b>vật thể (khối đen)</b> và <b>lỗ (khối trắng bị vật thể bao quanh)</b> trong ảnh đen trắng khách mang đến. Loại ảnh (xanh lá) do khách chọn, còn quy tắc láng giềng (xanh dương) do bạn quyết định.',
  controls:function(st){return grp('Môi trường chợ · Ảnh của khách','env',btns('photo',[['ring','Một vòng'],['two','Hai vòng'],['bar','Thanh chéo']],st.photo))+grp('Quyết định của tôi · Quy tắc láng giềng (đường đen / nền trắng)','dec',btns('mode',[['44','4 / 4'],['88','8 / 8'],['84','8 / 4'],['48','4 / 8'],['kh','Kalimsky']],st.mode));},
  calc:function(st){var p=photo(st.photo),A=PIX.analyze(p.N,p.B,st.mode),truth=PHOTOS[st.photo].truth;
    var all=[];var black=[],white=[];for(var y=0;y<p.N;y++)for(var x=0;x<p.N;x++)(p.B[x+','+y]?black:white).push([x,y]);
    var holes=A.white-1;return {p:p,A:A,obj:A.black,holes:holes,ok:A.black===truth[0]&&holes===truth[1],truth:truth};},
  scores:function(r){return kpi(r.obj===r.truth[0]?'g':'r',r.obj+'cái','Số vật thể đã đếm (đáp án '+r.truth[0]+')')+kpi(r.holes===r.truth[1]?'g':'r',r.holes+'cái','Số lỗ đã đếm (đáp án '+r.truth[1]+')')+kpi(r.ok?'g':'r',r.ok?'Chính xác':'Sai','Đáp án trả cho khách')+kpi('a',r.A.white+'cái','Khối nền trắng');},
  graphs:function(r,st,g1,g2){var N=r.p.N,cs=300/N,s=svg(g1,320,320,'Ảnh và vùng đã tô');var ins={};r.A.inside.forEach(function(q){ins[q[0]+','+q[1]]=1;});
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){var k=x+','+y;E('rect',{x:10+x*cs,y:10+y*cs,width:cs-1,height:cs-1,fill:r.p.B[k]?C.k:ins[k]?'rgba(30,85,200,.18)':'#fff',stroke:C.rule},s);}
    var modes=['44','88','84','48','kh'],s2=svg(g2,320,200,'Đúng/sai theo từng quy tắc');tx(s2,10,16,'(vật, lỗ) đếm theo từng quy tắc — xanh lá = đúng',{'font-size':12,fill:C.mu});
    modes.forEach(function(m,i){var a=PIX.analyze(N,r.p.B,m),h=a.white-1,ok=a.black===r.truth[0]&&h===r.truth[1];var x=20+i*60;
      E('rect',{x:x,y:40,width:46,height:110,rx:6,fill:ok?'rgba(19,115,58,.18)':'rgba(201,48,44,.12)',stroke:m===st.mode?C.b:C.rule,'stroke-width':m===st.mode?3:1},s2);
      tx(s2,x+6,70,'('+a.black+','+h+')',{'font-size':12});tx(s2,x+6,170,m==='kh'?'Kalim':m[0]+'/'+m[1],{'font-size':12,fill:C.mu});});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Đây là quy tắc đúng. Đã đưa ra đáp án phù hợp với ảnh của khách.':'Đáp án sai rồi. Hãy xem quy tắc của đường và nền có mâu thuẫn nhau không.'],
    ['asst','report','Vật thể '+r.obj+'cái, lỗ '+r.holes+'cái.'],['fly','magnify',st.mode==='88'||st.mode==='44'?'Nếu đường và nền cùng một quy tắc thì có thể xuất hiện nghịch lý. Hãy kiểm tra bằng ảnh vòng.':'Hãy thử bằng ảnh khác xem đáp án có giữ nguyên khi đổi quy tắc không.'],
    ['robo','calc',st.mode==='88'?'8/8 là nối được nhiều nhất, tuyệt nhất!':'Nếu con số trùng với đáp án thì khách hài lòng!']];},
  missions:[{t:'Tìm tối ưu: tìm quy tắc đếm chính xác 1 vật thể và 1 lỗ trong ảnh “một vòng”',chk:function(st,r){return st.photo==='ring'&&r.ok;}},
    {t:'Quan sát bẫy: Áp dụng quy tắc 4 / 4 lên bức ảnh «một chiếc vòng» để thấy nghịch lý vòng bị cắt thành mảnh.',chk:function(st,r){return st.photo==='ring'&&st.mode==='44'&&r.obj>1;}},
    {t:'Đổi điều kiện: xác nhận rằng với ảnh “hai vòng” quy tắc Kalimsky vẫn là đáp án đúng (2 vật thể, 2 lỗ)',chk:function(st,r){return st.photo==='two'&&st.mode==='kh'&&r.ok;}}]};

/* ② 타일 공장 */
function voro(P){var poly=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach(function(p){if(p[0]===0&&p[1]===0)return;var nx=p[0],ny=p[1],c0=(nx*nx+ny*ny)/2,np=[];
  for(var i=0;i<poly.length;i++){var A=poly[i],B=poly[(i+1)%poly.length],da=A[0]*nx+A[1]*ny-c0,db=B[0]*nx+B[1]*ny-c0;if(da<=0)np.push(A);if((da<0)!==(db<0)){var t=da/(da-db);np.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}poly=np;});
  var o=[];poly.forEach(function(v){if(!o.some(function(w){return Math.hypot(v[0]-w[0],v[1]-w[1])<1e-6;}))o.push(v);});return o;}
function cellOf(th){var a=[1,0],b=[Math.cos(th),Math.sin(th)],P=[];for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++)P.push([i*a[0]+j*b[0],i*a[1]+j*b[1]]);var c=voro(P),per=0;c.forEach(function(v,i){var w=c[(i+1)%c.length];per+=Math.hypot(v[0]-w[0],v[1]-w[1]);});var area=Math.sin(th);return {cell:c,per:per,area:area,norm:per/Math.sqrt(area),P:P};}
SC.tile={title:'Nhà máy gạch',ch:'09_tiles_lattices.html',chn:'Chương 09 Ô và lưới',
  st:{cost:500,deg:90},
  intro:'Đây là nhà máy sản xuất gạch lát phủ kín nền bằng con dấu lưới (hai kiểu bước). Diện tích gạch được cố định bằng 1, và <b>mạch vữa (viền gạch) càng ngắn thì chi phí càng thấp</b>. Đơn giá mạch vữa (xanh lá) do thị trường quyết định, còn góc của bước thứ hai (xanh dương) do bạn chọn.',
  controls:function(st){return grp('Môi trường chợ · Đơn giá đường ron (đồng / độ dài 1)','env',rng('cost','Đơn giá',100,1000,50,st.cost))+grp('Quyết định của tôi · Góc của bước thứ hai','dec',rng('deg','Góc (độ)',60,90,1,st.deg));},
  calc:function(st){var th=st.deg*Math.PI/180,c=cellOf(th),hex=cellOf(Math.PI/3).norm;var cost=Math.round(c.norm/2*st.cost);return {c:c,cost:cost,hex:hex,gap:c.norm-hex,best:Math.abs(st.deg-60)<=2};},
  scores:function(r){return kpi('a',r.c.cell.length+'cạnh','Hình dạng gạch')+kpi(r.gap<0.02?'g':'r',r.c.norm.toFixed(3),'Chu vi quy về diện tích 1 (tối thiểu '+r.hex.toFixed(3)+')')+kpi(r.gap<0.02?'g':'r',r.cost.toLocaleString()+'Đường tròn','Chi phí đường ron cho mỗi viên gạch (nửa chu vi × đơn giá)')+kpi(r.gap<0.02?'g':'a','+'+(100*r.gap/r.hex).toFixed(1)+'%','Chi phí cao hơn so với tối ưu');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Miền Dirichlet của gốc (gạch)');var S=80,cx=160,cy=150;var sc=1/Math.sqrt(r.c.area);
    r.c.P.forEach(function(p){var x=cx+p[0]*sc*S,y=cy-p[1]*sc*S;if(x>0&&x<320&&y>0&&y<300)E('circle',{cx:x,cy:y,r:3,fill:(p[0]===0&&p[1]===0)?C.r:C.k},s);});
    E('polygon',{points:r.c.cell.map(function(v){return (cx+v[0]*sc*S).toFixed(1)+','+(cy-v[1]*sc*S).toFixed(1);}).join(' '),fill:'rgba(253,226,150,.8)',stroke:C.a,'stroke-width':2.5},s);
    var s2=svg(g2,320,200,'Đường cong chu vi theo góc');tx(s2,8,16,'Diện tích 1 chu vi theo góc (60°~90°)',{'font-size':12,fill:C.mu});var pts=[];
    for(var d=60;d<=90;d+=1){var v=cellOf(d*Math.PI/180).norm;pts.push([20+(d-60)*9.5,180-(v-3.6)*350]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);
    var me=pts[st.deg-60];E('circle',{cx:me[0],cy:me[1],r:6,fill:C.r},s2);E('circle',{cx:pts[0][0],cy:pts[0][1],r:5,fill:'none',stroke:C.g,'stroke-width':2},s2);
    tx(s2,pts[0][0]+4,pts[0][1]+18,'Tối ưu 60°',{'font-size':11,fill:C.g});tx(s2,250,40,'Hình vuông 90°',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.best?'judge':'think',r.best?'Gạch tổ ong là tiết kiệm nhất. Kết luận: tối ưu.':'Đường ron vẫn còn dài. Hãy đổi góc để tìm điểm thấp nhất của đường cong.'],
    ['asst','report','Chu vi theo diện tích 1 '+r.c.norm.toFixed(3)+', chi phí mạch vữa mỗi ô '+r.cost.toLocaleString()+'là đường tròn.'],['fly','magnify','Nếu đổi đơn giá thì góc tối ưu có đổi không? Hãy tự thử đổi xem.'],
    ['robo','calc',st.deg===90?'Hình vuông đơn giản nhất nên chắc là rẻ nhất!':'Nhiều cạnh thì đường ron có vẻ sẽ dài nhỉ…?']];},
  missions:[{t:'Tìm tối ưu: tìm góc có chi phí đường ron thấp nhất (trong phạm vi ±2° của tối ưu)',chk:function(st,r){return r.best;}},
    {t:'Quan sát bẫy: Xác nhận rằng gạch vuông (90°) đắt hơn tổ ong.',chk:function(st,r){return st.deg===90&&r.gap>0.2;}},
    {t:'Đổi điều kiện: đổi đơn giá khỏi mặc định (500 đồng) và xác nhận góc tối ưu vẫn là 60°',chk:function(st,r){return st.cost!==500&&r.best;}}]};

/* ③ 빙글빙글 주차장 */
SC.park={title:'Bãi đỗ xe xoắn ốc',ch:'10_covering_spaces.html',chn:'Chương 10 Không gian phủ và đường đi',
  st:{n:6,start:0,k:0,target:3},
  intro:'Đây là bãi đỗ xe tròn đi lên mỗi tầng một vòng. Sau tầng trên cùng lại quay về tầng 0 (bãi đỗ hình vòng có n tầng = phủ n lớp). Xe chỉ nhận lệnh “quay bao nhiêu vòng” trên bản đồ mặt đất. Số tầng (xanh lá) do tòa nhà quyết định, còn tầng xuất phát và số vòng bánh (xanh dương) do bạn quyết định. Mục tiêu: đỗ xe ở <b>tầng 3</b>.',
  controls:function(st){return grp('Môi trường chợ · Số tầng bãi đỗ xe n','env',rng('n','Số tầng',2,10,1,st.n))+grp('Quyết định của tôi · Tầng xuất phát và số vòng bánh','dec',rng('start','Tầng xuất phát',0,9,1,st.start)+rng('k','Số vòng bánh k',-6,12,1,st.k));},
  calc:function(st){var s=Math.min(st.start,st.n-1),end=((s+st.k)%st.n+st.n)%st.n;return {s:s,end:end,hit:end===3%st.n&&st.n>3,back:end===s};},
  scores:function(r,st){return kpi(r.hit?'g':'a',r.end+'tầng','Tầng đích (mục tiêu tầng 3)')+kpi('m',st.k+'Bánh xe','Số vòng cuốn trên nền')+kpi(r.back?'a':'g',r.back?'Tại chỗ':'Tầng khác','So với tầng xuất phát')+kpi('g',st.n+'cách','Số lần đổi tầng (biến đổi deck)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,300,'Tầng của bãi đỗ xe hình vòng');var cx=160,cy=150,R=105,n=st.n;
    for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);var col=i===r.end?C.r:i===r.s?C.g:'#fff';E('circle',{cx:x,cy:y,r:16,fill:col,stroke:C.b,'stroke-width':2},s);tx(s,x-5,y+5,String(i),{fill:(i===r.end||i===r.s)?'#fff':C.b,'font-weight':700});}
    tx(s,cx-44,cy+4,'Xuất phát xanh lá · Đích đỏ',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,200,'Tầng đích theo số vòng bánh');tx(s2,8,16,'Tầng đích theo số vòng bánh k (−6 đến 12)',{'font-size':12,fill:C.mu});
    for(var k=-6;k<=12;k++){var e=((r.s+k)%n+n)%n,x2=14+(k+6)*16,h=10+e*14;E('rect',{x:x2,y:185-h,width:12,height:h,fill:k===st.k?C.r:(e===3?C.g:C.rule)},s2);}},
  talk:function(r,st){return [['doc',r.hit?'judge':'think',r.hit?'Đỗ xe tầng 3 thành công! Đường nhấc lên hoàn toàn chính xác.':'Vẫn chưa phải tầng 3. Hãy nhớ “số vòng bánh = chênh lệch tầng”.'],
    ['asst','report',r.s+'Xuất phát từ tầng '+st.k+'Bánh xe → '+r.end+'là tầng đích.'],['fly','magnify',r.back&&st.k!==0?'Trên nền thì là vòng khép kín tại chỗ, và tầng cũng quay về chỗ cũ. Bạn đã quay đúng bội số của số tầng rồi nhỉ?':'Hãy thử đổi số tầng và xem “n vòng thì về chỗ cũ” còn đúng không.'],
    ['robo','calc',st.k!==0&&r.end===r.s?'Quả nhiên quay một vòng thì về chỗ cũ!':'Quay một vòng thì chắc chắn về đúng tầng cũ nhỉ!']];},
  missions:[{t:'Tìm tối ưu: xuất phát từ tầng 0 và đỗ xe ở tầng 3',chk:function(st,r){return r.s===0&&r.hit;}},
    {t:'Quan sát bẫy: Thấy rằng vòng đi một vòng quay về đúng chỗ ở tầng dưới, nhưng ở tầng trên lại đến một tầng khác.',chk:function(st,r){return st.k===1&&!r.back;}},
    {t:'Đổi điều kiện: đổi số tầng khác 6 và đặt số vòng bánh bằng số tầng, xác nhận rằng vẫn quay về chỗ cũ',chk:function(st,r){return st.n!==6&&st.k===st.n&&r.back;}}]};

/* ④ 우산 대여점 */
SC.umb={title:'Tiệm cho thuê ô',ch:'04_compactness.html',chn:'Chương 04 Compact',
  st:{closed:'open',N:5},
  intro:'Đây là tiệm cho thuê ô, phủ kín không để sót khe trên đoạn đường đi dạo khi trời mưa. Ô thứ n phủ (1/n, 1.1), và khách có đoạn đóng nhất thiết sẽ nhận thêm ô (−0.1, 0.1) phủ số 0. Đoạn của khách (xanh lá) do khách chọn, còn số ô cho mượn (xanh dương) do bạn quyết định.',
  controls:function(st){return grp('Môi trường chợ · Đoạn của khách','env',btns('closed',[['open','(0, 1] — bỏ điểm 0'],['closed','[0, 1] — chứa 0']],st.closed))+grp('Quyết định của tôi · Số ô che sẽ cho mượn','dec',rng('N','Số ô n',2,200,1,st.N));},
  calc:function(st){var cl=st.closed==='closed',gap=cl?Math.max(0,1/st.N-0.1):1/st.N,used=cl?(st.N>=10?2:st.N):st.N-1;return {cl:cl,gap:gap,used:used,ok:gap<=0};},
  scores:function(r,st){return kpi(r.ok?'g':'r',(100*(1-r.gap)).toFixed(1)+'%','Tỷ lệ được phủ')+kpi(r.ok?'g':'r',r.gap.toFixed(4),'Độ dài khe chưa được phủ')+kpi('a',r.used+'cái','Số ô thực sự cần')+kpi(r.ok?'g':'r',r.ok?'Phủ hoàn toàn':'Còn khe hở','Kết luận');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,180,'Khoảng và ô');var X=function(v){return 30+v*260;};E('line',{x1:X(0),y1:150,x2:X(1),y2:150,stroke:C.k,'stroke-width':4},s);E('circle',{cx:X(0),cy:150,r:6,fill:r.cl?C.k:'#fff',stroke:C.k,'stroke-width':2},s);
    for(var k=2;k<=Math.min(st.N,12);k++)E('line',{x1:X(1/k),y1:10+k*9,x2:X(1.05),y2:10+k*9,stroke:C.b,'stroke-width':5,opacity:.45},s);
    if(r.cl)E('line',{x1:X(-0.08),y1:130,x2:X(0.1),y2:130,stroke:C.a,'stroke-width':7},s);if(r.gap>0)E('rect',{x:X(r.cl?0.1:0),y:142,width:r.gap*260,height:16,fill:'rgba(201,48,44,.3)'},s);
    var s2=svg(g2,320,200,'Khe chưa phủ theo số ô');tx(s2,8,16,'Độ dài khe theo số ô n (đỏ = hiện tại)',{'font-size':12,fill:C.mu});var pts=[];
    for(var n=2;n<=200;n+=2){var g=r.cl?Math.max(0,1/n-0.1):1/n;pts.push([20+(n-2)*1.45,185-g*330]);}
    E('polyline',{points:pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '),fill:'none',stroke:C.b,'stroke-width':2},s2);E('line',{x1:20,y1:185,x2:310,y2:185,stroke:C.mu},s2);
    E('circle',{cx:20+(st.N-2)*1.45,cy:185-r.gap*330,r:5,fill:C.r},s2);},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'Đã phủ hoàn toàn bằng hữu hạn ô. Điều này khả thi vì đoạn là compact.':'Vẫn còn khe hở. Tăng số ô thì có giải quyết được không, hay vấn đề nằm ở đoạn?'],
    ['asst','report','Ô '+st.N+'cái, khe hở chưa phủ '+r.gap.toFixed(4)+'là.'],['fly','magnify',r.cl?'Trên đoạn đóng, chiếc ô che phủ số 0 là yếu tố quyết định.':'Sát cạnh 0 thì dù tăng bao nhiêu cũng còn sót đấy. Thử với 200 chiếc xem.'],
    ['robo','calc',r.cl?'Chỉ cần 2 chiếc ô là đủ, vậy số ô thừa phải bán đi thôi.':'Với 200 chiếc ô thì khe sẽ thành 0 thôi!']];},
  missions:[{t:'Tìm tối ưu: phủ hoàn toàn đoạn [0, 1] cho khách chỉ với “2 ô thực sự cần thiết” (n từ 10 trở lên)',chk:function(st,r){return r.cl&&r.ok&&r.used===2;}},
    {t:'Quan sát bẫy: Ngay cả khi phát hơn 100 chiếc ô cho khách thuộc (0, 1], vẫn còn khoảng trống.',chk:function(st,r){return !r.cl&&st.N>=100&&r.gap>0;}},
    {t:'Đổi điều kiện: xác nhận rằng trên (0, 1] dù đổi số ô (thử cả 10 và 200 chiếc) khe vẫn không thành 0',chk:function(st,r,hist){return !r.cl&&hist.N10&&hist.N200;}}]};

var ORDER=['pixel','tile','park','umb'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Nhiệm vụ</h3><ol class="missions"></ol><p class="note">Xem lại phần đã học → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(cur==='umb'&&st.closed==='open'){if(st.N===10)hist.umb.N10=1;if(st.N===200)hist.umb.N200=1;}
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Đạt ✓</b> ':'<span class="note">Đang thử thách</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'pixel');
})();
