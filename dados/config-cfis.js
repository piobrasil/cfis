/* =========================================================================
   CFIS — Central de Física • Configurações Gerais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_CONFIG = {
    sigla: 'CFIS',
    titulo: 'CFIS — Central de Física',
    subtitulo: 'Física Teórica e Experimental para o 1º semestre das Engenharias — 2027',
    professor: {
      nome: 'Prof. Dr. Pedro Ivo Brasil',
      email: 'pedro.brasil@fho.edu.br',
      foto: 'assets/img/prof-pedro-ivo.png',
      apresentacao: 'Doutor em Física e docente de Ciências Exatas e Engenharia. Apaixonado por conectar modelagem matemática, experimentação de bancada e tecnologia para formar engenheiros críticos e práticos.'
    },
    semestrePadrao: '2027/1',
    // Controla a exibição do Ato 4 (Mentoria de Turma) na Aula Inaugural
    exibirMentoria: true,
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-forms-gas.gs
    // Se vazia (''), o fluxo "+ Nova Turma" entra automaticamente em Modo Demonstração Local.
    formsWebAppUrl: 'https://script.google.com/macros/s/AKfycbzsV6N6LXid2S6T-UootXIjDKk77AtKv8IsPMZiAYC9H0oRjK0kiPl1gce5sWDbr6Nqtg/exec',
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-guru-gas.gs (Proxy Gemini)
    // Se vazia (''), o Guru atua em Modo Offline/Demo com dicas socráticas locais e cópia de prompt.
    guruWebAppUrl: 'https://script.google.com/macros/s/AKfycbyLh-8-83qNqMN_vXTlqo0nN7-umrOZPuSyMqrw0oT47dUKGodCqJly98DzSwnLnxdsQQ/exec',
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-classroom-gas.gs
    // O acesso é protegido por "Entrar com Google" (id_token validado no servidor) ou CLASSROOM_ADMIN_TOKEN.
    classroomWebAppUrl: 'https://script.google.com/macros/s/AKfycbyFeh8eUqgtdUVrmgYFo2-vm20Xtpc0NDgrU16qQ5a6ftDBVTCd_gEY_Ne2xo9OqENJ/exec',
    // OAuth 2.0 Client ID (Aplicativo da Web) para o botão "Entrar com Google" no painel Classroom.
    // É um identificador público (NUNCA coloque Client Secret aqui!).
    classroomGoogleClientId: '969767408018-2h7fsnu0ts71tl9oo4835ns9q8260vj8.apps.googleusercontent.com',
    // Senha local do professor para desbloqueio rápido dos cadeados em sala (Base64 de "cfis").
    // Nota: trata-se apenas de uma trava de UX no cliente (não é segurança de servidor).
    // A autenticação real do painel Google Classroom é validada no servidor via id_token.
    senhaProfessorB64: 'Y2Zpcw==',
    // Versão de assets para cache-busting determinístico (altere ao publicar novidades)
    assetVersion: '2026-12-26d',
    // Versão do armazenamento local
    storageVersion: 'v1'
  };
})();
