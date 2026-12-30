const projects={
'pack-vibe':{
    name:'Pack Vibe',
    end:'together.',
    kind:'MOBILE APP · COMMUNITY',
    intro:'A neighborhood for people whose dogs are ready to find their people. Pack Vibe helps dog owners connect around shared interests, trusted advice, and play dates that bring compatible pups together.',
    color:'#c7ab8d',
    type:'mobile',
    role:'Product design · concept',
    scope:'Research · UX · UI',
    platform:'iOS mobile app',
    year:'2026',
    problem:'Finding a good dog friend takes more than showing up at the park.',
    body:'Pack Vibe brings nearby dog owners together around the things that make a good match: temperament, interests, routines, and location. Owners can discover their local community, exchange advice, and make plans for their dogs to socialize.',
    approach:'A welcoming community built around compatibility.',approachBody:'The experience starts with the dog, while helping their person find a comfortable way into the community. Profiles make it easy to share the details that matter, explore nearby people, and move from a good match to an easy first meetup.'},
'millgpt':{
    name:'MillGPT',
    end:'made simple.',
    kind:'WEB PLATFORM · REDESIGN',
    intro:'A redesigned API-based platform that lets people use AI models available across the web with a straightforward pay-per-use model.',
    color:'#9f745a',
    type:'web',
    role:'Product design · client redesign',
    scope:'UX · UI · responsive web',
    platform:'Web platform',
    year:'2026',
    problem:'AI tools are everywhere. Picking the right one and understanding what it costs can feel like work.',
    body:'MillGPT brings a range of web-available AI models into one API-based service. The redesign focuses on making model access and usage costs easier to understand, so people can choose the right tool and pay only for what they use.',
    approach:'Make the power of many models feel approachable.',
    approachBody:'The redesigned experience gives users a clearer path from exploring available models to using one for a task. A more legible structure helps keep model choice, usage, and pay-per-use costs understandable throughout the experience.'
},
'inventory':{
    name:'In Good',
    end:'Stock.',
    kind:'MOBILE APP · PRODUCTIVITY',
    intro:'An inventory tracker for business owners who need a quick, dependable view of what they have, what they need, and what is almost running out.',
    color:'#aaa987',
    type:'inventory',
    role:'Product design · concept',
    scope:'UX · UI · interaction design',
    platform:'Mobile app',
    year:'2026',
    problem:'Small business owners need inventory answers without turning inventory into a full-time job.',
    body:'The app helps owners keep track of supplies with a clear, simple view of what is in stock, what is needed, and what is running low. The core promise is ease: update inventory in as little as one click.',
    approach:'A useful inventory overview, down to one tap.',
    approachBody:'The interface centers the information owners need to act quickly. Simple status cues make low stock easy to spot, while fast updates reduce the friction of keeping records current.'
}
};
const projectKey=new URLSearchParams(location.search).get('project');const p=projects[projectKey]||projects['pack-vibe'];document.title=p.name+' '+p.end+' — Anastasiia Zakala';
document.querySelector('#case').innerHTML='<a class="case-back" href="index.html#work">← Back to selected work</a><div class="case-heading"><div><p class="eyebrow">'+p.kind+'</p><h1>'+p.name+'<br/><em>'+p.end+'</em></h1></div><p class="case-intro">'+p.intro+'</p></div><div class="case-hero" data-type="'+p.type+'" style="--case-color:'+p.color+'"><div class="mock-screen" aria-hidden="true"><span></span><span></span><span></span><span></span></div><span class="case-caption">PROJECT IMAGE PLACEHOLDER · SWAP WITH YOUR WORK</span></div><div class="case-facts"><div><span class="fact-label">Role</span><span class="fact-value">'+p.role+'</span></div><div><span class="fact-label">Focus</span><span class="fact-value">'+p.scope+'</span></div><div><span class="fact-label">Platform</span><span class="fact-value">'+p.platform+'</span></div><div><span class="fact-label">Year</span><span class="fact-value">'+p.year+'</span></div></div><section class="case-section"><h2>The opportunity</h2><div><p>'+p.problem+'</p><p>'+p.body+'</p><div class="detail-art" style="--case-color:'+p.color+'"><i class="shape"></i><i class="shape"></i></div></div></section><section class="case-section"><h2>The direction</h2><div><p><strong>'+p.approach+'</strong></p><p>'+p.approachBody+'</p><div class="detail-art" style="--case-color:'+p.color+'"><i class="shape"></i><i class="shape"></i></div></div></section><section class="case-end"><p>THANK YOU FOR TAKING A LOOK</p><h2>More good things<br/><em>are in the works.</em></h2><a href="index.html#work">← Explore all projects</a></section>';
document.querySelector('#year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-header nav');toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
