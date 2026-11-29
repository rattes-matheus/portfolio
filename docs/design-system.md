# Design system

A base visual usa superfícies de papel, tons verde-oliva, títulos em Bricolage Grotesque e detalhes monoespaçados. Os tokens são definidos em `app/globals.css` e compartilhados entre as duas amostras de `/design-system`.

## Paleta e tokens semânticos

| Token CSS         | Claro     | Escuro    | Aplicação                                 |
| ----------------- | --------- | --------- | ----------------------------------------- |
| `--background`    | `#F2E8D5` | `#191B13` | Fundo da página ou de uma amostra         |
| `--surface`       | `#E4D5B9` | `#26291D` | Superfícies sobre o fundo                 |
| `--foreground`    | `#24251B` | `#EDE3CF` | Texto principal sobre fundo ou superfície |
| `--primary`       | `#555B32` | `#929B50` | Fundo de botões primários                 |
| `--accent`        | `#B9BF69` | `#C4CC78` | Destaques e fundo da seleção de texto     |
| `--border`        | `#B5A78C` | `#50533D` | Divisórias e contornos decorativos        |
| `--secondary`     | `#55513F` | `#BDB49E` | Legendas e texto secundário               |
| `--on-primary`    | `#FFF8E8` | `#191B13` | Texto sobre primária e seu hover          |
| `--on-accent`     | `#24251B` | `#191B13` | Texto sobre destaque                      |
| `--primary-hover` | `#444929` | `#A5AE60` | Hover de botões primários                 |
| `--surface-hover` | `#DAC9A9` | `#323624` | Hover de controles em superfície          |
| `--focus`         | `#555B32` | `#C4CC78` | Indicador de foco e contornos interativos |

O tema claro é o padrão de `:root`. As classes `.light` e `.dark` redefinem os tokens dentro do seu escopo. As amostras de `/design-system` usam essas classes em regiões fixas para que as duas paletas continuem visíveis durante a troca de tema.

O Tailwind CSS 4 expõe as cores com `@theme inline`, em utilitários como `bg-background`, `text-secondary` e `border-border`. Use as combinações da tabela para manter o contraste mínimo de 4,5:1 para texto comum. Use `border-focus` quando o contorno for necessário para identificar o controle. O foco de teclado usa um contorno de 2 px com afastamento de 3 px.

## Tipografia

| Família                      | Utilitário       | Uso                                   |
| ---------------------------- | ---------------- | ------------------------------------- |
| Bricolage Grotesque variável | `font-editorial` | Títulos e destaques editoriais        |
| Geist                        | `font-sans`      | Texto corrido e interface             |
| Geist Mono                   | `font-mono`      | Legendas, rótulos e detalhes técnicos |

O layout carrega as famílias com `next/font` e expõe `--font-bricolage`, `--font-geist-sans` e `--font-geist-mono`.

| Utilitário        | Tamanho                | Altura de linha |
| ----------------- | ---------------------- | --------------- |
| `text-display`    | 2,5–5 rem, fluido      | 1,05            |
| `text-heading`    | 1,75–2,75 rem, fluido  | 1,15            |
| `text-subheading` | 1,25–1,625 rem, fluido | 1,25            |
| `text-body`       | 1 rem                  | 1,65            |
| `text-caption`    | 0,875 rem              | 1,5             |

Use os utilitários `text-display`, `text-heading` e `text-subheading` com `font-editorial`. Eles aplicam os pesos 800, 700 e 600, respectivamente. A hierarquia dos subtítulos é definida por peso e tamanho.

## Temas

O [ThemeProvider](../components/providers/theme-provider.tsx) envolve o conteúdo do layout raiz. O next-themes aplica a classe `light` ou `dark` no `html` com um script executado antes da pintura do conteúdo, restaura a preferência do navegador e desativa as transições durante a troca. O layout continua sendo um Server Component e a supressão de avisos de hidratação fica restrita ao `html`, cujos atributos são modificados pelo script.

O [ThemeToggle](../components/ui/theme-toggle.tsx) alterna entre claro e escuro com um switch. Use Tab para focar e Espaço ou Enter para alternar. O controle mantém suas dimensões durante a hidratação.

Antes da primeira escolha, o tema acompanha `prefers-color-scheme`. O next-themes persiste a escolha em `localStorage` pela chave `theme`. Ela é restaurada ao recarregar a página ou reabrir o mesmo navegador, desde que o perfil preserve o armazenamento do site.

