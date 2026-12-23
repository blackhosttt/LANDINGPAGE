/* OSMANJO website -> Supabase live content. Desain/CSS asli tidak diubah. */
(async function(){
 const url=window.OSMANJO_SUPABASE_URL, key=window.OSMANJO_SUPABASE_ANON_KEY;
 if(!url || !key || url.includes('YOUR-PROJECT') || key.includes('YOUR_SUPABASE')) return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 try{
  const r=await fetch(url+'/rest/v1/site_content?id=eq.00000000-0000-0000-0000-000000000001&select=content&sync='+Date.now(),{cache:'no-store',headers:{apikey:key,Authorization:'Bearer '+key,'Cache-Control':'no-cache'}});
  if(!r.ok) throw new Error('Tidak dapat membaca konten Supabase');
  const rows=await r.json(); if(!rows.length) return; const d=rows[0].content;
  const set=(sel,val)=>{const e=document.querySelector(sel);if(e&&val!==undefined)e.textContent=val};

  if(d.hero){set('#beranda .hero-badge',d.hero.badge);set('#beranda h1',d.hero.title);set('#beranda > div > p',d.hero.description);if(d.hero.stats)document.querySelectorAll('.hero-stats > div').forEach((e,i)=>{if(d.hero.stats[i]){e.querySelector('h3').textContent=d.hero.stats[i].value;e.querySelector('p').textContent=d.hero.stats[i].label}})}

  if(d.profile){set('#profil .section-head .eyebrow',d.profile.eyebrow);set('#profil .section-head h2',d.profile.title);set('#profil .section-head p',d.profile.description);if(d.profile.values)document.querySelectorAll('#profil .grid-3 .card').forEach((e,i)=>{if(d.profile.values[i]){e.querySelector('h3').textContent=d.profile.values[i].title;e.querySelector('p').textContent=d.profile.values[i].description}});set('#profil .vm-card p',d.profile.vision);const ul=document.querySelector('#profil .misi ul');if(ul&&d.profile.mission)ul.innerHTML=d.profile.mission.map(x=>'<li><i class="fa-solid fa-check"></i><span>'+esc(x)+'</span></li>').join('')}

  if(d.advisor){set('.advisor-copy h3',d.advisor.name);set('.advisor-role',d.advisor.role);if(d.advisor.image){const card=document.querySelector('.advisor-card');let frame=card?.querySelector('.advisor-photo');if(!frame){frame=document.createElement('div');frame.className='advisor-photo';card?.prepend(frame)}card?.classList.remove('advisor-name-only');frame.innerHTML='<img alt="Foto Pembina OSIS" src="'+esc(d.advisor.image)+'">'}}

  if(d.board){const box=document.querySelector('#daftarPengurus');if(box){const empty=box.querySelector('#hasilKosong');box.querySelectorAll('.person').forEach(x=>x.remove());d.board.forEach((p,i)=>{const a=document.createElement('article');a.className='person reveal'+(i===0?' ketua-utama':'');a.innerHTML=(p.image?'<img class="avatar" loading="lazy" alt="Foto '+esc(p.role)+'" src="'+esc(p.image)+'">':'')+'<h4>'+esc(p.name)+'</h4><p>'+esc(p.role)+'</p>';box.appendChild(a)});if(empty)box.prepend(empty);}}

  if(d.board_photo_link){const a=document.querySelector('#linkFotoPengurus');if(a)a.href=d.board_photo_link}

  if(d.divisions){const box=document.querySelector('#daftarDivisi');if(box){box.innerHTML=d.divisions.map((v,i)=>'<article class="division-card reveal"><h3>'+String(i+1).padStart(2,'0')+'. '+esc(v.name)+'</h3>'+(v.photo?'<img class="division-team-photo" loading="lazy" alt="Foto tim '+esc(v.name)+'" src="'+esc(v.photo)+'">':'')+'<div class="division-coordinator"><small>Koordinator</small><strong>'+esc(v.coordinator)+'</strong></div><ul>'+((v.members||[]).map(m=>'<li>'+esc(m)+'</li>').join(''))+'</ul></article>').join('');}}

  if(d.prokers){const box=document.querySelector('#proker .proker');if(box)box.innerHTML=d.prokers.map((p,i)=>'<article class="proker-card reveal '+(i===1?'dark':'')+'"><span class="tag">'+esc(p.category)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p></article>').join('')}

  // Kalender dinamis: membaca bulan dan tahun dari Supabase.
  const calendar=d.calendar||{month:12,year:2026};
  const monthNames=['JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER'];
  const rawMonth=String(calendar.month??'12').trim().toLocaleUpperCase('id');
  const namedMonth=monthNames.indexOf(rawMonth)+1;
  const numericMonth=Number(rawMonth);
  const selectedMonth=namedMonth>0?namedMonth:(Number.isFinite(numericMonth)&&numericMonth>=1&&numericMonth<=12?numericMonth:12);
  const monthIndex=selectedMonth-1;
  const yearValue=Number(calendar.year);
  const year=Number.isFinite(yearValue)&&yearValue>=2000?yearValue:2026;

  const monthLabel=new Intl.DateTimeFormat('id-ID',{month:'long'}).format(new Date(year,monthIndex,1));
  const monthHead=document.querySelector('#agenda .event-month-head h3');
  if(monthHead)monthHead.textContent=monthLabel.charAt(0).toUpperCase()+monthLabel.slice(1)+' '+year;

  const grid=document.querySelector('#agenda .calendar-grid');
  if(grid){
   const names=['MIN','SEN','SEL','RAB','KAM','JUM','SAB'];
   const first=new Date(year,monthIndex,1).getDay();
   const count=new Date(year,monthIndex+1,0).getDate();
   let html=names.map(n=>'<span class="calendar-day-name">'+n+'</span>').join('');
   for(let i=0;i<first;i++)html+='<span class="calendar-day empty"></span>';
   for(let day=1;day<=count;day++)html+='<span class="calendar-day" data-day="'+day+'">'+day+'</span>';
   const total=first+count;
   for(let i=total;i<Math.ceil(total/7)*7;i++)html+='<span class="calendar-day empty"></span>';
   grid.innerHTML=html;
  }

  if(d.events){
   const box=document.querySelector('#agenda .agenda');
   if(box)box.innerHTML=d.events.map(e=>'<article class="ag-item reveal"><div class="ag-date"><b>'+esc(e.date_label)+'</b><span>'+esc(e.month)+'</span></div><div><h4>'+esc(e.title)+'</h4><p>'+esc(e.description)+'</p></div><span class="status soon">AGENDA</span></article>').join('');

   const days=[...document.querySelectorAll('#agenda .calendar-day:not(.empty)')];
   days.forEach(x=>{x.classList.remove('has-event');x.removeAttribute('title')});

   d.events.forEach(e=>{
    const month=String(e.month||'').toLocaleUpperCase('id');
    if(!month.includes(monthNames[monthIndex]))return;

    const yearMatch=String(e.description||'').match(/20\d{2}/);
    if(yearMatch&&Number(yearMatch[0])!==year)return;

    const nums=(String(e.date_label||'').match(/\d+/g)||[]).map(Number);
    if(!nums.length)return;

    const start=nums[0],end=nums.length>1?nums[1]:nums[0];
    for(let n=start;n<=end;n++){
     const day=days.find(x=>Number(x.dataset.day)===n);
     if(day){day.classList.add('has-event');day.title=e.title}
    }
   });
  }

  if(d.gallery){const box=document.querySelector('#galeri .gallery');if(box)box.innerHTML=d.gallery.map(g=>'<a class="g-item reveal" href="'+esc(g.image)+'" target="_blank" rel="noopener noreferrer" style="background-image:linear-gradient(0deg,#000b,transparent),url(\''+esc(g.image)+'\')"><div class="overlay"><div><h5>'+esc(g.title)+'</h5><p>'+esc(g.date)+'</p></div></div></a>').join('')}

  if(d.contact){const info=document.querySelector('#kontak .info');if(info){const spans=info.querySelectorAll('div span');if(spans[0])spans[0].textContent=d.contact.address;if(spans[1])spans[1].textContent=d.contact.instagram;if(spans[2])spans[2].textContent=d.contact.whatsapp}}

  console.info('OSMANJO: kalender publik dimuat', {month:selectedMonth, year});

  // Refresh pencarian setelah daftar pengurus/divisi diperbarui.
  document.querySelectorAll('.reveal:not(.active)').forEach(el=>el.classList.add('active'));
  const search=document.getElementById('searchPengurus');
  if(search)search.dispatchEvent(new Event('input'));

 }catch(e){
  console.warn('OSMANJO Supabase:',e.message)
 }
})();
