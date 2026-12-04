
(function(){
  var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  var css=
/* หน้าต่าง: เลื่อนขึ้น/ลงนุ่ม ๆ ด้วยทรานซิชัน */
".ov{display:flex!important;visibility:hidden;opacity:0;pointer-events:none;transition:opacity .28s ease,visibility 0s linear .36s}"+
".ov.on{visibility:visible;opacity:1;pointer-events:auto;transition:opacity .25s ease,visibility 0s;animation:none!important}"+
".ov .sheet{transform:translateY(106%);transition:transform .42s cubic-bezier(.22,1,.36,1);animation:none!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;will-change:transform}"+
".ov.on .sheet{transform:none}"+
".sheet:before{content:'';display:block;width:42px;height:5px;border-radius:99px;background:var(--bd);margin:-8px auto 12px}"+
"@media(min-width:600px){.sheet:before{display:none}.ov .sheet{transform:translateY(26px) scale(.96);opacity:0;transition:transform .36s cubic-bezier(.22,1,.36,1),opacity .26s}.ov.on .sheet{transform:none;opacity:1}}"+
"html{scroll-behavior:smooth}"+
"@keyframes wowview{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"+
"#userView,#adminView{animation:wowview .4s ease both}"+
/* ริปเปิล */
".btn,.slot,.day{position:relative;overflow:hidden}"+
".rp{position:absolute;border-radius:50%;background:currentColor;opacity:.24;transform:scale(0);animation:wowrp .6s ease-out forwards;pointer-events:none}"+
"@keyframes wowrp{to{transform:scale(1);opacity:0}}"+
/* แถบสถานะสด */
"#hero{display:flex;align-items:center;gap:16px;background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:14px 16px;margin:14px 0 4px;position:relative;overflow:hidden}"+
"#hero:before{content:'';position:absolute;right:-44px;top:-44px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(124,58,237,.18),transparent 70%)}"+
"#hero .ring{--p:0;flex:0 0 auto;width:86px;height:86px;border-radius:50%;background:conic-gradient(var(--rc,#16a34a) calc(var(--p)*1%),var(--bd) 0);display:grid;place-items:center;position:relative;transition:background .3s}"+
"#hero .ring:before{content:'';position:absolute;left:8px;top:8px;right:8px;bottom:8px;border-radius:50%;background:var(--card)}"+
"#hero .in{position:relative;text-align:center;line-height:1.05}#hero .in b{display:block;font-size:28px}#hero .in small{font-size:11px;color:var(--mut)}"+
"#hero .tx{position:relative;min-width:0}#hero .tx>b{display:block;font-size:17px;margin-bottom:2px}"+
"#hero .sub{font-size:13px;color:var(--mut);margin-bottom:8px}"+
"#hero .dots{display:flex;gap:7px;flex-wrap:wrap}"+
"#hero .dot{width:22px;height:22px;border-radius:50%;border:2px solid transparent;background:#9ca3af;display:grid;place-items:center;font-size:10px;font-weight:700;color:#fff;cursor:pointer;transition:background .35s,transform .15s}"+
"#hero .dot:active{transform:scale(.85)}"+
/* สปลาช */
"#wow{position:fixed;left:0;top:0;right:0;bottom:0;z-index:100;display:grid;place-items:center;overflow:hidden;background:linear-gradient(160deg,#312e81,#6d28d9 55%,#be185d);color:#fff;text-align:center;clip-path:circle(150% at 50% 8%)}"+
"#wow.out{clip-path:circle(0% at 50% 8%);transition:clip-path .8s cubic-bezier(.7,0,.3,1)}"+
"#wow .blob{position:absolute;border-radius:50%;filter:blur(40px);opacity:.5;animation:wowfloat 6s ease-in-out infinite}"+
"#wow .b1{width:260px;height:260px;background:#f472b6;left:-70px;top:-60px}#wow .b2{width:300px;height:300px;background:#38bdf8;right:-100px;bottom:-80px;animation-delay:-3s}"+
"@keyframes wowfloat{0%,100%{transform:translate(0,0)}50%{transform:translate(26px,-22px)}}"+
"#wow .cx{position:relative;padding:0 24px}"+
"#wow .ic{display:flex;justify-content:center;gap:8px;margin-bottom:22px}"+
"#wow .ic span{width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:22px;opacity:0;animation:wowpop .6s cubic-bezier(.3,1.7,.5,1) forwards;animation-delay:calc(var(--i)*90ms + 120ms);box-shadow:0 6px 16px rgba(0,0,0,.18)}"+
"@keyframes wowpop{from{opacity:0;transform:translateY(24px) scale(.3) rotate(-25deg)}to{opacity:1;transform:none}}"+
"#wow h1{font-size:34px;line-height:1.25;opacity:0;animation:wowup .8s .75s cubic-bezier(.2,.8,.2,1) forwards}"+
"#wow p{opacity:0;font-size:15px;margin-top:6px;animation:wowup .8s .95s cubic-bezier(.2,.8,.2,1) forwards}"+
"#wow .ny{display:block;margin-top:12px;font-size:16px;color:#fde68a;font-weight:700;opacity:0;animation:wowup .8s 1.15s cubic-bezier(.2,.8,.2,1) forwards}"+
"@keyframes wowup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}"+
"#wow .ld{width:min(220px,60vw);height:5px;border-radius:99px;background:rgba(255,255,255,.22);margin:26px auto 0;overflow:hidden}"+
"#wow .ld i{display:block;height:100%;width:0;border-radius:99px;background:#fff;animation:wowld 1.7s .3s cubic-bezier(.5,0,.2,1) forwards}"+
"@keyframes wowld{to{width:100%}}"+
"#wow small{position:absolute;bottom:26px;left:0;right:0;font-size:12px;opacity:.7}"+
"@media (prefers-reduced-motion:reduce){#wow{display:none}.ov,.ov .sheet{transition:none!important}}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  var $=function(s,r){return(r||document).querySelector(s)};
  var ICO=["📐","🧪","📊","✏️","🧮","📚","💡"];

  /* ---------- แถบสถานะสด ---------- */
  var uv=$("#userView");
  if(uv){
    var hero=document.createElement("div");hero.id="hero";
    var dots="";for(var i=1;i<=7;i++)dots+='<span class="dot" data-n="'+i+'" title="กระดาน '+i+'">'+i+'</span>';
    hero.innerHTML='<div class="ring"><div class="in"><b>0</b><small>จาก 7</small></div></div><div class="tx"><b>ว่างตอนนี้</b><div class="sub">กำลังโหลด…</div><div class="dots">'+dots+'</div></div>';
    uv.insertBefore(hero,uv.firstChild);
    hero.addEventListener("click",function(e){var d=e.target.closest(".dot");if(!d)return;var b=document.querySelector('[data-open="'+d.dataset.n+'"]');if(b&&!b.disabled)b.click()});
    var shown=-1,sig="",raf=0;
    var countTo=function(n){
      var ring=$(".ring",hero),num=$(".in b",hero),from=shown<0?0:shown,t0=null;shown=n;
      cancelAnimationFrame(raf);
      (function step(t){if(t0==null)t0=t;var k=RM?1:Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3),v=from+(n-from)*e;
        num.textContent=Math.round(v);ring.style.setProperty("--p",(v/7*100).toFixed(1));
        if(k<1)raf=requestAnimationFrame(step)})(performance.now());
      ring.style.setProperty("--rc",n>=3?"#16a34a":n>=1?"#f59e0b":"#dc2626");
    };
    var tick=function(){
      try{
        if(typeof now!=="function"||typeof L!=="function"||typeof key!=="function")return;
        var n=now(),inH=n.h>=HRS[0]&&n.h<=HRS[HRS.length-1],st=[],free=0,busy=0,cl=0;
        for(var b=1;b<=7;b++){
          var s=closed(b)?"c":!inH?"o":L(key(n.d,b,n.h))?"b":"f";st.push(s);
          if(s==="f")free++;else if(s==="b")busy++;else if(s==="c")cl++;
        }
        var g=st.join("")+n.h;if(g===sig)return;sig=g;
        var ds=hero.querySelectorAll(".dot");
        st.forEach(function(s,i){ds[i].style.background=s==="f"?"#16a34a":s==="b"?"#dc2626":"#9ca3af"});
        $(".tx>b",hero).textContent=inH?"ว่างตอนนี้":"นอกเวลาทำการ";
        $(".sub",hero).textContent=inH?(free+" ว่าง · "+busy+" ไม่ว่าง"+(cl?" · "+cl+" ปิดปรับปรุง":"")+" (แตะวงกลมเพื่อจอง)"):"เปิด 08:00–20:00 · จองล่วงหน้าได้ 7 วัน";
        countTo(inH?free:0);
      }catch(e){}
    };
    tick();setInterval(tick,1000);
  }

  /* ---------- ริปเปิลตอนแตะปุ่ม ---------- */
  document.addEventListener("pointerdown",function(e){
    if(RM)return;var t=e.target.closest&&e.target.closest(".btn,.slot,.day");if(!t||t.disabled)return;
    var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,i=document.createElement("i");
    i.className="rp";i.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px";
    t.appendChild(i);setTimeout(function(){i.remove()},650);
  },{passive:true});

  /* ---------- ปัดหน้าต่างลงเพื่อปิด (มือถือ) ---------- */
  var sh=null,y0=0,dy=0,drag=false;
  document.addEventListener("touchstart",function(e){
    var s=e.target.closest&&e.target.closest(".ov.on .sheet");
    if(!s||(window.matchMedia&&matchMedia("(min-width:600px)").matches)){sh=null;return}
    sh=s;y0=e.touches[0].clientY;dy=0;drag=false;
  },{passive:true});
  document.addEventListener("touchmove",function(e){
    if(!sh)return;var d=e.touches[0].clientY-y0;
    if(!drag&&(d<=8||sh.scrollTop>0))return;
    drag=true;dy=Math.max(0,d);sh.style.transition="none";sh.style.transform="translateY("+dy+"px)";
  },{passive:true});
  document.addEventListener("touchend",function(){
    if(!sh)return;var s=sh;sh=null;
    if(drag&&dy>110){
      s.style.transition="transform .26s ease-out";s.style.transform="translateY(106%)";
      setTimeout(function(){if(typeof closeAll==="function")closeAll();s.style.transition="";s.style.transform=""},240);
    }else{s.style.transition="";s.style.transform=""}
    drag=false;
  },{passive:true});

  /* ---------- หน้าเปิดเว็บ (สปลาช) ---------- */
  var h=location.hash,q=location.search,seen=false;
  try{seen=sessionStorage.getItem("kkc_splash")==="1"}catch(e){}
  var force=/[?&]splash=1/.test(q),off=/[?&]splash=0/.test(q);
  var urgent=/^#(in-|admin|members|board-)/.test(h);
  if(RM||off||(!force&&(seen||urgent)))return;
  try{sessionStorage.setItem("kkc_splash","1")}catch(e){}
  var w=document.createElement("div");w.id="wow";
  var ic="";ICO.forEach(function(x,i){ic+='<span style="--i:'+i+'">'+x+'</span>'});
  var ny=document.body.classList.contains("ny")?'<span class="ny">🎆 สวัสดีปีใหม่</span>':"";
  w.innerHTML='<div class="blob b1"></div><div class="blob b2"></div><div class="cx"><div class="ic">'+ic+'</div><h1>จองกระดานติว</h1><p>Rmuti Kkc · มทร.อีสาน วิทยาเขตขอนแก่น</p>'+ny+'<div class="ld"><i></i></div></div><small>แตะเพื่อข้าม</small>';
  document.body.appendChild(w);
  var gone=false;
  function bye(){
    if(gone)return;gone=true;w.classList.add("out");
    setTimeout(function(){w.remove();greet()},820);
  }
  function greet(){
    if(typeof toast!=="function")return;var tries=0,hh=new Date().getHours();
    var hi=hh<5?"สวัสดีตอนดึก":hh<12?"สวัสดีตอนเช้า":hh<17?"สวัสดีตอนบ่าย":hh<20?"สวัสดีตอนเย็น":"สวัสดีตอนค่ำ";
    (function wait(){
      var name=(typeof me!=="undefined"&&me&&me.name)?me.name:"";
      if(name||tries++>10){toast(name?hi+" คุณ"+name.split(" ")[0]+" 👋":"ยินดีต้อนรับ! ลงทะเบียนครั้งเดียวก็จองได้เลย 👋")}
      else setTimeout(wait,250);
    })();
  }
  w.addEventListener("click",bye);
  setTimeout(bye,2300);
})();
 