Para criar um componente compatível com os dois temas, use pares como `bg-surface text-foreground` e `bg-primary text-on-primary`. Reserve classes `.light` e `.dark` locais para amostras com tema fixo. Os utilitários semânticos acompanham o tema por CSS, inclusive em Server Components.

## Layout global

O [PageLayout](../components/layout/page-layout.tsx) fica dentro do ThemeProvider no layout raiz. Ele organiza o único `main` entre as regiões opcionais de `header` e `footer`. O conteúdo principal cresce em uma coluna flexível com altura mínima de `100dvh`. Assim, um rodapé pode ficar na base da viewport em páginas curtas e seguir o conteúdo em páginas longas. Quando essas regiões forem implementadas, passe elementos semânticos `header` e `footer` nas propriedades correspondentes.

Dentro das páginas, use [Container](../components/layout/container.tsx) como `div` para centralizar o conteúdo. Use [Section](../components/layout/section.tsx) para agrupar conteúdo relacionado e aplicar `py-section`. Atribua um `id` à seção para links por âncora e associe seu nome ao título com `aria-labelledby`.

```tsx
<Section id="projetos" aria-labelledby="titulo-projetos">
  <Container>
    <SectionHeading id="titulo-projetos" title="Projetos" />
    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
      <p>Projetos selecionados</p>
      <p>Experimentos recentes</p>
    </div>
  </Container>
</Section>
```

## Espaçamentos e responsividade

- `px-gutter` define margens internas laterais de 1 a 3 rem.
- `py-section` e `mt-section` usam de 2 a 4,5 rem para separar seções.
- `p-panel` usa de 1 a 2 rem para o preenchimento de superfícies.
- `max-w-content` limita o conteúdo a 72 rem e `max-w-reading` limita parágrafos a 62 ch.
- `rounded-button` aplica raio de 0,75 rem aos estilos compartilhados por `Button` e `ButtonLink`.
- `rounded-paper` aplica raio de 0,25 rem e `shadow-paper` aplica uma sombra discreta dependente do tema.
- Use o espaçamento padrão do Tailwind para distâncias locais e `motion-safe:transition-colors` para transições de cor de 150 ms que respeitam a preferência de movimento reduzido.

Comece com uma coluna e margens fluidas desde 320 px. Na demonstração, a paleta passa de duas a três colunas a partir de `sm` (40 rem) e as amostras de tema aparecem lado a lado a partir de `lg` (64 rem). A demonstração de grid usa `grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6` para abrir duas colunas a partir de 48 rem. Para conteúdo mais denso, como a comparação de temas, use `lg:grid-cols-2`. Use `flex flex-wrap` para grupos de controles que precisam quebrar linha.

## Textura de papel

A classe `paper-texture` usa o SVG local `public/textures/paper.svg`, com ruído em escalas diferentes para criar grão, fibras e variações suaves de tom. A camada fica atrás do conteúdo e ignora interações. Ajuste `--paper-texture-opacity` em cada tema para controlar sua intensidade. O fundo global aplica a classe no `body` e recebe as cores do tema ativo. Regiões transparentes revelam esse fundo. As amostras de tema mantêm fundos opacos e textura própria para demonstrar os dois temas independentemente. Use `bg-surface` para uma superfície lisa.

## Exemplos

```tsx
<section className="paper-texture bg-background px-gutter py-section text-foreground">
  <h2 className="font-editorial text-heading">Arquivo digital</h2>
  <p className="max-w-reading text-body">Notas sobre computação.</p>
</section>
```

## Componentes

