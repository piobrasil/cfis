/* =========================================================================
   CFIS — Central de Física • Estrutura Curricular (Unidades e Módulos M0–M9)
   Prof. Dr. Pedro Ivo Brasil
   
   Como personalizar rapidamente:
   - visivel: false  → oculta a Unidade ou Módulo da grade e do menu lateral.
   - liberado: true  → controla o estado inicial do cadeado (o professor pode
                       abrir/fechar localmente em sala com a senha).
   - laboratorioAtivo: true → indica se o módulo possui simulação/bancada ativa.
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_ESTRUTURA = {
    disciplina: 'Física Teórica e Experimental I',
    ano: '2027',
    unidades: [
      {
        id: 'u1',
        numero: 1,
        titulo: 'Fundamentos & Cinemática 1D',
        descricao: 'Grandezas físicas, SI, metrologia, análise dimensional, movimentos retilíneos e derivadas aplicadas.',
        visivel: true,
        liberado: true,
        modulos: [
          {
            id: 'm0',
            codigo: 'M0',
            titulo: 'Introdução à Física, SI, Ordem de Grandeza & Metrologia',
            resumo: 'Sistema Internacional, notação científica, algarismos significativos e propagação de incertezas.',
            arquivo: 'modulos/m0-metrologia.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Paquímetro / Incertezas',
            presetLab: '',
            ods: ['ODS 4'],
            tbl: ''
          },
          {
            id: 'm1',
            codigo: 'M1',
            titulo: 'Análise Dimensional ("Momento LEGO")',
            resumo: 'Consistência de equações físicas, dimensões fundamentais [M], [L], [T] e modelagem por escalas.',
            arquivo: 'modulos/m1-dimensional.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: '',
            presetLab: '',
            ods: ['ODS 4'],
            tbl: ''
          },
          {
            id: 'm2',
            codigo: 'M2',
            titulo: 'Introdução à Cinemática & MRU',
            resumo: 'Referencial, deslocamento, velocidade escalar média, função horária s(t), gráficos e ponto de encontro.',
            arquivo: 'modulos/m2-mru.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Trilho de Ar / Tubo de Viscosidade',
            presetLab: 'mru',
            ods: ['ODS 4', 'ODS 7'],
            tbl: ''
          },
          {
            id: 'm3',
            codigo: 'M3',
            titulo: 'MUV & Análise Gráfica',
            resumo: 'Aceleração escalar, equações horárias, Torricelli, leitura de áreas e inclinações em gráficos.',
            arquivo: 'modulos/m3-muv.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Plano Inclinado + Smartphone/Phyphox',
            presetLab: 'mruv',
            ods: ['ODS 3', 'ODS 5'],
            tbl: 'TBL Usain Bolt'
          },
          {
            id: 'm4',
            codigo: 'M4',
            titulo: 'Derivadas na Cinemática & Otimização',
            resumo: 'Velocidade e aceleração instantâneas como derivadas, máximos, mínimos e interpretação física.',
            arquivo: 'modulos/m4-derivadas.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Análise de Perfis de Velocidade',
            presetLab: 'mruv',
            ods: ['ODS 7'],
            tbl: ''
          }
        ]
      },
      {
        id: 'u2',
        numero: 2,
        titulo: 'Movimentos 2D & Circular',
        descricao: 'Queda livre, lançamentos vertical, horizontal e oblíquo, vetores e cinemática rotacional.',
        visivel: true,
        liberado: false,
        modulos: [
          {
            id: 'm5',
            codigo: 'M5',
            titulo: 'Queda Livre, Lançamento Vertical e Horizontal',
            resumo: 'Aceleração gravitacional, independência de movimentos e tempo de voo.',
            arquivo: 'modulos/m5-queda-livre.html',
            status: 'em-breve',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Tempo de Reação com Régua',
            presetLab: 'queda',
            ods: [],
            tbl: 'TBL Espirro'
          },
          {
            id: 'm6',
            codigo: 'M6',
            titulo: 'Vetores & Lançamento Oblíquo',
            resumo: 'Decomposição vetorial, trigonometria aplicada, trajetória parabólica, alcance e altura máxima.',
            arquivo: 'modulos/m6-obliquo.html',
            status: 'em-breve',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Alvo Balístico',
            presetLab: '',
            ods: ['ODS 3'],
            tbl: ''
          },
          {
            id: 'm9',
            codigo: 'M9',
            titulo: 'Movimento Circular (MCU), Polias e Engrenagens',
            resumo: 'Velocidade angular, período, frequência, aceleração centrípeta e transmissão de movimento.',
            arquivo: 'modulos/m9-circular.html',
            status: 'em-breve',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Polias / Pêndulo Cônico',
            presetLab: '',
            ods: ['ODS 9'],
            tbl: ''
          }
        ]
      },
      {
        id: 'u3',
        numero: 3,
        titulo: 'Dinâmica',
        descricao: 'Leis de Newton, diagramas de corpo livre, molas, polias, atrito e plano inclinado.',
        visivel: true,
        liberado: false,
        modulos: [
          {
            id: 'm7',
            codigo: 'M7',
            titulo: 'Leis de Newton, Sistemas de Blocos, Polias e Lei de Hooke',
            resumo: 'Força resultante, massa, peso, tração, normal, sistemas acoplados e elasticidade linear.',
            arquivo: 'modulos/m7-newton.html',
            status: 'em-breve',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Lei de Hooke / Máquina de Atwood',
            presetLab: 'hooke',
            ods: ['ODS 9'],
            tbl: 'TBL Mars 2020 & Homem-Aranha'
          },
          {
            id: 'm8',
            codigo: 'M8',
            titulo: 'Força de Atrito & Plano Inclinado',
            resumo: 'Atrito estático e cinético, decomposição de forças em rampas e ângulo limite μe = tan θ.',
            arquivo: 'modulos/m8-atrito.html',
            status: 'em-breve',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Ângulo Limite (μe = tan θ)',
            presetLab: '',
            ods: ['ODS 9', 'ODS 10'],
            tbl: ''
          }
        ]
      }
    ]
  };
})();
