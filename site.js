(function(){
var b=document.getElementById("progressBar");
addEventListener("scroll",function(){var h=document.documentElement;if(b)b.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
var mb=document.getElementById("menuBtn"),mm=document.getElementById("mobileMenu");
if(mb&&mm)mb.onclick=function(){mm.classList.toggle("open");};
var f=document.getElementById("contactForm");
if(f)f.addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(f);
var body="Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\n\n"+d.get("message");
location.href="mailto:budgethavenhome@gmail.com?subject="+encodeURIComponent("Message from Aurelle website")+"&body="+encodeURIComponent(body);});
})();

(function(){var g=document.getElementById("postGrid"),bs=document.getElementById("blogSearch");if(!g||!bs)return;
var cards=g.querySelectorAll(".post-card"),nr=document.getElementById("noResults");
function run(){var w=bs.value.trim().toLowerCase().split(/\s+/).filter(Boolean),n=0;
cards.forEach(function(c){var ok=w.every(function(x){return c.dataset.s.indexOf(x)>-1;});c.style.display=ok?"":"none";if(ok)n++;});nr.hidden=n>0;}
var m=location.search.match(/[?&]q=([^&]*)/);if(m)bs.value=decodeURIComponent(m[1].replace(/\+/g," "));
bs.addEventListener("input",run);run();})();
