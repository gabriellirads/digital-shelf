# Digital Shelf — Entrega 4
Gabriel Lira dos Santos e Davyd Sena Pereira. Catálogo digital para pequenos lojistas.

## Execução
Node 22, Bun e PostgreSQL. Use o contêiner existente na porta 5433 e o banco catalogo, ou adapte o compose e a URL para um banco novo. Não execute outro contêiner na mesma porta. Preserve o .env existente.
```bash
bun install
# Apenas se ainda não existir .env:
cp -n .env.example .env
openssl rand -base64 32
```
Configure a senha do banco e o segredo no .env.
```bash
bunx prisma migrate dev
bunx prisma generate
bun run dev
```
Abra http://localhost:3000. Se ainda não existir migration, use `bunx prisma migrate dev --name initial`. Não aceite reset de banco com dados importantes.

## shadcn/ui
Os componentes iniciais simplificados da entrega 3 foram preservados. Para instalar os oficiais: `bunx --bun shadcn@latest add button input card label --overwrite`. Revise o diff.

## Demonstração e testes manuais
- Acesse /dashboard sem sessão: deve redirecionar para login.
- Cadastre uma conta, configure a loja, crie categoria e produto.
- Edite produto, publique, acesse catálogo sem sessão, pesquise e filtre.
- Confira detalhes e ausência de rascunhos no catálogo.
- Tente preço negativo, categoria duplicada e excluir categoria vinculada.
- Crie outra conta e confirme isolamento entre lojas.
- Exclua produto e depois categoria; teste logout e persistência após reinício.
- Execute `bun run typecheck` e `bun run build`.

## Arquitetura
Server Components consultam Prisma; Client Components cuidam de formulários, feedback e autenticação. Server Actions validam com Zod e verificam a sessão e a propriedade dos registros. Fotos são URLs externas, não upload de arquivos.

## GitHub
Copie os arquivos sobre o projeto existente preservando .git, .env e prisma/migrations. Revise `git diff`, execute `git add .`, `git commit -m "feat: integrar catalogo e CRUD"` e `git push`. Nunca publique .env.

## Limitações
Código não compilado nem testado com PostgreSQL no ambiente de geração. Não publicado no GitHub.
