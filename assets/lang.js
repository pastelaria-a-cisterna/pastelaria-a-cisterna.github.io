/* Troca de língua partilhada (PT por defeito, EN/ES/FR).
   Cada página define window.T = {pt:{...},en:{...},...} e, se precisar, window.onLang(l,t).
   Elementos com data-t="chave" recebem o texto de T[l][chave]. */
(function(){
  var T=window.T||{};
  function set(l){
    if(!T[l])l="pt";
    var t=T[l];
    document.documentElement.lang=l;
    document.querySelectorAll("[data-t]").forEach(function(e){var v=t[e.dataset.t];if(v!=null)e.textContent=v});
    if(t.title)document.title=t.title;
    if(window.onLang)window.onLang(l,t);
    document.querySelectorAll(".langs button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===l?"true":"false")});
    document.querySelectorAll("a[data-keep-lang]").forEach(function(a){a.hash=l==="pt"?"":l});
    try{localStorage.setItem("cisterna-lang",l)}catch(e){}
  }
  document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.l);history.replaceState(null,"","#"+b.dataset.l)})});
  window.addEventListener("hashchange",function(){set(location.hash.slice(1))});
  var s="pt",h=location.hash.slice(1);
  if(T[h])s=h;else{try{var x=localStorage.getItem("cisterna-lang");if(T[x])s=x}catch(e){}}
  set(s);
})();
