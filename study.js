/* Treinar: quiz, flashcards e associação, a partir dos temas e dos flashcards pessoais. */
(()=>{const S={};`
title=Treinar para a prova|Train for the exam|Entrénate para el examen|Entraîne-toi pour l’examen|Für die Prüfung trainieren
sub=Escolhe um assunto e um jogo. As perguntas vêm dos temas da biblioteca e dos teus flashcards.|Pick a subject and a game. Questions come from the library topics and your own flashcards.|Elige un tema y un juego. Las preguntas salen de la biblioteca y de tus flashcards.|Choisis un sujet et un jeu. Les questions viennent de la bibliothèque et de tes flashcards.|Wähle ein Thema und ein Spiel. Die Fragen stammen aus der Bibliothek und deinen Karteikarten.
subject=Assunto|Subject|Tema|Sujet|Thema
all=Todos os assuntos|All subjects|Todos los temas|Tous les sujets|Alle Themen
whole=tudo|everything|todo|tout|alles
questions=perguntas|questions|preguntas|questions|Fragen
cards=flashcards|flashcards|flashcards|flashcards|Karteikarten
quiz=Simulado|Quiz|Simulacro|Quiz|Quiz
quizd=10 perguntas de escolha múltipla com feedback e sequência.|10 multiple-choice questions with feedback and streak.|10 preguntas de opción múltiple con feedback y racha.|10 questions à choix multiple avec feedback et série.|10 Multiple-Choice-Fragen mit Feedback und Serie.
flash=Flashcards|Flashcards|Flashcards|Flashcards|Karteikarten
flashd=Vira o cartão, marca o que sabes e repete o que falhaste.|Flip the card, mark what you know and repeat what you missed.|Da la vuelta, marca lo que sabes y repite lo que fallaste.|Retourne la carte, marque ce que tu sais et répète ce que tu as raté.|Karte umdrehen, Gewusstes markieren, Fehler wiederholen.
match=Associar|Match-up|Emparejar|Associer|Zuordnen
matchd=Liga cada pergunta à resposta certa o mais depressa possível.|Link each question to its answer as fast as you can.|Une cada pregunta con su respuesta lo más rápido posible.|Relie chaque question à sa réponse le plus vite possible.|Verbinde jede Frage so schnell wie möglich mit der Antwort.
matchhelp=Toca numa pergunta e depois na resposta correspondente.|Tap a question, then its matching answer.|Toca una pregunta y luego su respuesta.|Touche une question puis sa réponse.|Tippe eine Frage an, dann die passende Antwort.
empty=Sem conteúdo suficiente neste assunto. Escolhe outro ou adiciona flashcards na página da especialidade.|Not enough content for this subject. Pick another or add flashcards on the specialty page.|No hay suficiente contenido en este tema. Elige otro o añade flashcards en la página de la especialidad.|Pas assez de contenu pour ce sujet. Choisis-en un autre ou ajoute des flashcards.|Zu wenig Inhalt für dieses Thema. Wähle ein anderes oder füge Karteikarten hinzu.
exit=Sair|Exit|Salir|Quitter|Beenden
right=Correto.|Correct.|Correcto.|Correct.|Richtig.
wrong=Não é a melhor opção.|Not the best option.|No es la mejor opción.|Ce n’est pas la meilleure option.|Nicht die beste Option.
next=Seguinte|Next|Siguiente|Suivant|Weiter
finish=Terminar|Finish|Terminar|Terminer|Beenden
correct=certas|correct|correctas|correctes|richtig
best=Melhor resultado|Best score|Mejor resultado|Meilleur score|Bestes Ergebnis
again=Jogar de novo|Play again|Jugar de nuevo|Rejouer|Nochmal spielen
review=Rever erros|Review mistakes|Repasar errores|Revoir les erreurs|Fehler wiederholen
menu=Menu|Menu|Menú|Menu|Menü
question=Pergunta|Question|Pregunta|Question|Frage
answer=Resposta|Answer|Respuesta|Réponse|Antwort
flip=Toca para ver a resposta|Tap to reveal the answer|Toca para ver la respuesta|Touche pour voir la réponse|Tippen, um die Antwort zu sehen
know=Sei|I know it|Lo sé|Je sais|Gewusst
again2=Repetir|Repeat|Repetir|Répéter|Wiederholen
time=Tempo|Time|Tiempo|Temps|Zeit
errors=erros|mistakes|errores|erreurs|Fehler
`.trim().split('\n').forEach(l=>{const i=l.indexOf('=');S[l.slice(0,i)]=l.slice(i+1).split('|')});
const t=k=>S[k][window.L]||S[k][0],$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
let sub=localStorage.getItem('mss-sub')||'all',timer;
function pick(){const[k,v]=sub.split(':'),ok=(a,id)=>sub==='all'||(k==='a'&&a===v)||(k==='t'&&id===v),cards=[],mcq=[];
 TOPICS.filter(x=>ok(x.area,x.id)).forEach(x=>{(x.recall||[]).forEach(r=>cards.push({q:r[0],a:r[1],area:x.area}));(x.quiz||[]).forEach(q=>mcq.push(q))});
 J('mss-personal-library-v1',[]).filter(p=>p.type==='flashcard'&&(sub==='all'||(k==='a'&&p.area===v))).forEach(p=>cards.push({q:p.title,a:p.body,area:p.area}));
 const pool=TOPICS.flatMap(x=>(x.recall||[]).map(r=>({a:r[1],area:x.area})));
 cards.forEach(c=>{const d=shuf(pool.filter(y=>y.a!==c.a)).sort((x,y)=>(y.area===c.area)-(x.area===c.area)).slice(0,3).map(y=>y.a),o=shuf([c.a,...d]);mcq.push({q:c.q,o,a:o.indexOf(c.a),e:c.a})});
 return{cards,mcq}}
function menu(){clearInterval(timer);const d=pick(),areas=[...new Set(TOPICS.map(x=>x.area))];
 app.innerHTML=`<div class="st-bar"><label>${t('subject')}<select id="sub"><option value="all">${t('all')}</option>${areas.map(a=>`<optgroup label="${esc(tx(a))}"><option value="a:${esc(a)}">${esc(tx(a))} — ${t('whole')}</option>${TOPICS.filter(x=>x.area===a).map(x=>`<option value="t:${x.id}">${esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select></label><span class="st-meta">${d.mcq.length} ${t('questions')} · ${d.cards.length} ${t('cards')}</span></div><div class="st-modes">${[['quiz','❓'],['flash','🗂'],['match','🧩']].map(([m,i])=>`<button class="st-mode" data-m="${m}"><span>${i}</span><b>${t(m)}</b><small>${t(m+'d')}</small></button>`).join('')}</div><p class="st-meta" id="emp" hidden>${t('empty')}</p>`;
 $('#sub').value=sub;$('#sub').onchange=e=>{sub=e.target.value;localStorage.setItem('mss-sub',sub);menu()};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m,n=m==='quiz'?d.mcq.length:d.cards.length;if(n<(m==='match'?2:1))return $('#emp').hidden=false;({quiz,flash,match})[m](d)})}
const end=(h,btns)=>{app.innerHTML=`<div class="st-end">${h}<div>${btns.map(([i,l,f])=>`<button class="${i?'action-button':'secondary-button'}" data-b="${l}">${t(l)}${f.n??''}</button> `).join('')}</div></div>`;btns.forEach(([,l,f])=>app.querySelector(`[data-b="${l}"]`).onclick=f)};
function quiz(d,qs){const list=qs||shuf(d.mcq).slice(0,10);let i=0,ok=0,bad=[],run=0,best=0;
 const next=()=>{if(i>=list.length)return fin();const q=list[i];
  app.innerHTML=`<div class="st-top"><span>${i+1}/${list.length}</span><span>🔥 ${run}</span><button class="st-link" id="x">${t('exit')}</button></div><div class="st-prog"><i style="width:${i/list.length*100}%"></i></div><h3 class="st-q">${esc(q.q)}</h3>${shuf(q.o.map((_,j)=>j)).map(j=>`<button class="quiz-option" data-j="${j}">${esc(q.o[j])}</button>`).join('')}<p class="quiz-feedback"></p><div id="nx"></div>`;
  $('#x').onclick=menu;app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const r=+b.dataset.j===q.a;app.querySelectorAll('[data-j]').forEach(o=>{o.disabled=true;if(+o.dataset.j===q.a)o.classList.add('correct')});
   if(r){ok++;best=Math.max(best,++run)}else{b.classList.add('wrong');bad.push(q);run=0}
   app.querySelector('.quiz-feedback').textContent=t(r?'right':'wrong')+' '+(q.e||'');$('#nx').innerHTML=`<button class="action-button" id="n">${t(i+1<list.length?'next':'finish')} →</button>`;$('#n').onclick=()=>{i++;next()}})};
 const fin=()=>{const p=Math.round(ok/list.length*100),sc=J('mss-scores',{});if(!qs)sc[sub]=Math.max(sc[sub]||0,p);localStorage.setItem('mss-scores',JSON.stringify(sc));
  end(`<div class="st-score">${p}%</div><p>${ok}/${list.length} ${t('correct')} · 🔥 ${best}</p><p class="st-meta">${t('best')}: ${sc[sub]||p}%</p>`,[[1,'again',()=>quiz(d)],...(bad.length?[[0,'review',()=>quiz(d,bad)]]:[]),[0,'menu',menu]])};next()}
