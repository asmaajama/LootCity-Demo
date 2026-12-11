/* ---------- store ---------- */
let S;const MEM={};
function lsGet(k){if(window.NOSAVE)return null;try{return localStorage.getItem(k)}catch(e){return MEM[k]||null}}
function lsSet(k,v){if(window.NOSAVE)return;try{localStorage.setItem(k,v)}catch(e){MEM[k]=v}}
function load(){try{const j=JSON.parse(lsGet('lcp'));if(j&&j.v===4)return j}catch(e){}return seed()}
function save(){lsSet('lcp',JSON.stringify(S))}
S=load();
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=p=>p+Math.random().toString(36).slice(2,7);
const fmt=n=>Number(n).toLocaleString('en-US');
const P=()=>PLANS[S.plan];
const lim=v=>v===Infinity?'Unlimited':v;
const imgSrc=k=>!k?'':(k.startsWith('data:')?k:IMG(k));
/* ---------- icons ---------- */
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
 store:'<path d="M4 9l1-5h14l1 5M4 9a2.5 2.5 0 005 0 2.5 2.5 0 006 0 2.5 2.5 0 005 0M5 12v8h14v-8M10 20v-5h4v5"/>',
 brush:'<path d="M3 21c3 0 5-1 5-4a3 3 0 00-3-3c-3 0-2 7-2 7zM8 14L20 2l2 2L10 16z"/>',
 card:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h5"/>',
 badge:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
 cal:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 10h18M8 2v4M16 2v4"/>',
 chart:'<path d="M3 3v18h18M7 15l4-5 3 3 5-7"/>',
 users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 8M22 21c0-3-1.5-5-4-5.8"/>',
 spark:'<path d="M12 2l2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 chat:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-5.4A8 8 0 1121 12z"/>',
 bell:'<path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 004 0"/>',
 bill:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 018 0v4"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 pin:'<path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
 up:'<path d="M7 17L17 7M8 7h9v9"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>',
 star:'<path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7-6.2-3.5-6.2 3.5 1.3-7L2 9.4l7-.9z"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',
 out:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 img:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',
 check:'<path d="M5 12l5 5L20 7"/>',
 flame:'<path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 2 4-5z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 desk:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'
};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
/* ---------- ui helpers ---------- */
function toast(m,err){let w=$('.toasts');if(!w){w=document.createElement('div');w.className='toasts';document.body.append(w)}const t=document.createElement('div');t.className='toast'+(err?' err':'');t.innerHTML=(err?'':'<i>✓</i>')+'<span>'+esc(m)+'</span>';w.append(t);setTimeout(()=>{t.style.opacity=0;t.style.transition='.4s';setTimeout(()=>t.remove(),400)},3200)}
function modal(html,opt={}){closeModal();const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="modal ${opt.wide?'wide':''}" role="dialog" aria-modal="true">${html}</div>`;o.addEventListener('mousedown',e=>{if(e.target===o)closeModal()});document.body.append(o);return o}
function closeModal(){$$('.ov').forEach(o=>o.remove())}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const mhead=(t,sub='')=>`<div class="mh"><div><h3>${t}</h3>${sub?`<div class="muted xs">${sub}</div>`:''}</div><button class="x" data-act="closeModal" aria-label="Close">×</button></div>`;
function confirmBox(title,text,okLabel,fn,danger){window._cf=fn;modal(mhead(title)+`<div class="mb"><p class="muted">${text}</p></div><div class="mf"><button class="btn" data-act="closeModal">Cancel</button><button class="btn ${danger?'danger':'pri'}" data-act="doConfirm">${okLabel}</button></div>`)}
function upsell(feature,need){const p=PLANS[need];modal(mhead('Upgrade to unlock')+`<div class="mb" style="text-align:center;padding:36px 28px"><div class="kpi"><div class="ico" style="margin:0 auto 14px;width:64px;height:64px;border-radius:20px">${ic('lock')}</div></div><h3>${esc(feature)}</h3><p class="muted" style="margin:10px 0 20px">This is part of the <b>${p.name}</b> plan (${p.price} SAR/month). You are on <b>${P().name}</b>.</p></div><div class="mf"><button class="btn" data-act="closeModal">Not now</button><button class="btn pri" data-act="goBilling">See plans</button></div>`)}
function lockBox(need,feature,inner){if(PLANS[S.plan][need]||PLANS[need===true?'x':'x'])return inner;return inner}
function gate(flag,need,label,inner,h){ // wraps inner with a lock overlay when plan lacks flag
 if(P()[flag])return inner;const p=PLANS[need];
 return `<div class="lockbox" style="min-height:${h||260}px">${inner}<div class="lockov">${ic('lock')}<div><h4>${label}</h4><div class="muted sm" style="margin-top:4px">Available on ${p.name} (${p.price} SAR/month)</div></div><button class="btn pri sm" data-act="goBilling">Upgrade to ${p.name}</button></div></div>`}
const stars=n=>'<span class="stars">'+'★'.repeat(n)+'<span style="color:#D9D5EC">'+'★'.repeat(5-n)+'</span></span>';
const usage=(n,max)=>max===Infinity?100:Math.min(100,Math.round(n/max*100));
function ccard(c,small){const r=c.rarity;const st=c.stock?`${c.claimed}/${c.stock} claimed`:`${fmt(c.claimed)} claimed`;return `<div class="cc ${r} ${small?'sm2':''}" data-act="editCard" data-a="${c.id}" title="${esc(c.name)}"><img src="${imgSrc(c.img)}" alt=""><div class="top"><span class="rar">${RARITY[r].n}</span><span class="xp">+${c.xp} XP</span></div><div class="shine"></div><div class="bot"><b>${esc(c.name)}</b><span>${c.status==='ended'?'Ended · ':c.status==='scheduled'?'Scheduled · ':''}${st}</span></div></div>`}
let _bid=0;
function badgeSVG(b,size){const col=RARITY[b.rarity].c;const id='bg'+(++_bid);const ico=BADGE_ICONS[b.icon]||BADGE_ICONS.star;
 const inner=b.img?`<clipPath id="${id}c"><circle cx="50" cy="50" r="21"/></clipPath><image href="${imgSrc(b.img)}" x="29" y="29" width="42" height="42" clip-path="url(#${id}c)" preserveAspectRatio="xMidYMid slice"/>`:`<g transform="translate(34 34) scale(1.35)" fill="#fff" stroke="#fff" stroke-width=".6" stroke-linejoin="round">${b.icon==='cup'||b.icon==='moon'?'':''}<path d="${ico}"/></g>`;
 return `<svg viewBox="0 0 100 100" style="width:${size||92}px;height:${size||92}px"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${col}"/><stop offset="1" stop-color="#2a1a63"/></linearGradient><radialGradient id="${id}i" cx=".35" cy=".3"><stop offset="0" stop-color="${col}" stop-opacity=".9"/><stop offset="1" stop-color="#2a1a63"/></radialGradient></defs><path d="M50 4l39 22v48L50 96 11 74V26z" fill="url(#${id})"/><path d="M50 11l33 19v40L50 89 17 70V30z" fill="url(#${id}i)" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/><path d="M50 11l33 19-33 19-33-19z" fill="#fff" opacity=".13"/>${inner}</svg>`}
/* ---------- charts ---------- */
function areaChart(data,o={}){const w=o.w||640,h=o.h||260,pl=40,pr=14,pt=14,pb=30;const max=Math.max(...data.map(d=>d[1]))*1.15,iw=w-pl-pr,ih=h-pt-pb;const X=i=>pl+iw*(data.length===1?.5:i/(data.length-1)),Y=v=>pt+ih-ih*v/max;
 let pts=data.map((d,i)=>[X(i),Y(d[1])]);let path='M'+pts[0].join(' ');for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],mx=(a[0]+b[0])/2;path+=` C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`}
 const area=path+` L${X(data.length-1)} ${pt+ih} L${X(0)} ${pt+ih}Z`;const id='ar'+(++_bid),col=o.color||'#7C3AED';
 let g='';for(let i=0;i<=4;i++){const v=max*i/4,y=Y(v);g+=`<line x1="${pl}" x2="${w-pr}" y1="${y}" y2="${y}" stroke="#ECE9F7"/><text x="${pl-8}" y="${y+4}" text-anchor="end">${Math.round(v)}</text>`}
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" style="display:block"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>${g}<path class="fadein" d="${area}" fill="url(#${id})"/><path class="ln" pathLength="1" style="--len:1" d="${path}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/>${pts.map((p,i)=>`<circle class="fadein" cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="${col}" stroke-width="3" data-tip="${esc(data[i][0])}: ${fmt(data[i][1])}${o.unit||''}"/><text x="${p[0]}" y="${h-8}" text-anchor="middle">${esc(data[i][0])}</text>`).join('')}</svg>`}
function barChart(data,o={}){const w=o.w||640,h=o.h||240,pl=36,pb=28,pt=12;const max=Math.max(...data.map(d=>d[1]))*1.15,ih=h-pt-pb,iw=w-pl-8,bw=iw/data.length;const col=o.color||'#8B5CF6',hi=o.hi==null?data.reduce((a,d,i)=>d[1]>data[a][1]?i:a,0):o.hi;
 let g='';for(let i=0;i<=3;i++){const y=pt+ih-ih*i/3;g+=`<line x1="${pl}" x2="${w}" y1="${y}" y2="${y}" stroke="#ECE9F7"/><text x="${pl-8}" y="${y+4}" text-anchor="end">${Math.round(max*i/3)}</text>`}
 return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" style="display:block"><defs><linearGradient id="bgr${_bid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs>${g}${data.map((d,i)=>{const bh=ih*d[1]/max,x=pl+i*bw+bw*.18;return `<rect class="bar" style="animation-delay:${i*70}ms" x="${x}" y="${pt+ih-bh}" width="${bw*.64}" height="${bh}" rx="8" fill="${i===hi?'url(#bgr'+_bid+')':'#DDD2FB'}" data-tip="${esc(d[0])}: ${fmt(d[1])}${o.unit||''}"/><text x="${x+bw*.32}" y="${h-8}" text-anchor="middle">${esc(d[0])}</text>`}).join('')}</svg>`}
function donut(parts,o={}){const sz=o.size||180,r=sz/2-16,C=2*Math.PI*r,tot=parts.reduce((a,p)=>a+p.v,0);let off=0;
 return `<svg class="chart" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" style="transform:rotate(-90deg);flex:none"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="#F0EDFA" stroke-width="22"/>${parts.map(p=>{const l=C*p.v/tot,e=`<circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="22" stroke-dasharray="${l-3} ${C-l+3}" stroke-dashoffset="${-off}" stroke-linecap="round" data-tip="${esc(p.l)}: ${fmt(p.v)}"/>`;off+=l;return e}).join('')}</svg>`}
function spark(vals,col='#8B5CF6',w=110,h=36){const m=Math.max(...vals),n=Math.min(...vals);const pts=vals.map((v,i)=>`${i*w/(vals.length-1)},${h-4-(h-8)*(v-n)/((m-n)||1)}`).join(' ');return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]');let tip=$('.tip');if(!t){tip&&tip.remove();return}if(!tip){tip=document.createElement('div');tip.className='tip';document.body.append(tip)}tip.textContent=t.dataset.tip;const r=t.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=(r.top-tip.offsetHeight-8)+'px'});
/* ---------- router & shell ---------- */
const A={},I={},POST={},PAGES={};
const NAV=[['dashboard','Dashboard','home'],['profile','Business Profile','store'],['storefront','Storefront Designer','brush'],['cards','Cards Studio','card'],['badges','Badge Studio','badge'],['events','Events & Campaigns','cal'],['analytics','Analytics','chart'],['insights','Customer Insights','users'],['ai','LootCity AI','spark'],['community','Community & Reviews','chat'],['redeem','Redeem Coupons','gift'],['branches','Branches & Reports','users'],['notifications','Notifications','bell'],['billing','Subscription & Billing','bill'],['settings','Settings','gear']];
const AUTH=['welcome','login','register','start','mfa'];
function route(){return (location.hash.replace(/^#\/?/,'')||'welcome').split('?')[0]}
function go(r){if(location.hash==='#/'+r)render();else location.hash='#/'+r}
function unread(){return S.notifs.filter(n=>!n.read).length}
function shell(r,body){const b=S.biz,p=P(),cu=S.cards.length,bu=S.badges.length;
 return `<div class="shell"><aside class="side" id="side"><div class="brand"><img src="logo.svg" alt="LootCity"><div><b>LootCity</b><span>Merchant</span></div></div><nav class="nav">${NAV.map(([id,l,i])=>`<a data-act="nav" data-a="${id}" class="${r===id?'on':''}" tabindex="0" role="link">${ic(i)}<span>${l}</span>${id==='notifications'&&unread()?`<span class="pill">${unread()}</span>`:''}${(id==='events'&&!p.events)||(id==='analytics'&&false)?ic('lock','lock'):''}</a>`).join('')}</nav>
 <div class="sidefoot"><div class="rowb sm" style="color:#fff;font-weight:600"><span>${p.name} plan</span><a data-act="goBilling" style="color:#C4A5FF;cursor:pointer;font-size:13px">${S.plan==='premium'?'Manage':'Upgrade'}</a></div><div class="xs" style="margin:10px 0 5px;color:#9A95D1">Cards ${cu}/${lim(p.cards)}</div><div class="meter"><i style="width:${usage(cu,p.cards)}%"></i></div><div class="xs" style="margin:10px 0 5px;color:#9A95D1">Badges ${bu}/${lim(p.badges)}</div><div class="meter"><i style="width:${usage(bu,p.badges)}%"></i></div></div></aside><div class="overlay-bg" id="ovbg" data-act="closeSide"></div>
 <div class="main"><header class="top"><button class="iconbtn burger" data-act="openSide" aria-label="Menu">${ic('menu')}</button><div class="search">${ic('search')}<input id="gs" placeholder="Search pages, cards, badges…" aria-label="Search" autocomplete="off"></div><div class="grow"></div><button class="btn sm" data-act="showQR">${ic('qr')}Counter QR</button><button class="iconbtn" data-act="nav" data-a="notifications" aria-label="Notifications">${ic('bell')}${unread()?`<span class="dot">${unread()}</span>`:''}</button><div class="me" data-act="nav" data-a="settings"><div class="av">${b.logo?`<img src="${b.logo}" alt="">`:esc(b.name[0])}</div><div class="meta"><div style="font-weight:600;font-size:14.5px;line-height:1.2">${esc(b.name)}</div><div class="faint xs">${esc(S.acct.owner)}</div></div></div></header><main class="page" id="page">${body}</main></div></div>`}
function render(){const r=route();const root=$('#app');const sy=scrollY;
 if(r.startsWith('admin')){if(!(typeof ADM!=='undefined'&&ADM.in))return go('login');root.innerHTML=adminShell(PAGES[r]?r:'admin',(PAGES[r]||PAGES.admin)());closeModal();document.title='Admin console · LootCity';scrollTo(0,0);return}
 if(!S.loggedIn&&!AUTH.includes(r)){return go('welcome')}
 if(S.loggedIn&&AUTH.includes(r)&&r!=='register'){return go('dashboard')}
 const pg=PAGES[r]||PAGES.dashboard;let html;
 if(AUTH.includes(r))html=pg();else html=shell(PAGES[r]?r:'dashboard',pg());
 root.innerHTML=html;closeModal();POST[r]&&POST[r]();$('#side')&&0;
 if(!AUTH.includes(r)){const gs=$('#gs');gs&&gs.addEventListener('keydown',searchKey)}
 document.title=(NAV.find(n=>n[0]===r)||[0,'Welcome'])[1]+' · LootCity Merchant';scrollTo(0,r===window._lr?sy:0);window._lr=r}
function searchKey(e){if(e.key!=='Enter')return;const q=e.target.value.trim().toLowerCase();if(!q)return;const pg=NAV.find(n=>n[1].toLowerCase().includes(q));if(pg)return go(pg[0]);const c=S.cards.find(c=>c.name.toLowerCase().includes(q));if(c){go('cards');setTimeout(()=>A.editCard(null,c.id),60);return}const b=S.badges.find(c=>c.name.toLowerCase().includes(q));if(b){go('badges');setTimeout(()=>A.editBadge(null,b.id),60);return}toast('No results for "'+q+'"',1)}
window.addEventListener('hashchange',render);
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const f=A[t.dataset.act];if(f){e.preventDefault();f(t,t.dataset.a,e)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.nav a')){e.preventDefault();e.target.click()}});
document.addEventListener('input',e=>{const t=e.target.closest('[data-in]');if(t&&I[t.dataset.in])I[t.dataset.in](t,e)});
document.addEventListener('change',e=>{const t=e.target.closest('[data-ch]');if(t&&A[t.dataset.ch])A[t.dataset.ch](t,t.value,e)});
A.closeModal=()=>closeModal();A.doConfirm=()=>{closeModal();window._cf&&window._cf()};
A.nav=(t,a)=>{$('#side')&&$('#side').classList.remove('open');$('#ovbg')&&$('#ovbg').classList.remove('show');go(a)};
A.openSide=()=>{$('#side').classList.add('open');$('#ovbg').classList.add('show')};A.closeSide=()=>{$('#side').classList.remove('open');$('#ovbg').classList.remove('show')};
A.goBilling=()=>{closeModal();go('billing')};
A.go=(t,a)=>go(a);
function addNotif(type,text){S.notifs.unshift({id:uid('n'),type,text,time:'Just now',read:false})}
function readFile(file,cb){if(!file)return;if(file.size>4e6)return toast('Image is too large (max 4 MB)',1);const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=900,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.onerror=()=>toast('Could not read that image',1);im.src=r.result};r.readAsDataURL(file)}
const field=(id,label,val='',o={})=>`<div><label class="f" for="${id}">${label}</label>${o.area?`<textarea class="in" id="${id}" ${o.ph?`placeholder="${esc(o.ph)}"`:''}>${esc(val)}</textarea>`:`<input class="in" id="${id}" type="${o.type||'text'}" value="${esc(val)}" ${o.ph?`placeholder="${esc(o.ph)}"`:''} ${o.dis?'disabled':''} ${o.in?`data-in="${o.in}"`:''} autocomplete="off">`}${o.err?`<div class="xs" style="color:var(--bad);margin-top:4px" id="${id}-e"></div>`:''}</div>`;
const selectF=(id,label,opts,val,o={})=>`<div><label class="f" for="${id}">${label}</label><select class="in" id="${id}" ${o.in?`data-in="${o.in}"`:''} ${o.ch?`data-ch="${o.ch}"`:''}>${opts.map(x=>{const[v,l]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${v==val?'selected':''}>${esc(l)}</option>`}).join('')}</select></div>`;
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
const switchEl=(on,act,a)=>`<button class="sw ${on?'on':''}" role="switch" aria-checked="${!!on}" data-act="${act}" data-a="${a||''}"></button>`;
