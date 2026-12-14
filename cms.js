/* cms.js: applies site-data.js to the page. You never need to edit this file. */
(function(){
  var D = window.SITE_DATA; if(!D) return;
  var c = D.content || {}, s = D.settings || {}, a = D.announcement || {};
  function q(sel){ return document.querySelector(sel); }
  function esc(x){ return String(x).replace(/[&<>"']/g,function(m){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]; }); }
  function txt(sel,v){ var e=q(sel); if(e && v) e.textContent=v; }
  function hex(v,d){ return /^#[0-9a-f]{3,8}$/i.test(v||"") ? v : d; }

  /* Announcement bar */
  if(a.on && a.text){
    var st=document.createElement("style");
    st.textContent=".announce{display:block;text-align:center;font:600 14px/1.4 Sora,sans-serif;padding:10px 16px;background:"+hex(a.bg,"#D6247F")+";color:"+hex(a.color,"#fff")+"}a.announce:hover{filter:brightness(1.08)}";
    document.head.appendChild(st);
    var okLink=/^(https?:\/\/|#)/.test(a.link||"");
    var bar=document.createElement(okLink?"a":"div");
    bar.className="announce"; bar.textContent=a.text;
    if(okLink){ bar.href=a.link; if(a.link.charAt(0)!=="#"){ bar.target="_blank"; bar.rel="noopener"; } }
    document.body.insertBefore(bar,document.body.firstChild);
  }

  /* Shop name */
  if(s.shopName){
    var br=q(".brand");
    if(br){ for(var i=0;i<br.childNodes.length;i++){ var n=br.childNodes[i]; if(n.nodeType===3 && n.nodeValue.trim()){ n.nodeValue=" "+s.shopName+" "; break; } } }
    txt(".footer-brand",s.shopName);
    document.title=s.shopName+" — "+(c.eyebrow||"Automatic Baby Cradles");
  }
  var fb=q(".footer-bottom");
  if(fb && s.shopName) fb.innerHTML='© <span id="year"></span> '+esc(s.shopName)+". "+esc(c.footerNote||"");

  /* Hero */
  txt(".hero-text .eyebrow",c.eyebrow);
  var h=q(".hero h1");
  if(h && c.heroLine1) h.innerHTML=esc(c.heroLine1)+" <em>"+esc(c.heroEm||"")+"</em><br>"+esc(c.heroLine2||"");
  txt(".hero-text p",c.heroText);

  /* Trust strip */
  document.querySelectorAll(".trust-inner span").forEach(function(e,i){ if(c.trust && c.trust[i]) e.textContent=c.trust[i]; });

  /* Products heading */
  txt(".products .eyebrow",c.productsEyebrow);
  txt(".products h2",c.productsTitle);
  txt(".products .section-head p",c.productsText);

  /* How it works */
  txt(".how .eyebrow",c.howEyebrow);
  txt(".how h2",c.howTitle);
  txt(".how-inner>div:first-child p",c.howText);
  document.querySelectorAll(".step").forEach(function(e,i){
    var p=c.steps && c.steps[i]; if(!p) return;
    e.querySelector("h4").textContent=p[0]; e.querySelector("p").textContent=p[1];
  });
})();
