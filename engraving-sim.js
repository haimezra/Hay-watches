// Interactive laser-engraving preview at the top of /engraving, with "send to the shop".
// The design travels in the e-mail as a link (#d=...) that rebuilds it here; a JPEG is attached when the form plan allows it.
(function(){
  var cv = document.getElementById('lzCanvas'); if(!cv) return;
  var $ = function(id){ return document.getElementById(id); };
  var g = cv.getContext('2d'), W = 1200, H = 700;
  var mk = function(){ var c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  var plate = mk(), burn = mk(), pg = plate.getContext('2d'), bg = burn.getContext('2d');
  var SURF = {
    back:    {he:'שעון (גב הקייס)', cols:['#8d949d','#c9ced5','#767d86'], char:'rgba(38,42,48,.92)', halo:'rgba(30,34,40,.16)', smoke:'190,195,205'},
    metal:   {he:'מתכת שחורה', cols:['#1c2026','#2b3038','#15181d'], char:'rgba(225,232,238,.93)', halo:'rgba(180,195,210,.12)', smoke:'150,160,175'},
    leather: {he:'עור', cols:['#8a5230','#6d3d22','#7c482a'], char:'rgba(35,16,8,.92)', halo:'rgba(60,28,12,.25)', smoke:'185,170,160'}
  };
  var MODES = {both:'מתאר ומילוי', line:'מתאר בלבד'};
  var FONTS = {secular:{n:'Secular One', w:400, he:'קלאסי עבה'}, varela:{n:'Varela Round', w:400, he:'מעוגל'}, fredoka:{n:'Fredoka', w:600, he:'מעוגל רך'}, mplus:{n:'M PLUS Rounded 1c', w:700, he:'מעוגל מודגש'}, playpen:{n:'Playpen Sans Hebrew', w:600, he:'כתב יד מעוגל'}, rubik:{n:'Rubik', w:600, he:'מודרני'}, frank:{n:'Frank Ruhl Libre', w:700, he:'קלאסי עם תגים'}, suez:{n:'Suez One', w:400, he:'יוקרתי'}, amatic:{n:'Amatic SC', w:700, he:'כתב יד דק'}, karantina:{n:'Karantina', w:700, he:'גבוה וצר'}};
  var SPEED = 2.2, BEAM = '255,50,40'; // fixed: half of the old speed range, red beam
  var mat = SURF.back, jobs = [], ji = 0, pos = {x:W-100, y:120}, on = false, hot = [], sparks = [], smoke = [], image = null, drag = null, strokes = [], engravedText = '';
  var R = function(a,b){ return a + Math.random()*(b-a); };
  var surf = function(){ return $('lzSurface').value; };

  function circle(c, x, y, r){ c.beginPath(); c.arc(x, y, r, 0, Math.PI*2); }
  function drawPlate(){
    var k = surf(); mat = SURF[k];
    pg.clearRect(0,0,W,H);
    var gr = pg.createLinearGradient(k==='back'?300:0, 0, k==='back'?900:W, H);
    mat.cols.forEach(function(c,i){ gr.addColorStop(i/2, c); });
    if(k === 'back'){ // round steel case back with crown, lugs and screws
      pg.fillStyle = '#101317'; pg.fillRect(0,0,W,H);
      pg.fillStyle = '#4a515a';
      [[420,0],[700,0],[420,610],[700,610]].forEach(function(p){ pg.fillRect(p[0],p[1],80,90); });
      pg.fillRect(930,315,52,70);
      pg.fillStyle = '#6b727b'; circle(pg,600,350,342); pg.fill();
      pg.fillStyle = gr; circle(pg,600,350,318); pg.fill();
      for(var r=20; r<300; r+=4){ pg.strokeStyle = 'rgba(255,255,255,'+R(.02,.09)+')'; pg.lineWidth = 1; circle(pg,600,350,r); pg.stroke(); }
      pg.strokeStyle = 'rgba(30,35,42,.55)'; pg.lineWidth = 3; circle(pg,600,350,272); pg.stroke();
      for(var i=0;i<6;i++){ var a = i*Math.PI/3 + Math.PI/6; pg.fillStyle = 'rgba(30,35,42,.7)'; circle(pg,600+295*Math.cos(a),350+295*Math.sin(a),9); pg.fill(); }
    } else {
      pg.fillStyle = gr; pg.fillRect(0,0,W,H);
      for(var n=0;n<1400;n++){ pg.fillStyle = 'rgba(255,255,255,'+R(.01,.05)+')'; pg.fillRect(R(-100,W), R(0,H), k==='leather'?R(1,4):R(20,160), 1.5); }
    }
  }

  function mask(){
    var m = mk(), x = m.getContext('2d', {willReadFrequently:true}), back = surf()==='back';
    var maxW = back ? 450 : 1040, maxH = back ? 330 : 480;
    x.fillStyle = '#fff'; x.fillRect(0,0,W,H);
    if(image){
      var s = Math.min(maxW/image.width, maxH/image.height), w = image.width*s, h = image.height*s;
      x.drawImage(image, (W-w)/2, (H-h)/2, w, h);
    } else {
      var words = engravedText.split(/\s+/), lines = [engravedText], size = back ? 150 : 300;
      if(back && words.length > 1 && engravedText.length > 9){ // two balanced lines on the round back
        var best = 1e9;
        for(var i=1;i<words.length;i++){ var a = words.slice(0,i).join(' '), b = words.slice(i).join(' '), len = Math.max(a.length,b.length); if(len<best){ best = len; lines = [a,b]; } }
      }
      x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
      var f = FONTS[$('lzFont').value];
      var font = function(){ x.font = f.w+' '+size+'px "'+f.n+'", Rubik, sans-serif'; };
      var wide = function(){ return Math.max.apply(null, lines.map(function(l){ return x.measureText(l).width; })); };
      font();
      while(wide() > maxW && size > 30){ size -= 4; font(); }
      x.fillStyle = '#000';
      lines.forEach(function(l,i){ x.fillText(l, W/2, H/2 + (i-(lines.length-1)/2)*size*1.15 + size*.06); });
    }
    var d = x.getImageData(0,0,W,H).data;
    return function(px,py){ var i = (py*W+px)*4; return d[i]*.3 + d[i+1]*.6 + d[i+2]*.1; };
  }

  // marching squares: closed outline paths
  function contours(v){
    var S = 2, nx = W/S-1, ny = H/S-1, pts = new Map(), adj = new Map(), T = 128;
    var cross = function(x0,y0,x1,y1){ var k = x0+','+y0+','+x1+','+y1; if(!pts.has(k)){ var a = v(x0,y0), b = v(x1,y1), t = (T-a)/(b-a); pts.set(k,{x:x0+(x1-x0)*t, y:y0+(y1-y0)*t}); } return k; };
    var link = function(a,b){ if(!adj.has(a)) adj.set(a,[]); if(!adj.has(b)) adj.set(b,[]); adj.get(a).push(b); adj.get(b).push(a); };
    for(var j=0;j<ny;j++) for(var i=0;i<nx;i++){
      var x = i*S, y = j*S, c = [v(x,y)<T, v(x+S,y)<T, v(x+S,y+S)<T, v(x,y+S)<T], e = [];
      if(c[0]!==c[1]) e.push(cross(x,y,x+S,y));
      if(c[1]!==c[2]) e.push(cross(x+S,y,x+S,y+S));
      if(c[2]!==c[3]) e.push(cross(x,y+S,x+S,y+S));
      if(c[3]!==c[0]) e.push(cross(x,y,x,y+S));
      if(e.length>1) link(e[0],e[1]);
      if(e.length>3) link(e[2],e[3]);
    }
    var seen = new Set(), out = [];
    adj.forEach(function(_, start){
      if(seen.has(start)) return;
      var path = [], k = start;
      while(k){ seen.add(k); path.push(pts.get(k)); k = adj.get(k).find(function(n){ return !seen.has(n); }); }
      if(path.length>6){ path.push(path[0]); path.max = Math.max.apply(null, path.map(function(p){ return p.x; })); out.push(path); }
    });
    return out.sort(function(a,b){ return b.max-a.max; });
  }

  function start(){
    var v = mask(), mode = $('lzMode').value; jobs = [];
    if(mode !== 'line'){
      var flip = true;
      for(var y=2;y<H;y+=3){
        var runs = [], s = -1;
        for(var x=0;x<=W;x++){ var inside = x<W && v(x,y)<128; if(inside && s<0) s = x; if(!inside && s>=0){ runs.push([s,x]); s = -1; } }
        if(!runs.length) continue;
        if(flip) runs.reverse();
        runs.forEach(function(r){ jobs.push({p:[{x:flip?r[1]:r[0], y:y},{x:flip?r[0]:r[1], y:y}], w:3.3, s:6}); });
        flip = !flip;
      }
    }
    if(mode !== 'fill') contours(v).forEach(function(p){ jobs.push({p:p, w:1.8, s:1}); });
    ji = 0; jobs.forEach(function(j){ j.i = 0; }); bg.clearRect(0,0,W,H); hot = []; strokes = [];
  }

  function etch(a,b,w,now){
    bg.lineCap = 'round';
    [[mat.halo,w*1.8],[mat.char,w]].forEach(function(c){ bg.strokeStyle = c[0]; bg.lineWidth = c[1]; bg.beginPath(); bg.moveTo(a.x,a.y); bg.lineTo(b.x,b.y); bg.stroke(); });
    hot.push({a:a,b:b,w:w,t:now});
    if(Math.random()<.5 && sparks.length<150) sparks.push({x:b.x,y:b.y,vx:R(-260,260),vy:R(-330,80),life:R(.2,.7)});
    if(Math.random()<.1 && smoke.length<60) smoke.push({x:b.x,y:b.y,vx:R(-12,22),vy:R(-60,-25),r:R(4,9),life:1});
  }

  function step(budget, now){
    on = false;
    while(budget>0 && ji<jobs.length){
      var j = jobs[ji], t = j.p[j.i], dx = t.x-pos.x, dy = t.y-pos.y, d = Math.hypot(dx,dy);
      var cutting = j.i>0, rate = cutting ? j.s : 8, move = Math.min(d, budget*rate);
      var n = d ? {x:pos.x+dx*move/d, y:pos.y+dy*move/d} : {x:t.x, y:t.y};
      if(cutting){ etch(pos, n, j.w, now); on = true; }
      pos = n; budget -= move/rate;
      if(d-move<.01){ if(++j.i>=j.p.length) ji++; }
    }
  }

  // Laser sound is always on; browsers only allow audio after the visitor's first touch or click.
  var ac, gain;
  function sound(){
    var A = window.AudioContext || window.webkitAudioContext; if(!A) return;
    if(!ac){
      ac = new A();
      var buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), ch = buf.getChannelData(0);
      for(var i=0;i<ch.length;i++) ch[i] = (Math.random()*2-1)*(Math.random()<.02?1:.18);
      var src = ac.createBufferSource(), fl = ac.createBiquadFilter(); src.buffer = buf; src.loop = true; fl.type = 'highpass'; fl.frequency.value = 2200;
      gain = ac.createGain(); gain.gain.value = 0; src.connect(fl); fl.connect(gain); gain.connect(ac.destination); src.start();
    }
    if(ac.state === 'suspended') ac.resume();
  }
  ['pointerdown','click','keydown'].forEach(function(t){ $('design').addEventListener(t, sound, true); });

  function glow(x,y,r,color){ var gr = g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,color); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x-r,y-r,r*2,r*2); }
  var last = performance.now(), visible = true, running = false;
  function frame(now){
    if(!visible){ running = false; if(gain) gain.gain.value = 0; return; }
    var dt = Math.max(0, Math.min(.05, (now-last)/1000)); last = now;
    if(drag) on = true; else step(520*SPEED*dt, now);
    if(gain) gain.gain.setTargetAtTime(on ? .25 : 0, ac.currentTime, .02);
    var col = BEAM;
    g.globalCompositeOperation = 'source-over'; g.drawImage(plate,0,0); g.drawImage(burn,0,0);
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    hot = hot.filter(function(h){ return now-h.t<900; });
    hot.forEach(function(h){ var k = 1-(now-h.t)/900; g.strokeStyle = 'rgba(255,'+(40+200*k*k|0)+','+(180*Math.pow(k,6)|0)+','+(.7*k)+')'; g.lineWidth = h.w+2*k; g.beginPath(); g.moveTo(h.a.x,h.a.y); g.lineTo(h.b.x,h.b.y); g.stroke(); });
    sparks = sparks.filter(function(s){ return (s.life-=dt)>0; });
    sparks.forEach(function(s){ var ox = s.x, oy = s.y; s.vy += 700*dt; s.x += s.vx*dt; s.y += s.vy*dt; g.strokeStyle = 'rgba(255,'+(160+s.life*120|0)+',80,'+Math.min(1,s.life*3)+')'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(ox-s.vx*.012, oy-s.vy*.012); g.lineTo(s.x,s.y); g.stroke(); });
    g.globalCompositeOperation = 'source-over';
    smoke = smoke.filter(function(s){ return (s.life-=dt*.6)>0; });
    smoke.forEach(function(s){ s.x += s.vx*dt; s.y += s.vy*dt; s.r += 22*dt; glow(s.x,s.y,s.r,'rgba('+mat.smoke+','+(.16*s.life)+')'); });
    if(on || ji<jobs.length){ // laser head is shown only while working, so the finished design stays clear
      var x = pos.x, y = pos.y, hy = y-130;
      g.fillStyle = 'rgba(10,12,15,.8)'; g.fillRect(0,hy-42,W,14); g.fillStyle = 'rgba(160,175,190,.5)'; g.fillRect(0,hy-42,W,2);
      g.fillStyle = '#2b313a'; g.strokeStyle = '#8794a3'; g.lineWidth = 2; g.fillRect(x-32,hy-58,64,52); g.strokeRect(x-32,hy-58,64,52);
      g.fillStyle = '#8794a3'; g.beginPath(); g.moveTo(x-16,hy-6); g.lineTo(x+16,hy-6); g.lineTo(x+6,hy+12); g.lineTo(x-6,hy+12); g.fill();
      g.fillStyle = on ? 'rgb('+col+')' : '#3a424d'; circle(g,x,hy-32,6); g.fill();
      if(on){
        g.globalCompositeOperation = 'lighter';
        [[14,.12],[6,.35],[2,1]].forEach(function(l){ g.strokeStyle = 'rgba('+col+','+(l[1]*R(.8,1))+')'; g.lineWidth = l[0]; g.beginPath(); g.moveTo(x,hy+12); g.lineTo(x,y); g.stroke(); });
        glow(x,y,R(45,65),'rgba('+col+',.75)'); glow(x,y,R(10,16),'rgba(255,255,255,1)'); g.globalCompositeOperation = 'source-over';
      }
    }
    requestAnimationFrame(frame);
  }
  function wake(){ if(!running && visible){ running = true; last = performance.now(); requestAnimationFrame(frame); } }

  var at = function(e){ var r = cv.getBoundingClientRect(); return {x:Math.round((e.clientX-r.left)*W/r.width), y:Math.round((e.clientY-r.top)*H/r.height)}; };
  cv.onpointerdown = function(e){ cv.setPointerCapture(e.pointerId); ji = jobs.length; drag = pos = at(e); strokes.push([[drag.x,drag.y]]); };
  cv.onpointermove = function(e){
    if(!drag) return;
    var p = at(e); if(Math.hypot(p.x-drag.x, p.y-drag.y) < 6) return;
    etch(drag,p,4,performance.now()); drag = pos = p; strokes[strokes.length-1].push([p.x,p.y]);
  };
  cv.onpointerup = cv.onpointercancel = function(){ drag = null; };

  function loadFont(){
    var f = FONTS[$('lzFont').value];
    var p = document.fonts && document.fonts.load ? document.fonts.load(f.w+' 100px "'+f.n+'"', engravedText || 'שלום') : Promise.resolve();
    return Promise.race([p, new Promise(function(r){ setTimeout(r,1500); })]).catch(function(){});
  }
  var turn = 0;
  function redo(){ var t = ++turn; drawPlate(); loadFont().then(function(){ if(t === turn){ start(); wake(); } }); }
  $('lzForm').onsubmit = function(e){ e.preventDefault(); image = null; $('lzFile').value = ''; engravedText = $('lzText').value.trim() || 'HAY'; redo(); };
  $('lzClear').onclick = function(){ jobs = []; ji = 0; strokes = []; hot = []; image = null; engravedText = ''; $('lzFile').value = ''; bg.clearRect(0,0,W,H); wake(); };
  $('lzSurface').onchange = redo;
  $('lzMode').onchange = redo;
  $('lzFont').onchange = redo;
  $('lzFile').onchange = function(e){
    var f = e.target.files[0]; if(!f) return;
    var rd = new FileReader(); // data: URL, blob: images are blocked by the site's security policy
    rd.onload = function(){ var i = new Image(); i.onload = function(){ image = i; redo(); }; i.src = rd.result; };
    rd.readAsDataURL(f);
  };

  // ---------- send the design to the shop ----------
  $('lzChoose').onclick = function(){ $('lzSend').hidden = false; $('lzSend').scrollIntoView({behavior:'smooth', block:'nearest'}); $('lzName').focus({preventScroll:true}); };

  function designLink(){
    var d = {s:surf(), m:$('lzMode').value, f:$('lzFont').value};
    if(jobs.length && !image) d.t = engravedText;
    if(strokes.length) d.p = strokes.slice(0,60).map(function(s){ return s.filter(function(_,i){ return i%2===0 || i===s.length-1; }).slice(0,120); });
    return location.origin + location.pathname + '#d=' + encodeURIComponent(JSON.stringify(d));
  }
  function snapshot(){
    step(1e9, performance.now()); sparks = []; smoke = []; hot = []; on = false; // finish the engraving first
    var c = mk(), x = c.getContext('2d'); x.drawImage(plate,0,0); x.drawImage(burn,0,0);
    return new Promise(function(res){ c.toBlob(res, 'image/jpeg', .85); });
  }
  var sending = false;
  $('lzSend').onsubmit = async function(e){
    e.preventDefault(); if(sending) return;
    var name = $('lzName').value.trim(), phone = $('lzPhone').value.trim(), msg = $('lzMsg');
    var say = function(t,bad){ msg.textContent = t; msg.style.color = bad ? '#ff9d9d' : ''; };
    if(!name || phone.replace(/\D/g,'').length < 9){ say('נא למלא שם וטלפון תקין.', true); return; }
    if(!$('lzConsent').checked){ say('יש לאשר את מדיניות הפרטיות כדי לשלוח.', true); return; }
    if(!jobs.length && !strokes.length){ say('אין עדיין חריטה. כתבו טקסט ולחצו "חרוט".', true); return; }
    sending = true; say('שולח...');
    var logo = !!image;
    var details = 'איפה לחרוט: ' + SURF[surf()].he + '\nטקסט: ' + (logo ? 'לוגו שהלקוח העלה' : (jobs.length ? engravedText : 'ציור ביד חופשית')) +
      '\nסגנון: ' + MODES[$('lzMode').value] + (logo ? '' : '\nגופן: ' + FONTS[$('lzFont').value].he + ' (' + FONTS[$('lzFont').value].n + ')') + (strokes.length ? '\nכולל ציור ביד חופשית' : '');
    var build = function(file){
      var fd = new FormData();
      fd.append('access_key','95b8a106-1310-471e-be43-03182c258c41');
      fd.append('subject','חריטה חדשה מהאתר: ' + name);
      fd.append('from_name','HAY Watches');
      fd.append('name', name); fd.append('phone', phone);
      fd.append('message', details);
      fd.append('צפייה בחריטה', designLink());
      if(file) fd.append('attachment', file, 'engraving.jpg');
      return fd;
    };
    var post = function(fd){ return fetch('https://api.web3forms.com/submit', {method:'POST', body:fd}).then(function(r){ return r.json(); }).then(function(j){ return !!j.success; }).catch(function(){ return false; }); };
    try{
      var blob = await snapshot(); wake();
      var withImage = await post(build(blob)), ok = withImage || await post(build(null));
      if(!ok) throw new Error('send');
      say(logo && !withImage ? 'הפרטים נשלחו. את קובץ הלוגו שלחו לנו בוואטסאפ: 08-9944449.' : 'החריטה נשלחה אלינו. נחזור אליכם בהקדם.');
      $('lzName').value = ''; $('lzPhone').value = ''; $('lzConsent').checked = false;
    }catch(err){ say('השליחה נכשלה. אפשר להתקשר ל-08-9944449.', true); }
    sending = false;
  };

  // A link from the shop's e-mail rebuilds the customer's design
  var saved = null;
  try{ if(location.hash.indexOf('#d=')===0) saved = JSON.parse(decodeURIComponent(location.hash.slice(3))); }catch(e){}
  if(saved){ if(SURF[saved.s]) $('lzSurface').value = saved.s; if(MODES[saved.m]) $('lzMode').value = saved.m; if(FONTS[saved.f]) $('lzFont').value = saved.f; }
  engravedText = saved ? String(saved.t || '').slice(0,40) : $('lzText').value;
  if(saved && engravedText) $('lzText').value = engravedText;

  drawPlate();
  loadFont().then(function(){
    if(!saved || engravedText) start();
    if(saved && Array.isArray(saved.p)){
      step(1e9, performance.now());
      strokes = saved.p.slice(0,60);
      strokes.forEach(function(s){ for(var i=1;i<s.length;i++) etch({x:+s[i-1][0],y:+s[i-1][1]}, {x:+s[i][0],y:+s[i][1]}, 4, 0); });
      sparks = []; smoke = []; hot = [];
    }
    wake();
  });
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; wake(); }).observe(cv);
})();
