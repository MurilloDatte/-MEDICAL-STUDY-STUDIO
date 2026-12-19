/* Idiomas: pt, en, es, fr, de. Chave = texto original em PT; valor = en|es|fr|de */
(()=>{const LG=['pt','en','es','fr','de'],NAMES=['Português','English','Español','Français','Deutsch'];
const T={};`
Início=Home|Inicio|Accueil|Start
Especialidades=Specialties|Especialidades|Spécialités|Fachgebiete
Pesquisa=Search|Búsqueda|Recherche|Suche
Pesquisa global=Global search|Búsqueda global|Recherche globale|Globale Suche
Sobre=About|Acerca de|À propos|Über
Treinar=Train|Entrenar|S’entraîner|Trainieren
Áreas médicas=Medical areas|Áreas médicas|Domaines médicaux|Fachbereiche
Estuda medicina.=Study medicine.|Estudia medicina.|Étudie la médecine.|Studiere Medizin.
Com método.=With method.|Con método.|Avec méthode.|Mit Methode.
Explora especialidades, compreende conceitos, testa o teu raciocínio clínico e acompanha a tua revisão — tudo num só lugar.=Explore specialties, understand concepts, test your clinical reasoning and track your revision — all in one place.|Explora especialidades, comprende conceptos, pon a prueba tu razonamiento clínico y sigue tu repaso — todo en un solo lugar.|Explore les spécialités, comprends les concepts, teste ton raisonnement clinique et suis tes révisions — tout au même endroit.|Entdecke Fachgebiete, verstehe Konzepte, teste dein klinisches Denken und verfolge deine Wiederholung — alles an einem Ort.
Pesquisar conteúdos=Search content|Buscar contenidos|Rechercher des contenus|Inhalte suchen
Explorar biblioteca=Browse library|Explorar biblioteca|Explorer la bibliothèque|Bibliothek durchsuchen
Treinar para a prova=Train for the exam|Entrénate para el examen|Entraîne-toi pour l’examen|Für die Prüfung trainieren
temas iniciais=starter topics|temas iniciales|sujets de départ|Starthemen
áreas médicas=medical areas|áreas médicas|domaines médicaux|Fachbereiche
temas guardados=saved topics|temas guardados|sujets enregistrés|gespeicherte Themen
YOUR MEDICAL LEARNING SPACE=YOUR MEDICAL LEARNING SPACE|TU ESPACIO DE APRENDIZAJE MÉDICO|TON ESPACE D’APPRENTISSAGE MÉDICAL|DEIN MEDIZINISCHER LERNRAUM
Explora por especialidade=Explore by specialty|Explora por especialidad|Explore par spécialité|Nach Fachgebiet entdecken
Cada área tem a sua própria página, biblioteca e espaço para apontamentos pessoais.=Each area has its own page, library and space for personal notes.|Cada área tiene su propia página, biblioteca y espacio para apuntes personales.|Chaque domaine a sa propre page, sa bibliothèque et un espace pour tes notes.|Jedes Fachgebiet hat eine eigene Seite, Bibliothek und Platz für persönliche Notizen.
Aprender em cinco passos=Learn in five steps|Aprender en cinco pasos|Apprendre en cinq étapes|In fünf Schritten lernen
Cada tema usa a mesma estrutura para passar da compreensão à aplicação clínica.=Every topic uses the same structure to go from understanding to clinical application.|Cada tema usa la misma estructura para pasar de la comprensión a la aplicación clínica.|Chaque sujet suit la même structure, de la compréhension à l’application clinique.|Jedes Thema folgt derselben Struktur: vom Verstehen zur klinischen Anwendung.
Constrói uma base conceptual clara.=Build a clear conceptual base.|Construye una base conceptual clara.|Construis une base conceptuelle claire.|Baue eine klare Wissensbasis auf.
Explora exames e dados relevantes.=Explore tests and relevant data.|Explora pruebas y datos relevantes.|Explore les examens et données utiles.|Untersuche relevante Tests und Daten.
Organiza o raciocínio e as decisões.=Organise your reasoning and decisions.|Organiza el razonamiento y las decisiones.|Organise ton raisonnement et tes décisions.|Ordne dein Denken und deine Entscheidungen.
Recupera a informação sem consultar.=Retrieve information without looking.|Recupera la información sin consultar.|Retrouve l’information sans consulter.|Rufe Wissen ohne Nachschlagen ab.
Aplica o conhecimento em casos clínicos.=Apply knowledge to clinical cases.|Aplica el conocimiento en casos clínicos.|Applique tes connaissances à des cas cliniques.|Wende Wissen auf klinische Fälle an.
Biblioteca médica=Medical library|Biblioteca médica|Bibliothèque médicale|Medizinische Bibliothek
Pesquisa por doença, sintoma, exame, fármaco ou especialidade.=Search by disease, symptom, test, drug or specialty.|Busca por enfermedad, síntoma, prueba, fármaco o especialidad.|Recherche par maladie, symptôme, examen, médicament ou spécialité.|Suche nach Krankheit, Symptom, Untersuchung, Medikament oder Fachgebiet.
Todas as áreas=All areas|Todas las áreas|Tous les domaines|Alle Bereiche
Todas=All|Todas|Toutes|Alle
Especialidade=Specialty|Especialidad|Spécialité|Fachgebiet
Apenas guardados=Saved only|Solo guardados|Enregistrés uniquement|Nur gespeicherte
Não encontrámos esse tema=We couldn’t find that topic|No encontramos ese tema|Nous n’avons pas trouvé ce sujet|Dieses Thema wurde nicht gefunden
Tenta outro termo ou seleciona “Todas as áreas”.=Try another term or select “All areas”.|Prueba otro término o selecciona «Todas las áreas».|Essaie un autre terme ou choisis « Tous les domaines ».|Versuche einen anderen Begriff oder wähle „Alle Bereiche“.
ESTUDAR →=STUDY →|ESTUDIAR →|ÉTUDIER →|LERNEN →
Ferramenta de estudo — não substitui orientação clínica.=Study tool — does not replace clinical guidance.|Herramienta de estudio — no sustituye la orientación clínica.|Outil d’étude — ne remplace pas l’avis clinique.|Lernwerkzeug — ersetzt keine klinische Beratung.
Lista completa=Full list|Lista completa|Liste complète|Vollständige Liste
Clínicas=Clinical|Clínicas|Cliniques|Klinische
Cirúrgicas=Surgical|Quirúrgicas|Chirurgicales|Chirurgische
Diagnóstico e apoio=Diagnostics and support|Diagnóstico y apoyo|Diagnostic et appui|Diagnostik und Unterstützung
Outras áreas=Other areas|Otras áreas|Autres domaines|Weitere Bereiche
← Todas as especialidades=← All specialties|← Todas las especialidades|← Toutes les spécialités|← Alle Fachgebiete
Ver conteúdos ↓=View content ↓|Ver contenidos ↓|Voir les contenus ↓|Inhalte ansehen ↓
Estuda com método.=Study with method.|Estudia con método.|Étudie avec méthode.|Lerne mit Methode.
＋ Adicionar conteúdo=＋ Add content|＋ Añadir contenido|＋ Ajouter du contenu|＋ Inhalt hinzufügen
↓ Exportar notas e conteúdos=↓ Export notes and content|↓ Exportar notas y contenidos|↓ Exporter notes et contenus|↓ Notizen und Inhalte exportieren
↑ Importar cópia de segurança=↑ Import backup|↑ Importar copia de seguridad|↑ Importer une sauvegarde|↑ Sicherung importieren
O meu espaço de estudo=My study space|Mi espacio de estudio|Mon espace d’étude|Mein Lernbereich
As tuas notas, resumos, flashcards e recursos guardados neste dispositivo.=Your notes, summaries, flashcards and resources saved on this device.|Tus notas, resúmenes, flashcards y recursos guardados en este dispositivo.|Tes notes, résumés, flashcards et ressources enregistrés sur cet appareil.|Deine auf diesem Gerät gespeicherten Notizen, Zusammenfassungen, Karteikarten und Ressourcen.
Onde está=Where is|¿Dónde está|Où se trouve|Wo ist
o que procuras?=what you’re looking for?|lo que buscas?|ce que tu cherches ?|was du suchst?
Escreve para pesquisar na biblioteca médica.=Type to search the medical library.|Escribe para buscar en la biblioteca médica.|Écris pour chercher dans la bibliothèque médicale.|Tippe, um die medizinische Bibliothek zu durchsuchen.
Ex.: diabetes, dor torácica, anemia, ECG…=E.g. diabetes, chest pain, anemia, ECG…|Ej.: diabetes, dolor torácico, anemia, ECG…|Ex. : diabète, douleur thoracique, anémie, ECG…|z. B. Diabetes, Brustschmerz, Anämie, EKG…
Ex.: AVC, epilepsia, troponina, diabetes…=E.g. stroke, epilepsy, troponin, diabetes…|Ej.: ictus, epilepsia, troponina, diabetes…|Ex. : AVC, épilepsie, troponine, diabète…|z. B. Schlaganfall, Epilepsie, Troponin, Diabetes…
Cardiologia=Cardiology|Cardiología|Cardiologie|Kardiologie
Neurologia=Neurology|Neurología|Neurologie|Neurologie
Medicina Interna=Internal Medicine|Medicina Interna|Médecine interne|Innere Medizin
Medicina Geral e Familiar=General Practice|Medicina General y Familiar|Médecine générale|Allgemeinmedizin
Pediatria=Pediatrics|Pediatría|Pédiatrie|Pädiatrie
Dermatologia=Dermatology|Dermatología|Dermatologie|Dermatologie
Endocrinologia=Endocrinology|Endocrinología|Endocrinologie|Endokrinologie
Gastrenterologia=Gastroenterology|Gastroenterología|Gastro-entérologie|Gastroenterologie
Gastroenterologia=Gastroenterology|Gastroenterología|Gastro-entérologie|Gastroenterologie
Hepatologia=Hepatology|Hepatología|Hépatologie|Hepatologie
Nefrologia=Nephrology|Nefrología|Néphrologie|Nephrologie
Pneumologia=Pulmonology|Neumología|Pneumologie|Pneumologie
Reumatologia=Rheumatology|Reumatología|Rhumatologie|Rheumatologie
Hematologia=Hematology|Hematología|Hématologie|Hämatologie
Oncologia=Oncology|Oncología|Oncologie|Onkologie
Infecciologia=Infectious Diseases|Infectología|Maladies infectieuses|Infektiologie
Imunoalergologia=Immunoallergology|Inmunoalergología|Immuno-allergologie|Immunallergologie
Psiquiatria=Psychiatry|Psiquiatría|Psychiatrie|Psychiatrie
Geriatria=Geriatrics|Geriatría|Gériatrie|Geriatrie
Cirurgia Geral=General Surgery|Cirugía General|Chirurgie générale|Allgemeinchirurgie
Neurocirurgia=Neurosurgery|Neurocirugía|Neurochirurgie|Neurochirurgie
Ortopedia=Orthopedics|Ortopedia|Orthopédie|Orthopädie
Urologia=Urology|Urología|Urologie|Urologie
Ginecologia=Gynecology|Ginecología|Gynécologie|Gynäkologie
Obstetrícia=Obstetrics|Obstetricia|Obstétrique|Geburtshilfe
Ginecologia e Obstetrícia=Gynecology and Obstetrics|Ginecología y Obstetricia|Gynécologie-obstétrique|Gynäkologie und Geburtshilfe
Cirurgia Vascular=Vascular Surgery|Cirugía Vascular|Chirurgie vasculaire|Gefäßchirurgie
Angiologia=Angiology|Angiología|Angiologie|Angiologie
Radiologia=Radiology|Radiología|Radiologie|Radiologie
Medicina Nuclear=Nuclear Medicine|Medicina Nuclear|Médecine nucléaire|Nuklearmedizin
Patologia Clínica=Clinical Pathology|Patología Clínica|Pathologie clinique|Klinische Pathologie
Anatomia Patológica=Anatomical Pathology|Anatomía Patológica|Anatomie pathologique|Pathologie
Genética Médica=Medical Genetics|Genética Médica|Génétique médicale|Medizinische Genetik
Anestesiologia=Anesthesiology|Anestesiología|Anesthésiologie|Anästhesiologie
Medicina Intensiva=Intensive Care|Medicina Intensiva|Médecine intensive|Intensivmedizin
Urgência e Emergência=Urgent and Emergency Care|Urgencias y Emergencias|Urgences|Notfallmedizin
Medicina de Emergência=Emergency Medicine|Medicina de Emergencia|Médecine d’urgence|Notfallmedizin
Medicina Física e Reabilitação=Physical Medicine and Rehabilitation|Medicina Física y Rehabilitación|Médecine physique et réadaptation|Physikalische Medizin und Rehabilitation
Oftalmologia=Ophthalmology|Oftalmología|Ophtalmologie|Augenheilkunde
Otorrinolaringologia=Otolaryngology (ENT)|Otorrinolaringología|Oto-rhino-laryngologie|HNO-Heilkunde
Medicina do Trabalho=Occupational Medicine|Medicina del Trabajo|Médecine du travail|Arbeitsmedizin
Medicina Desportiva=Sports Medicine|Medicina Deportiva|Médecine du sport|Sportmedizin
Medicina Legal=Forensic Medicine|Medicina Legal|Médecine légale|Rechtsmedizin
Saúde Pública=Public Health|Salud Pública|Santé publique|Öffentliche Gesundheit
Farmacologia=Pharmacology|Farmacología|Pharmacologie|Pharmakologie
Nutrição Clínica=Clinical Nutrition|Nutrición Clínica|Nutrition clinique|Klinische Ernährung
Cuidados Paliativos=Palliative Care|Cuidados Paliativos|Soins palliatifs|Palliativmedizin
Estomatologia e Medicina Dentária=Stomatology and Dentistry|Estomatología y Odontología|Stomatologie et médecine dentaire|Stomatologie und Zahnmedizin
`.trim().split('\n').forEach(l=>{const i=l.indexOf('=');T[l.slice(0,i)]=l.slice(i+1).split('|')});
const P=[[/^(\d+) tema\(s\) disponível\(is\)$/,['$1 topic(s) available','$1 tema(s) disponible(s)','$1 sujet(s) disponible(s)','$1 Thema/Themen verfügbar']],[/^(\d+) temas? encontrados?$/,['$1 topic(s) found','$1 tema(s) encontrado(s)','$1 sujet(s) trouvé(s)','$1 Thema/Themen gefunden']],[/^Página criada · conteúdo a adicionar$/,['Page ready · content to add','Página creada · contenido por añadir','Page créée · contenu à ajouter','Seite erstellt · Inhalt folgt']]];
let idx=Math.max(0,LG.indexOf(localStorage.getItem('mss-lang')||navigator.language.slice(0,2)));
const tx=s=>{const v=T[s];return idx&&v?v[idx-1]:s};
window.L=idx;window.tx=tx;
const st=new WeakMap(),obs=new MutationObserver(run);
function tr(o){const k=o.trim();if(!idx)return o;if(T[k])return o.replace(k,T[k][idx-1]);for(const[r,v]of P)if(r.test(k))return o.replace(k,k.replace(r,v[idx-1]));return o}
function run(){obs.disconnect();const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName))continue;const r=st.get(n),o=r&&n.nodeValue===r.t?r.o:n.nodeValue,t=tr(o);if(t!==n.nodeValue)n.nodeValue=t;st.set(n,{o,t})}
 document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(a=>{if(!e.hasAttribute(a))return;const k='o'+a;if(e.dataset[k]===undefined)e.dataset[k]=e.getAttribute(a);e.setAttribute(a,tr(e.dataset[k]))}));
 document.documentElement.lang=LG[idx];const[a,...b]=(document.documentElement.dataset.t||(document.documentElement.dataset.t=document.title)).split(' | ');document.title=[tx(a),...b].join(' | ');
 obs.observe(document.body,{childList:true,subtree:true,characterData:true})}
