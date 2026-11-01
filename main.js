
var ROLES=["web","mobile","full-stack","créatif"];
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(pointer:fine)").matches;
var root=document.documentElement;

// nom en lettres animées
var k=0;
$$("#name .ln").forEach(function(ln){
  var t=ln.dataset.t;ln.textContent="";
  t.split("").forEach(function(c){var s=document.createElement("span");s.className="ch";s.style.setProperty("--i",k++);s.setAttribute("aria-hidden","true");s.textContent=c;ln.appendChild(s)});
});

// les lettres du nom changent de graisse (police variable) quand le curseur approche
if(fine&&!reduce){
  var chs=$$("#name .ch");
  addEventListener("pointermove",function(e){
    chs.forEach(function(c){
      var r=c.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),k=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/260);
      c.style.fontWeight=Math.round(c.parentNode.classList.contains("s")?300+k*500:900-k*650);
    });
  });
}

// bandes défilantes
var A=["React","Laravel","PHP","JavaScript","React Native","Flutter","PostgreSQL","Supabase","GitHub","Vercel"],B=["web","mobile","design","données","API","interfaces","hackathons","livraison"];
function fill(id,w){var h=w.concat(w).map(function(x){return "<span>"+x+"</span>"}).join("");$(id).innerHTML=h}
fill("#mq1",A);fill("#mq2",B);

// texte tapé
var te=$("#typed"),ri=0,ci=0,del=false;
function type(){
  var w=ROLES[ri];
  if(reduce){te.textContent=ROLES[0];return}
  te.textContent=w.slice(0,ci);
  if(!del&&ci<w.length){ci++;setTimeout(type,95)}
  else if(!del){del=true;setTimeout(type,1500)}
  else if(ci>0){ci--;setTimeout(type,45)}
  else{del=false;ri=(ri+1)%ROLES.length;setTimeout(type,250)}
}
type();

// compteurs
function count(el){
  var n=+el.dataset.n,s=el.dataset.suffix||"",t0=null;
  function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p===1?s:"");if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
}
if(!reduce)$$("[data-n]").forEach(function(el){setTimeout(function(){count(el)},1400)});

// révélation au scroll
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
$$(".rv").forEach(function(el){io.observe(el)});

// manifeste qui s'allume au scroll
var mf=$("#manifest"),hl=mf.dataset.hl.split(",");
mf.innerHTML=mf.textContent.split(" ").map(function(w){var c=w.replace(/[.,]/g,"");return '<span'+(hl.indexOf(c)>-1?' class="hl"':'')+'>'+w+'</span>'}).join(" ");
var ws=$$("span",mf);
function lit(){
  var r=mf.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.35);p=Math.max(0,Math.min(1,p));
  var n=Math.round(p*ws.length*1.15);ws.forEach(function(s,i){s.classList.toggle("on",i<n||reduce)});
}

// progression, lueur du curseur
var bar=$("#bar"),glow=$("#glow");
function sc(){var h=root;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100||0)+"%";lit()}
addEventListener("scroll",sc,{passive:true});sc();
if(fine&&!reduce)addEventListener("pointermove",function(e){glow.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"});

// boutons magnétiques
if(fine&&!reduce)$$(".mag").forEach(function(b){
  b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.22+"px,"+(e.clientY-r.top-r.height/2)*.35+"px)"});
  b.addEventListener("pointerleave",function(){b.style.transform=""});
});

// copier
var toast=$("#toast"),tt;
function say(m){toast.textContent=m;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("on")},1800)}
$$("[data-copy]").forEach(function(b){
  b.addEventListener("click",function(){
    var v=b.dataset.copy;
    function fb(){var r=document.createRange();r.selectNodeContents(b.closest(".ct").querySelector("code"));var s=getSelection();s.removeAllRanges();s.addRange(r);say("Sélectionné, copie avec Ctrl+C")}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){say("Copié")},fb)}else fb();
  });
});

