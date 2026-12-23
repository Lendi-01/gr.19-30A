const S=[
 {n:'Mountain View',c:'Brezovicë',p:75,r:9.6,k:215,d:'Bujtinë tradicionale mes maleve të Thethit.',a:['Wi-Fi','Oxhak','Mëngjes','Natyrë'],img:['images/v1.jpg','images/v2.jpg','images/v3.jpg']},
 {n:'Hotel Bjeshka',c:'Pejë',p:62,r:8.8,k:268,d:'Hotel pranë Bjeshkëve të Nemuna.',a:['Wi-Fi','Restorant','Parking','Oxhak'],img:['images/1.jpg','images/bjeshka2.jpg','images/h3.jpg']},
 {n:'Qendra Suite',c:'Prishtinë',p:55,r:9.0,k:531,d:'Apartament modern në qendër të qytetit.',a:['Wi-Fi','Klima','Kuzhinë','Lift'],img:['images/qs6.jpg','images/qs4.jpg','images/qs5.jpg']},
 {n:'Kasolle Ohri',c:'Ohrë',p:70,r:9.4,k:187,d:'Dhomë me pamje nga liqeni i Ohrit.',a:['Wi-Fi','Terracë','Mëngjes','Ngrohje'],img:['images/k1.jpg','images/k4.png','images/k3.jpg']},
 {n:'Hotel Riviera',c:'Vlorë',p:90,r:9.1,k:320,d:'Hotel modern pranë detit me pamje fantastike.',a:['Wi-Fi','Pishinë','Parking','Ballkon'],img:['images/r1.jpg','images/r2.jpg','images/r3.jpg']},
 {n:'Vila Adriatiku',c:'Sarandë',p:85,r:9.2,k:412,d:'Vilë me pamje nga deti, 200 m nga plazhi.',a:['Wi-Fi','Klima','Mëngjes','Parking'],img:['images/m4.jpg','images/m5.jpg','images/m6.jpg']},
 {n:'City Center Hotel',c:'Tiranë',p:65,r:8.9,k:450,d:'Hotel komod në qendër të Tiranës.',a:['Wi-Fi','Klima','Restorant','Parking'],img:['images/t3.jpg','images/t2.jpg','images/t1.jpg']},
 {n:'Ksamil Paradise',c:'Ksamil',p:100,r:9.5,k:390,d:'Apartament luksoz pranë plazheve të Ksamilit.',a:['Wi-Fi','Pishinë','Deti','Ballkon'],img:['images/z1.jpg','images/z2.jpg','images/z4.jpg']},
 {n:'Hotel Dardania',c:'Gjakovë',p:58,r:9.3,k:176,d:'Hotel elegant me atmosferë mikpritëse, i vendosur pranë qendrës historike të Gjakovës. Përjeto traditën, kulturën dhe komoditetin në një vend.',a:['Wi-Fi','Restorant','Parking','Mëngjes'],img:['images/d3.png','images/d2.png','images/d1.png']},

];

let cur=0,si=0,dates={};

const $=s=>document.querySelector(s);



$('#q').innerHTML+= [...new Set(S.map(s=>s.c))]



 .map(c=>`<option>${c}</option>`).join('');



function list(){
 const q=$('#q').value;
 $('#list').innerHTML=S.map((s,i)=>({s,i}))
 .filter(x=>!q||x.s.c===q)
 .map(({s,i})=>`
 <button class="card" data-i="${i}">
 <span class="ph"><img src="${s.img[0]}" alt="${s.n}"></span>
 <span class="in">
 <b>${s.n}</b><br>${s.c}<br>
 ⭐ ${s.r} · ${s.k} vlerësime<br>
 <b>€${s.p} / natë</b>
 </span></button>`).join('');




 document.querySelectorAll('.card').forEach(b=>{
  b.onclick=()=>{
   cur=+b.dataset.i;si=0;
   location.hash='detaje';
  };
 });
}




$('#go').onclick=()=>{
 dates={ci:$('#ci').value,co:$('#co').value};
 list();
};





function detail(){
 const s=S[cur];

 $('#det').innerHTML=`
 <div class="slider">
 <div class="track" id="tr">
 ${s.img.map(img=>`<div><img src="${img}" alt="${s.n}"></div>`).join('')}
 </div>
 <button class="arr l" id="prev">‹</button>
 <button class="arr r" id="next">›</button>
 </div>

 <h1>${s.n}</h1>
 <p>${s.c} · ⭐ ${s.r} · ${s.k} vlerësime</p>
 <p>${s.d}</p>
 <p>${s.a.join(' · ')}</p>

 <div class="box">
 <h3>Vlerësimet</h3>
 <p>Pastërtia: ${s.r}</p>
 <p>Vendndodhja: ${(s.r-.1).toFixed(1)}</p>
 <p>Stafi: ${(s.r-.2).toFixed(1)}</p>
 </div>

 <div class="box">
 <h2>€${s.p} / natë</h2>
 <button class="btn big" onclick="location.hash='rezervo'">
 Rezervo tani
 </button>
 </div>`;

 const go=n=>{
  si=(n+s.img.length)%s.img.length;
  $('#tr').style.transform=`translateX(-${si*100}%)`;
 };

 $('#prev').onclick=()=>go(si-1);
 $('#next').onclick=()=>go(si+1);
}





function book(){
 const s=S[cur];

 $('#rez').innerHTML=`
 <h1>Rezervo ${s.n}</h1>
 <form id="f" class="box">
 <label>Mbërritja</label>
 <input type="date" id="a" value="${dates.ci||''}" required>

 <label>Nisja</label>
 <input type="date" id="b" value="${dates.co||''}" required>

 <label>Mysafirë</label>
 <select id="g">${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}</select>

 <label>Emri i plotë</label>
 <input id="nm" required>

 <label>Email</label>
 <input id="em" type="email" required>

 <h3 id="total"></h3>
 <button class="btn big">Konfirmo rezervimin</button>
 <p id="er"></p>
 </form>`;

 const update=()=>{
  const n=(new Date($('#b').value)-new Date($('#a').value))/86400000;
  $('#total').textContent=n>0?
   `Totali: €${Math.round(n*s.p*1.05)}`:'Kontrollo datat';
  return n;
 };

 $('#a').onchange=$('#b').onchange=update;
 update();

 $('#f').onsubmit=e=>{
  e.preventDefault();
  if(update()<=0){
   $('#er').textContent='Data e nisjes duhet të jetë pas mbërritjes.';
   return;
  }

  $('#rez').innerHTML=`
  <div class="box ok">
  <h2>Rezervimi u konfirmua!</h2>
  <p>Faleminderit, ${$('#nm').value}.</p>
  <p>Konfirmimi: ${$('#em').value}</p>
  <button class="btn" onclick="location.hash='kreu'">Kthehu në fillim</button>
  </div>`;
 };
}








function route(){
 const p=location.hash.slice(1)||'kreu';

 document.querySelectorAll('.page').forEach(e=>
  e.classList.toggle('on',e.id==='p-'+p)
 );

 if(p==='kreu')list();
 if(p==='detaje')detail();
 if(p==='rezervo')book();
}




window.onhashchange=route;
route();
