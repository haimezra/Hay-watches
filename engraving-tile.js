// Home page preview: a laser engraves the HAY Watches logo on a watch case back, in a loop.
(function(){
  var cv = document.getElementById('engLaser'); if(!cv || !cv.getContext) return;
  var g = cv.getContext('2d'), S = 600, C = S/2;
  var mk = function(){ var c = document.createElement('canvas'); c.width = c.height = S; return c; };
  var plate = mk(), burn = mk(), pg = plate.getContext('2d'), bg = burn.getContext('2d');
  var circle = function(c,r){ c.beginPath(); c.arc(C,C,r,0,Math.PI*2); };

  // steel case back on a black leather strap, sized like the watches in the photos beside it
  var bgr = pg.createRadialGradient(C,C,60,C,C,430);
  bgr.addColorStop(0,'#231d36'); bgr.addColorStop(1,'#0b0a11');
  pg.fillStyle = bgr; pg.fillRect(0,0,S,S);
  pg.fillStyle = '#141318'; pg.fillRect(192,0,216,S);
  pg.strokeStyle = 'rgba(190,185,205,.28)'; pg.lineWidth = 2; pg.setLineDash([9,8]);
  [208,392].forEach(function(x){ pg.beginPath(); pg.moveTo(x,0); pg.lineTo(x,S); pg.stroke(); });
  pg.setLineDash([]);
  var steel = function(x0,y0,x1,y1){ var s = pg.createLinearGradient(x0,y0,x1,y1); s.addColorStop(0,'#aab0b8'); s.addColorStop(.35,'#e3e6ea'); s.addColorStop(.65,'#7b828c'); s.addColorStop(1,'#b9bec6'); return s; };
  pg.fillStyle = steel(160,0,440,0); // lugs
  [[178,1],[378,1],[178,-1],[378,-1]].forEach(function(p){
    var x = p[0], y = C - p[1]*252, d = p[1];
    pg.beginPath(); pg.moveTo(x,y+d*90); pg.lineTo(x+6,y); pg.quadraticCurveTo(x+22,y-d*12,x+38,y); pg.lineTo(x+44,y+d*90); pg.fill();
  });
  pg.fillStyle = steel(0,262,0,338); pg.fillRect(530,266,34,68); // crown
  pg.shadowColor = 'rgba(0,0,0,.65)'; pg.shadowBlur = 34; pg.shadowOffsetY = 14;
  pg.fillStyle = steel(60,60,540,540); circle(pg,240); pg.fill();
  pg.shadowColor = 'transparent';
  var gr = pg.createLinearGradient(110,90,490,510);
  gr.addColorStop(0,'#939aa3'); gr.addColorStop(.48,'#dde1e6'); gr.addColorStop(1,'#80878f');
  pg.fillStyle = gr; circle(pg,220); pg.fill();
  pg.lineWidth = 1;
  for(var r=12;r<214;r+=3){ pg.strokeStyle = 'rgba(255,255,255,'+(.02+Math.random()*.09)+')'; circle(pg,r); pg.stroke(); }
  pg.strokeStyle = 'rgba(30,35,42,.45)'; pg.lineWidth = 2; circle(pg,192); pg.stroke();
  for(var i=0;i<6;i++){
    var a = i*Math.PI/3+Math.PI/6, sx = C+206*Math.cos(a), sy = C+206*Math.sin(a);
    pg.fillStyle = '#4a515a'; pg.beginPath(); pg.arc(sx,sy,8,0,Math.PI*2); pg.fill();
    pg.strokeStyle = '#c9ced5'; pg.lineWidth = 2; pg.beginPath(); pg.moveTo(sx-4,sy-4); pg.lineTo(sx+4,sy+4); pg.stroke();
  }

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
      bg.fillRect(x, u[2], take, 1.35);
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
    var m = mk(), x = m.getContext('2d'), w = 360, h = w*logo.height/logo.width;
    x.drawImage(logo, (S-w)/2, (S-h)/2, w, h);
    var d = x.getImageData(0,0,S,S).data, flip = false;
    // Only the lettering is engraved (the faint "HE" behind it stays under the threshold). The fine script is
    // thickened so it reads at small size; the small caption below it is left as is.
    var solid = function(px,py){ return px>=0 && px<S && py>=0 && py<S && d[(py*S+px)*4+3] > (py < (S-h)/2 + h*.63 ? 110 : 45); }; // the thin caption needs a lower cut-off
    var caption = (S-h)/2 + h*.63;
    var ink = function(px,py){ return solid(px,py) || (py < caption && (solid(px-2,py) || solid(px+2,py) || solid(px,py-2) || solid(px,py+2))); };
    for(var y=0;y<S;y++){
      var row = [], s = -1;
      for(var px=0;px<=S;px++){
        var inside = px<S && ink(px,y);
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
