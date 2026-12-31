// One worksheet per country pair and currency. No network requests.
(() => {
 const root=document.createElement('section');root.id='desk';root.className='pad';$('board').before(root);
 const fees=['Ocean freight','Origin handling','Destination handling','Documents & broker','Inland delivery','Other surcharges'];
 const checks=['Cargo is available','Customs release confirmed','Carrier release confirmed','Terminal charges settled','Truck appointment confirmed'];
 root.innerHTML=`<style>
 #desk{margin:18px 0;background:#fff;border:1px solid #d9e5e6;border-radius:16px}#desk .split{display:grid;grid-template-columns:1.2fr 1fr;gap:30px;margin-top:16px}#desk .quote{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:9px;align-items:center;font-size:14px}#desk input{min-width:0;width:100%;font-variant-numeric:tabular-nums}#desk input[type=checkbox]{width:18px;height:18px;accent-color:#116557}#desk .check{display:flex;align-items:center;gap:8px;min-height:38px;flex-direction:row}#desk h3{margin:0 0 6px;font-size:17px}#desk output{display:block;color:#075649;background:#edf8f5;padding:12px;margin:12px 0;border-radius:9px;font-weight:600}#desk p{margin-bottom:12px}#desk .pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}#desk label{min-width:0}#desk details{margin:14px 0}#desk summary{cursor:pointer}#desk .quote button{padding:6px;min-height:44px} @media(max-width:820px){#desk .split{grid-template-columns:1fr}#desk{padding:12px}#desk .quote{gap:6px;font-size:12px}#desk input{padding:6px}}@media print{body>*:not(main),main>*:not(#desk),#desk button{display:none!important}#desk .split{grid-template-columns:1fr 1fr}}
 </style><div class=row><h2>Shipment worksheet</h2><strong id=deskLane></strong><button id=printDesk class=right>Print / PDF</button><button id=clearDesk>Clear</button></div><p id=deskSave></p>
 <div class=split><div><h3>Compare freight quotes</h3><p>Use totals for the same cargo and delivery terms. Blank means unknown. Enter 0 only if included elsewhere or not applicable.</p><div class=quote><b>Charge</b><b>Quote A</b><b>Quote B</b>${fees.map((f,i)=>`<span>${f}</span>`+['A','B'].map(x=>`<input aria-label="Quote ${x} ${f}" type=number min=0 max=1000000000 step=any placeholder="—" id=q${x}${i}>`).join('')).join('')}<b>Subtotal</b><b id=sumA></b><b id=sumB></b><span>To landed cost</span><button id=useA>Use A</button><button id=useB>Use B</button></div><output id=compare></output><p>Use A/B replaces Freight total with ocean freight and Other fees with the remaining charges. Insurance, duty and tax stay unchanged. Check which costs are taxable.</p></div>
 <div><h3>Delay exposure</h3><p>One charge at a time: demurrage or detention. Enter the carrier’s last free date and count calendar days through release or return, inclusive.</p><div class=pair><label>Last free day<input type=date id=freeDay></label><label>Release / return<input type=date id=returnDay></label><label>Rate / day / container<input type=number min=0 step=any max=1000000000 id=rate></label><label>Containers<input type=number min=1 max=100000 step=1 id=units></label></div><output id=delay></output><p>Flat rate only. Verify holidays, tiered tariffs and combined free time with the carrier. Not added to either quote.</p><h3>Pickup checklist</h3>${checks.map((v,i)=>`<label class=check><input type=checkbox id=ready${i}>${v}</label>`).join('')}<output id=ready></output><p>Self-reported only. Confirm with the terminal before dispatch.</p></div></div>`;
 const inputs=[...root.querySelectorAll('input')];let current='';const cache=new Map();
 const num=id=>{const el=$(id);return el.value!==''&&el.validity.valid&&Number.isFinite(el.valueAsNumber)?el.valueAsNumber:null};
 function update(){
  const totals=[];
  for(const x of ['A','B']){
   const values=fees.map((_,i)=>num('q'+x+i)),missing=values.filter(v=>v===null).length;
   const sum=values.reduce((a,b)=>a+(b??0),0);totals.push(missing?null:sum);
   text('sum'+x,missing?`${missing} missing`:fmt(sum));$('use'+x).disabled=!!missing;
  }
  const [a,b]=totals,d=Math.round((a-b)*100)/100;
  text('compare',totals.includes(null)?'Complete both columns to compare.':!d?'Both quotes cost the same.':`Quote ${d<0?'A':'B'} costs ${$('currency').value} ${fmt(Math.abs(d))} less.`);
  const end=num('returnDay'),free=num('freeDay'),rate=num('rate'),units=num('units'),days=Math.max(0,(end-free)/86400000);
  text('delay',[end,free,rate,units].includes(null)?'Enter dates, rate and container count.':`${days} chargeable days · ${$('currency').value} ${fmt(days*rate*units)}`);
  const n=inputs.filter(i=>i.checked).length;text('ready',`${n} of ${checks.length} checked · ${n===checks.length?'Verify before dispatch':checks.length-n+' pending'}`);
 }
 function sync(){const c=$('currency').value,k=`tp.sheet.1.${route.a}.${route.b}.${c}`;if(k===current)return;current=k;text('deskLane',`${route.a} → ${route.b} · ${c}`);
 let data=cache.get(k);try{data??=JSON.parse(localStorage.getItem(k))}catch{}for(const el of inputs){if(el.type==='checkbox')el.checked=data?.[el.id]===true;else el.value=data?.[el.id]??(el.id==='units'?'1':'')}
 text('deskSave','One sheet per country pair and currency on this browser. Clear before a new shipment. Not included in JSON exports.');update()}
 root.oninput=()=>{const data=Object.fromEntries(inputs.map(el=>[el.id,el.type==='checkbox'?el.checked:el.value]));cache.set(current,data);try{localStorage.setItem(current,JSON.stringify(data))}catch{text('deskSave','Session only · browser storage unavailable')}update()};
 for(const x of ['A','B'])$('use'+x).onclick=()=>{if(!confirm('Replace Freight total and Other fees in the landed-cost calculator?'))return;$('n2').value=num('q'+x+0);$('n6').value=fees.slice(1).reduce((a,_,i)=>a+num('q'+x+(i+1)),0).toFixed(4);calculate();$('n2').focus()};
 $('printDesk').onclick=()=>window.print();$('clearDesk').onclick=()=>{if(!confirm('Clear this worksheet?'))return;cache.set(current,{});try{localStorage.removeItem(current)}catch{}current='';sync()};
 new MutationObserver(sync).observe($('route'),{childList:true,subtree:true,characterData:true});$('currency').addEventListener('change',sync);sync();
})();