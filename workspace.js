/* Personal study workspace: notes, custom study topics and resource links.
   Data is saved in this browser using localStorage. Export JSON for backup. */
(() => {
  const KEY = 'mss-personal-library-v1';
  const $ = (s, root=document) => root.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(items)) items=[]; } catch { items=[]; }
  let editingId = null;

  function persist(){ localStorage.setItem(KEY, JSON.stringify(items)); renderPersonal(); }
  function addInterface(){
    const library = $('#library');
    const tools = document.createElement('div');
    tools.className='workspace-tools';
    tools.innerHTML=`<button class="action-button" id="addPersonalContent">＋ Adicionar conteúdo</button><button class="secondary-button" id="exportPersonal">↓ Exportar notas e conteúdos</button><button class="secondary-button" id="importPersonal">↑ Importar cópia de segurança</button><input id="importPersonalFile" type="file" accept="application/json,.json" hidden>`;
    const grid = $('#topicGrid');
    grid.insertAdjacentElement('beforebegin',tools);
    const heading=document.createElement('div'); heading.className='personal-heading';
    heading.innerHTML='<div><h3>O meu espaço de estudo</h3><p>As tuas notas, resumos, flashcards e recursos guardados neste dispositivo.</p></div>';
    const personalGrid=document.createElement('div'); personalGrid.id='personalGrid'; personalGrid.className='personal-grid';
    grid.insertAdjacentElement('afterend',heading); heading.insertAdjacentElement('afterend',personalGrid);
    const dlg=document.createElement('dialog'); dlg.id='personalDialog'; dlg.className='workspace-dialog';
    dlg.innerHTML=`<div class="dialog-top"><h2 id="personalDialogTitle">Adicionar conteúdo</h2><button type="button" class="close-button" id="closePersonal" aria-label="Fechar">×</button></div>
      <form id="personalForm"><label>Tipo de conteúdo<select id="personalType"><option value="note">Nota / resumo</option><option value="topic">Tema de estudo</option><option value="flashcard">Flashcard</option><option value="resource">Recurso / link</option></select></label>
      <label>Título<input id="personalTitle" maxlength="120" required placeholder="Ex.: Abordagem à hiponatremia"></label>
      <label>Área médica<input id="personalArea" maxlength="80" placeholder="Ex.: Nefrologia"></label>
      <label>Conteúdo<textarea id="personalBody" required placeholder="Escreve aqui as tuas notas, explicações, perguntas ou resumo…"></textarea></label>
      <label>Palavras-chave<input id="personalTags" maxlength="240" placeholder="Ex.: sódio, osmolaridade, diagnóstico"></label>
      <label>URL (opcional)<input id="personalUrl" type="url" placeholder="https://…"></label>
      <p class="hint">O conteúdo fica guardado neste browser/dispositivo. Usa “Exportar” para criar uma cópia de segurança e transferi-la para outro dispositivo.</p>
      <div class="form-actions"><button type="button" class="secondary-button" id="cancelPersonal">Cancelar</button><button class="action-button" type="submit">Guardar conteúdo</button></div></form>`;
    document.body.appendChild(dlg);
    $('#addPersonalContent').addEventListener('click',()=>openEditor(null,{area:($('#areaFilter')?.value||'all')==='all'?'':$('#areaFilter').value}));
    $('#closePersonal').onclick=$('#cancelPersonal').onclick=()=>dlg.close();
    $('#personalForm').addEventListener('submit',saveEditor);
    $('#exportPersonal').onclick=exportData;
    $('#importPersonal').onclick=()=>$('#importPersonalFile').click();
    $('#importPersonalFile').addEventListener('change',importData);
    $('#searchInput').addEventListener('input',renderPersonal);
    $('#areaFilter').addEventListener('change',renderPersonal);
    $('#savedOnly').addEventListener('change',renderPersonal);
    renderPersonal();
  }
  function openEditor(item=null, preset={}){
    editingId=item?.id||null;
    $('#personalDialogTitle').textContent=item?'Editar conteúdo':'Adicionar conteúdo';
    $('#personalType').value=item?.type||preset.type||'note';
    $('#personalTitle').value=item?.title||preset.title||'';
    $('#personalArea').value=item?.area||preset.area||'';
    $('#personalBody').value=item?.body||'';
    $('#personalTags').value=item?.tags||'';
    $('#personalUrl').value=item?.url||'';
    $('#personalDialog').showModal();
    setTimeout(()=>$('#personalTitle').focus(),50);
  }
  function saveEditor(e){
    e.preventDefault();
    const item={id:editingId||`personal-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,type:$('#personalType').value,title:$('#personalTitle').value.trim(),area:$('#personalArea').value.trim()||'Pessoal',body:$('#personalBody').value.trim(),tags:$('#personalTags').value.trim(),url:$('#personalUrl').value.trim(),updatedAt:new Date().toISOString()};
    if(!item.title||!item.body)return;
    const index=items.findIndex(x=>x.id===item.id); if(index>=0)items[index]=item;else items.unshift(item);
    persist(); $('#personalDialog').close();
  }
  function renderPersonal(){
    const host=$('#personalGrid'); if(!host)return;
    const q=($('#searchInput')?.value||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const area=$('#areaFilter')?.value||'all'; const onlySaved=$('#savedOnly')?.checked;
    const visible=items.filter(x=>{
      const hay=[x.title,x.area,x.body,x.tags,x.type].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      return (!q||hay.includes(q))&&(area==='all'||x.area===area)&&(!onlySaved||x.pinned);
    });
    host.innerHTML=visible.length?visible.map(x=>`<article class="personal-card"><span class="meta">${esc(label(x.type))} · ${esc(x.area)}</span><h4>${esc(x.title)}</h4><p>${esc(x.body)}</p>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener" class="meta">Abrir recurso ↗</a>`:''}<div class="personal-card-actions"><button class="secondary-button" data-edit="${esc(x.id)}">Editar</button><button class="secondary-button" data-pin="${esc(x.id)}">${x.pinned?'★ Guardado':'☆ Guardar'}</button><button class="secondary-button" data-delete="${esc(x.id)}">Eliminar</button></div></article>`).join(''):'<p class="hint">Ainda não adicionaste conteúdo pessoal que corresponda à pesquisa. Usa “Adicionar conteúdo” para criar notas, resumos, temas ou recursos.</p>';
    host.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openEditor(items.find(x=>x.id===b.dataset.edit)));
    host.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{const x=items.find(x=>x.id===b.dataset.pin);x.pinned=!x.pinned;persist()});
    host.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Eliminar este conteúdo?')){items=items.filter(x=>x.id!==b.dataset.delete);persist()}});
  }
  function label(t){return ({note:'NOTA / RESUMO',topic:'TEMA DE ESTUDO',flashcard:'FLASHCARD',resource:'RECURSO'})[t]||'CONTEÚDO';}
  function exportData(){const blob=new Blob([JSON.stringify({app:'Medical Study Studio',version:1,items},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='medical-study-studio-backup.json';a.click();URL.revokeObjectURL(url)}
  function importData(e){const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);const incoming=Array.isArray(data)?data:data.items;if(!Array.isArray(incoming))throw Error('invalid');const map=new Map(items.map(x=>[x.id,x]));incoming.forEach(x=>{if(x&&x.title&&x.body)map.set(x.id||`import-${Date.now()}-${Math.random()}`,x)});items=[...map.values()];persist();alert('Conteúdos importados com sucesso.');}catch{alert('Não foi possível importar. Seleciona um ficheiro JSON exportado pelo Medical Study Studio.')}e.target.value=''};reader.readAsText(file)}
  // Add a contextual note button inside every study-topic panel.
  const originalOpenTopic=window.openTopic;
  document.addEventListener('click',e=>{
    const tab=e.target.closest('[data-tab]');
    if(tab){setTimeout(addTopicNoteButton,0)}
  });
  const topicDialogObserver=new MutationObserver(()=>{if($('#topicDialog')?.open)setTimeout(addTopicNoteButton,0)});
  document.addEventListener('DOMContentLoaded',()=>{const d=$('#topicDialog');if(d)topicDialogObserver.observe(d,{attributes:true,attributeFilter:['open']})});
  function addTopicNoteButton(){
    const panel=$('#studyPanel'); if(!panel||panel.querySelector('.topic-personal-tools'))return;
    const title=$('#dialogTitle')?.textContent||'';const area=$('#dialogArea')?.textContent||'';
    const wrap=document.createElement('div');wrap.className='topic-personal-tools';
    const b=document.createElement('button');b.className='secondary-button';b.textContent='＋ Adicionar nota sobre este tema';b.onclick=()=>openEditor(null,{title:`Notas — ${title}`,area:area.charAt(0)+area.slice(1).toLowerCase(),type:'note'});
    wrap.appendChild(b);panel.insertAdjacentElement('afterbegin',wrap);
  }
  document.addEventListener('DOMContentLoaded',addInterface);
})();
