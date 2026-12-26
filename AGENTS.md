---
description: Sincronizar mudanças estruturais entre CFIS e CFIS2
---

# Regras do Projeto CFIS

## Sincronização estrutural com CFIS2

Toda implementação ou ajuste de **cunho estrutural** feito em `CFIS` (como novos componentes compartilhados, layout, regras em `assets/css/cfis.css`, motor em `assets/js/cfis-core.js`, templates como `saiba-mais.html`, `assets/css/saiba-mais.css`, `assets/js/saiba-mais.js`, modos de exibição/tela cheia, impressão ou navegação) deve ser **automaticamente aplicado também** ao projeto irmão `/Users/pedrobrasil/ANTGRVT/CFIS2`.

Ao replicar para `CFIS2`:
- Preserve a identidade visual, paleta de cores, títulos e arquivos específicos de `CFIS2` (não sobrescreva tokens de cor ou textos exclusivos de `CFIS2`).
- Não replique automaticamente conteúdos didáticos específicos de módulos de Física I (`dados/saiba-mais/m*.js`, `modulos/m*.html`, bancos de questões) — apenas a **estrutura/funcionalidade** compartilhada.
- Quando houver dúvida se uma mudança é estrutural ou específica de conteúdo, pergunte ou informe claramente o que foi replicado em `CFIS2`.
