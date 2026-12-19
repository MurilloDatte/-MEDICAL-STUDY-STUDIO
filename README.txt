MEDICAL STUDY STUDIO — ESTRUTURA MULTIPÁGINA

Abrir index.html para o diretório de especialidades. Cada especialidade tem o seu próprio ficheiro HTML (por exemplo cardiologia.html, neurologia.html). pesquisa.html é uma página de pesquisa global que procura nos temas e indica a especialidade onde cada resultado está.

A barra “Áreas médicas” abre/fecha uma navegação lateral por grupos de especialidades. Em cada página de especialidade podes pesquisar os temas dessa área e adicionar notas, resumos, flashcards e recursos pessoais.

Executar localmente: python server.py e abrir http://127.0.0.1:8000.

Ficheiros comuns: style.css, script.js, workspace.js e search.js. Os conteúdos pessoais ficam no localStorage do browser/dispositivo; usa exportar/importar para cópias de segurança.

Nota: a pesquisa global pesquisa a biblioteca de temas incluída no projeto. Áreas sem temas iniciais aparecem como páginas próprias, prontas para receber conteúdo pessoal. Material educativo, não substitui orientação clínica.

NOVO: treinar.html (quiz, flashcards, associação) e i18n.js (PT/EN/ES/FR/DE). O idioma escolhido fica guardado no browser.
Os temas de estudo (script.js) continuam em português; a interface, nomes das especialidades e o modo Treinar estão traduzidos.

PYTHON: server.py guarda o progresso em progress.json (API /api/progress). sync.js liga o site ao servidor automaticamente; sem servidor, tudo continua a funcionar só com o browser.
