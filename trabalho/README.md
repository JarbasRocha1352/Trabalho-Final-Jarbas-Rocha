# API de Cinema

API RESTful desenvolvida em **Node.js**, **TypeScript** e **Express 5**, utilizando **Prisma ORM 7** com banco de dados **MySQL** (`api_cinema`) e documentação **OpenAPI 3 / Swagger UI**.

---

## Descrição do Tema

O projeto consiste em uma API RESTful para gerenciamento do catálogo de filmes de cinema (`Cinema / filmes`). A aplicação permite listar filmes (com busca textual, filtro, ordenação e paginação), consultar um filme específico por `id`, cadastrar novos filmes, atualizar registros de forma completa (`PUT`) ou parcial (`PATCH`), remover filmes (`DELETE`) e consultar rotas extras do domínio, seguindo arquitetura em camadas, validação de dados, regras de negócio e tratamento padronizado de erros em JSON.

---

## Lista de Rotas

Servidor local padrão: `http://localhost:3000` (conforme a variável `PORTA` definida no `.env`).

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/filmes` | Lista os filmes cadastrados com suporte a busca textual, filtro (`emCartaz`, `classificacao`), ordenação e paginação (`{ dados, total, pagina, limite }`) |
| `GET` | `/filmes/estatisticas` | Rota específica do domínio de filmes registrada antes de `/:id` (retorna totais de filmes em cartaz e fora de cartaz) |
| `GET` | `/filmes/:id` | Busca um filme específico pelo `id` numérico |
| `POST` | `/filmes` | Cadastra um novo filme (retorna `201` com `Location`) |
| `PUT` | `/filmes/:id` | Substitui/atualiza os dados completos de um filme existente |
| `PATCH` | `/filmes/:id` | Atualiza parcialmente os dados de um filme existente |
| `DELETE` | `/filmes/:id` | Remove um filme do catálogo |
| `GET` | `/docs` | Documentação interativa via Swagger UI a partir de `docs/openapi.yaml` |

---

## Regras de Negócio e Status

| Regra de Negócio | Status | Detalhes |
| :--- | :--- | :--- |
| Validação de payload na criação (`POST /filmes`) e atualização (`PUT` / `PATCH`) | Implementada | Valida campos obrigatórios, formatos e tipos de dados antes da persistência |
| Validação do parâmetro `id` na rota | Implementada | Rejeita identificadores inválidos ou não numéricos (`400`) |
| Regra de valor (ex.: `precoIngresso` e `duracaoMinutos` válidos) | Implementada | Responde `422` quando a regra de valor é violada |
| Regra de unicidade (ex.: título único no catálogo) | Implementada | Responde `409` em caso de duplicidade |
| Regra de estado que impede operação (ex.: filme em cartaz não pode ser removido) | Implementada | Responde `409` quando o estado atual do filme bloqueia a ação |
| Tratamento de recurso não encontrado (`404`) | Implementada | Retorna erro padronizado em JSON quando o `id` informado não existe |
| Exigência de `Content-Type: application/json` (`415`) | Implementada | Bloqueia requisições de escrita sem cabeçalho JSON válido |
| Métodos não permitidos (`405`) e tratamento global de erros | Implementada | Centralizado no middleware `tratarErros` sempre em JSON |
| Relacionamento 1:N com `Sessao` e rota `/filmes/:id/sessoes` | Removida | Funcionalidade bônus descartada; arquivos, schema e migration revertidos |

---

## Passo a Passo para Rodar o Projeto do Zero

### Pré-requisitos
Antes de começar, tenha instalado e funcionando na máquina:
- **Node.js** (versão LTS recomendada) e **npm**
- **MySQL** (ou MariaDB compatível) ativo localmente na porta `3306`

### 1. Obter o projeto
- **A partir da pasta compactada (`.zip`):**
  1. Extraia o arquivo `trabalho-final-<nome-sobrenome>.zip` em uma pasta no computador.
  2. Abra a pasta raiz do projeto (onde fica o `package.json`).
  3. Abra um terminal (**PowerShell**, **CMD**, **Bash** ou o terminal integrado do **VS Code**) **dentro dessa pasta**.
- **A partir do repositório no GitHub:**
  1. Clone o repositório e acesse a pasta do projeto:
     ```bash
     git clone <URL_DO_REPOSITORIO>
     cd <NOME_DA_PASTA>
     ```

### 2. Instalar dependências
Dentro da pasta raiz do projeto, execute:
```bash
npm install
```

### 3. Configurar o arquivo `.env`
Na raiz do projeto há o arquivo `.env.example`. Crie o seu `.env` a partir dele:
- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
Abra o `.env` e preencha suas credenciais locais do MySQL (sem deixar senhas reais em arquivos versionados):
```env
PORTA=3000
NODE_ENV=development
LIMITE_CORPO=100kb
DATABASE_URL="mysql://SEU_USUARIO:SUA_SENHA@localhost:3306/api_cinema"
```

### 4. Criar o banco de dados no MySQL
Com o serviço do MySQL em execução, crie o banco `api_cinema` caso ainda não exista:
```sql
CREATE DATABASE IF NOT EXISTS api_cinema;
```

### 5. Aplicar as migrations, gerar o Prisma Client e rodar o `seed`
Ainda na raiz do projeto, execute na ordem:
```bash
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```
*(Em ambiente de desenvolvimento local, `npx prisma migrate dev` também pode ser utilizado para aplicar migrations).*

### 6. Subir a aplicação
- **Modo desenvolvimento:**
  ```bash
  npm run dev
  ```
- **Build e execução em produção:**
  ```bash
  npm run build
  npm start
  ```

A API ficará disponível em `http://localhost:3000` e a documentação Swagger UI em `http://localhost:3000/docs`. Deixe o terminal do servidor aberto durante os testes.

