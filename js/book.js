// Defter ve söylenti panosu: rumorState, nextSteps, book
function rumorState(r){let doneSteps=r.steps.filter(s=>state.flags[s[0]]).length;if(doneSteps>=r.steps.length)return{st:r.doneState,p:100};if(doneSteps==0)return{st:'FISILTI',p:0};return{st:'İZ SÜRÜLÜYOR',p:Math.round(doneSteps/r.steps.length*100)}}
function nextSteps(){let out=[];RUMORS.forEach(r=>{if(r.hidden&&!state.flags[r.steps[0][0]])return;let s=r.steps.find(x=>!state.flags[x[0]]);if(s)out.push({r,s})});return out}
function book(){if(!state)return;
 let izler=nextSteps().map(x=>'<div class="entry">🧭 <b>'+x.r.icon+' '+x.s[1]+'</b><small>'+x.s[2]+'</small></div>').join('')||'<div class="entry">🧭 <b>Bütün izler sürüldü.</b><small>Finale hazırsın.</small></div>';
 let mini=state.clues.length?state.clues.slice(-2).reverse().map(id=>'<div class="entry"><b>'+CL[id].cat+': '+CL[id].title+'</b><small>'+CL[id].next+'</small></div>').join(''):'<div class="entry"><b>Henüz net bilgi yok.</b><small>Kahve sat, konuşmaları dinle, ana karakterlere iyi kahve yap.</small></div>';
 entries.innerHTML=izler+mini;
 rumorCards.innerHTML=RUMORS.filter(r=>!r.hidden||state.flags[r.steps[0][0]]).map(r=>{let rs=rumorState(r),cls=rs.p>=100?(r.doneState=='GERÇEK'?'solved':'busted'):'';
  let steps=r.steps.map(s=>'<small>'+(state.flags[s[0]]?'☑ '+s[1]:'☐ <b>'+s[1]+'</b> — <i>'+s[2]+'</i>')+'</small><br>').join('');
  return '<div class="rcard '+cls+'"><span class="st">'+rs.st+' · %'+rs.p+'</span><h4>'+r.icon+' '+r.title+'</h4>'+(rs.p>=100?'<p>'+r.doneTxt+'</p>':'<p>'+steps+'</p>')+'</div>'}).join('');
 let loreHtml=state.lore.length?state.lore.slice().reverse().map(i=>'<div class="entry"><b>🗞 '+LORE[i].t+'</b><small>'+LORE[i].h+'</small></div>').join(''):'<div class="entry"><small>Tezgâhta altın baloncuklara tıkla; kasabanın konuştuğu gerçek tarih buraya işlensin.</small></div>';
 bookEntries.innerHTML='<h3 style="margin:4px 0">Kulak Misafiri ('+state.lore.length+'/'+LORE.length+')</h3>'+loreHtml+'<h3 style="margin:10px 0 4px">İpuçları</h3>'+(state.clues.length?state.clues.slice().reverse().map(id=>{let c=CL[id];return '<div class="entry"><b>'+c.cat+': '+c.title+'</b><br>'+c.text+'<small>Sonraki bağ: '+c.next+'</small></div>'}).join(''):'<div class="entry"><b>Boş.</b></div>')}
function showTutOv(t,x){tutT.textContent=t;tutX.innerHTML=x;ov('#tutOv',1);sfx.paper()}
tutOK.onclick=()=>ov('#tutOv',0);
helpBtn.onclick=()=>{ov('#helpOv',1);sfx.paper()};helpClose.onclick=()=>ov('#helpOv',0);
openBook.onclick=()=>{book();ov('#bookOv',1);sfx.paper()};
bookClose.onclick=()=>ov('#bookOv',0);
$('#toShop').onclick=()=>{target={x:LOCS.kahvehane.x,y:LOCS.kahvehane.y,enter:'kahvehane'};view('#mapView')};
$('#endDay').onclick=()=>{if(!done()&&!endConfirm){endConfirm=true;$('#endDay').textContent='Hedef eksik — yine de bitir';return}endday(false)};
/* ---------- DÜKKAN ---------- */
