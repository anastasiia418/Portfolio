const projects=[
 {title:'Pack Vibe',kind:'MOBILE APP · COMMUNITY',desc:'A neighborhood for people whose dogs are ready to find their people.',theme:'#c7ab8d',tag:'COMPANION & COMMUNITY',number:'01',thumbnail:'images/user_looking_at_account.png'},
 {title:'MillGPT',kind:'WEB PLATFORM · REDESIGN',desc:'A simpler way to find and use the right AI model, one task at a time.',theme:'#9f745a',tag:'AI, ON YOUR TERMS',number:'02'},
 {title:'In Good Stock',kind:'MOBILE APP · PRODUCTIVITY',desc:'Know what’s on hand, what’s running low, and what to get next—in a tap.',theme:'#aaa987',tag:'A CLEARER INVENTORY',number:'03'}
];
const grid=document.querySelector('#project-grid');
grid.innerHTML=projects.map((p,i)=>`<a class="project-card" href="project.html?project=${['pack-vibe','millgpt','inventory'][i]}" aria-label="View the ${p.title} case study"><div class="project-image${p.thumbnail?' project-image--photo':''}" style="--card-bg:${p.theme}">${p.thumbnail?`<img class="project-thumbnail" src="${p.thumbnail}" alt="Pack Vibe dog profile app shown on a phone">`:`<div class="mock-screen" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`}<span class="image-label">${p.tag}</span><span class="image-no">0${i+1}</span></div><div class="card-meta"><h3>${p.title}</h3><span>${p.kind}</span></div><p class="card-description">${p.desc}</p></a>`).join('');
document.querySelector('#year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-header nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
