(function(){
  var $=function(id){return document.getElementById(id)};
  var P=(typeof PRODUCTS!=='undefined')?PRODUCTS:[];
  var straps=P.filter(function(p){return p.strap&&p.available!==false&&!p.sold});
  var SC=[{he:'שחור',hex:'#111'},{he:'כחול כהה',hex:'#1d2b53'},{he:'אפור',hex:'#777'},{he:'ירוק זית',hex:'#6b7355'}];
  [['silicone-apple','Apple Watch'],['silicone-samsung','Samsung Galaxy Watch'],['silicone-garmin','Garmin'],['silicone','שעון אחר, לפי דגם']].forEach(function(x){
    straps.push({id:x[0],name:{he:'רצועת סיליקון ספורט ל-'+x[1]},price:0,colors:SC});
  });
  var sz=$('egSize');[18,19,20,21,22,23,24].forEach(function(n){var o=document.createElement('option');o.value=n;o.textContent=n+(n===22?' (סטנדרטי)':'');if(n===22)o.selected=true;sz.appendChild(o)});
  var BUDGETS=[
    {id:'entry',he:'₪150 עד ₪250',min:150,max:250},
    {id:'mid',he:'₪350 עד ₪600',min:350,max:600},
    {id:'premium',he:'₪900 ומעלה',min:900,max:99999},
    {id:'custom',he:'תקציב אחר, נתאים יחד',min:0,max:0}
  ];
  var bs=$('egBudget');
  BUDGETS.forEach(function(b){var o=document.createElement('option');o.value=b.id;o.textContent=b.he;bs.appendChild(o)});
  ['egStrap','egStrap2'].forEach(function(id){
    var s=$(id);straps.forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=p.name.he+(p.price?' · ₪'+p.price:' · מחיר בהצעה');s.appendChild(o)});
  });
  $('egStrap').value='silicone-apple';$('egStrap2').value='strap-2';
  function budget(){return BUDGETS.filter(function(b){return b.id===bs.value})[0]}
  function type(){return document.querySelector('input[name=type]:checked').value}
  function strapById(id){return straps.filter(function(p){return p.id===id})[0]}
  var colorSel='';
  function renderColors(){
    var box=$('egColors');box.innerHTML='';colorSel='';
    var p=strapById($('egStrap').value);
    if(!p||!p.colors)return;
    p.colors.forEach(function(c,i){
      var l=document.createElement('label');
      l.innerHTML='<input type="radio" name="scolor" value="'+c.he+'"'+(i===0?' checked':'')+'><i class="eg-sw" style="background:'+c.hex+'"></i><span>'+c.he+'</span>';
      box.appendChild(l);
    });
    colorSel=p.colors[0].he;
  }
  function stockWatches(b){return P.filter(function(p){return !p.strap&&p.cat!=='kids'&&p.available!==false&&!p.sold&&(!b||!b.max||(p.price>=b.min&&p.price<=b.max))})}
  function fillWatches(){
    var w=$('egWatch'),b=budget();w.innerHTML='<option value="">בחירת שעון מהמלאי (לא חובה)</option>';
    stockWatches(b).forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=(p.brand?p.brand+' · ':'')+p.name.he+' · ₪'+p.price;w.appendChild(o)});
  }
  function watchHint(){
    var b=budget(),h=$('egWatchHint');
    if(!b||!b.max){h.textContent='ספרו לנו בהערות על התקציב, ונציע דגמים מתאימים.';return}
    var n=stockWatches(b);
    h.textContent=n.length?('כרגע במלאי '+n.length+' שעונים במלאי בטווח הזה, אפשר לבחור אחד מהם למעלה.'):'נתאים שעון בהזמנה מראש בטווח הזה.';
  }
  function summary(){
    var t=type(),q=Math.max(1,parseInt($('egQty').value,10)||1),b=budget(),L=[];
    $('egWatchBox').hidden=(t==='straps');
    $('egStrapBox').hidden=!(t==='straps'||t==='both');
    var tl={watch:'שעון',straps:'סט רצועות לשעון חכם',both:'שעון ורצועה נוספת',voucher:'שובר לבחירה עצמית'}[t];
    L.push('<div>'+tl+', '+q+' מתנות</div>');
    var est=0;
    if(t==='straps'||t==='both'){
      var a=strapById($('egStrap').value),c=strapById($('egStrap2').value);
      var sp=(a?a.price:0)+(t==='straps'&&c?c.price:0);
      est+=sp*q;
      L.push('<div>רצועות: '+(a?a.name.he:'')+(t==='straps'&&c?' ו'+c.name.he:'')+(colorSel?' ('+colorSel+')':'')+'</div><div>רוחב '+$('egSize').value+' מ״מ, אורך '+$('egLen').options[$('egLen').selectedIndex].text+'</div>');
    }
    if((t==='watch'||t==='both'||t==='voucher')&&b){
      var wp=$('egWatch').value?P.filter(function(p){return p.id===$('egWatch').value})[0]:null;
      if(wp&&t!=='voucher'){est+=wp.price*q;L.push('<div>שעון: '+wp.name.he+' · ₪'+wp.price+'</div>')}else est+=b.min*q;
      if(b.max)L.push('<div>תקציב לעובד: '+b.he+'</div>');
    }
    if($('egEngrave').checked)L.push('<div>כולל חריטה אישית</div>');
    L.push('<div>מחיר התחלתי משוער: <strong>'+(est?'₪'+est.toLocaleString('he-IL'):'לפי הצעה')+'</strong></div>');
    L.push('<div class="eg-note">המחיר הסופי כולל מע״מ ייקבע בהצעה, לפי הדגמים והכמות.</div>');
    $('egSum').innerHTML=L.join('');
    return {est:est,q:q};
  }
  document.querySelectorAll('#egTiers .eg-tier').forEach(function(btn){
    btn.addEventListener('click',function(){
      document.querySelectorAll('#egTiers .eg-tier').forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false')});
      bs.value=btn.getAttribute('data-tier');
      var r=document.querySelector('input[name=type][value=watch]');r.checked=true;
      fillWatches();watchHint();summary();
      $('quote').scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
  $('egStrap').addEventListener('change',function(){renderColors();summary()});
  $('egColors').addEventListener('change',function(e){colorSel=e.target.value;summary()});
  ['egStrap2','egQty','egEngrave','egBox','egSize','egLen','egWatch'].forEach(function(id){$(id).addEventListener('input',summary);$(id).addEventListener('change',summary)});
  bs.addEventListener('change',function(){fillWatches();watchHint();summary()});
  document.querySelectorAll('input[name=type]').forEach(function(r){r.addEventListener('change',summary)});
  fillWatches();renderColors();watchHint();summary();
  document.querySelectorAll('[data-gc]').forEach(function(b){b.addEventListener('click',function(){if(typeof buyNow==='function')buyNow(b.getAttribute('data-gc'))})});
  var row=$('gcRow');
  function gcMove(d){row.scrollBy({left:d*(row.querySelector('.eg-gc').offsetWidth+18)*-1,behavior:'smooth'})}
  $('gcPrev').addEventListener('click',function(){gcMove(1)});$('gcNext').addEventListener('click',function(){gcMove(-1)});
  var form=$('egForm'),msg=$('egMsg'),sending=false;
  form.addEventListener('submit',function(e){
    e.preventDefault();if(sending)return;
    var name=$('egName').value.trim(),email=$('egEmail').value.trim(),phone=$('egPhone').value.trim();
    msg.style.color='';
    if(!name||(!email&&!phone)){msg.textContent='נא למלא שם, ולפחות אימייל או טלפון.';msg.style.color='#e0a0a0';return}
    if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent='כתובת האימייל אינה תקינה.';msg.style.color='#e0a0a0';return}
    if(!$('egConsent').checked){msg.textContent='יש לאשר את מדיניות הפרטיות כדי לשלוח.';msg.style.color='#e0a0a0';return}
    var s=summary();
    var text='בקשת הצעת מחיר: מתנות לעובדים\n'+$('egSum').innerText.replace(/\n+/g,'\n')+'\nאריזת מתנה: '+($('egBox').checked?'כן':'לא')+
      '\nתאריך נדרש: '+($('egDate').value||'לא צוין')+'\nהערות: '+($('egNote').value||'אין');
    sending=true;$('egSend').disabled=true;msg.textContent='שולח...';
    var fd=new FormData();fd.append('access_key','95b8a106-1310-471e-be43-03182c258c41');fd.append('subject','בקשת הצעת מחיר: מתנות לעובדים, '+name);fd.append('from_name','HAY Watches');
    fd.append('name',name);fd.append('phone',phone||'לא צוין');if(email)fd.append('email',email);fd.append('message',text);
    (($('egWebsite').value)?Promise.resolve({ok:true,json:function(){return {success:true}}}):fetch('https://api.web3forms.com/submit',{method:'POST',body:fd}))
      .then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error();msg.textContent='הבקשה נשלחה. נחזור אליכם עם הצעת מחיר בהקדם.';form.reset();fillWatches();renderColors();summary();})
      .catch(function(){msg.textContent='השליחה נכשלה. אפשר להתקשר ל-08-9944449 או לכתוב ל-info@haywatches.co.il.';msg.style.color='#e0a0a0';})
      .then(function(){sending=false;$('egSend').disabled=false});
  });
})();
