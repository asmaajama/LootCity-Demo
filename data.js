const IMG=n=>''+n+'.jpg';
const PLANS={
 starter:{id:'starter',name:'Starter',price:99,cards:10,badges:2,events:false,retention:false,adv:false,custom:false,insights:false,ai:5,
  feats:['Up to 10 collectible cards','Up to 2 achievement badges','Dashboard & basic analytics','Business profile & storefront','Community reviews & replies'],
  no:['Events & campaigns','Retention analytics','Advanced campaigns, boosts & challenges','Storefront colours & layout','AI insights']},
 growth:{id:'growth',name:'Growth',price:199,cards:20,badges:4,events:true,retention:true,adv:false,custom:false,insights:false,ai:25,
  feats:['Up to 20 collectible cards','Up to 4 achievement badges','Events & campaigns','Retention analytics','Customer insights'],
  no:['Advanced campaigns, boosts & challenges','Storefront colours & layout','AI insights']},
 premium:{id:'premium',name:'Premium',price:299,cards:Infinity,badges:Infinity,events:true,retention:true,adv:true,custom:true,insights:true,ai:Infinity,
  feats:['Unlimited cards & badges','Advanced campaigns, boosts & challenges','Full storefront customisation','AI insights & unlimited LootCity AI','Priority support'],no:[]}
};
const RARITY={common:{n:'Common',c:'#C9C6DD'},rare:{n:'Rare',c:'#5AA9FF'},epic:{n:'Epic',c:'#B57BFF'},legendary:{n:'Legendary',c:'#FFC83D'}};
const ARTS=['coffee','latte','icedlatte','donut','cake','bread','cupcake','burger','beans','art1','art2','art3','art4','tools','drink','g1','g2','g3'];
const TEMPLATES=[
 {id:'t1',name:'Daily Regular',type:'regular',rarity:'common',xp:10,img:'coffee',rule:'Check in once a day'},
 {id:'t2',name:'Seasonal Special',type:'seasonal',rarity:'rare',xp:30,img:'art1',rule:'Check in 3 times this week'},
 {id:'t3',name:'Limited Edition',type:'limited',rarity:'legendary',xp:80,img:'art2',rule:'Be one of the first 100 visitors'},
 {id:'t4',name:'Event Pop-up',type:'event',rarity:'epic',xp:50,img:'cake',rule:'Check in during the event'},
 {id:'t5',name:'VIP Club',type:'vip',rarity:'epic',xp:120,img:'tools',rule:'Reach 20 total check-ins'}
];
const BADGE_ICONS={star:'M12 2l3 6.5 7 .9-5.1 4.8 1.3 7-6.2-3.5-6.2 3.5 1.3-7L2 9.4l7-.9z',flame:'M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 2 4-5z',moon:'M20 14.5A8.5 8.5 0 119.5 4a7 7 0 1010.5 10.5z',crown:'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',cup:'M5 3h14v5a7 7 0 01-14 0zM9 21h6M12 15v6',heart:'M12 21s-8-5.5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.5-8 11-8 11z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',pin:'M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z'};
const COND={checkins:'Total check-ins',streak:'Consecutive-day streak',night:'Check-ins after 9 PM',morning:'Check-ins before 9 AM',cards:'Cards collected',event:'Event attendances',review:'Reviews written'};
const DAYS=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'];
function seed(biz,fresh){
 const now=Date.now();
 const S={v:4,loggedIn:false,plan:'premium',aiUsed:0,
  acct:{owner:'Nafisa Al Hasan',email:'nafisa@cornicheperks.sa',phone:'+966 55 123 4567',pass:'demo1234',twofa:false},
  biz:Object.assign({name:'Corniche Perks Café',type:'Café',desc:'A bright seaside café on the Jeddah Corniche serving specialty coffee, fresh pastries and a quiet corner to study. Check in, collect cards and unlock rewards on every visit.',phone:'+966 12 555 0142',email:'hello@cornicheperks.sa',web:'cornicheperks.sa',city:'Jeddah',district:'Al Shati District',address:'Corniche Road, Al Shati District, Jeddah',cr:'4030-118273',
   hours:{Sat:['07:00','23:00',1],Sun:['07:00','23:00',1],Mon:['07:00','23:00',1],Tue:['07:00','23:00',1],Wed:['07:00','23:00',1],Thu:['07:00','23:00',1],Fri:['14:00','23:00',1]},
   social:{instagram:'@cornicheperks',x:'@cornicheperks',tiktok:'@cornicheperks.sa',snapchat:'cornicheperks',whatsapp:'+966555550142'},
   logo:null,cover:null,gallery:[],pin:[210,70]},biz||{}),
  sf:{published:true,publishedAt:now-86400000*2,theme:'violet',layout:'classic',accent:'#7C3AED',tagline:'Specialty coffee. Real rewards.',cover:'cover1',gallery:['g1','g2','g3','g4'],show:{cards:true,badges:true,events:true,reviews:true,gallery:true},featured:['c2','c3','c5'],dirty:false},
  cards:[
   {id:'c1',name:'Daily Regular',type:'regular',rarity:'common',xp:10,stock:0,claimed:312,img:'coffee',rule:'checkins',ruleVal:1,status:'active',desc:'Your daily dose. Check in once a day to collect.'},
   {id:'c2',name:'Winter Brew',type:'seasonal',rarity:'rare',xp:30,stock:500,claimed:140,img:'art1',rule:'checkins',ruleVal:3,status:'active',desc:'Warm spices, cold mornings. Check in 3 times this week.'},
   {id:'c3',name:'Founders Edition',type:'limited',rarity:'legendary',xp:80,stock:100,claimed:46,img:'art2',rule:'checkins',ruleVal:10,status:'active',desc:'For the first 100 loyal regulars only.'},
   {id:'c4',name:'National Day Pop-up',type:'event',rarity:'epic',xp:50,stock:300,claimed:0,img:'cake',rule:'event',ruleVal:1,status:'scheduled',desc:'Celebrate with us on Dec 15, 4 to 9 PM.'},
   {id:'c5',name:'Regulars Club',type:'vip',rarity:'epic',xp:120,stock:20,claimed:12,img:'tools',rule:'checkins',ruleVal:20,status:'active',desc:'VIP access for our most loyal customers.'},
   {id:'c6',name:'Summer Iced Latte',type:'seasonal',rarity:'rare',xp:30,stock:500,claimed:500,img:'icedlatte',rule:'checkins',ruleVal:2,status:'ended',desc:'Sold out. Thanks for a great summer.'}],
  badges:[
   {id:'b1',name:'Grand Opening',rarity:'rare',icon:'star',img:null,cond:'event',val:1,earned:188,status:'paused',desc:'Visited during Grand Opening Week.'},
   {id:'b2',name:'Corniche Regular',rarity:'epic',icon:'crown',img:null,cond:'checkins',val:10,earned:94,status:'active',desc:'Checked in 10 times.'},
   {id:'b3',name:'Night Owl',rarity:'common',icon:'moon',img:null,cond:'night',val:5,earned:61,status:'active',desc:'Five check-ins after 9 PM.'}],
  camps:[
   {id:'e1',kind:'event',name:'Tuesday Slow-Hour Boost',status:'active',desc:'Off-peak event: bonus rewards for working here on slow afternoons.',start:'Tue 10:00 AM',end:'12:00 PM',repeat:'Weekly',reach:1840,joined:412,img:'g1'},
   {id:'e2',kind:'event',name:'National Day Pop-up',status:'scheduled',desc:'Timed event with an exclusive collectible card.',start:'Dec 15, 4:00 PM',end:'9:00 PM',repeat:'Once',reach:0,joined:0,img:'cake'},
   {id:'e3',kind:'event',name:'Grand Opening Week',status:'completed',desc:'Our launch week.',start:'Sep 27',end:'Oct 3',repeat:'Once',reach:5200,joined:1260,img:'cover2'},
   {id:'p1',kind:'promo',name:'10% off specialty drinks',status:'active',desc:'Redeem with a scan from our staff at the counter.',start:'Always on',end:'',repeat:'',reach:900,joined:86,img:'latte',cap:100,used:38,card:'c1'},
   {id:'p2',kind:'promo',name:'Free pastry after 5 check-ins',status:'active',desc:'A loyalty treat for returning regulars.',start:'Always on',end:'',repeat:'',reach:640,joined:34,img:'bread',cap:40,used:40},
   {id:'p3',kind:'promo',name:'Happy hour XP boost',status:'active',desc:'Double XP between 3 and 5 PM.',start:'Daily 3:00 PM',end:'5:00 PM',repeat:'Daily',reach:1450,joined:211,img:'icedlatte',cap:250,used:112},
   {id:'p4',kind:'promo',name:'Grand opening badge reward',status:'paused',desc:'Badge reward from launch week.',start:'Paused',end:'',repeat:'',reach:300,joined:188,img:'donut'},
   {id:'x1',kind:'challenge',name:'Jeddah Weekend Hop',status:'active',desc:'City-wide challenge across 8 venues with a leaderboard prize pool.',start:'Every weekend',end:'',repeat:'',reach:3900,joined:204,img:'cover3',joinedByUs:true,partners:'8 venues'},
   {id:'x2',kind:'challenge',name:'Corniche Crawl',status:'scheduled',desc:'Visit Corniche Perks, Tahlia Street Diner and Effat Central Library for a bonus card.',start:'Not joined',end:'',repeat:'',reach:0,joined:0,img:'g3',joinedByUs:false,partners:'3 venues'}],
  boosts:[
   {id:'xp',name:'XP boost',price:45,desc:'Double XP on every check-in.',on:false},
   {id:'drop',name:'Card drop boost',price:60,desc:'Higher chance of rare card drops.',on:true},
   {id:'disc',name:'Discovery boost',price:35,desc:'Featured higher in nearby search and the map.',on:false},
   {id:'coll',name:'Collection boost',price:40,desc:'Extra progress toward set completion.',on:false},
   {id:'off',name:'Off-peak boost',price:30,desc:'Extra rewards during your slow hours.',on:false}],
  reviews:[
   {id:'r1',user:'@layla.d',stars:5,text:'Great spot to study. Quiet corner seating and the oat milk latte is excellent.',reply:'Thank you for the kind words. See you again soon!',date:'2 days ago'},
   {id:'r2',user:'@yousef.j',stars:3,text:'Good coffee but wifi dropped twice during my last visit. Worth a look.',reply:"Thanks for flagging. We've upgraded our router, let us know if it happens again!",date:'5 days ago'},
   {id:'r3',user:'@basma.k',stars:5,text:'The Tuesday slow-hour boost is great. Got a bonus card for working here in the afternoon.',reply:'So glad it is working for you. See you next Tuesday!',date:'1 week ago'},
   {id:'r4',user:'@zaid.a',stars:4,text:'Lovely view of the Corniche and the pastries are fresh. Gets busy around 6 PM.',reply:'',date:'1 week ago'},
   {id:'r5',user:'@mohammed.r',stars:5,text:'Collected the Founders Edition card today. The whole check-in experience is so smooth.',reply:'',date:'2 weeks ago'}],
  ann:[{id:'a1',text:'New Winter Brew card just dropped. Check in this week to grab one before it is gone!',date:'3 days ago',views:1284}],
  notifs:[
   {id:'n1',type:'checkin',text:'@nafisa.m unlocked the Corniche Regular badge at your café.',time:'12 min ago',read:false},
   {id:'n2',type:'redeem',text:'A "10% off specialty drinks" coupon was redeemed by your staff scan.',time:'38 min ago',read:false},
   {id:'n3',type:'review',text:'@zaid.a left a 4-star review. Write a reply.',time:'2 hours ago',read:false},
   {id:'n4',type:'stock',text:'Regulars Club is almost out: 8 of 20 cards left.',time:'Yesterday',read:false},
   {id:'n5',type:'ai',text:'LootCity AI: Tuesday afternoons are quiet. A 2-hour boost could add about 60 visits.',time:'Yesterday',read:true},
   {id:'n6',type:'camp',text:'Happy hour XP boost reached 200 redemptions.',time:'2 days ago',read:true},
   {id:'n7',type:'checkin',text:'Check-ins hit a new weekly record: 342 visits.',time:'3 days ago',read:true},
   {id:'n8',type:'billing',text:'Your Premium plan renews on Jan 2. Invoice ready.',time:'4 days ago',read:true}],
  invoices:[{id:'INV-2041',date:'Dec 2, 2026',amount:299,status:'Paid'},{id:'INV-1987',date:'Nov 2, 2026',amount:299,status:'Paid'},{id:'INV-1930',date:'Oct 2, 2026',amount:199,status:'Paid'}],
  pay:{last4:'4242',brand:'Visa',name:'Nafisa Al Hasan',exp:'08/29'},renews:'Jan 2, 2027',
  prefs:{lang:'English',tz:'Asia/Riyadh (GMT+3)',email:true,push:true,weekly:true,reviews:true,stock:true,ai:true},
  recent:[{u:'@basma.k',t:'Check-in',d:'2 min ago',x:'+10 XP'},{u:'@nafisa.m',t:'Badge unlocked: Corniche Regular',d:'12 min ago',x:'Badge'},{u:'@zaid.a',t:'Check-in',d:'25 min ago',x:'+10 XP'},{u:'@yousef.j',t:'Weekend bonus',d:'1 hour ago',x:'+75 XP'},{u:'@mohammed.r',t:'Check-in',d:'2 hours ago',x:'+10 XP'}],
  coupons:[{code:'LC-4K9P-72',perk:'p1',owner:'@basma.k',presenter:'@basma.k',status:'valid'},{code:'LC-8M2Q-15',perk:'p2',owner:'@zaid.a',presenter:'@zaid.a',status:'valid'},{code:'LC-3T7X-90',perk:'p3',owner:'@yousef.j',presenter:'@yousef.j',status:'used',at:'9:14 AM'},{code:'LC-6B1N-44',perk:'p1',owner:'@mohammed.r',presenter:'@mohammed.r',status:'expired'},{code:'LC-5W8D-31',perk:'p1',owner:'@layla.d',presenter:'@basma.k',status:'valid'},{code:'LC-2H6J-55',perk:'p3',owner:'@nafisa.m',presenter:'@nafisa.m',status:'valid'}],
  redeems:[{t:'11:42 AM',code:'LC-7R3K-21',perk:'10% off specialty drinks',player:'@basma.k'},{t:'10:58 AM',code:'LC-1D4F-09',perk:'Happy hour XP boost',player:'@yousef.j'},{t:'9:14 AM',code:'LC-3T7X-90',perk:'Happy hour XP boost',player:'@yousef.j'},{t:'8:31 AM',code:'LC-9A2B-63',perk:'10% off specialty drinks',player:'@zaid.a'}],
  chat:[]};
 if(fresh){S.plan='starter';S.cards=S.cards.slice(0,2).map(c=>Object.assign({},c,{claimed:0}));S.cards[0].claimed=0;S.badges=[Object.assign({},S.badges[1],{earned:0})];S.camps=[];S.reviews=[];S.ann=[];S.invoices=[];S.notifs=[{id:'n0',type:'ai',text:'Welcome to LootCity! Create your first card and publish your storefront.',time:'Just now',read:false}];S.sf.published=false;S.sf.featured=['c1'];S.recent=[];S.coupons=[];S.redeems=[];S.fresh=true;S.boosts.forEach(b=>b.on=false)}
 return S;
}
const KPI={week:{checkins:342,delta:12,ret:271,neu:71,repeat:61,dwell:38,peak:'5–7 PM',cards:6,events:3,bars:[['Sat',71],['Sun',27],['Mon',38],['Tue',44],['Wed',51],['Thu',49],['Fri',62]]},
 month:{checkins:1406,delta:9,ret:1252,neu:154,repeat:58,dwell:41,peak:'Sat 5–8 PM',cards:6,events:5,bars:[['Wk 1',298],['Wk 2',312],['Wk 3',355],['Wk 4',441]]}};
