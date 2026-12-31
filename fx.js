(() => {
 'use strict';
 function mount(){
  const desk=document.getElementById('desk');
  if(!desk || document.getElementById('fx')) return;
  // Unicode CLDR supplemental currencyData, current tender; prefer local loti in Lesotho.
  // https://www.unicode.org/license.txt • Antarctica has no single currency.
  const iso=Object.fromEntries('ACSHP ADEUR AEAED AFAFN AGXCD AIXCD ALALL AMAMD AOAOA ARARS ASUSD ATEUR AUAUD AWAWG AXEUR AZAZN BABAM BBBBD BDBDT BEEUR BFXOF BGEUR BHBHD BIBIF BJXOF BLEUR BMBMD BNBND BOBOB BQUSD BRBRL BSBSD BTBTN BVNOK BWBWP BYBYN BZBZD CACAD CCAUD CDCDF CFXAF CGXAF CHCHF CIXOF CKNZD CLCLP CMXAF CNCNY COCOP CRCRC CUCUP CVCVE CWXCG CXAUD CYEUR CZCZK DEEUR DGUSD DJDJF DKDKK DMXCD DODOP DZDZD EAEUR ECUSD EEEUR EGEGP EHMAD ERERN ESEUR ETETB EUEUR FIEUR FJFJD FKFKP FMUSD FODKK FREUR GAXAF GBGBP GDXCD GEGEL GFEUR GGGBP GHGHS GIGIP GLDKK GMGMD GNGNF GPEUR GQXAF GREUR GSGBP GTGTQ GUUSD GWXOF GYGYD HKHKD HMAUD HNHNL HREUR HTHTG HUHUF ICEUR IDIDR IEEUR ILILS IMGBP ININR IOUSD IQIQD IRIRR ISISK ITEUR JEGBP JMJMD JOJOD JPJPY KEKES KGKGS KHKHR KIAUD KMKMF KNXCD KPKPW KRKRW KWKWD KYKYD KZKZT LALAK LBLBP LCXCD LICHF LKLKR LRLRD LSLSL LTEUR LUEUR LVEUR LYLYD MAMAD MCEUR MDMDL MEEUR MFEUR MGMGA MHUSD MKMKD MLXOF MMMMK MNMNT MOMOP MPUSD MQEUR MRMRU MSXCD MTEUR MUMUR MVMVR MWMWK MXMXN MYMYR MZMZN NANAD NCXPF NEXOF NFAUD NGNGN NINIO NLEUR NONOK NPNPR NRAUD NUNZD NZNZD OMOMR PAPAB PEPEN PFXPF PGPGK PHPHP PKPKR PLPLN PMEUR PNNZD PRUSD PSILS PTEUR PWUSD PYPYG QAQAR REEUR RORON RSRSD RURUB RWRWF SASAR SBSBD SCSCR SDSDG SESEK SGSGD SHSHP SIEUR SJNOK SKEUR SLSLE SMEUR SNXOF SOSOS SRSRD SSSSP STSTN SVUSD SXXCG SYSYP SZSZL TAGBP TCUSD TDXAF TFEUR TGXOF THTHB TJTJS TKNZD TLUSD TMTMT TNTND TOTOP TRTRY TTTTD TVAUD TWTWD TZTZS UAUAH UGUGX UMUSD USUSD UYUYU UZUZS VAEUR VCXCD VEVES VGUSD VIUSD VNVND VUVUV WFXPF WSWST XKEUR YEYER YTEUR ZAZAR ZMZMW ZWZWG'.split(' ').map(x=>[x.slice(0,2),x.slice(2)]));
  const names=new Intl.DisplayNames('en',{type:'currency'});
  const codes=[...new Set(Object.values(iso))].sort();
  const countries=Object.keys(C).filter(id=>iso[id]).map(id=>[C[id][0],iso[id]]);
  const el=document.createElement('section');el.id='fx';el.className='pad';
  el.innerHTML=`<style>
  #fx{margin:18px 0;background:white;border:1px solid #d9e5e6;border-radius:16px;color:#163441;font-variant-numeric:tabular-nums}
  #fx .fxLine{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;font-size:13px}
  #fx .fxFields{display:grid;grid-template-columns:1fr 1fr auto 1fr 1.35fr;align-items:end;gap:10px;margin:14px 0}
  #fx label,#fx .fxTotal{min-width:0;color:#536b77;font-size:12px;display:grid;gap:5px}
  #fx input,#fx output,#fxSwap{height:42px;margin:0;font-size:16px;font-weight:600;color:#183948;min-width:0;width:100%;box-sizing:border-box}
  #fx output{display:flex;align-items:center;background:#ebf8f4;color:#006856;border-radius:10px;padding:0 12px;overflow:auto;white-space:nowrap}
  #fxSwap{font-size:20px;width:42px;padding:0;border-radius:50%}#fx a{color:#007565}#fxReset{margin-left:auto;font-size:12px}#fxNote{color:#546b77}
  @media(max-width:750px){#fx .fxFields{grid-template-columns:1fr auto 1fr}#fx .fxFields>:first-child,#fx .fxTotal{grid-column:1/-1}}
  @media print{#fx{display:none}}
  </style><div class=fxLine><h2>Currency converter</h2><span id=fxLane></span><button id=fxReset>Use route</button></div>
  <div class=fxFields><label>Amount<input type=number id=fxAmount min=0 step=any value=1000 inputmode=decimal></label>
  <label>From<input id=fxFrom list=fxOptions autocomplete=off placeholder=Search></label><button id=fxSwap aria-label="Swap currencies">⇄</button>
  <label>To<input id=fxTo list=fxOptions autocomplete=off placeholder=Search></label><div class=fxTotal>Converted amount<output aria-live=polite></output></div></div>
  <datalist id=fxOptions></datalist><div class=fxLine><strong id=fxUnit></strong><span id=fxNote role=status></span><a target=_blank rel=noopener>Frankfurter v2 ↗</a><button id=fxRetry>Refresh</button></div>`;
  desk.before(el);
  const q=x=>el.querySelector(x), amount=q('#fxAmount'), fields=[q('#fxFrom'),q('#fxTo')];
  const options=codes.map(c=>[c, names.of(c)]);
  for(const [code,name] of options) q('datalist').append(new Option(name,code));
  const memory=new Map();let pair=[],lane,rate,request;
  function convert(){
   const n=amount.valueAsNumber, result=n*rate;
   q('output').textContent=!rate||!(n>=0)||!Number.isFinite(result)?'—':result.toLocaleString('en',{style:'currency',currency:pair[1],currencyDisplay:'code',maximumFractionDigits:result>0&&result<1?8:undefined});
  }
  async function load(force=false){
   request?.abort();const controller=request=new AbortController();
   const [a,b]=pair,key=`tp.fx.v2.${a}.${b}`,url=`https://api.frankfurter.dev/v2/rate/${a}/${b}`;
   fields.forEach((f,i)=>{f.value=pair[i]||'';f.title=pair[i]?names.of(pair[i]):'Choose currency';});
   q('a').href=a&&b&&a!==b?url:'https://frankfurter.dev/';
   function show(value,note){rate=value;q('#fxUnit').textContent=value?`1 ${a} = ${Number(value.toPrecision(7))} ${b}`:'';q('#fxNote').textContent=note;convert()}
   if(!a||!b)return show(null,'Choose a currency for this market.');
   if(a===b)return show(1,'Same currency · no exchange required');
   const valid=r=>r?.base===a&&r.quote===b&&Number.isFinite(r.rate)&&r.rate>0&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isFinite(Date.parse(r.date));
   let cached=memory.get(key);try{cached??=JSON.parse(localStorage.getItem(key))}catch{}
   if(!valid(cached))cached=null;
   const age=Date.now()-cached?.saved;
   if(cached&&!force&&(navigator.onLine===false||age>=0&&age<3600000))return show(cached.rate,`${cached.date} · ${navigator.onLine?'Cached':'Offline · cached'}`);
   show(null,'Checking reference rate…');
   const timer=setTimeout(()=>controller.abort(),10000);
   try{
    const res=await fetch(url,{signal:controller.signal,cache:'no-store',credentials:'omit'});
    if(!res.ok)throw Error();const data=await res.json();if(!valid(data))throw Error();
    if(controller!==request)return;
    data.saved=Date.now();memory.set(key,data);try{localStorage.setItem(key,JSON.stringify(data))}catch{}
    show(data.rate,`${data.date} · Reference rate`);
   }catch{if(controller===request)cached?show(cached.rate,`${cached.date} · Cached · refresh failed`):show(null,'Rate unavailable · check connection or change currency')}
   finally{clearTimeout(timer)}
  }
  fields.forEach((field,i)=>{
   field.onfocus=()=>field.select();
   function commit(){
    const term=field.value.trim().toLowerCase();
    const code=codes.find(c=>c.toLowerCase()===term)||countries.find(([name])=>name.toLowerCase()===term)?.[1];
    const matches=new Set([...options.filter(([,name])=>name.toLowerCase().includes(term)).map(([c])=>c),...countries.filter(([name])=>name.toLowerCase().startsWith(term)).map(([,c])=>c)]);
    const next=code||(matches.size===1?[...matches][0]:null);
    if(next&&next!==pair[i]){pair[i]=next;load()}else field.value=pair[i]||'';
   }
   field.onchange=commit;field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();commit();field.blur()}if(e.key==='Escape')field.value=pair[i]||''};
  });
  function sync(reset=false){const {a,b}=route;if(!reset&&lane===a+b)return;lane=a+b;
   q('#fxLane').textContent=`${C[a][0]} → ${C[b][0]}`;pair=[iso[a],iso[b]];load()}
  amount.oninput=convert;q('#fxSwap').onclick=()=>{pair.reverse();load()};q('#fxReset').onclick=()=>sync(true);q('#fxRetry').onclick=()=>load(true);
  new MutationObserver(()=>sync()).observe(document.getElementById('route'),{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['data-pair']});sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
