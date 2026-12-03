# CineLista 🎬

O CineLista é uma aplicação web desenvolvida como projeto acadêmico para a disciplina de Web III. O sistema permite organizar filmes e séries em uma coleção pessoal, acompanhar os títulos assistidos e gerenciar informações de cada obra.

## Funcionalidades

- Cadastro de filmes e séries.
- Edição das informações dos títulos.
- Exclusão de títulos.
- Marcação de títulos como assistidos ou pendentes.
- Cadastro de capas por endereço de imagem (URL).
- Exibição das capas no catálogo.
- Pesquisa de títulos pelo nome.
- Filtros por tipo, gênero e status.
- Estatísticas da coleção.
- Validação dos dados no servidor.
- Interface responsiva com animações.

## Tecnologias utilizadas

- Next.js
- React
- JavaScript
- CSS puro
- NeonDB (PostgreSQL)
- `@neondatabase/serverless`

## Estrutura do projeto

```text
cinelista/
├── app/
│   ├── components/
│   │   ├── catalogo.js
│   │   └── title-actions.js
│   ├── titulos/
│   │   ├── novo/
│   │   │   ├── form.js
│   │   │   └── page.js
│   │   └── [id]/
│   │       └── editar/
│   │           ├── form.js
│   │           └── page.js
│   ├── actions.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── db/
│   └── schema.sql
├── lib/
│   └── db.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Banco de dados

O projeto utiliza o NeonDB, um banco de dados PostgreSQL em nuvem.

A tabela `titulos` armazena:

| Campo | Descrição |
|---|---|
| id | Identificador do título |
| nome | Nome do filme ou série |
| tipo | Filme ou série |
| genero | Gênero da obra |
| ano | Ano de lançamento |
| nota | Nota atribuída ao título |
| imagem_url | Endereço da imagem da capa |
| assistido | Indica se o título foi assistido |
| criado_em | Data de cadastro |

O script de criação da tabela está disponível em `db/schema.sql`.

## Como executar o projeto

1. Instale o Node.js.
2. Clone o repositório.
3. Instale as dependências:

```bash
npm install
```

4. Crie um arquivo `.env.local` na raiz do projeto.
5. Configure a variável de ambiente:

```env
DATABASE_URL="sua_url_de_conexao_do_neon"
```

6. Execute o projeto:

```bash
npm run dev
```

7. Acesse `http://localhost:3000`.

## Segurança

As credenciais de conexão com o banco de dados são armazenadas em variáveis de ambiente e não devem ser compartilhadas ou enviadas ao GitHub.

## Objetivo acadêmico

O CineLista foi desenvolvido para aplicar os conhecimentos de desenvolvimento web, integração com banco de dados, operações CRUD, componentes React, Server Actions e estilização com CSS.