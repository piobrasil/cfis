# CFIS — Central de Física

Portal digital interativo para a disciplina de **Física Teórica e Experimental (1º semestre das Engenharias — 2027)**, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil**.

## 1. Características Técnicas
- **100% puro e offline (com PWA):** HTML5, CSS3 e JavaScript (ES6+) sem frameworks nem CDNs obrigatórias (KaTeX embutido em `assets/vendor/katex/`). Com `manifest.json` e `sw.js`, funciona offline no navegador após a primeira visita em HTTP/HTTPS.
- **Pronto para GitHub Pages:** Basta publicar a raiz do repositório.
- **Busca Global (`Ctrl+K` / `⌘K`):** Localiza instantaneamente módulos, fórmulas, sínteses, ferramentas e guias *Saiba Mais*.
- **Modo Escuro completo (WCAG AA+):** Tokens de alto contraste em `assets/css/cfis-extras.css`, fórmulas KaTeX nítidas, SVGs didáticos/canvas legíveis, helper `CFIS.temaCanvas()` e `@media print` sempre claro.
- **Progresso Local & Simulado Ativo:** Salvo em `localStorage` por módulo (slides visitados, tópicos *Saiba Mais* revisados e exercícios marcados no banco). No `simulado.html`, inclui raciocínio guiado + paleta de 23 símbolos, auto-checagem numérica (±2,5%), correção imediata pelo Guru, resolução oficial comentada em 5 etapas, **auto-salvamento de sessão** e **reforço de erros acumulados**.
- **Gaveta Professor:** Agrupa *Google Classroom*, *Gerador de Listas*, *Apresentação / Pitch* (modo slides compatível com *Conceito & Síntese*), *Forms & Votação Rápida* e *Aula Inaugural* no topo do `☰ Índice`.
- **Renderização nativa e Export PNG 2×:** Simulações, gráficos científicos, vetores padronizados (`CFIS.desenharSeta`), ícones e QR Codes gerados em `<canvas>`, SVG embutido e JS puro. Todos os simuladores de `M0`–`M9` possuem botão **Salvar PNG 2×** com marca d'água global (`CFIS.desenharMarcaDagua`).
- **Diálogos estilizados:** `CFIS.confirmar(...)` substitui `window.confirm` nativo em todo o portal, inclusive em modo projetor/tela cheia.
- **Saiba Mais integrado:** Guia expandido em todos os módulos (`M0`–`M9`), com retorno exato ao slide de origem (`?slide=N#conceito`), botão de **Copiar LaTeX**, marcação de tópico revisado e **Guru** contextual.

