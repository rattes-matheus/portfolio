# Portfólio de Matheus Rattes

Portfólio pessoal em desenvolvimento incremental. A página inicial apresenta uma demonstração provisória dos temas claro e escuro, com um seletor para aplicar o tema claro, escuro ou acompanhar o sistema. A identidade visual planejada tem inspiração editorial retrô e referências à computação.

Consulte o [design system](docs/design-system.md) para conhecer os tokens, a escala tipográfica e os padrões responsivos.

## Tecnologias

- Next.js com App Router, React e TypeScript em modo estrito
- Tailwind CSS para estilos e pnpm para gerenciar dependências
- next-themes para seleção e persistência do tema, Lucide React para ícones e Motion para etapas futuras
- ESLint e Prettier para análise estática e formatação

## Instalação e execução

Use uma versão do Node.js compatível com a versão do Next.js instalada e a versão do pnpm indicada em `package.json`.

```bash
pnpm install
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando                  | Finalidade                             |
| ------------------------ | -------------------------------------- |
| `pnpm dev`               | Inicia o servidor de desenvolvimento.  |
| `pnpm build`             | Gera o build de produção.              |
| `pnpm start`             | Serve o build de produção já gerado.   |
| `pnpm lint`              | Executa o ESLint.                      |
| `pnpm format`            | Formata os arquivos com Prettier.      |
| `pnpm format:check`      | Verifica a formatação dos arquivos.    |
| `pnpm exec tsc --noEmit` | Verifica os tipos sem emitir arquivos. |

## Arquitetura

| Caminho                  | Responsabilidade                             |
| ------------------------ | -------------------------------------------- |
| `app/`                   | Rotas, layouts, metadados e estilos globais. |
| `components/layout/`     | Componentes estruturais.                     |
| `components/sections/`   | Seções das páginas.                          |
| `components/ui/`         | Componentes reutilizáveis de interface.      |
| `components/decorative/` | Elementos gráficos e decorativos.            |
| `components/providers/`  | Providers globais.                           |
| `data/`                  | Conteúdo estático e dados tipados.           |
| `lib/`                   | Funções auxiliares.                          |
| `public/images/`         | Imagens estáticas.                           |
| `public/icons/`          | Ícones e outros recursos gráficos estáticos. |

Adicione diretórios e arquivos conforme surgirem usos concretos.

## Convenções

- Use kebab-case nos arquivos e PascalCase nos componentes React. Siga as convenções do App Router para arquivos de rota.
- Use Server Components por padrão e reserve Client Components para interatividade ou APIs do navegador.
- Escreva HTML semântico e comece pelo layout para telas pequenas.
- Consulte o `AGENTS.md` e a documentação local em `node_modules/next/dist/docs/` antes de alterar o comportamento do Next.js.
