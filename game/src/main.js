// LANTERN ATLAS — loop, input, camera, HUD, atlas map, ?shot= staging.
(function(){'use strict';var A=window.AtlasWorld,R=window.AtlasArt,S=window.AtlasAudio;
var cv=document.getElementById('game'),c=cv.getContext('2d');
var VW=1280,VH=720;cv.width=VW;cv.height=VH;
var q=new URLSearchParams(location.search),shot=q.get('shot')||'';
var s=A.newGame(),keys={},dir=1,walk=0,toast='',toastT=0,showMap=false,showHelp=false,started=!!shot;
var cam={x:s.x,y:s.y},waypoint=null,discovered={},flare=0,stepT=0,night=0;
try{var saved=JSON.parse(localStorage.getItem('lantern-atlas')||'null');if(saved&&!shot){s=Object.assign(s,saved);started=true;}}catch(e){}
function save(){try{localStorage.setItem('lantern-atlas',JSON.stringify(s));}catch(e){}}
function say(t){toast=t;toastT=4.2;}
// --- staging for screenshots (real game state, real renders) ---
if(shot==='cover'){started=false;s.talked=true;s.x=2550;s.y=2480;s.lit={mill:true};waypoint={x:4620,y:2780};
  A.LANDMARKS.forEach(function(L){discovered[L.id]=true;});say('✦ Windmill Hill lit!  1/5 Great Lanterns');}
if(shot==='map'){started=true;s.talked=true;s.lit={mill:true,harbor:true};showMap=true;waypoint={x:4200,y:900};
  A.LANDMARKS.forEach(function(L){discovered[L.id]=true;});}
if(shot==='cart'){started=true;s.talked=true;s.mode='cart';s.x=4150;s.y=2580;s.lit={mill:true,harbor:true,castle:true};
  waypoint={x:4620,y:2780};say('Cart on the coast road — Aurora Lighthouse ahead!');}
if(shot==='festival'){started=true;s.talked=true;s.done=true;night=1;s.x=2550;s.y=2480;
  A.BEACONS.forEach(function(id){s.lit[id]=true;});say('✦ The Festival of Five Lanterns begins!');}
if(q.get('selftest')){var t=A.newGame(),out=[];function ok(n,v){out.push((v?'PASS ':'FAIL ')+n);}
  ok('5 beacons',A.BEACONS.length===5);ok('8 landmarks',A.LANDMARKS.length===8);
  ok('24 fireflies',A.FIREFLIES.length===24);ok('road faster by cart',A.speedAt(2350,2150,'cart')>A.speedAt(2350,2150,'foot'));
  ok('boat faster on river',A.speedAt(1150,1750,'boat')>A.speedAt(1150,1750,'foot'));
  t.x=2350;t.y=2280;ok('talk mayor',A.interact(t).type==='talk'&&t.talked);
  A.BEACONS.forEach(function(id){var L=A.LANDMARKS.filter(function(x){return x.id===id;})[0];t.x=L.x;t.y=L.y;A.interact(t);});
  ok('all lit any order',A.litCount(t)===5);t.x=2350;t.y=2280;ok('festival win',A.interact(t).type==='win'&&t.done);
  ok('route length',A.routeLength([[0,0],[300,400]])>499);ok('world big',A.W>=5000&&A.H>=3400);
  document.title=out.join(' | ');window.__selftest=out;}
function resize(){var sc=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=(VW*sc)+'px';cv.style.height=(VH*sc)+'px';}
addEventListener('resize',resize);resize();
addEventListener('keydown',function(e){keys[e.key.toLowerCase()]=true;S.unlock();
  if(e.key==='Enter'&&!started){started=true;say('Talk to Mayor Mira — press E');}
  if(e.key.toLowerCase()==='m')showMap=!showMap;
  if(e.key==='?'||e.key.toLowerCase()==='h')showHelp=!showHelp;
  if(e.key==='Escape'){showMap=false;showHelp=false;}
  if(e.key.toLowerCase()==='e'&&started&&!showMap){var r=A.interact(s);say(r.text);
    if(r.type==='lit'){S.lit();flare=1;}else if(r.type==='win'){S.win();night=1;}else S.talk();save();}
  if(e.key.toLowerCase()==='v'&&started){ // vehicle: cart on land, boat on water, foot otherwise
    s.mode=s.mode!=='foot'?'foot':((A.terrain(s.x,s.y)==='river'||A.terrain(s.x,s.y)==='lake')?'boat':'cart');
    say(s.mode==='foot'?'On foot — shortcuts are yours':(s.mode==='cart'?'🛒 Cart! Fastest on roads':'⛵ Boat! Fastest on the river'));S.talk();}
  if(e.key===' '&&started){flare=1;e.preventDefault();}
  if(['arrowup','arrowdown','arrowleft','arrowright',' '].indexOf(e.key.toLowerCase())>=0)e.preventDefault();});
addEventListener('keyup',function(e){keys[e.key.toLowerCase()]=false;});
cv.addEventListener('click',function(e){S.unlock();var r=cv.getBoundingClientRect();
  var mx=(e.clientX-r.left)/r.width*VW,my=(e.clientY-r.top)/r.height*VH;
  if(!started){started=true;say('Talk to Mayor Mira — press E');return;}
  if(showMap){waypoint={x:mx/VW*A.W,y:my/VH*A.H};say('Route pinned — follow the dotted line');showMap=false;return;}
  waypoint={x:cam.x+mx-VW/2,y:cam.y+my-VH/2};say('Route pinned — follow the dotted line');});
function update(dt){if(!started||showMap||showHelp)return;
  var dx=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0);
  var dy=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0);
  if(dx||dy){var m=Math.hypot(dx,dy);dx/=m;dy/=m;if(dx)dir=dx>0?1:-1;
    var sprint=keys['shift']?1.55:1,sp=265*A.speedAt(s.x,s.y,s.mode)*sprint;
    s.x=Math.max(90,Math.min(A.W-90,s.x+dx*sp*dt));s.y=Math.max(90,Math.min(A.H-90,s.y+dy*sp*dt));
    walk+=dt*11;stepT-=dt;if(stepT<=0){S.step();stepT=0.34;}
    var got=A.collect(s);if(got.length){S.collect();say('✨ Firefly! '+Object.keys(s.fireflies).length+'/24');save();}}
  var n=A.nearestLandmark(s.x,s.y);
  if(n.dist<420&&!discovered[n.landmark.id]){discovered[n.landmark.id]=true;say('🗺 Discovered: '+n.landmark.name);}
  if(waypoint&&Math.hypot(s.x-waypoint.x,s.y-waypoint.y)<70){waypoint=null;say('Route complete ✓');}
  cam.x+=(s.x-cam.x)*Math.min(1,dt*4);cam.y+=(s.y-cam.y)*Math.min(1,dt*4);
  if(toastT>0)toastT-=dt; if(flare>0)flare=Math.max(0,flare-dt*0.7);}
