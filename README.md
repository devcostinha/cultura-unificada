# Cultura Unificada

**Uma plataforma para descobrir e organizar a cultura na Zona Leste de São Paulo.**

O Cultura Unificada reúne artistas, eventos, editais, cursos e iniciativas culturais. O projeto nasceu com foco na Zona Leste e busca facilitar o acesso a essas informações e servir de base para outros territórios.

[Conheça a plataforma](https://cultura-unificada.vercel.app/) · [Contribuição](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Roadmap](ROADMAP.md)

## Funcionalidades

| Área | Recursos |
| --- | --- |
| Artistas | Catálogo e cadastro de artistas e agentes culturais |
| Agenda e mapa | Calendário de eventos e mapa de iniciativas culturais |
| Oportunidades | Editais, orientação sobre inscrições e cursos |
| Participação | Cadastro, autenticação, recuperação de senha, perfil e sugestões |
| Gestão | Painel administrativo e materiais de divulgação |

## Instalação local

Requisitos: Git, Node.js 18.18 ou superior, npm e um projeto Supabase vazio. O mapa utiliza a Maps JavaScript API.

1. Clone o repositório com `git clone https://github.com/devcostinha/cultura-unificada.git` e abra a pasta `cultura-unificada`.
2. No SQL Editor do Supabase, execute `supabase/schema.sql`. Aplique `migration_roles.sql` antes de `migration_admin_v2.sql` e execute também `migration_flyers.sql`, `cursos.sql` e `sugestoes.sql`. Os scripts ficam em [supabase/](supabase/).
3. Ative o provedor de e-mail no Supabase Auth e configure a URL do site e os redirecionamentos de recuperação de senha. Para o mapa, habilite a Maps JavaScript API e restrinja a chave aos domínios autorizados.
4. Copie [`.env.example`](.env.example) para `.env.local`. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` com os valores públicos do projeto. Use `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` para o mapa. Mantenha `.env.local` fora do Git.
5. Rode `npm install` e `npm run dev`. Abra [localhost:3000](http://localhost:3000).

Na Vercel, configure as mesmas variáveis no projeto e adicione o domínio de produção aos redirecionamentos do Supabase Auth.

## Arquitetura e adaptação

- [app/](app/) contém as rotas com Next.js 15 e App Router.
- [components/](components/) reúne os componentes React compartilhados.
- [lib/](lib/) concentra integração com Supabase, mapa, categorias e bairros.
- [supabase/](supabase/) reúne o esquema PostgreSQL, políticas de acesso e scripts dos módulos.

Para adaptar o projeto a outro território, revise bairros e categorias em `lib/` e configure uma instância própria do banco. Use registros fictícios no ambiente de desenvolvimento.

## Licença

A licença de redistribuição está em revisão.
