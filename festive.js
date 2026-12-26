/* Evento especial de Belvedere. La fecha, la carta y el precio vienen de site-data.js. */
(() => {
  'use strict';
  const M=window.BelvedereModel, site=window.BELVEDERE_SITE;
  const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const active=()=>site.special.visible&&(!site.special.date||today()<=site.special.date);
  const labels={
    de:['BESONDERER ABEND IM BELVEDERE','Ein italienischer Abend.','Ab 18.30 Uhr','Für den Abend reservieren','Plakat ansehen','Preis pro Person','Spezialmenü','Mit Unterstützung von'],
    it:['UNA SERATA SPECIALE AL BELVEDERE','Una serata italiana.','Dalle 18:30','Prenota per la serata','Guarda la locandina','Prezzo a persona','Menù speciale','Con il supporto di'],
    fr:['UNE SOIRÉE SPÉCIALE AU BELVEDERE','Une soirée italienne.','Dès 18 h 30','Réserver pour la soirée','Voir l’affiche','Prix par personne','Menu spécial','Avec le soutien de'],
    en:['A SPECIAL EVENING AT BELVEDERE','An Italian evening.','From 18:30','Book for the evening','View the poster','Price per person','Special menu','With support from'],
    es:['UNA NOCHE ESPECIAL EN BELVEDERE','Una velada italiana.','Desde las 18:30','Reservar para la velada','Ver el cartel','Precio por persona','Menú especial','Con el apoyo de']
  };
  const campaign=()=>M.local(site.special.title,'de')==='Pasta e Vino';
  const section=document.createElement('section');section.id='festive';section.className='festive-section section';section.setAttribute('aria-labelledby','festiveTitle');
  (document.getElementById('holidayHours')||document.querySelector('.hero')).after(section);
  const quick=document.createElement('nav');quick.className='festive-shortcuts';document.querySelector('.menu-layout').before(quick);
  const snow=document.createElement('div');snow.className='festive-snow';snow.setAttribute('aria-hidden','true');
  for(let i=0;i<22;i++){const d=document.createElement('i');d.style.cssText='--x:'+((i*47)%100)+'%;--delay:-'+(i%13)+'s;--duration:'+(12+i%9)+'s;--size:'+(2+i%4)+'px';snow.append(d);}
  document.querySelector('.hero').append(snow);
  let lang=site.defaultLanguage;
  const dateText=()=>site.special.date?new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'Europe/Zurich'}).format(new Date(site.special.date+'T12:00:00Z')):'';
  function appendSponsor(parent,language){
    if(!campaign())return;
    const l=labels[language]||labels.de,box=document.createElement('div');box.className='event-sponsor';
    const label=document.createElement('span');label.textContent=l[7];
    const logo=document.createElement('img');logo.src=window.BELVEDERE_INLINE_ASSETS?.['assets/kaufmann-gold.png']||'assets/kaufmann-gold.png';logo.alt='Kaufmann Wine & Drinks';logo.width=254;logo.height=80;logo.loading='lazy';
    box.append(label,logo);parent.append(box);
  }
  function reserve(){
    if(!active())return;
    const date=document.getElementById('resDate'),notes=document.getElementById('resNotes');
    if(site.special.date){date.value=site.special.date;date.dispatchEvent(new Event('change',{bubbles:true}));}
    const title=M.local(site.special.title,lang);
    if(!notes.value.includes(title))notes.value=(title+' · '+dateText()+'\n'+notes.value).trim();
  }
  window.BelvedereFestive={active:id=>id==='special'?active():true,reserve,appendSponsor};
  function render(language){
    lang=language;const l=labels[lang]||labels.de,show=active();
    section.hidden=!show;quick.hidden=!show;snow.hidden=!show;document.documentElement.classList.toggle('festive-season',show);
    section.replaceChildren();quick.replaceChildren();quick.setAttribute('aria-label',l[6]);if(!show)return;
    const head=document.createElement('header');head.className='festive-heading';
    const kicker=document.createElement('p');kicker.className='eyebrow';kicker.textContent=l[0];
    const heading=document.createElement('h2');heading.id='festiveTitle';if(campaign()){
      const mark=document.createElement('img');mark.className='event-wordmark';mark.src=window.BELVEDERE_INLINE_ASSETS?.['assets/pasta-e-vino-wordmark.svg']||'assets/pasta-e-vino-wordmark.svg';mark.alt=M.local(site.special.title,lang);mark.width=720;mark.height=200;heading.append(mark);
    }else heading.textContent=M.local(site.special.title,lang);
    const date=document.createElement('p');date.textContent=[dateText(),campaign()?l[2]:''].filter(Boolean).join(' · ');
    head.append(kicker,heading,date);section.append(head);
    const card=document.createElement('article');card.id='festive-special';card.className='festive-card silvester event-pasta-card';section.append(card);
    if(campaign()){
      const art=document.createElement('figure');art.className='event-artwork';
      const img=document.createElement('img');img.src=window.BELVEDERE_INLINE_ASSETS?.['assets/pasta-e-vino-art.webp']||'assets/pasta-e-vino-art.webp';img.alt='';img.width=780;img.height=1170;img.decoding='async';art.append(img);card.append(art);
    }else if(site.special.image){
      const poster=document.createElement('a');poster.className='event-poster';poster.href=window.BELVEDERE_INLINE_ASSETS?.[site.special.image]||site.special.image;poster.target='_blank';poster.rel='noopener';poster.setAttribute('aria-label',l[4]);
      const img=document.createElement('img');img.src=poster.href;img.alt=M.local(site.special.title,lang);img.loading='lazy';img.width=701;img.height=1023;poster.append(img);card.append(poster);
    }
    const body=document.createElement('div');body.className='event-pasta-body';card.append(body);
    const title=document.createElement('h3');title.textContent=campaign()?l[6]:M.local(site.special.title,lang);body.append(title);
    const desc=document.createElement('p');desc.textContent=M.local(site.special.description,lang);body.append(desc);
    const list=document.createElement('ul');list.className='event-buffet-list';
    site.special.menu.forEach(d=>{const li=document.createElement('li'),name=document.createElement('strong'),detail=document.createElement('span');name.textContent=d.name;detail.textContent=M.local(d.description,lang);li.append(name,detail);list.append(li);});body.append(list);
    const price=document.createElement('p');price.className='festive-price';const cap=document.createElement('small');cap.textContent=l[5];price.append(cap,document.createTextNode(site.special.price));body.append(price);
    const button=document.createElement('a');button.className='button';button.href='#reserve';button.textContent=l[3]+' ↗';button.addEventListener('click',reserve);body.append(button);
    if(site.special.image&&!campaign()){const link=document.createElement('a');link.className='festive-download';link.href=window.BELVEDERE_INLINE_ASSETS?.[site.special.image]||site.special.image;link.target='_blank';link.rel='noopener';link.textContent=l[4]+' ↗';body.append(link);}
    appendSponsor(body,lang);
    const shortcut=document.createElement('a');shortcut.href='#'+card.id;shortcut.textContent='✦ '+M.local(site.special.title,lang)+' · '+dateText();quick.append(shortcut);
  }
  const previous=window.BelvedereRenderExtras;
  window.BelvedereRenderExtras=language=>{previous(language);document.getElementById('specialFeature').hidden=true;render(language);};
  let day=today();setInterval(()=>{if(day!==today()){day=today();render(lang);window.dispatchEvent(new Event('belvedere-festive-expired'));}},30000);
})();