// scène 3D
var recolor=function(){};
function scene(){
  var T=window.THREE,el=$("#stage");if(!T)return;
  var r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
  r.setPixelRatio(Math.min(devicePixelRatio||1,2));el.appendChild(r.domElement);
  var S=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.z=7.6;
  var g=new T.Group();S.add(g);
  var N=innerWidth<700?1300:2400,pos=new Float32Array(N*3),col=new Float32Array(N*3),ga=Math.PI*(3-Math.sqrt(5)),R=2.35;
  for(var i=0;i<N;i++){var y=1-i/(N-1)*2,rad=Math.sqrt(1-y*y),th=ga*i,q=R+(Math.random()-.5)*.14;pos[i*3]=Math.cos(th)*rad*q;pos[i*3+1]=y*q;pos[i*3+2]=Math.sin(th)*rad*q}
  var pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pos,3));pg.setAttribute("color",new T.BufferAttribute(col,3));
  var pm=new T.PointsMaterial({size:.04,vertexColors:true,transparent:true,opacity:.95,depthWrite:false}),pts=new T.Points(pg,pm);g.add(pts);
  var ico=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.55,1)),new T.LineBasicMaterial({transparent:true,opacity:.6}));g.add(ico);
  var core=new T.Mesh(new T.IcosahedronGeometry(.62,2),new T.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.9}));g.add(core);
  var r1=new T.Mesh(new T.TorusGeometry(3.2,.014,8,220),new T.MeshBasicMaterial({transparent:true,opacity:.75}));r1.rotation.x=1.25;g.add(r1);
  var r2=new T.Mesh(new T.TorusGeometry(2.85,.012,8,220),new T.MeshBasicMaterial({transparent:true,opacity:.6}));r2.rotation.set(.35,0,1.0);g.add(r2);
  var sat=new T.Mesh(new T.SphereGeometry(.09,16,16),new T.MeshBasicMaterial());g.add(sat);
  recolor=function(){
    var cs=getComputedStyle(root),a=new T.Color(cs.getPropertyValue("--a1").trim()),b=new T.Color(cs.getPropertyValue("--a2").trim()),c=new T.Color(cs.getPropertyValue("--a3").trim());
    var dark=!(root.dataset.theme==="light"||(!root.dataset.theme&&matchMedia("(prefers-color-scheme:light)").matches));
    for(var i=0;i<N;i++){var t=(pos[i*3+1]/R+1)/2,m=i%19===0?c:a.clone().lerp(b,t);col[i*3]=m.r;col[i*3+1]=m.g;col[i*3+2]=m.b}
    pg.attributes.color.needsUpdate=true;
    var bl=dark?T.AdditiveBlending:T.NormalBlending;
    [pm,ico.material,core.material,r1.material,r2.material].forEach(function(m){m.blending=bl;m.needsUpdate=true});
    ico.material.color=b;core.material.color=c;r1.material.color=a;r2.material.color=c;sat.material.color=b;pm.size=dark?.04:.05;
  };
  recolor();
  var mx=0,my=0,tx=0,ty=0,run=true;
  function size(){var w=el.clientWidth,h=el.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();new ResizeObserver(size).observe(el);
  addEventListener("pointermove",function(e){mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2});
  new IntersectionObserver(function(es){run=es[0].isIntersecting;if(run&&!reduce)loop()}).observe(el);
  var t0=performance.now(),busy=false;
  function frame(now){
    var t=(now-t0)/1000;
    tx+=(mx-tx)*.05;ty+=(my-ty)*.05;
    g.rotation.y=t*.16+tx*.5;g.rotation.x=ty*.3;g.rotation.z=scrollY*.0005;
    g.position.y=-scrollY*.0012;
    ico.rotation.y=-t*.3;core.rotation.x=t*.5;core.rotation.y=t*.4;
    r1.rotation.z=t*.18;r2.rotation.x=.35+t*.12;
    pts.scale.setScalar(1+Math.sin(t*1.3)*.025);
    sat.position.set(Math.cos(t*.9)*3.2,Math.sin(t*.9)*3.2*Math.cos(1.25),Math.sin(t*.9)*3.2*Math.sin(1.25));
    r.render(S,cam);
  }
  function loop(){if(busy)return;busy=true;(function tick(now){if(!run){busy=false;return}frame(now);requestAnimationFrame(tick)})(performance.now())}
  if(reduce){frame(performance.now())}else loop();
}
if(window.THREE)scene();else addEventListener("load",function(){scene()});

// thème
$("#theme").addEventListener("click",function(){
  var l=root.dataset.theme==="light"||(!root.dataset.theme&&matchMedia("(prefers-color-scheme:light)").matches);
  root.dataset.theme=l?"dark":"light";setTimeout(recolor,40);
});
matchMedia("(prefers-color-scheme:light)").addEventListener("change",function(){setTimeout(recolor,40)});
})();