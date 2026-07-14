// Diyalog kuyruğu: setD, runD, stepD
function setD(w,t){dq=[];dcb=null;who.textContent=w;txt.textContent=t;more.textContent=''}
function runD(lines,cb){dq=lines.slice();dcb=cb||null;stepD()}
function stepD(){if(!dq.length){more.textContent='';let cb=dcb;dcb=null;if(cb)cb();return}let x=dq.shift();who.textContent=x[0];txt.textContent=x[1];more.textContent=dq.length||dcb?'▸ devam (Space)':''}
dialog.onclick=()=>{if(dq.length||dcb)stepD()};
/* ---------- FAL v2: Fincan Okuma ---------- */
const FS=['Kırık Dal','Kapı','Ay','Çapa','Sis'],FSg={'Kırık Dal':'🌿','Kapı':'🚪','Ay':'🌙','Çapa':'⚓','Sis':'🌫'},ME=['Geçmiş','Korku','Yol','Sır'],TO=['Teselli et','İma et','Üzerine git'];
let sf={},cupRot=0,rotDrag=null;
