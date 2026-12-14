// Home page preview: a laser engraves the HAY Watches logo on a watch case back, in a loop.
(function(){
  var cv = document.getElementById('engLaser'); if(!cv || !cv.getContext) return;
  var g = cv.getContext('2d'), S = 600, C = S/2;
  var mk = function(){ var c = document.createElement('canvas'); c.width = c.height = S; return c; };
  var plate = mk(), burn = mk(), pg = plate.getContext('2d'), bg = burn.getContext('2d');
  var circle = function(c,r){ c.beginPath(); c.arc(C,C,r,0,Math.PI*2); };

  // steel case back with lugs, crown and screws
  pg.fillStyle = '#12101c'; pg.fillRect(0,0,S,S);
  pg.fillStyle = '#4a515a';
  [[170,0],[350,0],[170,520],[350,520]].forEach(function(p){ pg.fillRect(p[0],p[1],80,80); });
  pg.fillRect(560,265,34,70);
  pg.fillStyle = '#6b727b'; circle(pg,276); pg.fill();
  var gr = pg.createLinearGradient(80,80,520,520);
  gr.addColorStop(0,'#8d949d'); gr.addColorStop(.5,'#d0d5db'); gr.addColorStop(1,'#767d86');
  pg.fillStyle = gr; circle(pg,256); pg.fill();
  for(var r=20;r<250;r+=4){ pg.strokeStyle = 'rgba(255,255,255,'+(.02+Math.random()*.07)+')'; circle(pg,r); pg.stroke(); }
  pg.strokeStyle = 'rgba(30,35,42,.55)'; pg.lineWidth = 3; circle(pg,224); pg.stroke();
  pg.fillStyle = 'rgba(30,35,42,.7)';
  for(var i=0;i<6;i++){ var a = i*Math.PI/3+Math.PI/6; pg.beginPath(); pg.arc(C+240*Math.cos(a), C+240*Math.sin(a), 8, 0, Math.PI*2); pg.fill(); }

  var runs = [], total = 0, ri = 0, done = 0, sparks = [], rest = 0, last = 0, visible = false, running = false;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function reset(){ bg.clearRect(0,0,S,S); ri = 0; done = 0; rest = 0; sparks = []; }
  // engrave "length" pixels of the logo, row by row
  function cut(length){
    var head = null;
    bg.fillStyle = 'rgba(30,34,40,.95)';
    while(length > 0 && ri < runs.length){
      var u = runs[ri], w = u[1]-u[0], take = Math.min(length, w-done);
      var x = u[3] ? u[1]-done-take : u[0]+done;
      bg.fillRect(x, u[2], take, 2.4);
      head = {x:u[3] ? x : x+take, y:u[2]};
      done += take; length -= take;
      if(done >= w-.01){ ri++; done = 0; }
    }
    return head;
  }
  function frame(now){
    if(!visible){ running = false; return; }
    var dt = Math.max(0, Math.min(.05,(now-last)/1000)); last = now;
    var head = null;
    if(ri < runs.length) head = cut(total/5.5*dt); // the whole logo takes about 5.5 seconds
    else if((rest += dt) > 3) reset();
    g.drawImage(plate,0,0); g.drawImage(burn,0,0);
    if(head){
      if(sparks.length < 60) sparks.push({x:head.x,y:head.y,vx:(Math.random()-.5)*320,vy:-Math.random()*220,l:.25+Math.random()*.35});
      g.strokeStyle = 'rgba(255,50,40,.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(head.x, head.y-105); g.lineTo(head.x, head.y); g.stroke();
      g.fillStyle = '#2b313a'; g.strokeStyle = '#8794a3'; g.lineWidth = 3; g.fillRect(head.x-24,head.y-145,48,40); g.strokeRect(head.x-24,head.y-145,48,40);
      var glow = g.createRadialGradient(head.x,head.y,0,head.x,head.y,34);
      glow.addColorStop(0,'rgba(255,255,255,1)'); glow.addColorStop(.3,'rgba(255,60,45,.8)'); glow.addColorStop(1,'rgba(255,60,45,0)');
      g.fillStyle = glow; g.fillRect(head.x-34,head.y-34,68,68);
    }
    sparks = sparks.filter(function(s){ return (s.l -= dt) > 0; });
    g.strokeStyle = '#ffc45e'; g.lineWidth = 2.5;
    sparks.forEach(function(s){ s.vy += 600*dt; s.x += s.vx*dt; s.y += s.vy*dt; g.beginPath(); g.moveTo(s.x-s.vx*.02, s.y-s.vy*.02); g.lineTo(s.x,s.y); g.stroke(); });
    requestAnimationFrame(frame);
  }
  function wake(){ if(visible && !running && runs.length && !still){ running = true; last = performance.now(); requestAnimationFrame(frame); } }

  g.drawImage(plate,0,0);
  var logo = new Image();
  logo.onload = function(){
    var m = mk(), x = m.getContext('2d'), w = 430, h = w*logo.height/logo.width;
    x.drawImage(logo, (S-w)/2, (S-h)/2, w, h);
    var d = x.getImageData(0,0,S,S).data, flip = false;
    // Only the lettering is engraved (the faint "HE" behind it stays under the threshold). The fine script is
    // thickened so it reads at small size; the small caption below it is left as is.
    var solid = function(px,py){ return px>=0 && px<S && py>=0 && py<S && d[(py*S+px)*4+3] > 110; };
    var caption = (S-h)/2 + h*.63;
    var ink = function(px,py){ return solid(px,py) || (py < caption && (solid(px-2,py) || solid(px+2,py) || solid(px,py-2) || solid(px,py+2))); };
    for(var y=0;y<S;y+=2){
      var row = [], s = -1;
      for(var px=0;px<=S;px++){
        var inside = px<S && (ink(px,y) || ink(px,y+1));
        if(inside && s<0) s = px;
        if(!inside && s>=0){ row.push([s,px,y,flip]); total += px-s; s = -1; }
      }
      if(row.length){ if(flip) row.reverse(); runs = runs.concat(row); flip = !flip; }
    }
    if(still){ cut(1e9); g.drawImage(burn,0,0); } else wake();
  };
  logo.src = 'assets/logo.png';

  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; wake(); }, {threshold:.2}).observe(cv);
  else { visible = true; wake(); }
})();
