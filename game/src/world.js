// LANTERN ATLAS — world data + pure rules (Node-testable, no DOM).
(function (g) {
  'use strict';
  var W = 5200, H = 3600;
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  var LANDMARKS = [
    { id:'harbor', name:'Sun Harbor', x:760, y:2860, kind:'harbor', color:'#ff8a5c', task:'Light the Harbor Lantern' },
    { id:'mill', name:'Windmill Hill', x:1500, y:980, kind:'mill', color:'#ffd166', task:'Light the Mill Lantern' },
    { id:'castle', name:'Crown Castle', x:2700, y:760, kind:'castle', color:'#c77dff', task:'Light the Crown Lantern' },
    { id:'volcano', name:'Ember Peak', x:4200, y:900, kind:'volcano', color:'#ff595e', task:'Light the Ember Lantern' },
    { id:'lighthouse', name:'Aurora Lighthouse', x:4620, y:2780, kind:'lighthouse', color:'#4cc9f0', task:'Light the Aurora Lantern' },
    { id:'village', name:'Lantern Village', x:2350, y:2150, kind:'village', color:'#80ed99', task:'Return for the Festival' },
    { id:'market', name:'Moon Market', x:3350, y:2050, kind:'market', color:'#f72585', task:'Visit Moon Market' },
    { id:'falls', name:'Rainbow Falls', x:1150, y:1750, kind:'falls', color:'#48cae4', task:'Visit Rainbow Falls' }
  ];
  var BEACONS = ['harbor','mill','castle','volcano','lighthouse'];
  var ROADS = [
    [[760,2860],[1500,2500],[2350,2150],[3350,2050],[4620,2780]],
    [[2350,2150],[2050,1500],[1500,980],[2700,760],[4200,900]],
    [[3350,2050],[3800,1500],[4200,900]],
    [[1150,1750],[1500,2500]],
    [[1150,1750],[2050,1500]]
  ];
  var RIVER = [[300,400],[900,900],[1150,1750],[1800,2300],[2600,2850],[3600,3100],[4900,3300]];
  function distSeg(px,py,a,b){var vx=b[0]-a[0],vy=b[1]-a[1],wx=px-a[0],wy=py-a[1];var t=Math.max(0,Math.min(1,(wx*vx+wy*vy)/(vx*vx+vy*vy)));var dx=wx-vx*t,dy=wy-vy*t;return Math.hypot(dx,dy);}
  function distLine(px,py,line){var m=1e9;for(var i=0;i<line.length-1;i++)m=Math.min(m,distSeg(px,py,line[i],line[i+1]));return m;}
  function roadDist(x,y){var m=1e9;ROADS.forEach(function(r){m=Math.min(m,distLine(x,y,r));});return m;}
  function riverDist(x,y){return distLine(x,y,RIVER);}
  function terrain(x,y){
    if(x<180||y<180||x>W-180||y>H-180) return 'sea';
    if(Math.hypot(x-4550,y-2050)<430) return 'lake';
    if(riverDist(x,y)<62) return 'river';
    if(roadDist(x,y)<46) return 'road';
    if(Math.hypot(x-4200,y-900)<520) return 'ember';
    if(y<1050 && x>2100 && x<3600) return 'snow';
    if(x<1500 && y>2100) return 'sand';
    if(x>3300 && y>2300) return 'meadow2';
    return 'meadow';
  }
  function speedAt(x,y,mode){
    var t=terrain(x,y);
    if(mode==='cart') return t==='road'?1.9:(t==='river'||t==='lake'||t==='sea'?0.12:0.55);
    if(mode==='boat') return (t==='river'||t==='lake')?1.65:0.18;
    if(t==='road')return 1.18; if(t==='river')return 0.42; if(t==='lake'||t==='sea')return 0.30;
    if(t==='ember')return 0.72; if(t==='snow')return 0.82; return 1;
  }
  // deterministic scenery
  var rand=rng(20261224), TREES=[], ROCKS=[], FLOWERS=[], HOUSES=[];
  for(var i=0;i<900;i++){var x=260+rand()*(W-520),y=260+rand()*(H-520),t=terrain(x,y);
    if(t==='meadow'||t==='meadow2'||t==='snow') TREES.push({x:x,y:y,s:0.75+rand()*0.8,h:rand()});}
  for(i=0;i<180;i++){x=260+rand()*(W-520);y=260+rand()*(H-520);if(terrain(x,y)!=='river')ROCKS.push({x:x,y:y,s:0.6+rand()});}
  for(i=0;i<700;i++){x=260+rand()*(W-520);y=260+rand()*(H-520);t=terrain(x,y);
    if(t==='meadow'||t==='meadow2')FLOWERS.push({x:x,y:y,c:Math.floor(rand()*5)});}
  LANDMARKS.forEach(function(L){var n=L.kind==='village'?14:(L.kind==='market'?10:5);
    for(var j=0;j<n;j++){var a=rand()*6.283,d=130+rand()*230,hx=L.x+Math.cos(a)*d,hy=L.y+Math.sin(a)*d*0.72;
      if(terrain(hx,hy)!=='river'&&terrain(hx,hy)!=='lake')HOUSES.push({x:hx,y:hy,c:Math.floor(rand()*6),s:0.8+rand()*0.5});}});
  var FIREFLIES=[]; for(i=0;i<24;i++){x=400+rand()*(W-800);y=400+rand()*(H-800);FIREFLIES.push({id:i,x:x,y:y});}
  var NPCS=[
    {name:'Mayor Mira',x:2350,y:2280,color:'#ffd166',line:'Five lanterns, any route you like. The valley is yours.'},
    {name:'Pip the Fisher',x:900,y:2720,color:'#4cc9f0',line:'Boats love the river. Carts love the road. Feet love shortcuts.'},
    {name:'Sage Rowan',x:1620,y:1120,color:'#80ed99',line:'Press M. A map you walk yourself is a map you remember.'},
    {name:'Captain Vale',x:4480,y:2620,color:'#f72585',line:'Aurora light first? Bold. The coast road is faster by cart.'},
    {name:'Ember Smith',x:4050,y:1080,color:'#ff595e',line:'Ember Peak is steep, but the view redraws the whole atlas.'}
  ];
  function newGame(){return {x:2350,y:2320,mode:'foot',lit:{},fireflies:{},started:Date.now(),done:false,talked:false};}
  function litCount(s){return BEACONS.filter(function(id){return s.lit[id];}).length;}
  function currentTask(s){
    if(!s.talked) return 'Talk to Mayor Mira in Lantern Village  [E]';
    if(litCount(s)<5) return 'Light the 5 Great Lanterns — any route  ('+litCount(s)+'/5)';
    if(!s.done) return 'Return to Lantern Village for the Festival';
    return 'Festival complete — free roam! Find 24 fireflies';
  }
  function nearestLandmark(x,y){var best=null,bd=1e18;LANDMARKS.forEach(function(L){var d=Math.hypot(x-L.x,y-L.y);if(d<bd){bd=d;best=L;}});return {landmark:best,dist:bd};}
  function interact(s){
    var n=nearestLandmark(s.x,s.y);
    for(var i=0;i<NPCS.length;i++){var p=NPCS[i];if(Math.hypot(s.x-p.x,s.y-p.y)<95){
      if(p.name==='Mayor Mira'){ if(!s.talked){s.talked=true;return {type:'talk',text:p.name+': '+p.line};}
        if(litCount(s)===5&&!s.done){s.done=true;return {type:'win',text:'The Festival of Five Lanterns begins!'};} }
      return {type:'talk',text:p.name+': '+p.line};}}
    if(n.dist<190 && BEACONS.indexOf(n.landmark.id)>=0){
      if(!s.talked) return {type:'hint',text:'A Great Lantern. Mayor Mira in Lantern Village can kindle your flame.'};
      if(s.lit[n.landmark.id]) return {type:'hint',text:n.landmark.name+' already shines.'};
      s.lit[n.landmark.id]=true; return {type:'lit',id:n.landmark.id,text:'✦ '+n.landmark.name+' lit!  '+litCount(s)+'/5 Great Lanterns'};}
    if(n.dist<190) return {type:'hint',text:n.landmark.name+' — discovered! Press M for your atlas.'};
    return {type:'hint',text:'Nothing here. Follow a road, a river, or your own dotted route.'};
  }
  function collect(s){var got=[];FIREFLIES.forEach(function(f){if(!s.fireflies[f.id]&&Math.hypot(s.x-f.x,s.y-f.y)<55){s.fireflies[f.id]=true;got.push(f.id);}});return got;}
  function routeLength(points){var d=0;for(var i=0;i<points.length-1;i++)d+=Math.hypot(points[i+1][0]-points[i][0],points[i+1][1]-points[i][1]);return d;}
  g.AtlasWorld={W:W,H:H,LANDMARKS:LANDMARKS,BEACONS:BEACONS,ROADS:ROADS,RIVER:RIVER,TREES:TREES,ROCKS:ROCKS,
    FLOWERS:FLOWERS,HOUSES:HOUSES,FIREFLIES:FIREFLIES,NPCS:NPCS,terrain:terrain,speedAt:speedAt,roadDist:roadDist,
    riverDist:riverDist,newGame:newGame,litCount:litCount,currentTask:currentTask,nearestLandmark:nearestLandmark,
    interact:interact,collect:collect,routeLength:routeLength};
})(typeof window!=='undefined'?window:globalThis);