## 2. Estrutura de Pastas
```text
CFIS/
├── index.html                    # Tela inicial (Grade de Unidades e Módulos + progresso)
├── aula-inaugural.html           # Apresentação interativa em Atos (Capa + Atos 1–8)
├── lab-dados.html                # Laboratório de Dados (linearização, MMQ e PNG 2×)
├── saiba-mais.html               # Guia Expandido (M0–M9) com deduções, SVGs, exemplos e Guru
├── formulas.html                 # Folha de Fórmulas imprimível (1–2 págs. A4 c/ QR-Codes)
├── listas.html                   # Gerador de Listas em PDF (Aluno + Gabarito)
├── simulado.html                 # Simulado Cronometrado (Guru, 5 etapas, auto-save e erros)
├── pitch.html                    # Apresentação / Pitch (slides no Modo Projetor + PWA)
├── votar.html                    # Página mobile de Votação Rápida / Eleição
├── como-usar.html                # Tutorial de uso da plataforma
├── manifest.json                 # Manifesto PWA (+ ícones PNG 192/512/180 em assets/img/)
├── sw.js                         # Service Worker offline completo (inclui votar.html)
├── favicon.svg                   # Logotipo CFIS com arco parabólico afunilado
├── .github/workflows/check-cfis.yml # CI GitHub Actions rodando o validador automático
├── modulos/                      # 10 módulos completos (M0–M9, 4 abas cada)
│   ├── m0-metrologia.html
│   ├── m1-dimensional.html
│   ├── m2-mru.html               # Refatorado para reutilizar cfis-modulo-pratica.js
│   └── ... m9-circular.html
├── dados/
│   ├── config-cfis.js            # URLs GAS, OAuth Client ID, assetVersion e configs
│   ├── estrutura-fisica.js       # Unidades, perfis curriculares e revisão rápida
│   ├── bancada-atividades.js     # Atividades experimentais de bancada
│   ├── m0-questoes.js ... m9     # Bancos de questões (Prof., Aluno, SP e 11/6/4)
│   └── saiba-mais/m0.js ... m9   # Conteúdo expandido, deduções e SVGs autorais
├── assets/
│   ├── css/cfis.css              # Design system "Engenharia & Precisão"
│   ├── css/saiba-mais.css        # Estilos e impressão PDF do Saiba Mais
│   ├── vendor/katex/             # KaTeX 100% local (sem CDN)
│   └── js/
│       ├── cfis-core.js          # Núcleo, busca Ctrl+K, progresso, PNG 2×, PWA, confirmar
│       ├── cfis-modulo-pratica.js# Motor compartilhado da aba 4 (Exercícios & Prática)
│       ├── cfis-bancada-atividades.js
│       ├── cfis-classroom.js     # Hub Google Classroom (login Google + disparo 1→4)
│       ├── cfis-eleicao.js       # Votação Rápida / Eleição com QR Code
│       ├── cfis-guru.js          # Tutor socrático Gemini (proxy GAS + fallback offline)
│       ├── cfis-qrcode.js        # Gerador de QR Code nativo (ISO/IEC 18004)
│       ├── cfis-turmas.js        # Google Forms & resultados ao vivo
│       ├── saiba-mais.js         # Motor do guia expandido + copiar LaTeX + revisados
│       ├── lab-dados-*.js        # Matemática, plotagem HiDPI e app do Lab de Dados
│       └── m0-labs.js ... m9     # Simuladores interativos de cada módulo
├── tools/
│   └── check-cfis.py             # Validador automatizado (JS, HTML, módulos e paridade CFIS2)
└── scripts/                      # Google Apps Script (fora do repositório público via .gitignore)
    ├── cfis-classroom-gas.gs
    ├── cfis-forms-gas.gs
    └── cfis-guru-gas.gs
```

## 3. Validação Automatizada
Antes de publicar ou sincronizar com o projeto irmão `CFIS2`, execute:
```bash
python3 tools/check-cfis.py --parity ../CFIS2
```
O validador verifica sintaxe JS, referências/links locais, IDs duplicados, acessibilidade básica (`alt`, `noopener`), alinhamento 1:1 entre `.conceito-slide` e `dados/saiba-mais/m*.js`, uso obrigatório de `desenharMarcaDagua`, reutilização de `cfis-modulo-pratica.js` e paridade estrutural com `CFIS2`.

## 4. Visibilidade, Cadeados e Integrações
- **Ocultar módulos ou unidades:** em `dados/estrutura-fisica.js`, ajuste `visivel: false`.
- **Cadeados em sala:** clique no cadeado na tela inicial e informe a senha local (configurada via `senhaProfessorB64` em `dados/config-cfis.js`). *Nota: trata-se apenas de trava rápida de UX no cliente, não de segurança de servidor.*
- **Cache-busting:** atualize `assetVersion` em `dados/config-cfis.js` (e `CACHE_NAME` em `sw.js`) ao publicar novidades.
- **Integrações Google Apps Script (já configuradas em `dados/config-cfis.js`):**
  - **Guru (Gemini):** `guruWebAppUrl` (`scripts/cfis-guru-gas.gs`). Se vazio, opera em modo offline/demo.
  - **Forms & QR-Codes:** `formsWebAppUrl` (`scripts/cfis-forms-gas.gs` — veja [GUIA-FORMS-CFIS.md](GUIA-FORMS-CFIS.md)).
  - **Google Classroom:** `classroomWebAppUrl` + `classroomGoogleClientId` (`scripts/cfis-classroom-gas.gs` — veja [GUIA-CLASSROOM-CFIS.md](GUIA-CLASSROOM-CFIS.md)), com autenticação real via `id_token` validado no servidor.

## 5. Regra de Sincronização com `CFIS2`
Toda mudança **estrutural** em `CFIS` deve ser replicada em `/Users/pedrobrasil/ANTGRVT/CFIS2`, preservando a paleta índigo (`#243E6E`), títulos, namespaces (`cfis2_`) e conteúdos específicos de Física II (veja `AGENTS.md`).
