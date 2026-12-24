// LANTERN ATLAS — canvas art: bright valley, huge landmarks, readable labels.
(function(g){'use strict';var A=g.AtlasWorld;
var TER={sea:'#35a7d9',lake:'#4cc9f0',river:'#48cae4',road:'#f2d492',ember:'#8d5a4a',snow:'#eef7ff',sand:'#ffe3a3',meadow:'#79c96f',meadow2:'#5fb878'};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function label(c,x,y,text,color,size){c.font='800 '+(size||24)+'px system-ui,sans-serif';c.textAlign='center';
  var w=c.measureText(text).width+28;rr(c,x-w/2,y-24,w,36,18);c.fillStyle='rgba(255,252,240,.94)';c.fill();
  c.lineWidth=3;c.strokeStyle=color||'#17324a';c.stroke();c.fillStyle='#17324a';c.fillText(text,x,y+3);}
function tree(c,x,y,s,h,night){c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(x,y+16*s,24*s,8*s,0,0,7);c.fill();
  c.fillStyle='#7a4a2b';c.fillRect(x-4*s,y,8*s,22*s);
  c.fillStyle=h>.66?'#2f9e63':(h>.33?'#43b36b':'#67c46a');
  [[0,-34,30],[-20,-14,22],[20,-14,22]].forEach(function(p){c.beginPath();c.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,7);c.fill();});
  c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(x-10*s,y-42*s,11*s,0,7);c.fill();}
function house(c,h){var cols=['#fff3d6','#ffe0e6','#dff3ff','#e7ffd9','#fff0c9','#f3e8ff'],roof=['#e85d4f','#7b5ea7','#2a9d8f','#f4a261','#4361ee','#ef476f'];
  c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(h.x,h.y+34*h.s,48*h.s,13*h.s,0,0,7);c.fill();
  c.fillStyle=cols[h.c];rr(c,h.x-38*h.s,h.y-24*h.s,76*h.s,58*h.s,7*h.s);c.fill();c.strokeStyle='rgba(23,50,74,.35)';c.lineWidth=2;c.stroke();
  c.fillStyle=roof[h.c];c.beginPath();c.moveTo(h.x-48*h.s,h.y-22*h.s);c.lineTo(h.x,h.y-62*h.s);c.lineTo(h.x+48*h.s,h.y-22*h.s);c.closePath();c.fill();
  c.fillStyle='#7a4a2b';rr(c,h.x-10*h.s,h.y+2*h.s,20*h.s,32*h.s,8*h.s);c.fill();
  c.fillStyle='#ffe66d';c.fillRect(h.x-30*h.s,h.y-8*h.s,14*h.s,14*h.s);c.fillRect(h.x+17*h.s,h.y-8*h.s,14*h.s,14*h.s);}
function lantern(c,x,y,color,lit,scale,t){var s=scale||1;
  if(lit){var gr=c.createRadialGradient(x,y-70*s,4,x,y-70*s,150*s);gr.addColorStop(0,'rgba(255,225,130,.85)');gr.addColorStop(1,'rgba(255,225,130,0)');
    c.fillStyle=gr;c.beginPath();c.arc(x,y-70*s,150*s,0,7);c.fill();}
  c.fillStyle='#17324a';c.fillRect(x-5*s,y-58*s,10*s,62*s);
  c.fillStyle=lit?'#ffe66d':'#d8e6ef';rr(c,x-24*s,y-104*s,48*s,52*s,14*s);c.fill();c.lineWidth=5*s;c.strokeStyle=color;c.stroke();
  c.fillStyle=color;c.beginPath();c.moveTo(x-32*s,y-102*s);c.lineTo(x,y-132*s);c.lineTo(x+32*s,y-102*s);c.closePath();c.fill();
  c.font='900 '+(30*s)+'px system-ui';c.textAlign='center';c.fillStyle='#17324a';c.fillText(lit?'✦':'☆',x,y-66*s);}
function landmark(c,L,lit,t){var x=L.x,y=L.y;
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(x,y+58,150,30,0,0,7);c.fill();
  if(L.kind==='lighthouse'){for(var i=0;i<5;i++){c.fillStyle=i%2?'#fff':'#ef476f';c.beginPath();
      c.moveTo(x-58+i*4,y+50-i*52);c.lineTo(x+58-i*4,y+50-i*52);c.lineTo(x+48-i*4,y-2-i*52);c.lineTo(x-48+i*4,y-2-i*52);c.fill();}
    c.fillStyle='#17324a';rr(c,x-42,y-238,84,58,12);c.fill();c.fillStyle='#ffe66d';c.beginPath();c.arc(x,y-208,24,0,7);c.fill();
    if(lit){c.fillStyle='rgba(255,230,109,.38)';c.beginPath();c.moveTo(x,y-208);c.lineTo(x+430,y-300+Math.sin(t)*40);c.lineTo(x+430,y-110+Math.sin(t)*40);c.fill();}}
  else if(L.kind==='castle'){c.fillStyle='#e8eef7';rr(c,x-125,y-145,250,195,14);c.fill();c.strokeStyle='#8aa0b8';c.lineWidth=4;c.stroke();
    [-125,75].forEach(function(dx){c.fillStyle='#dbe7f5';rr(c,x+dx,y-225,62,275,10);c.fill();c.fillStyle='#7b5ea7';
      c.beginPath();c.moveTo(x+dx-8,y-222);c.lineTo(x+dx+31,y-292);c.lineTo(x+dx+70,y-222);c.fill();});
    c.fillStyle='#7b5ea7';c.beginPath();c.moveTo(x-70,y-145);c.lineTo(x,y-245);c.lineTo(x+70,y-145);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(x,y-245);c.lineTo(x+58,y-228);c.lineTo(x,y-210);c.fill();c.fillRect(x-3,y-252,6,52);
    c.fillStyle='#5b3a29';rr(c,x-34,y-28,68,82,30);c.fill();}
  else if(L.kind==='volcano'){c.fillStyle='#6d4c41';c.beginPath();c.moveTo(x-240,y+70);c.lineTo(x-55,y-215);c.lineTo(x+70,y-215);c.lineTo(x+250,y+70);c.fill();
    c.fillStyle='#ff595e';c.beginPath();c.ellipse(x+6,y-212,64,22,0,0,7);c.fill();
    c.strokeStyle='#ff9f1c';c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(x,y-200);c.quadraticCurveTo(x+55,y-80,x+20,y+55);c.stroke();
    c.fillStyle='rgba(255,255,255,.75)';[0,1,2].forEach(function(i){c.beginPath();c.arc(x+20+i*28,y-258-i*30,26+i*9,0,7);c.fill();});}
  else if(L.kind==='mill'){c.fillStyle='#fff3d6';c.beginPath();c.moveTo(x-62,y+55);c.lineTo(x-34,y-150);c.lineTo(x+34,y-150);c.lineTo(x+62,y+55);c.fill();
    c.fillStyle='#e85d4f';c.beginPath();c.moveTo(x-48,y-148);c.lineTo(x,y-205);c.lineTo(x+48,y-148);c.fill();
    c.save();c.translate(x,y-158);c.rotate(t*0.45);c.fillStyle='#ffffff';
    for(var k=0;k<4;k++){c.rotate(Math.PI/2);rr(c,-13,-138,26,126,13);c.fill();c.strokeStyle='#c9d6e3';c.stroke();}c.restore();
    c.fillStyle='#ffd166';c.beginPath();c.arc(x,y-158,18,0,7);c.fill();}
  else if(L.kind==='harbor'){c.fillStyle='#8a5a3b';rr(c,x-190,y+28,380,34,8);c.fill();
    [[-110,'#ef476f'],[55,'#4361ee']].forEach(function(b){c.fillStyle=b[1];c.beginPath();c.moveTo(x+b[0]-78,y+28);c.lineTo(x+b[0]+82,y+28);c.lineTo(x+b[0]+48,y+72);c.lineTo(x+b[0]-48,y+72);c.fill();
      c.strokeStyle='#5b3a29';c.lineWidth=6;c.beginPath();c.moveTo(x+b[0],y+28);c.lineTo(x+b[0],y-105);c.stroke();
      c.fillStyle='#fff';c.beginPath();c.moveTo(x+b[0]+6,y-100);c.lineTo(x+b[0]+66,y+18);c.lineTo(x+b[0]+6,y+18);c.fill();});}
  else if(L.kind==='falls'){c.fillStyle='#7f9db3';c.beginPath();c.moveTo(x-150,y+70);c.lineTo(x-80,y-180);c.lineTo(x+95,y-180);c.lineTo(x+160,y+70);c.fill();
    var cols=['#ef476f','#ff9f1c','#ffe66d','#43b36b','#4361ee'];cols.forEach(function(col,i){c.strokeStyle=col;c.lineWidth=13;
      c.beginPath();c.arc(x,y+38,150-i*15,Math.PI,0);c.stroke();});
    c.fillStyle='rgba(190,240,255,.92)';rr(c,x-38,y-178,76,225,34);c.fill();
    c.fillStyle='#fff';for(var j=0;j<7;j++){c.beginPath();c.arc(x-55+j*18,y+58+((j*37)%18),17,0,7);c.fill();}}
  else if(L.kind==='market'){for(var m=-1;m<=1;m++){c.fillStyle=['#f72585','#ffd166','#4cc9f0'][m+1];
      c.beginPath();c.moveTo(x+m*130-72,y-52);c.lineTo(x+m*130,y-128);c.lineTo(x+m*130+72,y-52);c.fill();
      c.fillStyle='#fff7e6';rr(c,x+m*130-58,y-52,116,92,8);c.fill();}}
  else { // village fountain + bunting
    c.fillStyle='#bfe9ff';c.beginPath();c.ellipse(x,y+28,105,42,0,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=8;c.stroke();
    c.fillStyle='#8aa0b8';rr(c,x-16,y-78,32,104,12);c.fill();c.fillStyle='#4cc9f0';c.beginPath();c.arc(x,y-92,30,0,7);c.fill();
    var bc=['#ef476f','#ffd166','#43b36b','#4361ee','#f72585'];
    for(var b2=0;b2<14;b2++){var bx=x-260+b2*40,by=y-150+Math.sin(b2/13*Math.PI)*36;c.fillStyle=bc[b2%5];
      c.beginPath();c.moveTo(bx,by);c.lineTo(bx+30,by);c.lineTo(bx+15,by+34);c.fill();}}
  if(A.BEACONS.indexOf(L.id)>=0) lantern(c,x+150,y+42,L.color,lit,1.05,t);
}
function character(c,x,y,dir,walk,mode,t){var bob=Math.abs(Math.sin(walk))*5;
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+34,34,11,0,0,7);c.fill();
  if(mode==='cart'){c.fillStyle='#a9713f';rr(c,x-58,y-8,116,48,14);c.fill();c.strokeStyle='#6d4423';c.lineWidth=4;c.stroke();
    [-38,38].forEach(function(dx){c.fillStyle='#17324a';c.beginPath();c.arc(x+dx,y+42,19,0,7);c.fill();c.fillStyle='#ffd166';c.beginPath();c.arc(x+dx,y+42,7,0,7);c.fill();});
    c.fillStyle='#ef476f';rr(c,x-58,y-42,116,38,16);c.fill();}
  if(mode==='boat'){c.fillStyle='#4361ee';c.beginPath();c.moveTo(x-74,y+16);c.lineTo(x+74,y+16);c.lineTo(x+44,y+52);c.lineTo(x-44,y+52);c.fill();
    c.fillStyle='#fff';c.beginPath();c.moveTo(x+6,y-78);c.lineTo(x+58,y+10);c.lineTo(x+6,y+10);c.fill();}
  var yy=y-bob-(mode==='foot'?0:26);
  c.fillStyle='#17324a';rr(c,x-17,yy+8,13,30,6);c.fill();rr(c,x+5,yy+8,13,30,6);c.fill(); // legs
  c.fillStyle='#ffcf56';rr(c,x-27,yy-38,54,52,17);c.fill();c.strokeStyle='#17324a';c.lineWidth=3;c.stroke(); // coat
  c.fillStyle='#2a9d8f';rr(c,x-27,yy-38,54,16,8);c.fill(); // scarf band
  c.fillStyle='#ffd9b3';c.beginPath();c.arc(x,yy-62,25,0,7);c.fill();c.strokeStyle='#17324a';c.stroke();
  c.fillStyle='#e85d4f';c.beginPath();c.arc(x,yy-72,27,Math.PI,0);c.fill();rr(c,x-34,yy-76,68,10,5);c.fill(); // cap
  c.fillStyle='#17324a';c.beginPath();c.arc(x+dir*9-8,yy-60,3.4,0,7);c.arc(x+dir*9+9,yy-60,3.4,0,7);c.fill();
  c.strokeStyle='#17324a';c.lineWidth=3;c.beginPath();c.arc(x+dir*6,yy-52,8,0.15*Math.PI,0.85*Math.PI);c.stroke();
  lantern(c,x+dir*48,yy+34,'#ffb703',true,0.62,t);}
function npc(c,p,t){c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p.x,p.y+30,28,9,0,0,7);c.fill();
  c.fillStyle=p.color;rr(c,p.x-22,p.y-34,44,62,16);c.fill();c.strokeStyle='#17324a';c.lineWidth=3;c.stroke();
  c.fillStyle='#ffd9b3';c.beginPath();c.arc(p.x,p.y-54,21,0,7);c.fill();c.stroke();
  c.fillStyle='#17324a';c.beginPath();c.arc(p.x-7,p.y-54,3,0,7);c.arc(p.x+7,p.y-54,3,0,7);c.fill();
  label(c,p.x,p.y-104,p.name,p.color,20);}
g.AtlasArt={TER:TER,rr:rr,label:label,tree:tree,house:house,lantern:lantern,landmark:landmark,character:character,npc:npc};
})(window);