### 7. Testar no Postman
Com o servidor rodando em `http://localhost:3000` e o banco populado (`npx prisma db seed`), siga estes passos no **Postman**:

1. **Importar a Collection e o Environment:**
  - No Postman, clique em **Import** (canto superior esquerdo).
  - Selecione os arquivos exportados dentro da pasta `postman/` na raiz do projeto:
    - A collection **`Backend II - Cinemas`** (formato Collection v2.1).
    - O environment **`Local Cinema`**.

2. **Selecionar o Environment `Local Cinema`:**
- No canto superior direito do Postman, abra o seletor de environments e escolha **`Local Cinema`**.
  - Confirme se a variável `base_url` está configurada como `http://localhost:3000`.

3. **Executar com o Collection Runner:**
- Na barra lateral esquerda, abra a collection **`Backend II - Cinemas`** e clique em **Run** (**Run collection**).
  - Mantenha o environment **`Local Cinema`** selecionado e execute a collection.
  - Verifique se todas as requisições e testes de status/regras de negócio passam.

4. **Testar requisições manualmente (se desejar conferir uma por uma):**
- **Listar filmes (`GET`):** `{{base_url}}/filmes` (suporta busca textual, filtro, ordenação e paginação via query string).
  - **Listar filmes em cartaz (`GET`):** altere a URL entre `true` e `false` para testar os dois resultados (`{{base_url}}/filmes?emCartaz=true` e `{{base_url}}/filmes?emCartaz=false`).
  - **Estatísticas (`GET`):** `{{base_url}}/filmes/estatisticas` (rota extra registrada antes de `/:id`).
  - **Criar um filme novo (`POST`):**
    - Método: `POST` | URL: `{{base_url}}/filmes`
    - Header: `Content-Type: application/json`
    - Body (`raw` → `JSON`):
       ```json
       {
         "titulo": "A Viagem de Chihiro",
         "precoIngresso": 25.0,
         "duracaoMinutos": 125,
         "classificacao": "L",
         "dataEstreia": "2001-07-20",
         "sinopse": "Uma garota de dez anos entra no mundo secreto dos espíritos e precisa trabalhar em uma casa de banhos para salvar seus pais.",
         "emCartaz": true
       }
       ```
- **Buscar por ID (`GET`):** `{{base_url}}/filmes/{{ultimo_id}}` (ou um ID numérico válido, como `/filmes/1`).
- **Substituir filme (`PUT`):** `{{base_url}}/filmes/{{ultimo_id}}` com `Content-Type: application/json` e JSON completo.
- **Atualizar filme (`PATCH`):** `{{base_url}}/filmes/{{ultimo_id}}` com `Content-Type: application/json` e os campos a alterar.
- **Remover filme (`DELETE`):** `{{base_url}}/filmes/{{ultimo_id}}`.