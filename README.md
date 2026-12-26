# Portfólio

Portfólio pessoal em React, TypeScript e Vite, com API Express e PostgreSQL usando Drizzle ORM.

## Publicação na Vercel

O repositório está configurado para a Vercel compilar o frontend em `public/` e executar a API Express como função Node.js.

1. Importe `TecPlayBR/Portfolio` na Vercel usando o preset Express.
2. Crie ou conecte um PostgreSQL pelo Marketplace da Vercel e disponibilize a variável `DATABASE_URL` nos ambientes Production e Preview.
3. Crie as tabelas no banco novo com `npm run db:push`, usando a URL do banco como variável de ambiente local.

As rotas da API permitem somente leitura em produção. As rotas de gravação seguem disponíveis no desenvolvimento local, mas ficam bloqueadas publicamente até existir autenticação administrativa.

## Desenvolvimento local

Instale as dependências com `npm ci`, configure `DATABASE_URL` em um arquivo `.env` local e inicie o app com `npm run dev`.