function line(points,color,width,dash){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';
  c.setLineDash(dash||[]);c.beginPath();points.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);});c.stroke();c.setLineDash([]);}
function drawWorld(t){var ox=VW/2-cam.x,oy=VH/2-cam.y;c.save();c.translate(ox,oy);
  // ground tiles
  var x0=Math.max(0,Math.floor((cam.x-VW/2)/110)*110),x1=Math.min(A.W,cam.x+VW/2+110);
  var y0=Math.max(0,Math.floor((cam.y-VH/2)/110)*110),y1=Math.min(A.H,cam.y+VH/2+110);
  c.fillStyle=R.TER.sea;c.fillRect(cam.x-VW/2,cam.y-VH/2,VW,VH);
  for(var x=x0;x<x1;x+=110)for(var y=y0;y<y1;y+=110){var ter=A.terrain(x+55,y+55);
    c.fillStyle=R.TER[ter];c.fillRect(x,y,111,111);
    if((x/110+y/110)%2===0){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x,y,111,111);}}
  // lake
  c.fillStyle=R.TER.lake;c.beginPath();c.ellipse(4550,2050,430,360,0,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=5;c.stroke();
  line(A.RIVER,'#48cae4',118);line(A.RIVER,'rgba(255,255,255,.35)',34,[4,46]);
  A.ROADS.forEach(function(r){line(r,'#e8c987',86);line(r,'#f7e3ae',68);line(r,'rgba(255,255,255,.75)',5,[26,30]);});
  var fc=['#ff8fab','#ffd166','#ffffff','#c77dff','#ff9f1c'];
  A.FLOWERS.forEach(function(f){if(Math.abs(f.x-cam.x)>VW/2+40||Math.abs(f.y-cam.y)>VH/2+40)return;
    c.fillStyle=fc[f.c];c.beginPath();c.arc(f.x,f.y,5,0,7);c.fill();});
  // dotted route to waypoint
  if(waypoint){line([[s.x,s.y],[waypoint.x,waypoint.y]],'#17324a',9,[2,24]);
    line([[s.x,s.y],[waypoint.x,waypoint.y]],'#ffe66d',5,[2,24]);
    c.fillStyle='#ef476f';c.beginPath();c.arc(waypoint.x,waypoint.y-26,17,0,7);c.fill();
    c.beginPath();c.moveTo(waypoint.x-13,waypoint.y-14);c.lineTo(waypoint.x+13,waypoint.y-14);c.lineTo(waypoint.x,waypoint.y+12);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(waypoint.x,waypoint.y-26,7,0,7);c.fill();}
  // y-sorted scenery + actors
  var draw=[];
  A.TREES.forEach(function(tr){if(Math.abs(tr.x-cam.x)<VW/2+90&&Math.abs(tr.y-cam.y)<VH/2+120)draw.push({y:tr.y,f:function(){R.tree(c,tr.x,tr.y,tr.s,tr.h);}});});
  A.HOUSES.forEach(function(h){if(Math.abs(h.x-cam.x)<VW/2+110&&Math.abs(h.y-cam.y)<VH/2+130)draw.push({y:h.y,f:function(){R.house(c,h);}});});
  A.ROCKS.forEach(function(r){if(Math.abs(r.x-cam.x)<VW/2+60&&Math.abs(r.y-cam.y)<VH/2+60)draw.push({y:r.y,f:function(){
    c.fillStyle='#9db2c4';c.beginPath();c.ellipse(r.x,r.y,30*r.s,20*r.s,0,0,7);c.fill();
    c.fillStyle='#c3d3e2';c.beginPath();c.ellipse(r.x-8*r.s,r.y-7*r.s,17*r.s,11*r.s,0,0,7);c.fill();}});});
  A.LANDMARKS.forEach(function(L){if(Math.abs(L.x-cam.x)<VW/2+420&&Math.abs(L.y-cam.y)<VH/2+460)
    draw.push({y:L.y+40,f:function(){R.landmark(c,L,!!s.lit[L.id],t);}});});
  A.NPCS.forEach(function(p){if(Math.abs(p.x-cam.x)<VW/2+120&&Math.abs(p.y-cam.y)<VH/2+160)draw.push({y:p.y,f:function(){R.npc(c,p,t);}});});
  A.FIREFLIES.forEach(function(f){if(s.fireflies[f.id])return;var fy=f.y+Math.sin(t*2+f.id)*12;
    draw.push({y:fy,f:function(){var gr=c.createRadialGradient(f.x,fy,1,f.x,fy,34);
      gr.addColorStop(0,'rgba(255,240,150,.95)');gr.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=gr;
      c.beginPath();c.arc(f.x,fy,34,0,7);c.fill();c.fillStyle='#fff3a0';c.beginPath();c.arc(f.x,fy,6,0,7);c.fill();}});});
  draw.push({y:s.y+20,f:function(){R.character(c,s.x,s.y,dir,walk,s.mode,t);}});
  draw.sort(function(a,b){return a.y-b.y;}).forEach(function(d){d.f();});
  // landmark name plates (always, so the frame reads as an atlas)
  A.LANDMARKS.forEach(function(L){if(Math.abs(L.x-cam.x)<VW/2+300&&Math.abs(L.y-cam.y)<VH/2+300)
    R.label(c,L.x,L.y+118,(A.BEACONS.indexOf(L.id)>=0?(s.lit[L.id]?'✦ ':'☆ '):'◆ ')+L.name,L.color,27);});
  if(flare>0){var gr2=c.createRadialGradient(s.x,s.y,10,s.x,s.y,420);
    gr2.addColorStop(0,'rgba(255,236,160,'+(0.55*flare)+')');gr2.addColorStop(1,'rgba(255,236,160,0)');
    c.fillStyle=gr2;c.fillRect(cam.x-VW/2,cam.y-VH/2,VW,VH);}
  c.restore();
  if(night>0){c.fillStyle='rgba(16,24,72,'+(0.34*night)+')';c.fillRect(0,0,VW,VH);
    c.fillStyle='#fff';for(var i=0;i<90;i++){var sx=(i*173)%VW,sy=(i*97)%300;c.globalAlpha=0.5+((i*37)%50)/100;
      c.beginPath();c.arc(sx,sy,2.2,0,7);c.fill();}c.globalAlpha=1;}}
