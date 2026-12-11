/* venue-based collections + trade shops (shared by phone DC pages and laptop SPA) */
(function(root){const LC=root.LC;
const XC=[['x1','Bloom Brew','cafe','RARE'],['x2','Sweet Sip','cafe','COMMON'],['x3','Barista Pick','cafe','EPIC'],['x4','Quiet Corner','library','COMMON'],['x5','Page Turner','library','RARE'],['x6','Night Stacks','library','EPIC'],['x16','Shelf Hero','library','COMMON'],['x7','Gold Standard','jewel','EPIC'],['x8','Fry Master','diner','COMMON'],['x9','Late Plate','diner','EPIC'],['x10','Sourdough Star','bakery','RARE'],['x11','Crumb Collector','bakery','COMMON'],['x12','Sunset Sipper','lounge','RARE'],['x13','Velvet Rope','lounge','EPIC'],['x14','Spice Trail','market','RARE'],['x15','Lantern Walk','market','COMMON']];
const CD={};LC.CARDS.forEach(c=>CD[c.id]=c);XC.forEach(x=>CD[x[0]]={id:x[0],n:x[1],t:x[2],r:x[3],o:'',d:'',how:''});
const SETS={v1:['c13','c6','c5'],v10:['x2','x1','x3'],v2:['x4','c7','c3'],v4:['x16','x5','x6'],v7:['c14','c8','c4'],v8:['c9','c2','x7'],v3:['x8','c11','x9'],v9:['c12','x10','x11'],v5:['x12','c1','x13'],v6:['x15','x14','c10']};
const RW={cafe:'Free Latte',library:'Free Study Room Hour',salon:'Free Blow-dry',jewel:'10% Off Voucher',diner:'Free Fries',bakery:'Free Pastry',lounge:'Free Mocktail',market:'Stall Voucher'};
const OWN={v1:{c6:2,c13:1},v2:{x4:1,c7:3,c3:1},v7:{c14:1,c8:1,c4:2},v8:{c9:1},v3:{c11:1},v9:{c12:2},v10:{x2:1},v4:{},v5:{c1:1},v6:{}};
const OWR={v1:1,v7:1,v2:1};
const PL=[['yousef','@yousef.j'],['basma','@basma.k'],['layla','@layla.h']];
const BN={cafe:['Coffee Collector','Bean Hunter'],library:['Library Collector','Shelf Explorer'],salon:['Salon Collector','Style Seeker'],jewel:['Jewel Collector','Gem Hunter'],diner:['Diner Collector','Late Plate Club'],bakery:['Bakery Collector','Crust Hunter'],lounge:['Lounge Collector','Night Insider'],market:['Market Collector','Bazaar Hunter']};
const RK={COMMON:0,RARE:1,SPECIAL:1,EPIC:2,LEGENDARY:3};
const venue=id=>LC.VEN.find(v=>v.id===id)||LC.VEN[0];
const card=id=>CD[id];
function data(id){const v=venue(id),ids=SETS[v.id],cards=ids.map(card),own=OWN[v.id]||{},rw={id:'r-'+v.id,n:RW[v.t],t:v.t,reward:1},rwOwn=OWR[v.id]||0;
 const cnt=ids.filter(i=>own[i]).length,top=cards.slice().sort((a,b)=>RK[b.r]-RK[a.r]).slice(0,2);
 const mk=(n,need,d,ic)=>{const have=need.filter(c=>own[c.id]),miss=need.filter(c=>!own[c.id]);return{n,need,have:have.length,total:need.length,miss,done:!miss.length,d,ic,r:miss.length?'LOCKED':(need.length>2?'EPIC':'RARE')}};
 const badges=[mk(BN[v.t][0],cards,'Collect every '+v.n+' card','badge'),mk(BN[v.t][1],top,'Collect the two rarest cards','star')];
 const items=cards.map(c=>({c,n:own[c.id]||0,k:'card'})).concat([{c:rw,n:rwOwn,k:'reward'}]);
 const offers=[{p:PL[0],give:items[1].c,want:items[0].c},{p:PL[1],give:items[2].c,want:rw},{p:PL[2],give:rw,want:items[1].c}];
 return{v,cards,rw,own,cnt,badges,items,offers,mine:items.filter(i=>i.n>0)}}
const thumb=(c,w)=>c.reward?`<div class="tr-rw" style="width:${w}px;height:${Math.round(w*1.4)}px">${LC.themeIcon(c.t,Math.round(w*.62))}<b>${c.n}</b></div>`:`<div style="width:${w}px">${LC.cardSVG(c)}</div>`;
const arrows='<svg class="tr-sw" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>';
LC.tradeData=data;
LC.tradeHub=function(o){const L=o.L;const rows=LC.VEN.map(v=>data(v.id)).sort((a,b)=>b.mine.length-a.mine.length);
 return `<div class="tr"><p class="tr-lead">Each venue has its own trade shop. You can only swap items from the same venue.</p><div class="tr-list">${rows.map(d=>`<a class="tr-v" href="${L('shop',d.v.id)}">${LC.themeIcon(d.v.t,46)}<div class="h-t"><b>${d.v.n}</b><small>${d.v.k} · ${d.offers.length} open offers · you own ${d.mine.length} of ${d.items.length}</small></div><span class="tr-go">Trade shop ›</span></a>`).join('')}</div><div class="h-sh"><h3>My offers</h3></div><div class="tr-list">${[['Early Bird ↔ Regular','@basma.k','Corniche Perks Café','Pending','basma'],['Glow Up ↔ Fresh Cut','@layla.h','Glow Beauty Salon','Accepted','layla']].map(m=>`<div class="tr-v">${LC.avatar(m[4],40)}<div class="h-t"><b>${m[0]}</b><small>${m[1]} · ${m[2]}</small></div><span class="tr-pill ${m[3]}">${m[3]}</span></div>`).join('')}</div></div>`};
LC.shop=function(o){const d=data(o.id),L=o.L,v=d.v;
 return `<div class="tr"><div class="tr-hd">${LC.themeIcon(v.t,52)}<div><b>${v.n}</b><small>Trade shop</small></div></div><div class="tr-note">Only ${v.n} cards and rewards can be traded here.</div>
<div class="h-sh"><h3>Offers from players</h3></div><div class="tr-offers">${d.offers.map(f=>`<div class="tr-of"><div class="tr-ow">${LC.avatar(f.p[0],30)}<span>${f.p[1]}</span></div><div class="tr-sw2"><div class="tr-it">${thumb(f.give,74)}<small>You get<br><b>${f.give.n}</b></small></div>${arrows}<div class="tr-it">${thumb(f.want,74)}<small>You give<br><b>${f.want.n}</b></small></div></div><a class="tr-btn" href="${L('propose',v.id)}">Make a trade</a></div>`).join('')}</div>
<div class="h-sh"><h3>Your items here</h3><a href="${L('venue',v.id)}">Collection →</a></div>${d.mine.length?`<div class="tr-mine">${d.mine.map(i=>`<div class="tr-it">${thumb(i.c,74)}<small><b>${i.c.n}</b><br>×${i.n}</small></div>`).join('')}</div>`:`<div class="tr-empty">You don't have any ${v.n} items yet. Check in here to collect cards.</div>`}
<a class="tr-btn p" href="${L('propose',v.id)}">Propose a trade</a></div>`};
LC.propose=function(o){const d=data(o.id),L=o.L,v=d.v,pick=(items,name,pre)=>items.map((i,k)=>`<label class="tr-p"><input type="radio" name="${name}${pre}"${k===0?' checked':''}><span>${thumb(i.c,64)}<b>${i.c.n}</b>${i.n?`<small>×${i.n}</small>`:'<small>&nbsp;</small>'}</span></label>`).join('');
 const gets=d.items.filter(i=>true);
 return `<div class="tr"><div class="tr-note">Trading at <b>${v.n}</b>. Only items from this venue.</div><div class="h-sh"><h3>You give</h3></div>${d.mine.length?`<div class="tr-pick">${pick(d.mine,'give',v.id)}</div>`:`<div class="tr-empty">You don't own any ${v.n} items yet, so there is nothing to give. Check in here to collect cards.</div>`}<div class="h-sh"><h3>You get</h3></div><div class="tr-pick">${pick(gets,'get',v.id)}</div>${o.send(d.mine.length>0)}<div class="tr-ok"><b>Proposal sent</b><small>We'll tell you when the other player replies.</small><a class="tr-btn" href="${L('shop',v.id)}">Back to trade shop</a></div></div>`};
LC.collection=function(o){const d=data(o.id),L=o.L,v=d.v;
 return `<section class="tr-col"><div class="h-sh"><h3>Cards</h3><small>${d.cnt} of ${d.cards.length} collected</small></div><div class="tr-cg">${d.items.slice(0,3).map(i=>`<div class="tr-ci${i.n?'':' miss'}">${thumb(i.c,92)}<b>${i.c.n}</b><small>${i.n?'Owned ×'+i.n:'Not collected'}</small></div>`).join('')}</div>
<div class="h-sh"><h3>Rewards</h3></div><div class="tr-ci tr-rwr${d.items[3].n?'':' miss'}">${LC.themeIcon(v.t,40)}<div><b>${d.rw.n}</b><small>${d.items[3].n?'You own '+d.items[3].n:'Not collected'}</small></div></div>
<div class="h-sh"><h3>Badges</h3></div>${d.badges.map(b=>`<div class="tr-b">${LC.medal([b.n,b.r,b.d,'',b.done?b.ic:'lock'],48)}<div class="tr-bt"><b>${b.n}</b><small>${b.d}</small><div class="bar"><i style="width:${Math.round(b.have/b.total*100)}%"></i></div><small class="tr-pr">${b.done?'Earned · all '+b.total+' collected':b.have+' of '+b.total+' collected · '+b.miss.length+' left: '+b.miss.map(c=>c.n).join(', ')}</small></div></div>`).join('')}
<a class="tr-btn p" href="${L('shop',v.id)}">Open trade shop</a></section>`};
})(typeof window!=='undefined'?window:{LC:require('./lc.js').LC});
