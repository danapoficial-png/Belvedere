/* Paisaje decorativo sin datos personales ni dependencias externas. */
(() => {
  const lastDay='2027-03-20';
  const date=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const svg=(body,view='0 0 160 160')=>'<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">'+body+'</svg>';
  const snowman=svg('<ellipse cx="80" cy="145" rx="65" ry="9" fill="#b4d0dc" opacity=".4"/><path d="M41 88 12 69m29 19L19 92m100-4 29-24m-29 24 28 7" stroke="#765344" stroke-width="4" stroke-linecap="round"/><circle cx="81" cy="112" r="36" fill="#edf6fa" stroke="#c8dfe8"/><circle cx="81" cy="65" r="27" fill="#fff" stroke="#d5e6ed"/><path d="M59 87q22 12 44 0l-2 14q-21 5-42-1Z" fill="#8f3041"/><path d="m91 96 8 30 12-4-12-29" fill="#8f3041"/><path d="M50 43h62M63 42V16h35v26" stroke="#254b40" stroke-width="9" stroke-linejoin="round"/><path d="M63 31h35" stroke="#cba55d" stroke-width="5"/><circle cx="73" cy="61" r="2.8" fill="#254b40"/><circle cx="91" cy="61" r="2.8" fill="#254b40"/><path d="m82 68 21 5-21 4Z" fill="#dc954e"/><path d="M72 80q8 6 15 0" stroke="#254b40" stroke-width="2" stroke-linecap="round"/><circle cx="81" cy="110" r="3" fill="#254b40"/><circle cx="81" cy="123" r="3" fill="#254b40"/>');
  const skier=svg('<path d="M20 132h119q11 0 15-9M5 143h123q11 0 15-8" stroke="#bd974f" stroke-width="5" stroke-linecap="round"/><path d="m85 83 25 22-30 28m-1-49-18 25 16 30" stroke="#264b40" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="m85 50-10 35m8-28 27 16 18-8" stroke="#913b4c" stroke-width="17" stroke-linecap="round"/><path d="m109 73 26 60M49 61l4 68" stroke="#486d76" stroke-width="3"/><path d="m77 57-19 17-14-10" stroke="#913b4c" stroke-width="10" stroke-linecap="round"/><circle cx="92" cy="33" r="14" fill="#f0d3b6"/><path d="M76 32q2-27 29-13l5 16" fill="#254b40"/><path d="m92 32 17 2" stroke="#d3b263" stroke-width="6"/><path d="M73 51 44 40" stroke="#d3b263" stroke-width="7" stroke-linecap="round"/>');
  const angel=svg('<ellipse cx="80" cy="36" rx="15" ry="16" fill="#c9e0e9"/><path d="M77 60C36 5 6 38 37 75L61 91 39 132Q80 151 121 132L99 91 123 75C154 38 124 5 83 60Z" fill="#d6e9f0" stroke="#bed7e1" stroke-width="3"/><path d="M80 63v65M62 76 36 48m62 28 26-28" stroke="#b5d2df" stroke-width="3" stroke-linecap="round"/>');
  const pine=svg('<path d="M80 128v25" stroke="#8b7450" stroke-width="8"/><path d="m80 10-32 48h17l-27 40h19l-29 39h104l-29-39h19L95 58h17Z" fill="#234c3c"/><path d="m80 10-17 26q17 9 34 0Zm-23 66-8 12q31 13 62 0l-8-12q-23 9-46 0Zm-12 40-9 12q44 15 88 0l-9-12q-35 11-70 0Z" fill="#eff7fa"/>');
  const landscapes=[];
  function landscape(target,variant){
    const el=document.createElement('div');el.className='winter-landscape '+variant;el.setAttribute('aria-hidden','true');el.innerHTML='<div class="winter-drift drift-back"></div><div class="winter-drift drift-front"></div><span class="winter-pine">'+pine+'</span><span class="winter-snowman">'+snowman+'</span><span class="winter-angel">'+angel+'</span><span class="winter-skier">'+skier+'</span>';target.after(el);landscapes.push(el);
  }
  landscape(document.querySelector('.hero'),'winter-arrival');
  landscape(document.querySelector('#menu'),'winter-trail');
  landscape(document.querySelector('#reserve'),'winter-farewell');
  const baubles=svg('<path d="M40 0v45M100 0v75" stroke="#b69a5b" stroke-width="2"/><circle cx="40" cy="68" r="23" fill="#993f50"/><circle cx="100" cy="98" r="23" fill="#d5b66e"/><path d="M19 62q21 15 42 0M79 92q21 15 42 0" stroke="#fff0c5" stroke-width="3"/><circle cx="33" cy="59" r="5" fill="#fff" opacity=".35"/><circle cx="93" cy="89" r="5" fill="#fff" opacity=".35"/>');
  const branch=svg('<path d="M0 32Q80 24 160 60" stroke="#47634c" stroke-width="4"/><path d="m15 32 8-22m-8 22 12 22m8-22L49 8M35 32l19 25m5-23L75 9M59 34l20 29m5-23 18-23M84 40l18 30m9-22 20-20m-20 20 17 30m8-22 18-15" stroke="#365d48" stroke-width="5" stroke-linecap="round"/><circle cx="57" cy="36" r="6" fill="#a44950"/><circle cx="68" cy="40" r="5" fill="#b55e60"/><circle cx="63" cy="49" r="5" fill="#913b4c"/>','0 0 160 85');
  const stars=svg('<path d="m45 10 7 25 24 7-24 7-7 25-7-25-24-7 24-7ZM108 80l5 18 18 5-18 5-5 18-5-18-18-5 18-5Z" fill="#c6a561"/>');
  const lights=document.createElement('span');lights.className='winter-lights';lights.setAttribute('aria-hidden','true');document.getElementById('header').append(lights);
  const details=[];
  ['about','menu','gallery','reserve','contact','festive'].forEach((id,i)=>{
    const host=document.getElementById(id);if(!host)return;
    [['top',branch],['left',i%2?baubles:pine],['right',i%2?snowman:baubles],['bottom',i%2?angel:branch],['stars',stars]].forEach(([position,art])=>{
      const el=document.createElement('span');el.className='winter-detail winter-detail-'+position;el.setAttribute('aria-hidden','true');el.innerHTML=art;host.append(el);details.push(el);
    });
  });
  const update=()=>{const active=date()<=lastDay;document.documentElement.classList.toggle('winter-season',active);landscapes.forEach(el=>el.hidden=!active);details.forEach(el=>el.hidden=!active);const snow=document.querySelector('.festive-snow');if(snow)snow.hidden=!active;};
  update();setInterval(update,30000);
  const prior=window.BelvedereRenderExtras;window.BelvedereRenderExtras=lang=>{prior(lang);details.forEach(el=>{if(!el.isConnected)document.getElementById('festive').append(el);});update();};
})();
