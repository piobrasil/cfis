# Guia de Integração — CFIS + Google Classroom (2027)

Arquitetura **híbrida**: a **Planilha-Mestre** (`CFIS • Classroom 2027`) no Google Drive guarda o histórico consolidado das 4 turmas, enquanto o botão **Classroom** na barra superior da CFIS permite operar tudo sem sair do portal.

---

## 1. Implantação (no projeto Apps Script já testado)

1. Abra o projeto **`CFIS — Classroom 2027`** em `script.google.com` (na conta `pedro.brasil@fho.edu.br`).
2. Confirme em **Serviços (+)** que **`Google Classroom API`** (identificador `Classroom`) está adicionado.
3. Substitua todo o código pelo conteúdo de [`scripts/cfis-classroom-gas.gs`](scripts/cfis-classroom-gas.gs) e salve (`Cmd + S`).
   - *(Se ainda não apagou a turma do teste rápido, você ainda pode rodar `limparTurmaDeTesteCFIS()` neste mesmo arquivo.)*
4. Selecione **`setupCFISClassroom`** no topo e clique em **Executar**.
   - Ele cria a Planilha-Mestre **`CFIS • Classroom 2027`** (com as abas `Turmas`, `Tarefas_Master`, `Publicacoes` e `Log`).
   - Ele gera e salva um **`CLASSROOM_ADMIN_TOKEN`** forte nas **Propriedades do Script**.
   - **Copie e guarde** o `ADMIN_TOKEN` e o link da planilha exibidos no Registro de Execução.
5. Clique em **Implantar → Nova implantação → Tipo: App da Web**:
   - **Executar como:** Eu (`pedro.brasil@fho.edu.br`)
   - **Quem tem acesso:** Qualquer pessoa *(a segurança real é garantida pelo `CLASSROOM_ADMIN_TOKEN` em toda requisição `POST`)*
6. Copie a URL terminada em `/exec` e cole em [`dados/config-cfis.js`](dados/config-cfis.js):
   ```js
   classroomWebAppUrl: 'https://script.google.com/macros/s/SEU_ID/exec',
   ```

> **Segurança:** nunca coloque o `CLASSROOM_ADMIN_TOKEN` (nem *Client Secret*) dentro de `config-cfis.js` ou no GitHub. No painel **Classroom**, o acesso fica salvo apenas em `sessionStorage` na aba aberta. Se precisar trocar o token, rode `rotacionarAdminTokenCFIS()` no Apps Script.

---

## 1.1. Ativar o botão "Entrar com Google" (sem digitar token — 5 min)

O back-end já suporta **autenticação dupla**: `id_token` oficial do Google (**preferencial**, validando `email_verified`, `aud` e `pedro.brasil@fho.edu.br`) ou `ADMIN_TOKEN` (*fallback*).

1. Acesse [Google Cloud Console → Credenciais](https://console.cloud.google.com/apis/credentials) *(pode ser em uma conta Google pessoal ou institucional; o que vale é o e-mail validado no servidor)*.
2. Crie um projeto (ex.: `CFIS Login`) e configure a **Tela de permissão OAuth** (tipo *Externo*, nome `CFIS — Central de Física`, seu e-mail de suporte).
3. Clique em **+ Criar credenciais → ID do cliente OAuth**:
   - **Tipo de aplicativo:** `Aplicativo da Web`
   - **Nome:** `CFIS GitHub Pages`
   - **Origens JavaScript autorizadas:**
     - `https://piobrasil.github.io`
     - *(opcional, se testar localmente)* `http://localhost:8000`
   - *(Não precisa preencher URIs de redirecionamento.)*
4. Copie o **ID do cliente** gerado (termina em `.apps.googleusercontent.com` — ele é **público**, não precisa esconder).
5. Cole esse `Client ID` em **2 lugares**:
   - No Apps Script **`CFIS — Classroom 2027`** → **Configurações do projeto → Propriedades do script**, adicione:
     - `GOOGLE_OAUTH_CLIENT_ID = seu_client_id.apps.googleusercontent.com`
     - *(Opcional)* `CLASSROOM_ALLOWED_EMAILS = pedro.brasil@fho.edu.br` *(aceita vários separados por vírgula)*
   - Em [`dados/config-cfis.js`](dados/config-cfis.js):
     ```js
     classroomGoogleClientId: 'seu_client_id.apps.googleusercontent.com',
     ```
6. Atualize o código do Apps Script com [`scripts/cfis-classroom-gas.gs`](scripts/cfis-classroom-gas.gs) e publique uma **Nova versão** em **Implantar → Gerenciar implantações → Editar (lápis) → Versão: Nova versão → Implantar** *(isso mantém a mesma URL `/exec`!)*.

> Pronto: ao clicar em **Classroom** na CFIS, aparecerá o botão oficial **"Fazer login com o Google"**. O script do Google só carrega quando você clica em **Classroom**, preservando o resto do portal 100% offline.

---

## 2. Como usar nas 4 turmas no 1º Trimestre

1. **Criar as 4 turmas (uma única vez):**
   - Clique em **Classroom → Turmas**, preencha `1A`, `1B`, `1C`, `1D` (com dia/horário) e mantenha marcada a criação dos **12 tópicos** (`Avisos & Cronograma`, `Avaliações (P1, P2 & AF)` e `M0` a `M9`).
   - A turma já nasce **`ACTIVE`**, e o botão **`QR`** projeta o código e o link direto de inscrição em sala.
2. **Disparo em lote (`1 → 4`):**
   - Abra a aba **Publicar (1→4)** — *dica: se abrir de dentro de um módulo (ex.: `M3`), o tópico e o botão **"Usar página atual"** já preenchem o módulo automaticamente!*
   - Escolha **Tarefa**, **Aviso** ou **Material**.
   - Marque as turmas desejadas e defina **prazo padrão** ou **prazo individual por turma** (ex.: turmas de segunda vs. quinta).
   - Recomendado começar em **`DRAFT` (Rascunho)** para conferir antes de liberar.
3. **Editar prazos ou publicar rascunhos:**
   - Na aba **Publicações & Prazos**, clique em **Editar** e escolha:
     - **Somente esta turma** (ex.: adiamento por feriado); ou
     - **Todas as turmas deste disparo** (ajuste geral em lote).
   - Todos os horários digitados são em **Brasília (UTC-3)** e convertidos automaticamente para UTC antes do envio à API.

---

## 3. Lembretes Importantes

- **Regra do Projeto Criador:** tarefas/materiais/avisos criados **manualmente** no site do Google Classroom não podem ser editados nem excluídos pela API (`PERMISSION_DENIED`). Crie pela CFIS tudo o que quiser controlar depois.
- **Planilha-Mestre:** pode abrir, filtrar e consultar livremente (o link fica fixo no topo do modal **Classroom**). Evite renomear os cabeçalhos da linha 1.
- **Próximo passo planejado (quando quiser evoluir):** aba de **Notas & Sincronização** (puxar notas de Google Forms Quiz → `draftGrade`, consolidar $A_i = 0{,}8 P_i + 0{,}2 AF_i$ e pré-correção assistida pelo Gemini via `cfis-guru-gas.gs`).