| Componente       | Responsabilidade e propriedades                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`         | Ações com as propriedades nativas de `button`, incluindo `disabled` e `type` (`button` por padrão). Aceita `variant` (`primary`, `secondary`, `ghost`), `size` (`sm`, `md`, `lg`), `leadingIcon` e `trailingIcon`. |
| `ButtonLink`     | Navegação com os mesmos tamanhos e variantes de `Button`. Aceita `href` e os atributos de âncora, como `target` e `rel`.                                                                                           |
| `TextLink`       | Navegação textual sublinhada, com `href`, atributos de âncora e `icon` opcional.                                                                                                                                   |
| `Container`      | Centraliza `children` com `max-w-content` e `px-gutter`. Renderiza um `div` por padrão e aceita `as="main"` para o conteúdo principal.                                                                             |
| `SectionHeading` | Compõe `title`, `label` monoespaçada e `description`. Aceita `level` de 1 a 6 (2 por padrão) e `id` no título.                                                                                                     |
| `Badge`          | Identificador visual sem interação. Aceita `variant` (`default`, `outline`, `accent`).                                                                                                                             |
| `Divider`        | Separador temático com `variant="simple"` ou `variant="editorial"`. Use `decorative` quando a linha for apenas visual.                                                                                             |

Use `className` para compor espaçamento e posicionamento. Links internos usam caminhos relativos ou fragmentos para navegar via `next/link`. URLs absolutas e downloads usam âncoras nativas. Com `target="_blank"`, o padrão de `rel` é `noopener noreferrer`.

Use botões para ações e links para destinos. Dê um nome acessível a um botão que contenha apenas ícone, por exemplo com `aria-label`. Os slots para ícones são decorativos. Escolha o nível do título pela hierarquia do documento. Mantenha manipuladores de eventos em componentes cliente quando a ação precisar de JavaScript.

```tsx
<Container className="py-section">
  <SectionHeading
    level={1}
    title="Projetos"
    label="Arquivo"
    description="Experimentos em computação."
  />
  <Badge variant="outline">TypeScript</Badge>
  <Divider decorative variant="editorial" className="my-6" />
  <Button type="submit">Salvar</Button>
  <ButtonLink href="/projetos" variant="secondary">
    Ver projetos
  </ButtonLink>
  <TextLink href="https://nextjs.org/docs">Documentação do Next.js</TextLink>
</Container>
```

## Colagem da apresentação

A coluna do retrato usa [HeroCollage](../components/decorative/hero-collage.tsx). A Polaroid permanece em fluxo e reserva a altura da cena antes de o JPEG carregar. As ilustrações são decorativas, usam arquivos locais e são posicionadas em um contexto de empilhamento isolado. A imagem de referência orienta a composição.

| Elemento    | Arquivo em `public/`                                           | Controle       | Largura                      | Rotação                    | Posição                       | Visibilidade |
| ----------- | -------------------------------------------------------------- | -------------- | ---------------------------- | -------------------------- | ----------------------------- | ------------ |
| Retrato     | `images/profile_picture.jpeg`                                  | `HeroPortrait` | `max-w-80` e `max-w-[30rem]` | `rotate-2` e `lg:rotate-5` | Em fluxo na coluna do retrato | Todas        |
| Papel bege  | `illustrations/Papel Antigo Quadriculado em Tons Terrosos.png` | `.paperBeige`  | `--width`                    | `--rotation`               | `--x`, `--y`                  | Todas        |
| Papel verde | `illustrations/Papel Quadriculado Verde Oliva Vintage.png`     | `.paperGreen`  | `--width`                    | `--rotation`               | `--x`, `--y`                  | Todas        |
| Terminal    | `illustrations/Terminal Verde com Lista de Interesses.png`     | `.terminal`    | `--width`                    | `--rotation`               | `--x`, `--y`                  | ≥ 1280 px    |
| Computador  | `illustrations/Computador Vintage em Halftone Retro.png`       | `.computer`    | `--width`                    | `--rotation`               | `--x`, `--bottom`             | Todas        |
| Nota        | `illustrations/Nota Vintage de Tecnologia em Papel.png`        | `.note`        | `--width`                    | `--rotation`               | `--x`, `--y`                  | ≥ 1280 px    |
| Microchip   | `illustrations/Ícone de Microchip Verde Oliva.png`             | `.microchip`   | `--width`                    | `--rotation`               | `--x`, `--y`                  | ≥ 1024 px    |
| Pac-Man     | `illustrations/Ícone pixelado verde com pellets.png`           | `.pacman`      | `--width`                    | `--rotation`               | `--x`, `--y`                  | ≥ 1024 px    |
| Alienígena  | `illustrations/Alienígena Pixelado Verde Militar.png`          | `.alien`       | `--width`                    | `--rotation`               | `--x`, `--bottom`             | Todas        |
| Mosaico     | `illustrations/Mosaico Pixelado Verde Oliva.png`               | `.mosaic`      | `--width`                    | `--rotation`               | `--x`, `--bottom` da hero     | ≥ 1920 px    |

Edite [hero-collage.module.css](../components/decorative/hero-collage.module.css) para ajustar as ilustrações. Além das variáveis da tabela, cada classe aceita `--opacity`, `--layer` e `--display`, inclusive dentro das media queries. Os papéis ficam na camada 0, o terminal na 10, o retrato na 20 e os detalhes frontais na 30. O mosaico depende da margem esquerda disponível e fica separado da colagem. Ao mudar a largura de uma imagem, atualize também seu `sizes` em `HeroCollage`.
