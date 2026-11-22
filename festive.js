/* Campaña 2026: el contenido sigue procediendo del modelo editable. */
(() => {
  const M=window.BelvedereModel,site=window.BELVEDERE_SITE;
  const dates={special:'2026-12-25',silvester:'2026-12-31'};
  const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const active=id=>!dates[id]||today()<=dates[id];
  window.BelvedereFestive={active};
  const labels={
    de:['DIE FESTTAGE IM BELVEDERE','Zeit, zusammen zu feiern.','Zwei besondere Menüs für besondere Momente.','Für Weihnachten reservieren','Für Silvester reservieren','Originalmenü · PDF','Menüpreis','Festmenüs'],
    it:['LE FESTE AL BELVEDERE','Il piacere di festeggiare insieme.','Due menù speciali per momenti da condividere.','Prenota per Natale','Prenota per San Silvestro','Menù originale · PDF','Prezzo del menù','Menù delle feste'],
    fr:['LES FÊTES AU BELVEDERE','Le bonheur de célébrer ensemble.','Deux menus spéciaux pour des moments à partager.','Réserver pour Noël','Réserver pour la Saint-Sylvestre','Menu original · PDF','Prix du menu','Menus de fêtes'],
    en:['THE HOLIDAYS AT BELVEDERE','A time to celebrate together.','Two special menus for moments worth sharing.','Book for Christmas','Book for New Year’s Eve','Original menu · PDF','Menu price','Festive menus'],
    es:['LAS FIESTAS EN BELVEDERE','Tiempo de celebrar juntos.','Dos menús especiales para momentos que compartir.','Reservar para Navidad','Reservar para Nochevieja','Menú original · PDF','Precio del menú','Menús de fiestas']
  };
  const section=document.createElement('section');section.id='festive';section.className='festive-section section';section.setAttribute('aria-labelledby','festiveTitle');
  document.querySelector('.hero').after(section);
  const quick=document.createElement('nav');quick.className='festive-shortcuts';document.querySelector('.menu-layout').before(quick);
  const snow=document.createElement('div');snow.className='festive-snow';snow.setAttribute('aria-hidden','true');
  for(let i=0;i<22;i++){const dot=document.createElement('i');dot.style.cssText=`--x:${(i*47)%100}%;--delay:-${i%13}s;--duration:${12+i%9}s;--size:${2+i%4}px`;snow.append(dot);}
  document.querySelector('.hero').append(snow);
  let lang=site.defaultLanguage;
  function reserve(id){
    if(!active(id))return;
    const date=document.getElementById('resDate'),notes=document.getElementById('resNotes');
    date.value=dates[id];date.dispatchEvent(new Event('change',{bubbles:true}));
    const title=id==='special'?'Menù di Natale':'Menù di San Silvestro';
    if(!notes.value.includes(title))notes.value=(title+' · '+dates[id]+'\n'+notes.value).trim();
  }
  window.BelvedereFestive.reserve=reserve;
  function render(language){
    lang=language;const l=labels[lang]||labels.de;
    const ids=['special','silvester'].filter(id=>active(id)&&(id==='special'?site.special.visible:site.menu.some(d=>d.category===id)));
    section.hidden=!ids.length;quick.hidden=!ids.length;snow.hidden=!ids.length;document.documentElement.classList.toggle('festive-season',!!ids.length);
    section.replaceChildren();quick.replaceChildren();quick.setAttribute('aria-label',l[7]);
    if(!ids.length)return;
    const head=document.createElement('header');head.className='festive-heading';head.innerHTML='<p class="eyebrow"></p><h2 id="festiveTitle"></h2><p></p>';
    head.children[0].textContent=l[0];head.children[1].textContent=l[1];head.children[2].textContent=l[2];section.append(head);
    const grid=document.createElement('div');grid.className='festive-grid';section.append(grid);
    ids.forEach(id=>{
      const christmas=id==='special',dish=site.menu.find(d=>d.category===id);
      const title=christmas?'Menù di Natale':'Menù di San Silvestro';
      const card=document.createElement('article');card.id='festive-'+id;card.className='festive-card '+(christmas?'natale':'silvester');
      const time=document.createElement('time');time.dateTime=dates[id];time.textContent=new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'Europe/Zurich'}).format(new Date(dates[id]+'T12:00:00Z'));
      const symbol=document.createElement('span');symbol.className='festive-ornament';symbol.setAttribute('aria-hidden','true');symbol.textContent=christmas?'✧':'✦';
      const h=document.createElement('h3');h.textContent=title;card.append(symbol,time,h);
      const list=document.createElement('ol');list.className='festive-courses';
      const courses=christmas?site.special.menu.map(d=>({name:d.name,description:M.local(d.description,lang)})):M.local(dish.description,lang).split(/\n\s*\n/).slice(1).map(s=>({name:s.replace(/^\d+\.\s*/,''),description:''}));
      courses.forEach(d=>{const li=document.createElement('li'),name=document.createElement('h4');name.textContent=d.name;li.append(name);if(d.description&&d.description!==d.name){const p=document.createElement('p');p.textContent=d.description;li.append(p);}list.append(li);});card.append(list);
      const bottom=document.createElement('div');bottom.className='festive-card-bottom';const price=document.createElement('p');price.className='festive-price';price.textContent=christmas?site.special.price:dish.price+' CHF';const caption=document.createElement('small');caption.textContent=l[6];price.prepend(caption);bottom.append(price);
      const button=document.createElement('a');button.className='button';button.href='#reserve';button.textContent=l[christmas?3:4];button.addEventListener('click',()=>reserve(id));bottom.append(button);
      const path='assets/menus/'+(christmas?'natale':'silvester')+'-2026.pdf';const pdf=document.createElement('a');pdf.className='festive-download';pdf.href=window.BELVEDERE_INLINE_ASSETS?.[path]||path;pdf.textContent=l[5];pdf.target='_blank';pdf.rel='noopener';bottom.append(pdf);card.append(bottom);grid.append(card);
      const shortcut=document.createElement('a');shortcut.href='#'+card.id;shortcut.textContent='✦ '+title+' · '+(christmas?'25.12':'31.12');quick.append(shortcut);
    });
  }
  const previous=window.BelvedereRenderExtras;
  window.BelvedereRenderExtras=language=>{previous(language);document.getElementById('specialFeature').hidden=true;render(language);};
  let day=today();setInterval(()=>{if(day!==today()){day=today();render(lang);window.dispatchEvent(new Event('belvedere-festive-expired'));}},30000);
})();