function flash(d){let q=shuf(d.cards),n=q.length,known=0,flip=false;
 const draw=()=>{if(!q.length)return end(`<div class="st-score">🎉</div><p>${n} ${t('cards')}</p>`,[[1,'again',()=>flash(d)],[0,'menu',menu]]);const c=q[0];
  app.innerHTML=`<div class="st-top"><span>${known}/${n} ✓</span><button class="st-link" id="x">${t('exit')}</button></div><div class="st-prog"><i style="width:${known/n*100}%"></i></div><button class="st-card${flip?' flip':''}" id="c"><small>${t(flip?'answer':'question')}</small><p>${esc(flip?c.a:c.q)}</p>${flip?'':`<em>${t('flip')}</em>`}</button>${flip?`<div class="st-rate"><button class="secondary-button" id="no">✗ ${t('again2')}</button><button class="action-button" id="yes">✓ ${t('know')}</button></div>`:''}`;
  $('#x').onclick=menu;$('#c').onclick=()=>{flip=!flip;draw()};if(flip){$('#yes').onclick=()=>{q.shift();known++;flip=false;draw()};$('#no').onclick=()=>{q.push(q.shift());flip=false;draw()}}};draw()}
function match(d){const set=shuf(d.cards).slice(0,6),B=(x,i,s)=>`<button class="quiz-option" data-i="${i}" data-s="${s}">${esc(x)}</button>`;let sel=null,left=set.length,err=0,t0=Date.now();
 app.innerHTML=`<div class="st-top"><span>⏱ <b id="tm">0</b>s</span><span>✗ <b id="er">0</b></span><button class="st-link" id="x">${t('exit')}</button></div><p class="st-meta">${t('matchhelp')}</p><div class="st-match"><div>${shuf(set.map((c,i)=>[c.q,i])).map(([x,i])=>B(x,i,'q')).join('')}</div><div>${shuf(set.map((c,i)=>[c.a,i])).map(([x,i])=>B(x,i,'a')).join('')}</div></div>`;
 clearInterval(timer);timer=setInterval(()=>{const e=$('#tm');e?e.textContent=((Date.now()-t0)/1000|0):clearInterval(timer)},500);$('#x').onclick=menu;
 app.querySelectorAll('.st-match button').forEach(b=>b.onclick=()=>{if(!sel||sel.dataset.s===b.dataset.s){sel&&sel.classList.remove('sel');sel=b;return b.classList.add('sel')}
  const a=sel;sel=null;if(a.dataset.i===b.dataset.i){[a,b].forEach(e=>{e.classList.remove('sel');e.classList.add('correct');e.disabled=true});if(!--left){clearInterval(timer);setTimeout(()=>end(`<div class="st-score">${(Date.now()-t0)/1000|0}s</div><p>${err} ${t('errors')}</p>`,[[1,'again',()=>match(d)],[0,'menu',menu]]),600)}}
  else{err++;$('#er').textContent=err;[a,b].forEach(e=>e.classList.add('wrong'));setTimeout(()=>[a,b].forEach(e=>e.classList.remove('wrong','sel')),500)}})}
const head=()=>{$('#sh1').textContent=t('title');$('#ssub').textContent=t('sub')};
const go=()=>{head();menu()};window.addEventListener('langchange',go);go()})();
