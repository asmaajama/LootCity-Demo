/* LootCity shared visuals: themed cards, avatars, Home markup. Works in browser and node. */
(function(root){
let U=0;
const TH={
 cafe:{n:'Café',c1:'#8A5230',c2:'#2A1710',ac:'#F3C98B'},
 library:{n:'Library',c1:'#2C6B57',c2:'#0C2A21',ac:'#E8D9A8'},
 salon:{n:'Salon',c1:'#D9729B',c2:'#5E1A3C',ac:'#FFD6E6'},
 jewel:{n:'Jewellery',c1:'#2740A8',c2:'#080D2B',ac:'#9FD8FF'},
 diner:{n:'Diner',c1:'#D64B3A',c2:'#5E1210',ac:'#FFE3A3'},
 lounge:{n:'Lounge',c1:'#17717F',c2:'#06202A',ac:'#BDEFF5'},
 market:{n:'Market',c1:'#E08A1E',c2:'#6B2F04',ac:'#FFE0A3'},
 bakery:{n:'Bakery',c1:'#D9A15E',c2:'#6B3A17',ac:'#FFF0D2'}
};
const spark=(x,y,s,c)=>`<path d="M${x} ${y-s}Q${x+s*.18} ${y-s*.18} ${x+s} ${y}Q${x+s*.18} ${y+s*.18} ${x} ${y+s}Q${x-s*.18} ${y+s*.18} ${x-s} ${y}Q${x-s*.18} ${y-s*.18} ${x} ${y-s}z" fill="${c||'#fff'}"/>`;
const M={
cafe:()=>`<g opacity=".28" fill="#F3C98B">${[[44,70,-30],[158,150,40],[152,64,20],[46,158,-50],[100,178,10]].map(b=>`<g transform="translate(${b[0]} ${b[1]}) rotate(${b[2]})"><ellipse rx="10" ry="7"/><path d="M-9 0Q0-4 9 0" stroke="#2A1710" stroke-width="1.6" fill="none"/></g>`).join('')}</g><path d="M86 84c-8-8 8-12 0-22M104 84c-8-8 8-12 0-22M122 84c-8-8 8-12 0-22" stroke="#fff" stroke-opacity=".85" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M130 108h8a12 12 0 010 24h-10" fill="none" stroke="#FFF4E3" stroke-width="7" stroke-linecap="round"/><path d="M70 98h60v24a30 30 0 01-30 30 30 30 0 01-30-30z" fill="#FFF4E3"/><ellipse cx="100" cy="98" rx="30" ry="7" fill="#5A3217"/><ellipse cx="100" cy="158" rx="50" ry="8" fill="#F3C98B"/>${spark(60,72,6)}${spark(150,100,5)}`,
library:()=>`<path d="M50 178V98a50 50 0 01100 0v80z" fill="#000" opacity=".22"/>${spark(80,70,5,'#E8D9A8')}${spark(122,86,4,'#E8D9A8')}${spark(100,56,6,'#fff')}<g transform="rotate(12 150 150)"><rect x="142" y="96" width="17" height="56" rx="3" fill="#27AE60"/><rect x="146" y="104" width="9" height="3" fill="#fff" opacity=".6"/></g><rect x="56" y="152" width="86" height="19" rx="3" fill="#C0392B"/><rect x="62" y="133" width="74" height="19" rx="3" fill="#2E86AB"/><rect x="52" y="114" width="82" height="19" rx="3" fill="#E1B12C"/><g fill="#fff" opacity=".55"><rect x="64" y="158" width="50" height="3"/><rect x="70" y="139" width="40" height="3"/><rect x="60" y="120" width="48" height="3"/></g><path d="M118 114v-12l7 5 7-5v12z" fill="#E74C3C"/>`,
salon:()=>`<circle cx="76" cy="104" r="31" fill="#FFE4EF" stroke="#F5C451" stroke-width="7"/><rect x="71" y="134" width="10" height="38" rx="5" fill="#F5C451"/><path d="M58 96a19 19 0 0114-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><g fill="none" stroke-linecap="round"><line x1="116" y1="152" x2="152" y2="80" stroke="#fff" stroke-width="7"/><line x1="152" y1="152" x2="116" y2="80" stroke="#FFD6E6" stroke-width="7"/><circle cx="114" cy="160" r="10" stroke="#F5C451" stroke-width="5"/><circle cx="154" cy="160" r="10" stroke="#F5C451" stroke-width="5"/></g><circle cx="134" cy="116" r="4" fill="#F5C451"/>${spark(110,64,7)}${spark(166,106,5,'#FFD6E6')}${spark(46,156,5,'#FFD6E6')}`,
jewel:()=>`${spark(54,70,7,'#fff')}${spark(150,66,5,'#9FD8FF')}${spark(162,128,6,'#fff')}${spark(46,138,4,'#9FD8FF')}<ellipse cx="100" cy="150" rx="32" ry="26" fill="none" stroke="#F5C34B" stroke-width="9"/><ellipse cx="100" cy="150" rx="32" ry="26" fill="none" stroke="#FFF0A8" stroke-width="2.5" opacity=".7"/><path d="M72 106h56l-14-22H86z" fill="#CFEFFF"/><path d="M72 106h56l-28 40z" fill="#7CC4F5"/><path d="M86 84l-14 22 28 40M114 84l14 22-28 40M86 84l14 22 14-22M72 106h56" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" opacity=".9"/><path d="M92 90l-6 12" stroke="#fff" stroke-width="3" opacity=".9"/>`,
diner:()=>`<ellipse cx="100" cy="164" rx="52" ry="8" fill="#000" opacity=".25"/><path d="M52 112a48 40 0 0196 0z" fill="#E8A33D"/><g fill="#fff" opacity=".85"><ellipse cx="78" cy="96" rx="4" ry="2"/><ellipse cx="100" cy="88" rx="4" ry="2"/><ellipse cx="122" cy="98" rx="4" ry="2"/></g><path d="M50 114c8 10 16-4 26 6s18-6 26 6 18-8 26 4 16-4 22-6v-8H50z" fill="#6BBF59"/><rect x="52" y="124" width="96" height="13" rx="6" fill="#5A2D1B"/><path d="M50 136h100l-8 8H58z" fill="#F7D154"/><path d="M52 146h96v6a12 12 0 01-12 12H64a12 12 0 01-12-12z" fill="#E8A33D"/>${spark(160,76,6)}${spark(44,84,5,'#FFE3A3')}`,
lounge:()=>`<path d="M150 62a28 28 0 1011 44 22 22 0 01-11-44z" fill="#FFF0B8"/>${spark(60,70,6)}${spark(76,100,4,'#BDEFF5')}${spark(160,140,5)}<path d="M64 100h72l-36 42z" fill="#BDEFF5" opacity=".95"/><path d="M64 100h72" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M100 142v24M80 168h40" stroke="#BDEFF5" stroke-width="6" stroke-linecap="round"/><path d="M78 116h44l-22 26z" fill="#F5A2B8" opacity=".9"/><circle cx="116" cy="92" r="6" fill="#6BBF59"/><path d="M122 84l10-14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
market:()=>`${spark(54,74,5,'#FFE0A3')}${spark(152,70,6)}${spark(160,148,4,'#FFE0A3')}<path d="M100 54v14" stroke="#FFE0A3" stroke-width="4" stroke-linecap="round"/><path d="M82 70h36l6 8H76z" fill="#B8742B"/><path d="M74 78h52l8 54c0 10-14 18-34 18s-34-8-34-18z" fill="#FFC857"/><path d="M92 78c-8 20-8 52 0 72M108 78c8 20 8 52 0 72M74 104h52" fill="none" stroke="#B8742B" stroke-width="3"/><rect x="78" y="148" width="44" height="8" rx="3" fill="#B8742B"/><path d="M100 156v14M94 170h12" stroke="#FFE0A3" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="110" r="18" fill="#fff" opacity=".28"/>`,
bakery:()=>`<g stroke="#FFF0D2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"><path d="M48 84v70M48 96l-8-6M48 96l8-6M48 112l-8-6M48 112l8-6M48 128l-8-6M48 128l8-6"/><path d="M152 84v70M152 96l-8-6M152 96l8-6M152 112l-8-6M152 112l8-6"/></g><path d="M86 74c-8-8 8-12 0-20M106 74c-8-8 8-12 0-20" stroke="#fff" stroke-opacity=".8" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="164" rx="52" ry="7" fill="#000" opacity=".2"/><path d="M56 150c-6-30 8-60 44-60s50 30 44 60z" fill="#E09A45"/><path d="M80 98c4 14 4 34 0 50M100 94c4 16 4 38 0 56M120 98c4 14 4 34 0 50" stroke="#F8D79E" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M60 130c10-30 30-40 40-40" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/>`
};
const RAR={
 COMMON:{g:['#B6BEC6','#59626A'],s:1,l:'COMMON'},
 RARE:{g:['#A8DBFF','#2563EB'],s:2,l:'RARE'},
 SPECIAL:{g:['#A8F2D2','#059669'],s:3,l:'SPECIAL'},
 EPIC:{g:['#F2C6FF','#9333EA'],s:4,l:'EPIC'},
 LEGENDARY:{g:['#FFF1A8','#F59E0B','#B45309'],s:5,l:'LEGENDARY'},
 LOCKED:{g:['#4A5057','#2A2E32'],s:0,l:'LOCKED'}
};
const CARDS=[
 {id:'c1',n:'Night Owl',t:'lounge',r:'LEGENDARY',o:'x1',own:'6%',how:'Check in between 9 PM and 2 AM at 5 different lounges.',d:'The rarest card in the Explorer set. Fewer than 1 in 15 players own it.'},
 {id:'c2',n:'Brilliant Cut',t:'jewel',r:'LEGENDARY',o:'x1',own:'4%',how:'Check in at 3 partner jewellers in one month.',d:'A flawless find for players with an eye for detail.'},
 {id:'c3',n:'Grand Archivist',t:'library',r:'EPIC',o:'x1',own:'9%',how:'Check in at 10 different libraries.',d:'Awarded to the city\'s most dedicated readers.'},
 {id:'c4',n:'Style Icon',t:'salon',r:'EPIC',o:'x2',own:'11%',how:'Visit 5 salons and leave 2 reviews.',d:'For players who always look the part.'},
 {id:'c5',n:'Latte Legend',t:'cafe',r:'EPIC',o:'x1',own:'12%',how:'Check in at 15 cafés.',d:'You know every barista by name.'},
 {id:'c6',n:'Early Bird',t:'cafe',r:'RARE',o:'x1',own:'22%',how:'Check in before 8 AM three times.',d:'The easiest card to pick up at Corniche Perks Café.'},
 {id:'c7',n:'Bookworm',t:'library',r:'RARE',o:'x3',own:'27%',how:'Check in at the same library 5 times.',d:'A quiet corner is all you need.'},
 {id:'c8',n:'Glow Up',t:'salon',r:'RARE',o:'x1',own:'25%',how:'Check in at a salon on a weekend.',d:'Fresh look, fresh loot.'},
 {id:'c9',n:'Silver Charm',t:'jewel',r:'RARE',o:'x1',own:'20%',how:'Check in at a jeweller.',d:'A little sparkle for your collection.'},
 {id:'c10',n:'Bazaar Hunter',t:'market',r:'SPECIAL',o:'x3',own:'30%',how:'Check in at 4 market venues in one weekend.',d:'Seasonal special for market explorers.'},
 {id:'c11',n:'Midnight Diner',t:'diner',r:'RARE',o:'x1',own:'18%',how:'Check in at a diner after 10 PM.',d:'Late-night burgers are loot too.'},
 {id:'c12',n:'Golden Crust',t:'bakery',r:'COMMON',o:'x2',own:'58%',how:'Check in at a bakery.',d:'Everyone starts with a fresh loaf.'},
 {id:'c13',n:'Regular',t:'cafe',r:'COMMON',o:'x1',own:'64%',how:'Check in at the same venue 10 times.',d:'Everyone starts here.'},
 {id:'c14',n:'Fresh Cut',t:'salon',r:'COMMON',o:'x1',own:'60%',how:'Check in at a salon.',d:'A clean start.'},
 {id:'c15',n:'Marathoner',t:'market',r:'LOCKED',o:'',how:'Check in at 10 different venues in one week.',d:'Unlocks at Level 15.'},
 {id:'c16',n:'Community Pillar',t:'lounge',r:'LOCKED',o:'',how:'Reach #1 on the weekly leaderboard.',d:'Unlocks at Level 18.'}
];
function cardSVG(c,o){o=o||{};const id='k'+(U++),t=TH[c.t]||TH.cafe,R=RAR[c.r]||RAR.COMMON,lk=c.r==='LOCKED',lg=c.r==='LEGENDARY';
 const fr=R.g.map((x,i)=>`<stop offset="${R.g.length==1?0:i/(R.g.length-1)}" stop-color="${x}"/>`).join('');
 const stars=[...Array(5)].map((_,i)=>`<path transform="translate(${60+i*16} 247) scale(.55)" d="M12 2l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 16.5 6.1 19.8l1.3-6.5L2.5 8.8 9.1 8z" fill="${i<R.s?'#FFD54A':'rgba(255,255,255,.22)'}"/>`).join('');
 return `<svg class="lcard${lg?' lg':''}" viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.n} card"${lk?' style="filter:grayscale(1) brightness(.8)"':''}><defs><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1">${fr}</linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient><radialGradient id="${id}r" cx=".5" cy=".38" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".32"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="${id}c"><rect x="16" y="38" width="168" height="152" rx="12"/></clipPath></defs>
<rect x="1.5" y="1.5" width="197" height="277" rx="20" fill="url(#${id}f)"/><rect x="7" y="7" width="186" height="266" rx="15" fill="url(#${id}b)"/>
<rect x="16" y="38" width="168" height="152" rx="12" fill="rgba(0,0,0,.28)"/><g clip-path="url(#${id}c)"><circle cx="100" cy="110" r="84" fill="url(#${id}r)"/>${M[c.t]?M[c.t]():''}</g><rect x="16" y="38" width="168" height="152" rx="12" fill="none" stroke="${t.ac}" stroke-opacity=".55" stroke-width="1.5"/>
<rect x="16" y="14" width="${t.n.length*7.4+22}" height="18" rx="9" fill="rgba(0,0,0,.4)"/><text x="${16+11}" y="26.5" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" letter-spacing=".9" fill="${t.ac}">${t.n.toUpperCase()}</text>
<rect x="16" y="198" width="168" height="66" rx="12" fill="rgba(0,0,0,.42)"/><text x="100" y="223" text-anchor="middle" font-family="Space Grotesk,Inter,sans-serif" font-size="16" font-weight="700" fill="#fff">${c.n}</text><text x="100" y="240" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.6" fill="${t.ac}">${lk?'LOCKED':R.l}</text>${stars}
${lk?'<g transform="translate(100 114)"><circle r="26" fill="rgba(0,0,0,.55)"/><rect x="-10" y="-4" width="20" height="16" rx="3" fill="#fff"/><path d="M-6-4v-5a6 6 0 0112 0v5" fill="none" stroke="#fff" stroke-width="3.5"/></g>':''}
<rect x="7" y="7" width="186" height="266" rx="15" fill="url(#${id}s)" class="sh"/>${lg?`<g>${spark(176,24,8,'#fff')}${spark(26,254,6,'#FFF1A8')}</g>`:''}</svg>`;
}
function themeIcon(tk,s){const t=TH[tk]||TH.cafe,id='i'+(U++);return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#${id})"/><svg x="8" y="8" width="84" height="84" viewBox="40 52 120 120">${M[tk]()}</svg></svg>`}
/* avatars */
const AV={
 nafisa:{bg:'#2BB5A0',skin:'#E9B98F',hair:'#2A1B14',style:'hijab',top:'#14343A',scarf:'#F4F1EA'},
 basma:{bg:'#F2A65A',skin:'#D9A06E',hair:'#1E1410',style:'hijab',top:'#7A2E45',scarf:'#C7516E'},
 yousef:{bg:'#5B9DFF',skin:'#C98F5E',hair:'#1C1410',style:'short',top:'#23314F',beard:1},
 mohammed:{bg:'#E9B44C',skin:'#B97A4B',hair:'#150E0A',style:'cap',top:'#2D6A4F',beard:1,cap:'#F2F2F2'},
 zaid:{bg:'#7ED6B0',skin:'#8A5A3B',hair:'#120B08',style:'curly',top:'#E4572E'},
 firas:{bg:'#F27A8C',skin:'#E0AC82',hair:'#3A2619',style:'short',top:'#1F6F8B'},
 layla:{bg:'#9AD1F5',skin:'#F0C5A0',hair:'#6B3A1E',style:'bun',top:'#F2C14E'},
 sara:{bg:'#C9B6F2',skin:'#D6A67D',hair:'#1E1410',style:'long',top:'#2F7D6D'},
 walae:{bg:'#FFB38A',skin:'#E7B48C',hair:'#2B1A10',style:'long',top:'#3D5A80'},
 omar:{bg:'#88D0C0',skin:'#C48A5E',hair:'#1B120D',style:'short',top:'#B5383E',beard:1}
};
const AVK=Object.keys(AV);
function avatar(key,s,ring){const a=AV[String(key).toLowerCase().split(/[ .@]+/).filter(Boolean)[0]]||AV.omar,id='a'+(U++);s=s||40;
 const face=`<ellipse cx="50" cy="46" rx="17" ry="19" fill="${a.skin}"/><circle cx="43.5" cy="46" r="2" fill="#2A1B14"/><circle cx="56.5" cy="46" r="2" fill="#2A1B14"/><path d="M44 55q6 5 12 0" stroke="#7A3B2A" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="38" cy="52" r="3" fill="#F28B82" opacity=".35"/><circle cx="62" cy="52" r="3" fill="#F28B82" opacity=".35"/>`;
 let back='',front='';
 if(a.style==='hijab'){back=`<path d="M22 100c0-26 8-40 28-40s28 14 28 40z" fill="${a.scarf||a.top}"/><path d="M28 48a22 26 0 0144 0v14a22 26 0 01-44 0z" fill="${a.scarf||a.top}"/>`;front=`<path d="M33 44a17 20 0 0134 0c-8-3-14-9-17-14-3 5-9 11-17 14z" fill="${a.scarf||a.top}"/><path d="M31 50a19 21 0 003 12c-3-10-1-22 4-30-6 4-7 12-7 18z" fill="${a.scarf||a.top}"/>`}
 if(a.style==='short')front=`<path d="M32 44c-2-16 8-24 18-24s20 8 18 24c-4-6-8-9-18-9s-14 3-18 9z" fill="${a.hair}"/>`;
 if(a.style==='cap')front=`<path d="M31 42c-1-14 8-22 19-22s20 8 19 22z" fill="${a.cap||'#eee'}"/><rect x="29" y="40" width="42" height="5" rx="2.5" fill="${a.cap||'#eee'}"/><path d="M33 45c1-3 3-4 5-4" stroke="${a.hair}" stroke-width="2" fill="none"/>`;
 if(a.style==='curly')front=[[34,34],[42,26],[52,24],[61,28],[67,38],[31,42],[69,44]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${a.hair}"/>`).join('');
 if(a.style==='bun'){back=`<circle cx="50" cy="20" r="9" fill="${a.hair}"/>`;front=`<path d="M32 46c-2-18 8-26 18-26s20 8 18 26c-3-8-8-12-18-12s-15 4-18 12z" fill="${a.hair}"/>`}
 if(a.style==='long'){back=`<path d="M30 48c-2-22 8-32 20-32s22 10 20 32l2 30H28z" fill="${a.hair}"/>`;front=`<path d="M32 46c-1-14 8-22 18-22s19 8 18 22c-4-7-9-10-18-10s-14 3-18 10z" fill="${a.hair}"/>`}
 const beard=a.beard?`<path d="M34 52c0 14 7 20 16 20s16-6 16-20c-3 6-8 8-16 8s-13-2-16-8z" fill="${a.hair}" opacity=".92"/><path d="M44 60q6 4 12 0" stroke="#7A3B2A" stroke-width="1.8" fill="none" stroke-linecap="round"/>`:'';
 return `<svg class="avt" width="${s}" height="${s}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${key} avatar"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="100" fill="${a.bg}"/><circle cx="50" cy="50" r="46" fill="#fff" opacity=".12"/>${back}<path d="M18 100c2-20 14-27 32-27s30 7 32 27z" fill="${a.top}"/><rect x="43" y="62" width="14" height="14" fill="${a.skin}"/>${face}${beard}${front}</g>${ring?`<circle cx="50" cy="50" r="48" fill="none" stroke="${ring}" stroke-width="4"/>`:''}</svg>`;
}
root.LC={TH,M,RAR,CARDS,cardSVG,themeIcon,avatar,AVK,spark};
})(typeof window!=='undefined'?window:module.exports);
