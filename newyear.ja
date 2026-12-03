/* ธีมปีใหม่: ป้ายสวัสดีปีใหม่ห้อย ไฟประดับ โคมแดง ดาวทองโปรยลง และพลุ
   แสดงอัตโนมัติ 1 ธ.ค. - 10 ม.ค. | ดูตัวอย่างนอกฤดูกาลได้ด้วย ?ny=1 | ปิดได้ด้วย ?ny=0
   ลบธีมถาวร: ลบบรรทัด <script src="newyear.js"> ออกจาก index.html */
(function(){
  var q=location.search,d=new Date(),m=d.getMonth();
  var on=/[?&]ny=1/.test(q)||(!/[?&]ny=0/.test(q)&&(m===11||(m===0&&d.getDate()<=10)));
  if(!on)return;
  var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  var y=m===0?d.getFullYear():d.getFullYear()+1,days=Math.ceil((new Date(y,0,1)-d)/864e5);
  var line1="สวัสดีปีใหม่ "+(y+543);
  var line2=(m===0||days<=0)?"Happy New Year "+y+" · สุขสันต์วันปีใหม่":"อีก "+days+" วัน ถึงปีใหม่";
  var css=
"#ny{position:relative;height:134px;margin-bottom:-4px;z-index:3;user-select:none;-webkit-user-select:none}"+
"#ny .wire{position:absolute;left:0;top:0;width:100%;height:30px}"+
"#ny .wire path{fill:none;stroke:#6b7280;stroke-width:1.6;vector-effect:non-scaling-stroke}"+
"#ny .bulb{position:absolute;width:11px;height:15px;margin-left:-5px;border-radius:50% 50% 55% 55%;background:var(--b);animation:nytwk 1.7s ease-in-out infinite}"+
"#ny .bulb:before{content:'';position:absolute;left:3px;top:-4px;width:5px;height:5px;background:#4b5563;border-radius:1px}"+
"@keyframes nytwk{0%,100%{opacity:1;box-shadow:0 0 11px 3px var(--g)}50%{opacity:.35;box-shadow:0 0 3px 1px var(--g)}}"+
"#ny .pos{position:absolute;left:0;right:0;top:14px;display:flex;justify-content:center;pointer-events:none}"+
"#ny .hang{position:relative;width:min(280px,70vw);transform-origin:50% 0;animation:nysway 4.2s ease-in-out infinite;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}"+
"#ny .hang.hit{animation:nyhit .9s ease-out}"+
"@keyframes nysway{0%,100%{transform:rotate(-3.2deg)}50%{transform:rotate(3.2deg)}}"+
"@keyframes nyhit{0%{transform:rotate(0)}20%{transform:rotate(11deg)}45%{transform:rotate(-8deg)}70%{transform:rotate(4deg)}100%{transform:rotate(0)}}"+
"#ny .rope{display:block;width:100%;height:26px}"+
"#ny .rope path{fill:none;stroke:#b45309;stroke-width:2;vector-effect:non-scaling-stroke}"+
"#ny .knot{position:absolute;left:50%;top:-4px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#fbbf24;box-shadow:0 0 8px #f59e0b}"+
"#ny .board{position:relative;border-radius:15px;padding:3px;background:linear-gradient(135deg,#fde68a,#f59e0b 45%,#fde68a 70%,#d97706);background-size:200% 200%;animation:sheen 6s linear infinite;box-shadow:0 8px 18px rgba(127,29,29,.35)}"+
"#ny .board>div{border-radius:12px;background:linear-gradient(180deg,#dc2626,#991b1b);text-align:center;padding:7px 10px 8px;color:#fef3c7}"+
"#ny .board b{display:block;font-size:22px;line-height:1.3;color:#fde68a;text-shadow:0 2px 0 #7f1d1d,0 0 12px rgba(253,224,71,.6)}"+
"#ny .board small{display:block;font-size:12.5px;margin-top:1px}"+
"#ny .tas{position:absolute;bottom:-17px;width:3px;height:14px;background:#f59e0b}"+
"#ny .tas:after{content:'';position:absolute;left:-3px;bottom:-6px;width:9px;height:9px;border-radius:50%;background:#fbbf24;box-shadow:0 0 6px #f59e0b}"+
"#ny .lan{position:absolute;top:24px;width:34px;transform-origin:50% -22px;animation:nysway 3.4s ease-in-out infinite}"+
"#ny .lan.r{animation-direction:reverse}"+
"#ny .lan i{display:block;width:2px;height:22px;margin:0 auto;background:#b45309}"+
"#ny .lan span{display:block;width:30px;height:38px;margin:0 auto;border-top:4px solid #f59e0b;border-bottom:4px solid #f59e0b;border-radius:14px 14px 12px 12px;background:radial-gradient(circle at 50% 38%,#fb923c,#dc2626 72%);box-shadow:0 0 14px rgba(239,68,68,.6)}"+
"@media(max-width:360px){#ny .lan{display:none}}"+
"body.ny header{box-shadow:0 0 0 2px rgba(251,191,36,.75),0 10px 28px rgba(124,58,237,.3)}"+
"#nyfall{position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:1;overflow:hidden}"+
"#nyfall i{position:absolute;top:-24px;background:var(--c);opacity:.85;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);animation:nyfall linear infinite}"+
"@keyframes nyfall{from{transform:translate3d(0,-4vh,0) rotate(0)}to{transform:translate3d(var(--sx),110vh,0) rotate(360deg)}}"+
"#nyfx{position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:55;overflow:hidden}"+
"#nyfx i{position:absolute;width:5px;height:5px;margin:-2px 0 0 -2px;border-radius:50%;background:currentColor;box-shadow:0 0 7px currentColor;animation:nyspark 1.1s cubic-bezier(.15,.7,.3,1) forwards}"+
"@keyframes nyspark{from{transform:translate(0,0) scale(1);opacity:1}70%{opacity:1}to{transform:translate(var(--dx),calc(var(--dy) + 38px)) scale(.3);opacity:0}}"+
"@media (prefers-reduced-motion:reduce){#ny *,#nyfall i,#nyfx i{animation:none!important}}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  document.body.classList.add("ny");

  /* โครงป้ายและไฟประดับ */
  var ny=document.createElement("div");ny.id="ny";ny.setAttribute("aria-hidden","true");
  var h='<svg class="wire" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M2 2 Q50 18 98 2"/></svg>';
  var BC=[["#ef4444","rgba(239,68,68,.8)"],["#fbbf24","rgba(251,191,36,.85)"],["#22c55e","rgba(34,197,94,.8)"],["#3b82f6","rgba(59,130,246,.8)"],["#ec4899","rgba(236,72,153,.8)"]],N=15;
  for(var i=0;i<N;i++){
    var t=i/(N-1),yy=2*((1-t)*(1-t)+t*t)+36*t*(1-t),c=BC[i%5];
    h+='<span class="bulb" style="left:'+(2+t*96).toFixed(2)+'%;top:'+(yy*1.5-1).toFixed(1)+'px;--b:'+c[0]+';--g:'+c[1]+';animation-delay:'+((i%5)*.32).toFixed(2)+'s"></span>';
  }
  h+='<div class="lan" style="left:3%"><i></i><span></span></div><div class="lan r" style="right:3%"><i></i><span></span></div>';
  h+='<div class="pos"><div class="hang"><span class="knot"></span><svg class="rope" viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M50 0 L12 26 M50 0 L88 26"/></svg><div class="board"><div><b>'+line1+'</b><small>'+line2+'</small></div><span class="tas" style="left:12%"></span><span class="tas" style="right:12%"></span></div></div></div>';
  ny.innerHTML=h;document.body.insertBefore(ny,document.body.firstChild);

  /* ดาวทองโปรยลงมา */
  var fall=document.createElement("div");fall.id="nyfall";
  var FC=["#fbbf24","#f59e0b","#fb7185","#a78bfa","#38bdf8"];
  for(var k=0;k<18;k++){
    var s=8+Math.random()*10,p=document.createElement("i");
    p.style.cssText="left:"+(Math.random()*100).toFixed(1)+"%;width:"+s.toFixed(1)+"px;height:"+s.toFixed(1)+"px;--c:"+FC[k%5]+";--sx:"+Math.round((Math.random()-.5)*90)+"px;animation-duration:"+(9+Math.random()*9).toFixed(1)+"s;animation-delay:-"+(Math.random()*16).toFixed(1)+"s";
    fall.appendChild(p);
  }
  document.body.appendChild(fall);

  /* พลุ */
  var fx=document.createElement("div");fx.id="nyfx";document.body.appendChild(fx);
  var PC=["#fbbf24","#ef4444","#fde68a","#ec4899","#38bdf8","#ffffff"];
  function burst(x,y){
    if(RM)return;
    var col=PC[Math.floor(Math.random()*PC.length)],col2=PC[Math.floor(Math.random()*PC.length)],els=[];
    for(var i=0;i<30;i++){
      var a=i/30*Math.PI*2+Math.random()*.25,dist=55+Math.random()*75,e=document.createElement("i");
      e.style.cssText="left:"+x+"px;top:"+y+"px;color:"+(i%3?col:col2)+";--dx:"+Math.round(Math.cos(a)*dist)+"px;--dy:"+Math.round(Math.sin(a)*dist)+"px;animation-duration:"+(.9+Math.random()*.5).toFixed(2)+"s";
      fx.appendChild(e);els.push(e);
    }
    setTimeout(function(){els.forEach(function(e){e.remove()})},1700);
  }
  var W=function(){return window.innerWidth};
  setTimeout(function(){burst(W()*.22,90)},500);
  setTimeout(function(){burst(W()*.78,70)},950);
  setTimeout(function(){burst(W()*.5,110)},1400);
  setInterval(function(){if(!document.hidden&&window.scrollY<160)burst(W()*(.12+Math.random()*.76),60+Math.random()*80)},16000);
  var hang=ny.querySelector(".hang");
  hang.addEventListener("click",function(){
    var r=hang.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);
    hang.classList.remove("hit");void hang.offsetWidth;hang.classList.add("hit");
  });
  hang.addEventListener("animationend",function(e){if(e.animationName==="nyhit")hang.classList.remove("hit")});
})();