KPI.week.ret=271;KPI.week.neu=71;KPI.month.ret=1252;KPI.month.neu=154;
KPI.week.bars=[['Mon',38],['Tue',44],['Wed',51],['Thu',49],['Fri',62],['Sat',71],['Sun',27]];
const RET8=[52,58,49,66,71,63,82,100];
const SEG=[
 {id:'new',name:'New customers',n:154,pct:11,col:'#3B82F6',desc:'First check-in in the last 30 days.',avg:'1.4 visits',sug:'Welcome pack: a free Common card on their second visit.'},
 {id:'ret',name:'Returning',n:612,pct:44,col:'#8B5CF6',desc:'2 to 5 visits in the last 30 days.',avg:'3.1 visits',sug:'Free pastry after 5 check-ins keeps them coming back.'},
 {id:'loyal',name:'Loyal',n:286,pct:20,col:'#12A87A',desc:'6 or more visits in the last 30 days.',avg:'8.7 visits',sug:'Invite them to Regulars Club with an exclusive VIP card.'},
 {id:'inact',name:'Inactive',n:354,pct:25,col:'#F59E0B',desc:'No visit in 30 days or more.',avg:'0 visits',sug:'A win-back promotion: 2x XP on their next visit.'}];
const HEAT=(()=>{const hrs=[7,8,9,10,11,12,13,14,15,16,17,18,19,20];const dw={Sat:1.0,Sun:.6,Mon:.55,Tue:.5,Wed:.6,Thu:.7,Fri:.85};const hr=[.2,.35,.4,.35,.4,.5,.45,.5,.6,.75,1,1,.85,.6];return DAYS.map(d=>hrs.map((h,i)=>Math.min(1,Math.max(.05,dw[d]*hr[i]+((d.charCodeAt(1)*h)%7)/60))))})();
