// صفحات فرعية (عني / الخصوصية / تواصل): توصيل لينكات التواصل والسنة
// الصفحة الرئيسية بتستخدم app.js، والملف ده للصفحات اللي مفيهاش أعمال أو خطوات.
(function(){
  var C=(typeof CONFIG!=="undefined")?CONFIG:null;
  if(C&&C.wa){
    var wa="https://wa.me/"+C.wa+"?text="+encodeURIComponent(C.waText||"");
    var em=C.emailUser+"@"+C.emailHost;
    var set=function(sel,fn){document.querySelectorAll(sel).forEach(fn)};
    set("[data-wa]",function(a){a.href=wa});
    set("[data-mail]",function(a){a.href="mailto:"+em});
    set("[data-m]",function(a){a.href=C.mostaql});
    set("[data-k]",function(a){a.href=C.khamsat});
  }
  var y=document.getElementById("yr");
  if(y)y.textContent=new Date().getFullYear();
})();
