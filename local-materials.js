// 公开版保留练习定位。私人题图只从本人选择的离线文件中读取。
let bankQuestionCrops={"1":[["i. i. ii. i. i. ix) 2014数二","13",""]],"2":[["i. i. ii.v. i.iii.iii.i) 2013数二三","28",""]],"3":[["(1.1.3.2.1) 2010数二","29",""]],"4":[["(1.2.2.1.1) 2012数一二三","38",""]],"5":[["i. ii.iii.iv.i.iii.v.i) 2010数一二","49",""]],"6":[["(1.2.3.5.2) 2003数二","52",""]],"7":[["i.iii.i.ii.i.i) 2009数二三","56",""]],"8":[["(a.a.b.a.h.a.b) 2011数二三","17",""]],"9":[["i.v.ii.i.i.i) 2007数二三","100",""]],"10":[["i.v.i.iii.iv.i) 2012数二","97",""]],"11":[["i. vi. ii. i. ii. ii. v. i) 2012数二","108",""]],"12":[["(a.f .b.b.b.e.b) 2016数二","111",""]],"13":[["i.iv.iii.ii.ii.iii. iii) 2011数一二","86",""]],"14":[["i.iv.iv.ii.ii.iii) 2012数一二","90",""]],"15":[["i.iii.ii.i.ii.ii.i.ii.ii) 2012数二","68",""]],"16":[["i.iii.iii.ii.ii.ii) 2013数二","77",""]],"22":[["(1.3.4.2.3) 2013数二","79",""]],"23":[["i.iv.iii.iii.ii. i) 2010数二","87",""]],"17":[["#001","7",""],["#054","19",""],["#081","26",""]],"18":[["#132","40",""],["#147","45",""],["#158","47",""]],"19":[["#221","65",""],["#235","67",""],["#248","71",""]],"20":[["#285","82",""],["#321","90",""],["#338","94",""]],"21":[["#210","61",""],["#271","76",""],["#330","92",""]]},bankAnswerCrops={"1":[[18,[]]],"2":[[77,[]]],"3":[[82,[]]],"4":[[109,[]]],"5":[[151,[]]],"6":[[162,[]]],"7":[[177,[]]],"8":[[34,[]]],"9":[[356,[]]],"10":[[343,[]]],"11":[[386,[]]],"12":[[405,[]]],"13":[[289,[]]],"14":[[307,[]]],"15":[[229,[]]],"16":[[258,[]]],"22":[[263,[]]],"23":[[292,[]]],"17":[[55,[]],[87,[]],[108,[]]],"18":[[152,[]],[164,[]],[171,[]]],"19":[[235,[]],[246,[]],[258,[]]],"20":[[298,[]],[342,[]],[355,[]]],"21":[[221,[]],[280,[]],[349,[]]]},lilinPageImages={};
let localBookLoaded=false;
function localBookControl(){
 return localBookLoaded?'<p class="muted">已载入本机题图，仅在当前页面有效。</p>':
 '<details style="margin:12px 0"><summary style="cursor:pointer">本机补充题图（可选）</summary><p>公开版保留配套习题的题号和页码。如有个人离线版，可在此选取《考研学习总控台.html》，临时显示大观、线代臻选和李林卷的配套图片。文件只在浏览器内读取，不上传，也不读取学习进度。</p><input type="file" accept=".html" data-local-book aria-label="选择离线版 HTML"><p role="status"></p></details>';
}
document.addEventListener('change',async e=>{
 if(!e.target.matches('[data-local-book]'))return;
 const file=e.target.files?.[0];if(!file)return;
 const status=e.target.nextElementSibling;
 status.textContent='正在校验图片…';
 try{
  if(file.size>100000000)throw Error();
  const html=await file.text();
  const load=name=>{
   const start=html.indexOf('const '+name+' = ');
   if(start<0)throw Error();
   const row=html.slice(start,html.indexOf(String.fromCharCode(10),start)).trim();
   return JSON.parse(row.slice(row.indexOf('=')+1).replace(/;$/,''));
  };
  const pictures=load('bankQuestionCrops'),answers=load('bankAnswerCrops'),pages=load('lilinPageImages');
  const png=x=>typeof x==='string'&&x.length>32&&x.startsWith('iVBOR')&&!/[^A-Za-z0-9+/=]/.test(x);
  const copy=x=>JSON.parse(JSON.stringify(x));
  const q=copy(bankQuestionCrops),a=copy(bankAnswerCrops),l={};
  for(const n of Object.keys(q))q[n].forEach((row,i)=>{
   const img=pictures[n][i][2],sol=answers[n][i][1];
   if(row[1]!==pictures[n][i][1]||!png(img)||!Array.isArray(sol)||!sol.length||!sol.every(png))throw Error();
   row[2]=img;a[n][i][1]=sol;
  });
  for(const n of ["2","3","4","5","6","7","8","9","10","11","12","13","14","15","16"]){
   const p=pages[n];if(!p.startsWith('data:image/png;base64,')||!png(p.slice(22)))throw Error();l[n]=p;
  }
  bankQuestionCrops=q;bankAnswerCrops=a;lilinPageImages=l;localBookLoaded=true;
  render();showAiToast('已载入配套题图');
 }catch{status.textContent='无法识别题图，请选择完整的个人离线版 HTML。';e.target.value=''}
});
