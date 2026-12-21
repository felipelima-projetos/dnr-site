# DNR Sociedade de Advogados

Site institucional em Next.js 16, React 19, TypeScript e GSAP.

## Executar

Requer Node.js 22.18 ou superior.

```bash
npm install
npm run dev        # desenvolvimento, http://localhost:3000
npm run lint
npm run typecheck
npm run build      # produção
npm run start
```

## Configurar

Copie `.env.example` para `.env.local`.

| Variável | Função |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço público (sitemap, canonical, Open Graph) |
| `RESEND_API_KEY`, `CONTATO_DE`, `CONTATO_PARA` | Envio do formulário por e-mail, via Resend |

Sem as três últimas, o formulário abre o WhatsApp com a mensagem pronta. Refaça o build depois de alterá-las.

## Editar conteúdo

| Conteúdo | Arquivo |
| --- | --- |
| Endereço, telefones, redes, links úteis | `src/data/site.ts` |
| Áreas de atuação e diferenciais | `src/data/atuacao.ts` |
| Equipe | `src/data/equipe.ts` |
| Artigos do Caderno | `content/caderno/*.md` |

**Novo artigo:** duplique um `.md`, troque o cabeçalho (`titulo`, `resumo`, `categoria`, `data`, `imagem`, `alt`; opcionais: `instagram`, `nota`, `destaque: sim`) e refaça o build. O nome do arquivo vira o endereço. Categorias: `src/data/categorias.ts`. O corpo aceita parágrafos, `## subtítulos` e listas com `- `.

As publicações do Instagram foram adaptadas à mão. **Não há integração automática.**

## Estrutura

```
content/caderno/        artigos
public/                 imagens e logotipo (origem em CREDITOS-IMAGENS.md)
src/app/                rotas, sitemap, robots, API do formulário
src/components/         seções, layout, interface e efeitos
src/data/               textos e dados
src/lib/                GSAP, leitura dos artigos, contato
src/styles/             um CSS por seção
scripts/                gerador e validador da exportação Elementor
EXPORT_ELEMENTOR_DNR/   exportação para WordPress (ver LEIA-ME.md)
```

## Animações

- GSAP é registrado em um só lugar: `src/lib/gsap.ts`.
- `effects/Movimento.tsx` anima por classe: `mv-linhas`, `mv-palavras`, `mv-mascara`, `mv-parallax`.
- As cenas usam `position: sticky` com `scrub`, sem `pin`.
- Não use `once: true` nos ScrollTriggers: quebra páginas abertas com `#ancora`.
- Com "reduzir movimento" ativo, o conteúdo aparece estático e completo.

## Dependências

`next`, `react`, `react-dom`, `gsap`, `@gsap/react` (animação) e `lenis` (rolagem suave). Em desenvolvimento: `typescript`, `eslint`, `eslint-config-next` e tipos.

## Exportação Elementor

```bash
node scripts/gerar-elementor.mjs https://endereco-do-wordpress
node scripts/validar-elementor.mjs
```

O gerador recria os JSON e o XML dos artigos. Ao mudar algo em `plugin/dnr-elementor`, compacte essa pasta de novo como `dnr-elementor.zip`.
