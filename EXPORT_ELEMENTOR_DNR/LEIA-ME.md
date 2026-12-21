# DNR para Elementor

Versão WordPress/Elementor do site em Next.js, com a mesma identidade, textos e imagens.

## O que há na pasta

| Item | Uso |
| --- | --- |
| `dnr-elementor.zip` | Plugin para instalar no WordPress: CSS, animações, GSAP e imagens |
| `plugin/dnr-elementor/` | O mesmo plugin, aberto para edição |
| `templates/00-pagina-inicial-completa.json` | Página inicial inteira, sem cabeçalho e rodapé |
| `templates/01` a `07` | As mesmas seções, separadas e reutilizáveis |
| `templates/08-rodape.json`, `09-cabecalho.json` | Conteúdo para o rodapé e o cabeçalho do site |
| `artigos/caderno-dnr.xml` | Os 9 artigos do Caderno, com categorias, resumo e capa |

## Requisitos

- WordPress 6.4 ou superior, PHP 7.4 ou superior.
- Elementor com containers flexbox. A estrutura foi conferida com o código da versão 4.4.4.
- **Elementor Pro** para o formulário, o menu e o Theme Builder. Sem o Pro, esses dois widgets não aparecem; o restante usa só widgets gratuitos.

## Importação

Faça primeiro em uma cópia de teste (staging), com backup do site atual.

1. **Plugin, antes de tudo.** Plugins > Adicionar novo > Enviar plugin > `dnr-elementor.zip` > Ativar. As imagens dos templates são copiadas dele para a biblioteca de mídia; sem ele, a importação fica sem imagens.
2. **Endereço das imagens.** Os arquivos apontam para `https://dnrconsultoria.com.br`. Para outro endereço, gere de novo na raiz do projeto Next.js, antes de importar: `node scripts/gerar-elementor.mjs https://endereco-do-teste`
3. **Artigos.** Ferramentas > Importar > WordPress > `caderno-dnr.xml`, marcando "Baixar e importar anexos". Em Configurações > Links permanentes, use "Nome do post": as chamadas da página inicial apontam para `/nome-do-artigo/`.
4. **Templates.** Modelos > Modelos salvos > Importar modelos > selecione os JSON.
5. **Página inicial.** Crie uma página, abra no Elementor, clique na pasta (biblioteca) > Meus modelos > "DNR | página inicial completa" > Inserir. Layout da página: "Elementor largura total". Em Configurações > Leitura, defina-a como página inicial.
6. **Cabeçalho e rodapé (Pro).** Modelos > Theme Builder > crie um Cabeçalho e um Rodapé, insira os modelos 09 e 08 e publique para todo o site.
7. **Menu.** Aparência > Menus, com links `/#escritorio`, `/#atuacao`, `/#equipe`, `/#caderno`, `/#contato`. Selecione-o no widget do cabeçalho.
8. **Formulário.** No widget, em Ações após o envio > E-mail, informe o destinatário. **Ele não está preenchido.** Configure um SMTP no WordPress e envie um teste.

## Como editar

Textos, cores, tamanhos e imagens ficam nos controles normais de cada widget. As composições dependem das classes CSS em Avançado > Classes CSS: não as remova.

| Classe | Efeito |
| --- | --- |
| `mv-linhas` | Título revelado linha a linha |
| `mv-palavras` | Palavras acendem com o scroll |
| `mv-mascara` | Imagem revelada por máscara |
| `dnr-ab` | Abertura: a fachada recua e revela a recepção |
| `dnr-at__cena` | Imagem fixa que troca a cada área |
| `dnr-eq__fila` | Retratos que se expandem ao clicar |

As três primeiras podem ser usadas em qualquer título ou imagem novos.

## Animações e diferenças em relação ao Next.js

As cenas de scroll não existem no Elementor. O plugin as reproduz com GSAP, ScrollTrigger e SplitText, já incluídos.

| No Next.js | No WordPress |
| --- | --- |
| Abertura, linhas, palavras, máscaras, Atuação, diferenciais, equipe | Reproduzidos pelo plugin |
| Rolagem suave (Lenis) | Rolagem nativa, para não conflitar com menus e pop-ups do Elementor |
| Parallax leve de imagens | Não incluído. Alternativa: Efeitos de movimento, no Pro |
| Cabeçalho que muda de cor sobre cada seção | Cabeçalho de cor fixa. Alternativa: Fixo (sticky), no Pro |
| Filtro por categoria no Caderno | Páginas de categoria do WordPress |
| Chamadas do Caderno atualizadas sozinhas | Chamadas editáveis à mão. Alternativa: widget Posts ou Loop Grid, no Pro |
| Mapa carregado sob demanda | Link para o Google Maps |
| Formulário com alternativa por WhatsApp | Formulário do Pro, com link de WhatsApp ao lado |
| Fontes hospedadas no site | Google Fonts. Alternativa: hospedagem local de fontes do Elementor |

No editor, as animações ficam desligadas para o conteúdo continuar editável. Também não rodam para quem usa "reduzir movimento". Veja o resultado em Visualizar.

## O que foi e o que não foi testado

- **Testado:** estrutura de todos os JSON (`node scripts/validar-elementor.mjs`), nomes dos ajustes dos widgets gratuitos comparados com o código do Elementor 4.4.4, existência das imagens, e aparência e animações no navegador, em uma prévia que monta os JSON com o CSS oficial do Elementor.
- **Não testado:** a importação em um WordPress real, o plugin PHP em execução, a importação dos artigos e os widgets do Pro (formulário e menu). Confira esses pontos no staging antes de publicar.
