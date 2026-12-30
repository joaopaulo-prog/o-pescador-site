# O Pescador · Site institucional e catálogo

Site institucional e catálogo de produtos da **O Pescador**, marca de massas e iscas para pesca. Funciona no desktop e no celular.

Projeto pessoal de portfólio: layout, catálogo, fotos de produto e etiquetas das embalagens.

🔗 **Ver o site no ar:** https://joaopaulo-prog.github.io/o-pescador-site/

## Destaques

- **Responsivo:** pensado primeiro para o celular, com menu recolhível e grades que se reorganizam em telas a partir de 375 px.
- **Catálogo com 12 categorias e 82 produtos:** massas, rações furadinha (comuns e oleosas), iscas desidratadas, nozes, essências, sevas e outras. Tem filtro por categoria e página própria para cada produto, com ficha técnica e código de barras.
- **Identidade visual própria:** faixas escuras de "noite no rio" alternadas com creme, títulos com palavra circulada à mão e assinatura manuscrita. A paleta foi tirada do logo da marca.
- **Fotos de produto padronizadas:** imagens WebP sem fundo, no mesmo tamanho e na mesma posição em todo o catálogo.
- **Sem dependências:** só HTML, CSS e JavaScript, sem framework e sem etapa de build.
- **Acessibilidade:** HTML semântico, textos alternativos nas imagens, foco visível e respeito a `prefers-reduced-motion`.

## Estrutura

```
index.html            página única (rotas por hash: #produtos, #produto-<id>, ...)
assets/
  css/style.css       estilos e regras responsivas
  js/main.js          catálogo, rotas e interações
  img/                fotos de produto, hero e logo (WebP/PNG)
```

## Como rodar

Basta abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
npx http-server . -p 8080
```

## Observações

- É um **protótipo**: alguns textos e imagens marcados como "a confirmar" ainda serão trocados pelos materiais definitivos.
- A marca, o logo e as informações comerciais pertencem à O Pescador / Pescador Massas e Essências. Este repositório serve apenas para mostrar o trabalho realizado.

---

Desenvolvido por **João Paulo**.