function panel(x,y,w,h){R.rr(c,x,y,w,h,20);c.fillStyle='rgba(255,252,240,.96)';c.fill();
  c.lineWidth=4;c.strokeStyle='#17324a';c.stroke();}
function drawMinimap(){var mw=300,mh=208,mx=VW-mw-22,my=22;panel(mx-8,my-8,mw+16,mh+44);
  c.save();R.rr(c,mx,my,mw,mh,14);c.clip();c.fillStyle='#79c96f';c.fillRect(mx,my,mw,mh);
  c.fillStyle='#35a7d9';c.fillRect(mx,my,mw,12);c.fillRect(mx,my+mh-12,mw,12);c.fillRect(mx,my,12,mh);c.fillRect(mx+mw-12,my,12,mh);
  c.fillStyle='#4cc9f0';c.beginPath();c.ellipse(mx+4550/A.W*mw,my+2050/A.H*mh,26,21,0,0,7);c.fill();
  function mp(p){return [mx+p[0]/A.W*mw,my+p[1]/A.H*mh];}
  line(A.RIVER.map(mp),'#48cae4',7);A.ROADS.forEach(function(r){line(r.map(mp),'#f7e3ae',5);});
  if(waypoint)line([mp([s.x,s.y]),mp([waypoint.x,waypoint.y])],'#ef476f',4,[2,8]);
  A.LANDMARKS.forEach(function(L){var p=mp([L.x,L.y]);c.fillStyle=L.color;c.strokeStyle='#17324a';c.lineWidth=2;
    c.beginPath();c.arc(p[0],p[1],A.BEACONS.indexOf(L.id)>=0?9:7,0,7);c.fill();c.stroke();
    if(s.lit[L.id]){c.fillStyle='#17324a';c.font='900 12px system-ui';c.textAlign='center';c.fillText('✦',p[0],p[1]+4);}});
  var pp=mp([s.x,s.y]);c.fillStyle='#fff';c.strokeStyle='#17324a';c.lineWidth=3;
  c.beginPath();c.arc(pp[0],pp[1],9,0,7);c.fill();c.stroke();c.fillStyle='#ef476f';c.beginPath();c.arc(pp[0],pp[1],4.5,0,7);c.fill();
  c.restore();c.fillStyle='#17324a';c.font='900 21px system-ui';c.textAlign='center';
  c.fillText('🗺 ATLAS  ·  M = full map',mx+mw/2,my+mh+28);}
