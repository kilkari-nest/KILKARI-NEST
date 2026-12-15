/* extras.js: menu, favorites, extra sections. You never need to edit this file. */
(function(){
  var D=window.SITE_DATA||{},c=D.content||{},s=D.settings||{},PR=D.products||[];
  var KEY="kilkari_favs_v1",favs=[]; try{ favs=JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){}
  function $(q){ return document.querySelector(q); }
  function el(t,cls,h){ var e=document.createElement(t); if(cls) e.className=cls; if(h!=null) e.innerHTML=h; return e; }
  function waIcon(){ return typeof WA_ICON!=="undefined"?WA_ICON:""; }
  function https(u){ return /^https:\/\//i.test(u||""); }
  var HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  var features=c.features||[
    {title:"Adjustable speed",text:"Choose the rocking speed that suits your baby."},
    {title:"Made for full-night rest",text:"Gentle automatic rocking so you both can sleep better."},
    {title:"Easy ordering",text:"Tap a button and your order message opens on WhatsApp."}];
  var faq=c.faq||[
    {q:"How do I order?",a:"Tap Order on WhatsApp on any cradle. A message opens with the product already filled in. Just press send."},
    {q:"Is the price final?",a:"Prices are confirmed on chat, together with delivery details."},
    {q:"Can I ask questions before buying?",a:"Yes. Message us on WhatsApp any time and we will help you choose."}];
  var reviews=c.reviews||[],promo=c.promo||{};
  var POLS=[["terms","Terms & Conditions"],["privacy","Privacy Policy"],["shipping","Shipping & Delivery"],["returns","Returns & Warranty"]];
  function pol(k){ return (c.policies&&k in c.policies)?c.policies[k]:((window.DEFAULT_POLICIES||{})[k]||""); }
  function num(v){ return parseFloat(String(v==null?"":v).replace(/[^\d.]/g,""))||0; }

  var css=document.createElement("style");
  css.textContent=
  ".nav-btn{flex:0 0 auto;position:relative;width:46px;height:46px;border-radius:12px;border:1.5px solid #f3b6dc;background:#fff;color:#D6247F;display:flex;align-items:center;justify-content:center;cursor:pointer}.nav-btn:hover{background:#FFF0F8}.nav-btn svg{width:24px;height:24px}"+
  ".dot{position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#D6247F;color:#fff;font:600 11px/20px Sora,sans-serif;text-align:center}.dot:empty{display:none}"+
  ".nav-overlay{position:fixed;inset:0;background:rgba(59,31,74,.45);opacity:0;pointer-events:none;transition:opacity .2s;z-index:70}"+
  ".nav-drawer{position:fixed;top:0;left:0;bottom:0;width:min(320px,86vw);background:#fff;z-index:80;padding:18px 16px;display:flex;flex-direction:column;gap:4px;overflow-y:auto;box-shadow:8px 0 30px -12px rgba(59,31,74,.4);transform:translateX(-100%);visibility:hidden;transition:transform .25s,visibility 0s .25s}"+
  "body.nav-open{overflow:hidden}body.nav-open .nav-overlay{opacity:1;pointer-events:auto}body.nav-open .nav-drawer{transform:none;visibility:visible;transition:transform .25s,visibility 0s}"+
  ".nav-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font:500 20px Fraunces,serif;color:#f900aa}"+
  ".nav-close{width:40px;height:40px;border:0;border-radius:10px;background:#FFF0F8;color:#D6247F;font-size:22px;cursor:pointer}"+
  ".nav-drawer a{display:flex;align-items:center;justify-content:space-between;padding:14px;border-radius:12px;font:500 16px Sora,sans-serif;color:#3B1F4A}.nav-drawer a:hover{background:#FFF0F8;color:#D6247F}"+
  ".nav-count{min-width:24px;height:24px;border-radius:12px;background:#D6247F;color:#fff;font:600 12px/24px Sora,sans-serif;text-align:center;padding:0 6px}.nav-count:empty{display:none}"+
  ".fav-btn{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#D6247F;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px -4px rgba(59,31,74,.35);transition:transform .15s;z-index:3}"+
  ".fav-btn:hover{transform:scale(1.1)}.fav-btn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2}.fav-btn[aria-pressed=true] svg{fill:#D6247F}.fav-btn.pop{animation:favpop .3s}@keyframes favpop{50%{transform:scale(1.35)}}"+
  ".sold{position:absolute;left:0;bottom:0;right:0;z-index:2;background:rgba(59,31,74,.82);color:#fff;text-align:center;font:600 13px Sora,sans-serif;padding:8px}"+
  "#products,#favorites,#why,#reviews,#faq,#about,#contact{scroll-margin-top:140px}"+
  ".xsec{padding:72px 24px}.sec-head{text-align:center;max-width:620px;margin:0 auto 40px}.sec-head h2{font-size:clamp(26px,4vw,36px);color:#3B1F4A;margin-bottom:10px}.sec-head p{color:#5b4a6e;font-size:15.5px}.xsec .eyebrow{color:#D6247F}"+
  "#favorites{background:#FFF0F8}#why{background:#fff}#reviews{background:#FFF0F8}#faq{background:#fff}#about{background:#FFF8EE}#contact{background:#FFF0F8}"+
  "#fav-empty{display:none;text-align:center;color:#5b4a6e}"+
  ".tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;max-width:1000px;margin:0 auto}"+
  ".tile{background:#fff;border:1.5px solid #f6cfe6;border-radius:18px;padding:22px;color:#3B1F4A}.tile h3{font-size:18px;margin-bottom:6px}.tile p{color:#5b4a6e;font-size:14.5px;line-height:1.7}"+
  "#why .tile::before{content:'\\2726';display:block;color:#D6247F;font-size:22px;margin-bottom:8px}"+
  ".quote::before{content:'\\201C';display:block;color:#D6247F;font:500 40px/1 Fraunces,serif}.quote b{display:block;margin-top:12px;font-size:14px;color:#D6247F}"+
  ".faq-list{max-width:760px;margin:0 auto}details{background:#fff;border:1.5px solid #f6cfe6;border-radius:14px;padding:16px 18px;margin-bottom:10px;color:#3B1F4A}#faq details{background:#FFF8EE}summary{cursor:pointer;font-weight:600;font-size:15.5px}details p{margin-top:10px;color:#5b4a6e;line-height:1.7;font-size:14.5px}"+
  ".about-text{max-width:720px;margin:0 auto;text-align:center;font-size:17px;line-height:1.8;color:#3B1F4A}"+
  ".contact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:900px;margin:0 auto 28px}"+
  ".c-card{background:#fff;border:1.5px solid #f6cfe6;border-radius:16px;padding:18px;text-align:center;color:#3B1F4A}.c-card b{display:block;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:#D6247F;margin-bottom:6px}.c-card a{color:#3B1F4A;font-weight:500;word-break:break-word}"+
  "@media(max-width:700px){#products,#favorites,#why,#reviews,#faq,#about,#contact{scroll-margin-top:170px}.xsec{padding:56px 20px}}";
  document.head.appendChild(css);
  var css2=document.createElement("style");
  css2.textContent=
  ".footer-links{flex-wrap:wrap}"+
  ".low{position:absolute;left:12px;bottom:12px;z-index:2;background:#FF9900;color:#3B1F4A;font:600 12px Sora,sans-serif;padding:5px 10px;border-radius:100px}"+
  ".oldp{margin-left:8px;font-size:14px;color:#8a7a99;font-weight:400}.off{margin-left:8px;font-size:12px;font-weight:600;color:#1a7f4b;background:#dff5e8;border-radius:100px;padding:2px 8px}"+
  "#featured{padding:56px 24px;background:#fff;scroll-margin-top:140px}.feat-row{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 16px;max-width:1240px;margin:0 auto}.feat-row .card{flex:0 0 min(280px,78vw);scroll-snap-align:start}"+
  ".promo{padding:28px 24px;background:#FFF8EE}.promo-in{max-width:1000px;margin:0 auto;border-radius:24px;padding:32px 36px;background:linear-gradient(120deg,#D6247F,#5F2C82);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}.promo h2{font-size:clamp(22px,3.4vw,32px);margin-bottom:6px;color:#fff}.promo p{max-width:560px;line-height:1.6}.promo a{background:#fff;color:#D6247F;font-weight:600;padding:12px 24px;border-radius:100px;white-space:nowrap}"+
  ".modal{position:fixed;inset:0;z-index:90;background:rgba(59,31,74,.55);display:flex;align-items:center;justify-content:center;padding:16px}.modal[hidden]{display:none}"+
  ".modal-box{background:#fff;border-radius:20px;max-width:760px;width:100%;max-height:86vh;overflow:auto;padding:28px 28px 32px;position:relative;color:#3B1F4A}.modal-box h2{font:500 26px Fraunces,serif;margin:0 44px 12px 0}.modal-box h3{font:600 16px Sora,sans-serif;margin:18px 0 6px;color:#D6247F}.modal-box p,.modal-box li{font-size:14.5px;line-height:1.75;margin-bottom:6px}.modal-box ul{padding-left:20px}"+
  ".modal-x{position:absolute;top:14px;right:14px;width:40px;height:40px;border:0;border-radius:10px;background:#FFF0F8;color:#D6247F;font-size:22px;cursor:pointer}"+
  ".policy-note{text-align:center;font-size:13px;color:#5b4a6e;max-width:640px;margin:26px auto 0}.policy-note a{color:#D6247F;text-decoration:underline;cursor:pointer}";
  document.head.appendChild(css2);

  function nameOf(card){ var h=card.querySelector("h3"); return h?h.textContent:""; }
  function waNum(){ return String(s.whatsapp||(typeof WHATSAPP_NUMBER!=="undefined"?WHATSAPP_NUMBER:"")).replace(/\D/g,""); }
  var navBtn,drawer,grid;

  function decorate(){
    if(!grid) return;
    grid.querySelectorAll(".card").forEach(function(card){
      if(card.getAttribute("data-x")) return;
      var m=card.querySelector(".media"); if(!m) return;
      card.setAttribute("data-x","1");
      var b=el("button","fav-btn",HEART); b.type="button"; b.setAttribute("aria-pressed","false"); m.appendChild(b);
      var name=nameOf(card),p=PR.filter(function(x){ return x.name===name; })[0];
      if(p){
        var st=String(p.stock==null?"":p.stock).trim(),n=st===""?null:+st,out=p.soldOut||(n!==null&&!isNaN(n)&&n<=0);
        if(out){
          m.appendChild(el("div","sold","Sold out"));
          var cta=card.querySelector(".body .btn-wa");
          if(cta){ if(cta.lastChild&&cta.lastChild.nodeType===3) cta.lastChild.nodeValue="Ask when available"; cta.href="https://wa.me/"+waNum()+"?text="+encodeURIComponent("Hi, when will "+name+" be available again?"); }
        } else if(n!==null&&!isNaN(n)&&n<=5){ m.appendChild(el("div","low","Only "+n+" left")); }
        var po=num(p.oldPrice),pn=num(p.price),pe=card.querySelector(".price");
        if(pe&&po&&pn&&po>pn){ var o=el("s","oldp"); o.textContent="₹"+p.oldPrice; pe.appendChild(o); var f=el("span","off"); f.textContent=Math.round((po-pn)/po*100)+"% off"; pe.appendChild(f); }
      }
    });
    buildFeatured(); refresh();
  }
  function buildFeatured(){
    var row=$("#feat-row"); if(!row) return; row.innerHTML=""; var n=0;
    PR.forEach(function(p){
      if(!p.featured||p.hidden) return;
      var src=null; grid.querySelectorAll(".card").forEach(function(cd){ if(nameOf(cd)===p.name) src=cd; });
      if(!src) return;
      var cl=src.cloneNode(true); cl.style.display=""; row.appendChild(cl); n++;
    });
    $("#featured").style.display=n?"":"none";
  }
  function vars(){
    var num2=waNum(),parts=[],shop=s.legalName||s.shopName||"our shop";
    if(num2) parts.push("WhatsApp: +"+num2); if(s.phone) parts.push("Phone: "+s.phone); if(s.email) parts.push("Email: "+s.email); if(s.address) parts.push("Address: "+s.address);
    return {shop:shop,contact:parts.length?"Contact "+shop+":\n"+parts.join("\n"):"Contact us on WhatsApp.",returnDays:s.returnDays||"7",
      warrantyText:s.warranty?"Warranty: "+s.warranty:"Warranty terms, if any, are confirmed on chat and written on your bill.",
      deliveryText:s.deliveryTime?"Estimated delivery time: "+s.deliveryTime+".":"We confirm the delivery area and estimated delivery time on chat when you order."};
  }
  function renderDoc(text,box){
    var v=vars(),title="",ul=null; box.innerHTML="";
    text.replace(/\{(\w+)\}/g,function(m,k){ return v[k]!=null?v[k]:m; }).split("\n").forEach(function(line){
      line=line.trim(); if(!line){ ul=null; return; }
      if(line.indexOf("## ")===0){ ul=null; if(!title){ title=line.slice(3); return; } var h=el("h3"); h.textContent=line.slice(3); box.appendChild(h); }
      else if(line.indexOf("- ")===0){ if(!ul){ ul=el("ul"); box.appendChild(ul); } var li=el("li"); li.textContent=line.slice(2); ul.appendChild(li); }
      else { ul=null; var q=el("p"); q.textContent=line; box.appendChild(q); }
    });
    return title;
  }
  function refresh(){
    var g=$("#fav-grid"); if(!g) return; g.innerHTML=""; var n=0;
    favs.forEach(function(name){
      var src=null;
      grid.querySelectorAll(".card").forEach(function(cd){ if(nameOf(cd)===name) src=cd; });
      if(!src) return;
      var cl=src.cloneNode(true); cl.style.display=""; g.appendChild(cl); n++;
    });
    $("#fav-empty").style.display=n?"none":"block";
    document.querySelectorAll(".fav-btn").forEach(function(b){
      var cd=b.closest(".card"),on=favs.indexOf(nameOf(cd))>-1;
      b.setAttribute("aria-pressed",on?"true":"false");
      b.setAttribute("aria-label",(on?"Remove ":"Save ")+nameOf(cd)+(on?" from favorites":" to favorites"));
    });
    var cnt=drawer.querySelector('[data-go="favorites"] .nav-count'); if(cnt) cnt.textContent=n||"";
    navBtn.querySelector(".dot").textContent=n||"";
  }

  function init(){
    grid=$("#product-grid");
    var how=$(".how"); if(how) how.id="how";
    var foot=$("footer"),prod=$("#products");
    function sec(id,cls,html){ var e=el("section","xsec",html); e.id=id; return e; }

    var favS=sec("favorites","",'<div class="sec-head"><span class="eyebrow">Saved by you</span><h2>Your favorites</h2><p>Tap the heart on any cradle to save it here. Favorites are kept on this device.</p></div><div class="grid" id="fav-grid"></div><p id="fav-empty">No favorites yet. Tap the heart on a cradle you like.</p>');
    var after=prod; if(prod){ prod.insertAdjacentElement("afterend",favS); after=favS; }

    var links=[["Home","top"],["Products","products"],["Favorites","favorites"]];
    if(features.length){
      var w=sec("why","",'<div class="sec-head"><span class="eyebrow">Why choose us</span><h2>Made with your baby in mind</h2></div><div class="tiles"></div>');
      features.forEach(function(f){ var t=el("div","tile","<h3></h3><p></p>"); t.querySelector("h3").textContent=f.title||""; t.querySelector("p").textContent=f.text||""; w.querySelector(".tiles").appendChild(t); });
      after.insertAdjacentElement("afterend",w); links.push(["Why choose us","why"]);
    }
    if(reviews.length){
      var r=sec("reviews","",'<div class="sec-head"><span class="eyebrow">Happy parents</span><h2>What customers say</h2></div><div class="tiles"></div>');
      reviews.forEach(function(v){ var t=el("div","tile quote","<p></p><b></b>"); t.querySelector("p").textContent=v.text||""; t.querySelector("b").textContent=v.name||""; r.querySelector(".tiles").appendChild(t); });
      foot.parentNode.insertBefore(r,foot); links.push(["Reviews","reviews"]);
    }
    if(faq.length){
      var f=sec("faq","",'<div class="sec-head"><span class="eyebrow">Good to know</span><h2>Frequently asked questions</h2></div><div class="faq-list"></div>');
      faq.forEach(function(x){ var d=el("details","","<summary></summary><p></p>"); d.querySelector("summary").textContent=x.q||""; d.querySelector("p").textContent=x.a||""; f.querySelector(".faq-list").appendChild(d); });
      foot.parentNode.insertBefore(f,foot); links.push(["FAQ","faq"]);
    }
    var about=sec("about","",'<div class="sec-head"><span class="eyebrow">Our story</span><h2></h2></div><p class="about-text"></p>');
    about.querySelector("h2").textContent=c.aboutTitle||("About "+(s.shopName||"us"));
    about.querySelector(".about-text").textContent=c.aboutText||"We bring you automatic baby cradles that rock gently so your little one can sleep peacefully. Message us on WhatsApp and we will help you choose the right cradle.";
    foot.parentNode.insertBefore(about,foot); links.push(["About us","about"]);

    var contact=sec("contact","",'<div class="sec-head"><span class="eyebrow">Get in touch</span><h2>Contact us</h2><p></p></div><div class="contact-grid"></div><div style="text-align:center"><a class="btn-wa" target="_blank" rel="noopener">'+waIcon()+'Chat on WhatsApp</a></div>');
    contact.querySelector(".sec-head p").textContent=c.contactText||"Questions about a cradle, price or delivery? Message us on WhatsApp and we will reply as soon as we can.";
    contact.querySelector(".btn-wa").href="https://wa.me/"+waNum()+"?text="+encodeURIComponent("Hi, I'd like to know more about your automatic cradles");
    var cg=contact.querySelector(".contact-grid");
    function info(label,text,href){ if(!text) return; var d=el("div","c-card","<b></b>"); d.firstChild.textContent=label; var n=href?el("a"):el("span"); n.textContent=text; if(href) n.href=href; d.appendChild(n); cg.appendChild(d); }
    var ph=String(s.phone||"").replace(/[^\d+]/g,"");
    info("Phone",s.phone,ph?"tel:"+ph:"");
    info("Email",s.email,/^[^\s@]+@[^\s@]+$/.test(s.email||"")?"mailto:"+s.email:"");
    info("Address",s.address); info("Hours",s.hours);
    if(https(s.maps)) info("Visit us","Open in Google Maps",s.maps);
    if(https(s.instagram)) info("Follow us","Instagram",s.instagram);
    if(https(s.facebook)) info("Follow us","Facebook",s.facebook);
    if(!cg.children.length) cg.style.display="none";
    foot.parentNode.insertBefore(contact,foot); links.push(["Contact us","contact"]);

    /* featured row, offer banner, policies */
    var anchor=$(".trust")||$(".hero");
    if(anchor){
      var featS=sec("featured","",'<div class="sec-head"><span class="eyebrow">Our picks</span><h2></h2><p></p></div><div class="feat-row" id="feat-row"></div>');
      featS.querySelector("h2").textContent=c.featuredTitle||"Featured picks";
      featS.querySelector("p").textContent=c.featuredText||"Our top picks, ready to order on WhatsApp.";
      featS.style.display="none"; anchor.insertAdjacentElement("afterend",featS);
      if(promo.on&&promo.title){
        var pr=el("section","promo",'<div class="promo-in"><div><h2></h2><p></p></div><a target="_blank" rel="noopener"></a></div>'); pr.id="promo";
        pr.querySelector("h2").textContent=promo.title; pr.querySelector("p").textContent=promo.text||"";
        var pa=pr.querySelector("a"); pa.textContent=promo.button||"Ask on WhatsApp";
        pa.href="https://wa.me/"+waNum()+"?text="+encodeURIComponent(promo.message||("Hi, I'm interested in your offer: "+promo.title));
        anchor.insertAdjacentElement("afterend",pr);
      }
    }
    var avail=POLS.filter(function(x){ return pol(x[0]).trim(); });
    var fl=$(".footer-links");
    if(fl) avail.forEach(function(x){ var a=el("a"); a.href="#"; a.setAttribute("data-pol",x[0]); a.textContent=x[1]; fl.appendChild(a); });
    if(avail.length){
      var note='<p class="policy-note">By ordering you agree to our <a data-pol="terms">Terms &amp; Conditions</a>, <a data-pol="shipping">Shipping &amp; Delivery</a> and <a data-pol="returns">Returns &amp; Warranty</a> policies.</p>';
      var pg=$("#products"); if(pg&&pol("terms")) pg.appendChild(el("div","",note));
      var cs=$("#contact"); if(cs&&pol("terms")) cs.appendChild(el("div","",note));
      var modal=el("div","modal",'<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="pol-title"><button type="button" class="modal-x" aria-label="Close">×</button><h2 id="pol-title"></h2><div class="modal-body"></div></div>');
      modal.hidden=true; document.body.appendChild(modal);
      var lastFocus=null;
      function closeModal(){ modal.hidden=true; document.body.style.overflow=""; if(lastFocus) lastFocus.focus(); }
      document.addEventListener("click",function(e){
        var a=e.target.closest("[data-pol]"); if(!a||!pol(a.getAttribute("data-pol"))) return;
        e.preventDefault(); lastFocus=a;
        modal.querySelector("h2").textContent=renderDoc(pol(a.getAttribute("data-pol")),modal.querySelector(".modal-body"))||"Policy";
        modal.hidden=false; document.body.style.overflow="hidden"; modal.querySelector(".modal-box").scrollTop=0; modal.querySelector(".modal-x").focus();
      });
      modal.querySelector(".modal-x").addEventListener("click",closeModal);
      modal.addEventListener("click",function(e){ if(e.target===modal) closeModal(); });
      document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&!modal.hidden) closeModal(); });
    }

    /* menu */
    var header=$(".header-inner");
    navBtn=el("button","nav-btn",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span class="dot"></span>');
    navBtn.type="button"; navBtn.setAttribute("aria-label","Open menu"); navBtn.setAttribute("aria-expanded","false");
    if(header) header.insertBefore(navBtn,header.firstChild);
    var overlay=el("div","nav-overlay");
    drawer=el("nav","nav-drawer",'<div class="nav-head"><span></span><button type="button" class="nav-close" aria-label="Close menu">×</button></div>'+
      links.map(function(l){ return '<a href="#'+l[1]+'" data-go="'+l[1]+'">'+l[0]+(l[1]==="favorites"?' <span class="nav-count"></span>':"")+"</a>"; }).join(""));
    drawer.setAttribute("aria-label","Main menu");
    drawer.querySelector(".nav-head span").textContent=s.shopName||"Menu";
    document.body.appendChild(overlay); document.body.appendChild(drawer);
    function setNav(open){ document.body.classList.toggle("nav-open",open); navBtn.setAttribute("aria-expanded",open?"true":"false"); (open?drawer.querySelector(".nav-close"):navBtn).focus(); }
    navBtn.addEventListener("click",function(){ setNav(true); });
    overlay.addEventListener("click",function(){ setNav(false); });
    drawer.querySelector(".nav-close").addEventListener("click",function(){ setNav(false); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&document.body.classList.contains("nav-open")) setNav(false); });
    drawer.addEventListener("click",function(e){
      var a=e.target.closest("a[data-go]"); if(!a) return;
      e.preventDefault(); setNav(false);
      var go=a.getAttribute("data-go");
      if(go==="top"){ window.scrollTo({top:0,behavior:"smooth"}); return; }
      var t=document.getElementById(go); if(t) t.scrollIntoView({behavior:"smooth",block:"start"});
    });

    /* hearts: work even if the products are built later */
    document.addEventListener("click",function(e){
      var b=e.target.closest(".fav-btn"); if(!b) return;
      var name=nameOf(b.closest(".card")),i=favs.indexOf(name);
      if(i>-1) favs.splice(i,1); else favs.push(name);
      try{ localStorage.setItem(KEY,JSON.stringify(favs)); }catch(x){}
      refresh();
      var mine=null; grid.querySelectorAll(".card").forEach(function(cd){ if(nameOf(cd)===name) mine=cd.querySelector(".fav-btn"); });
      if(mine){ mine.classList.remove("pop"); void mine.offsetWidth; mine.classList.add("pop"); }
    });
    if(grid&&window.MutationObserver) new MutationObserver(decorate).observe(grid,{childList:true});
    decorate();
  }
  function boot(){ if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init(); }
  if(c.policies||window.DEFAULT_POLICIES) boot();
  else { var sc=document.createElement("script"); sc.src="policies.js"; sc.onload=boot; sc.onerror=boot; document.head.appendChild(sc); }
})();
