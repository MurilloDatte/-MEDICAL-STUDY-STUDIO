/* Sincroniza o localStorage (chaves mss-*) com o servidor Python, se estiver a correr. */
(()=>{if(!/^https?:/.test(location.protocol))return;
const keys=()=>Object.keys(localStorage).filter(k=>k.startsWith('mss-'));
let tm,on=false;const push=()=>{if(!on)return;clearTimeout(tm);tm=setTimeout(()=>{const o={};keys().forEach(k=>o[k]=localStorage.getItem(k));fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).catch(()=>{})},800)};
const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===localStorage&&String(k).startsWith('mss-'))push()};
fetch('/api/progress').then(r=>r.ok?r.json():Promise.reject()).then(d=>{on=true;let ch=false;
 Object.entries(d).forEach(([k,v])=>{if(k.startsWith('mss-')&&typeof v==='string'&&localStorage.getItem(k)===null){set.call(localStorage,k,v);ch=true}});
 if(ch&&!sessionStorage.getItem('mss-synced')){sessionStorage.setItem('mss-synced','1');location.reload()}else push()}).catch(()=>{});
})();