function drawHUD(t){ // task banner (top-left, big)
  panel(22,22,620,104);c.textAlign='left';c.fillStyle='#e85d4f';c.font='900 25px system-ui';
  c.fillText('✦ LANTERN ATLAS',44,58);c.fillStyle='#17324a';c.font='800 25px system-ui';
  c.fillText(A.currentTask(s),44,96);
  // lantern pips + fireflies (bottom-left)
  panel(22,VH-92,470,70);c.font='900 30px system-ui';
  A.BEACONS.forEach(function(id,i){var L=A.LANDMARKS.filter(function(x){return x.id===id;})[0];
    c.fillStyle=s.lit[id]?'#ffb703':'#b9c9d6';c.textAlign='center';c.fillText(s.lit[id]?'✦':'☆',62+i*52,VH-46);
    c.fillStyle=L.color;c.beginPath();c.arc(62+i*52,VH-78,7,0,7);c.fill();});
  c.fillStyle='#17324a';c.font='800 24px system-ui';c.textAlign='left';
  c.fillText('✨ '+Object.keys(s.fireflies).length+'/24',330,VH-46);
  // controls (bottom-right)
  panel(VW-612,VH-92,590,70);c.fillStyle='#17324a';c.font='800 23px system-ui';c.textAlign='center';
  c.fillText('WASD walk · Shift sprint · E talk/light · V cart/boat',VW-317,VH-62);
  c.font='700 21px system-ui';c.fillText('Click = pin route · M map · Space flare · H help',VW-317,VH-32);
  drawMinimap();
  if(toastT>0&&toast){c.font='800 27px system-ui';var w=Math.min(1060,c.measureText(toast).width+56);
    panel(VW/2-w/2,VH-178,w,62);c.fillStyle='#17324a';c.textAlign='center';c.fillText(toast,VW/2,VH-138);}}