function setup(){const nav=document.querySelector('.top-links');
 if(nav&&!nav.querySelector('[href="treinar.html"]'))nav.insertAdjacentHTML('beforeend','<a href="treinar.html">Treinar</a>');
 const hc=document.querySelector('.hero-copy');if(hc&&document.body.dataset.page==='directory')hc.insertAdjacentHTML('beforeend',' <a class="primary-link alt" href="treinar.html">Treinar para a prova <span>→</span></a>');
 const sel=document.createElement('select');sel.className='lang-select';sel.setAttribute('aria-label','Language');sel.innerHTML=LG.map((c,i)=>`<option value="${i}" title="${NAMES[i]}">${c.toUpperCase()}</option>`).join('');sel.value=idx;
 sel.onchange=()=>{idx=+sel.value;window.L=idx;localStorage.setItem('mss-lang',LG[idx]);run();window.dispatchEvent(new Event('langchange'))};
 const top=document.querySelector('.topbar');
 if(top){const b=top.querySelector('.brand');b&&top.prepend(b);const r=document.createElement('div');r.className='tb-right';top.append(r);r.append(sel);
  const m=document.getElementById('mobileMenu'),n=top.querySelector('.top-links');
  if(m&&n){r.append(m);m.setAttribute('aria-expanded','false');m.onclick=()=>m.setAttribute('aria-expanded',String(n.classList.toggle('open')));n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('open');m.setAttribute('aria-expanded','false')}})}
  const cur=location.pathname.split('/').pop()||'index.html';n&&n.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===cur)a.classList.add('active')})}
 run()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',setup):setup();
})();
