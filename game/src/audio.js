// LANTERN ATLAS — synthesised audio, no files.
(function(g){'use strict';var ctx=null,muted=false;
function ac(){if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx;}
function tone(f,d,type,vol,when){if(muted)return;var c=ac();if(!c)return;var t=c.currentTime+(when||0);
  var o=c.createOscillator(),gn=c.createGain();o.type=type||'sine';o.frequency.value=f;
  gn.gain.setValueAtTime(vol||0.08,t);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+d+0.02);}
g.AtlasAudio={unlock:function(){ac();},toggleMute:function(){muted=!muted;return muted;},isMuted:function(){return muted;},
  step:function(){tone(180+Math.random()*40,0.07,'triangle',0.015);},
  talk:function(){tone(660,0.09,'sine',0.06);tone(880,0.12,'sine',0.05,0.08);},
  lit:function(){[523,659,784,1047].forEach(function(f,i){tone(f,0.34,'sine',0.09,i*0.11);});},
  collect:function(){tone(1319,0.16,'sine',0.07);tone(1760,0.22,'sine',0.05,0.07);},
  win:function(){[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,0.5,'triangle',0.1,i*0.14);});}};
})(window);
