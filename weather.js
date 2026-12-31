(() => {
 const hubs=[['Mundra',22.74,69.7],['Jebel Ali',25,55.05],['Singapore',1.26,103.82],['Shanghai',31.25,121.6],['Rotterdam',51.95,4.14],['Durban',-29.87,31.03],['Santos',-23.96,-46.31],['New York',40.67,-74.05],['Los Angeles',33.73,-118.26],['Sydney',-33.98,151.21],['Mombasa',-4.05,39.66],['Busan',35.1,129.04]];
 const box=document.createElement('div');box.style.cssText='padding:6px 16px 10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:#345567';
 box.innerHTML=`<button type="button" aria-pressed="false" style="font-size:13px">Port weather</button><span role="status" style="flex:1;min-width:115px">Route + hubs · Off</span><a style="color:#126657" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo ↗</a><details hidden style="width:100%"><summary style="cursor:pointer">Air temperature & wind · model estimates</summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px;padding-block:8px;font-variant-numeric:tabular-nums"></div></details>`;
 document.querySelector('.map .ports').before(box);
 const btn=box.querySelector('button'),status=box.querySelector('span'),details=box.querySelector('details'),list=details.querySelector('div');
 let active=false,timer,request;
 let lastPair=JSON.stringify(window.tpEnds);
 new MutationObserver(()=>{const pair=JSON.stringify(window.tpEnds);if(pair===lastPair)return;lastPair=pair;if(!active)return;
 clearTimeout(timer);request?.abort();request=null;window.setWeather([]);details.hidden=true;status.textContent='Updating route…';timer=setTimeout(refresh,750)}).observe($('route'),{childList:true});
 async function refresh(){
  const controller=request=new AbortController();const timeout=setTimeout(()=>controller.abort(),14000);
  status.textContent='Updating estimates…';
  try{
   const ports=window.tpEnds.map(({name,point:[lon,lat]})=>[name,+lat.toFixed(4),+lon.toFixed(4)]);
   for(const hub of hubs)if(!ports.some(p=>Math.abs(p[1]-hub[1])+Math.abs(p[2]-hub[2])<0.5))ports.push(hub);
   const query=new URLSearchParams({latitude:ports.map(p=>p[1]).join(','),longitude:ports.map(p=>p[2]).join(','),current:'temperature_2m,wind_speed_10m'});
   const res=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal:controller.signal,referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error();const data=await res.json();if(!active||request!==controller)return;
   const points=ports.map(([name,lat,lon],i)=>{const c=data[i].current;if(!Number.isFinite(c.temperature_2m)||!Number.isFinite(c.wind_speed_10m)||!Number.isFinite(Date.parse(c.time+'Z')))throw Error();return {name,lat,lon,temp:Math.round(c.temperature_2m),wind:Math.round(c.wind_speed_10m),time:c.time}});
   window.setWeather(points);list.replaceChildren();for(const p of points){const row=document.createElement('div');row.textContent=`${p.name} · ${p.temp}°C · ${p.wind} km/h`;list.append(row)}
   details.hidden=false;status.textContent='Model · '+points[0].time.replace('T',' ')+' UTC';
  }catch{if(active&&request===controller){window.setWeather([]);details.hidden=true;status.textContent='Weather unavailable · retry in 15 min'}}finally{clearTimeout(timeout);if(active&&request===controller)timer=setTimeout(refresh,900000)}
 }
 btn.onclick=()=>{active=!active;btn.setAttribute('aria-pressed',String(active));btn.textContent=active?'Hide weather':'Port weather';clearTimeout(timer);request?.abort();if(active)refresh();else{window.setWeather([]);details.hidden=true;status.textContent='Route + hubs · Off'}};
})();