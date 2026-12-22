# CFIS — Central de Física

Portal digital interativo para a disciplina de **Física Teórica e Experimental (1º semestre das Engenharias — 2027)**, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil**.

## 1. Características Técnicas
- **100% puro e offline:** HTML5, CSS3 e JavaScript (ES6+) sem frameworks nem CDNs obrigatórias.
- **Pronto para GitHub Pages:** Basta publicar a raiz do repositório.
- **Renderização nativa:** Simulações, gráficos científicos, ícones e QR Codes gerados em `<canvas>`, SVG embutido e JS puro.
- **Marca d'água obrigatória global:** A função `CFIS.desenharMarcaDagua(ctx, width, height)` (em `assets/js/cfis-core.js`) assina automaticamente todas as simulações `<canvas>`, gráficos em tempo real e exportações PNG 2x com `"Prof. Dr. Pedro Ivo Brasil"`.

## 2. Estrutura de Pastas
```text
CFIS/
├── index.html                    # Tela inicial (Hero 2 colunas + Grade de Unidades/Módulos)
├── aula-inaugural.html           # Apresentação interativa em 5 Atos
├── lab-dados.html                # Laboratório de Dados (linearização e regressão linear)
├── favicon.svg                   # Logotipo CFIS com arco parabólico afunilado
├── modulos/
│   └── m2-mru.html               # Módulo template completo (4 abas + simulação MRU)
├── dados/
│   ├── config-cfis.js            # Configurações gerais, exibirMentoria e formsWebAppUrl
│   └── estrutura-fisica.js       # Unidades e Módulos M0–M9 (visivel / liberado / lab)
├── assets/
│   ├── css/cfis.css              # Design system "Engenharia & Precisão"
│   ├── img/prof-pedro-ivo.png    # Foto do docente (com fallback automático)
│   └── js/
│       ├── cfis-core.js          # Gaveta lateral, cadeados, projetor, abas, marca d'água
│       ├── cfis-qrcode.js        # Gerador de QR Code nativo (ISO/IEC 18004)
│       ├── cfis-turmas.js        # Modal + Nova Turma e gráficos de resultados ao vivo
│       ├── lab-dados-math.js     # Mínimos quadrados, incertezas, linearizações e presets
│       ├── lab-dados-plot.js     # Plotador HiDPI milimetrado, tooltip e export PNG 2x
│       └── lab-dados-app.js      # Controlador da interface do Laboratório de Dados
└── scripts/
    └── cfis-forms-gas.gs         # Back-end Google Apps Script para automação de Forms
```

## 3. Como Controlar Visibilidade, Cadeados e Mentoria
- **Ocultar módulos ou unidades:** Em `dados/estrutura-fisica.js`, altere `visivel: false` no item desejado. Ele deixará de aparecer na grade da página inicial e no menu lateral `☰ Índice`.
- **Liberar/fechar unidades em sala:** Clique no ícone de cadeado na tela inicial e informe a senha do professor (padrão local: `cfis`, configurável via `senhaProfessorB64` em `dados/config-cfis.js`).
- **Exibir/ocultar Ato 4 (Mentoria):** Em `dados/config-cfis.js`, ajuste `exibirMentoria: true` ou `false`.

## 4. Como Implantar o Guru (Tutor Gemini via Proxy Seguro)
O botão **Guru** aparece na barra superior de todas as páginas e abre uma segunda tela lateral integrada ao contexto do módulo atual (`window.CFIS_MODULO_CONTEXTO`). Enquanto `guruWebAppUrl` estiver vazia em `dados/config-cfis.js`, ele opera em **Modo Offline/Demo** (dicas socráticas locais em LaTeX + botão *Copiar*).

Para ativar o Gemini real (via **Interactions API** `v1beta/interactions`) sem expor sua chave no GitHub Pages:
1. Crie uma chave de API em [Google AI Studio](https://aistudio.google.com/apikey).
2. Acesse [Google Apps Script](https://script.google.com), crie um novo projeto e cole `scripts/cfis-guru-gas.gs`.
3. Em **Configurações do Projeto → Propriedades do script**, adicione:
   - `GEMINI_API_KEY = sua_chave_aqui`
   - *(Opcional)* `GEMINI_MODEL = gemini-3.6-flash` (o padrão já configurado é `gemini-3.5-flash-lite`, rápido e econômico para uso em sala).
4. Clique em **Implantar → Nova implantação → Tipo: App da Web** (*Executar como: Eu*; *Acesso: Qualquer pessoa*).
5. Teste abrindo a URL `/exec` gerada diretamente no navegador — ela deve retornar:
   ```json
   {"ok":true,"servico":"CFIS Guru (Gemini)","modelo":"gemini-3.5-flash-lite","configurado":true}
   ```
6. Cole a URL `/exec` em `dados/config-cfis.js`:
   ```js
   guruWebAppUrl: 'https://script.google.com/macros/s/SEU_ID/exec',
   ```

## 5. Como Implantar a Automação "+ Nova Turma" (Google Apps Script)
Enquanto `formsWebAppUrl` estiver vazio (`''`) em `dados/config-cfis.js`, o portal opera em **Modo Demonstração Local** (gera QR Code válido e gráficos simulados em tempo real para teste imediato).

Para conectar ao seu Google Drive e Google Forms reais:
1. Crie um Google Forms-modelo para cada tipo desejado (ex.: *Raio-X da Turma*, *Diagnóstica Inicial*, *Feedback de Aula*, *Autoavaliação Bimestral*).
2. Copie o **ID** de cada formulário da URL (trecho entre `/d/` e `/edit`).
3. Abra `scripts/cfis-forms-gas.gs` e preencha o objeto `TEMPLATE_FORMS_MAP` (e, opcionalmente, `PASTA_DESTINO_ID`).
4. Acesse [Google Apps Script](https://script.google.com), crie um novo projeto e cole o conteúdo de `scripts/cfis-forms-gas.gs`.
5. Clique em **Implantar → Nova implantação → Tipo: App da Web**:
   - **Executar como:** Eu
   - **Quem tem acesso:** Qualquer pessoa
6. Autorize as permissões do Google Drive e Forms quando solicitado.
7. Copie a URL gerada (terminada em `/exec`) e cole em `dados/config-cfis.js`:
   ```js
   formsWebAppUrl: 'https://script.google.com/macros/s/SEU_ID/exec',
   ```

O script cria cópias nomeadas no padrão `CFIS • [Tipo] • [Turma] • [Ano] • [Campus]` via `doPost` e retorna as respostas agregadas em JSON via `doGet?formId=...` para atualização automática a cada 10s.