function drawMap(){c.fillStyle='#f7ecd2';c.fillRect(0,0,VW,VH);
  c.fillStyle='#79c96f';R.rr(c,46,86,VW-92,VH-150,36);c.fill();c.lineWidth=6;c.strokeStyle='#17324a';c.stroke();
  c.save();R.rr(c,46,86,VW-92,VH-150,36);c.clip();
  c.fillStyle='#35a7d9';c.fillRect(46,86,VW-92,26);c.fillRect(46,VH-90,VW-92,26);
  c.fillStyle='#eef7ff';c.fillRect(560,86,360,150);c.fillStyle='#ffe3a3';c.fillRect(46,470,330,180);
  c.fillStyle='#8d5a4a';c.beginPath();c.ellipse(1010,220,150,105,0,0,7);c.fill();
  c.fillStyle='#4cc9f0';c.beginPath();c.ellipse(1090,420,105,86,0,0,7);c.fill();
  function mp(p){return [46+p[0]/A.W*(VW-92),86+p[1]/A.H*(VH-150)];}
  line(A.RIVER.map(mp),'#48cae4',17);A.ROADS.forEach(function(r){line(r.map(mp),'#f7e3ae',13);line(r.map(mp),'#fff',3,[16,18]);});
  if(waypoint)line([mp([s.x,s.y]),mp([waypoint.x,waypoint.y])],'#ef476f',7,[3,16]);
  A.TREES.forEach(function(tr,i){if(i%7)return;var p=mp([tr.x,tr.y]);c.fillStyle='#2f9e63';
    c.beginPath();c.arc(p[0],p[1],7,0,7);c.fill();});
  c.restore();
  A.LANDMARKS.forEach(function(L){var p=[46+L.x/A.W*(VW-92),86+L.y/A.H*(VH-150)];
    c.fillStyle=L.color;c.strokeStyle='#17324a';c.lineWidth=4;c.beginPath();c.arc(p[0],p[1],19,0,7);c.fill();c.stroke();
    c.fillStyle='#17324a';c.font='900 20px system-ui';c.textAlign='center';
    c.fillText(s.lit[L.id]?'✦':(A.BEACONS.indexOf(L.id)>=0?'☆':'◆'),p[0],p[1]+7);
    R.label(c,p[0],p[1]+52,L.name,L.color,24);});
  var pp=[46+s.x/A.W*(VW-92),86+s.y/A.H*(VH-150)];
  c.fillStyle='#ef476f';c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(pp[0],pp[1],16,0,7);c.fill();c.stroke();
  R.label(c,pp[0],pp[1]-34,'YOU ARE HERE','#ef476f',23);
  c.fillStyle='#17324a';c.font='900 52px system-ui';c.textAlign='center';
  c.fillText('🗺 THE LANTERN ATLAS',VW/2,62);
  c.font='800 25px system-ui';c.fillText(A.currentTask(s)+'   ·   click anywhere to pin a route   ·   M / Esc to close',VW/2,VH-22);}
function drawTitle(t){drawWorld(t);c.fillStyle='rgba(23,50,74,.18)';c.fillRect(0,0,VW,VH);
  panel(90,142,900,272);c.textAlign='center';
  c.fillStyle='#e85d4f';c.font='900 78px system-ui';c.fillText('LANTERN ATLAS',540,238);
  c.fillStyle='#17324a';c.font='900 38px system-ui';
  c.fillText('Walk it. Sail it. Light all five.',540,292);
  c.font='700 29px system-ui';
  c.font='700 26px system-ui';c.fillText('One open valley · 8 landmarks · foot, cart & boat · any route',540,338);
  c.fillStyle='#2a9d8f';R.rr(c,310,356,460,50,25);c.fill();
  c.fillStyle='#fff';c.font='900 30px system-ui';c.fillText('▶  CLICK OR PRESS ENTER',540,391);
  drawHUD(t);}
function drawHelp(){panel(240,110,800,500);c.textAlign='center';c.fillStyle='#17324a';
  c.font='900 46px system-ui';c.fillText('HOW TO ROAM',VW/2,180);c.font='700 29px system-ui';
  ['WASD / arrows — walk the whole valley','Shift — sprint · Space — lantern flare',
   'E — talk, discover, light a Great Lantern','V — cart on land, boat on water, back to foot',
   'Click — pin a dotted route · M — full atlas map','Light 5 lanterns in ANY order, then festival!',
   'Side quest: gather 24 fireflies ✨'].forEach(function(l,i){c.fillText(l,VW/2,240+i*48);});
  c.font='800 25px system-ui';c.fillText('H / Esc to close',VW/2,585);}
var last=performance.now();
function frame(now){var dt=Math.min(0.05,(now-last)/1000);last=now;var t=now/1000;
  update(dt);cam.x=shot?cam.x:cam.x;
  if(shot&&cam.x===2350&&s.x!==2350)cam.x=s.x; if(shot) {cam.x=s.x;cam.y=s.y;}
  if(!started)drawTitle(t);
  else if(showMap)drawMap();
  else{drawWorld(t);drawHUD(t);if(showHelp)drawHelp();}
  requestAnimationFrame(frame);}
requestAnimationFrame(frame);
})();
