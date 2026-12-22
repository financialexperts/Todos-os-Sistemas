# Todos os sistemas – Financial Experts

A página com uma caixinha para cada sistema das aulas. É para ela que vai o botão **Acessar outros sistemas**, no topo de cada sistema, e é o link único para mandar para a turma:

**https://financialexperts.github.io/Todos-os-Sistemas/**

Não tem login, banco, build nem instalação: é um `index.html` com um arquivo de estilo e dois de JavaScript. Para ver no computador, abra o `index.html` no navegador.

Os sistemas continuam cada um no seu repositório e no seu endereço. Esta página só leva até eles. Como todos ficam em `financialexperts.github.io`, quem entrou em um já está dentro dos outros (o navegador guarda o login por site), e o tema claro/escuro também vale para todos.

---

## Como publicar

É o GitHub Pages do repositório `Todos-os-Sistemas`: em **Settings → Pages**, a fonte é o branch `main`, pasta `/ (root)`. Depois disso, cada envio para o `main` atualiza a página sozinho.

Se o repositório mudar de nome, o endereço muda junto e o botão dos sistemas passa a dar erro 404. Nesse caso, troque o link em cada sistema (o `<a class="outros" …>` na barra do topo de cada página) e as linhas `og:url` e `og:image` do `index.html` daqui.

---

## Colocar um sistema novo

1. Em [`frontend/js/sistemas.js`](frontend/js/sistemas.js), copie um bloco da lista `SISTEMAS` e troque o nome, a frase, a pasta (o nome do repositório), o nome das imagens e a cor do fundo.
2. Em `frontend/img/sistemas/`, coloque as três imagens dele:

| Arquivo | O que é | Tamanho |
| --- | --- | --- |
| `<nome>-figura.webp` | o desenho ou a pessoa, com fundo transparente | 420 px de largura |
| `<nome>-claro.webp` | a tela do sistema no tema claro | 340 × 580 px |
| `<nome>-escuro.webp` | a mesma tela no tema escuro | 340 × 580 px |

3. No sistema novo, coloque o botão: o `<a class="outros" …>` da barra do topo e o arquivo `frontend/css/outros-sistemas.css`, copiados de outro sistema.

A grade tem 4 colunas no computador, 3 no tablet e 2 no celular. São 12 sistemas, um em cada lugar, e todas as linhas fecham. Se a conta mudar, uma caixinha larga (`larga: true`, que ocupa dois lugares) ajuda a fechar.

---

## Estrutura de arquivos

```
index.html                      a página
frontend/
  css/styles.css                o visual (as cores e fontes são as de todos os sistemas)
  js/sistemas.js                a lista dos sistemas e a montagem das caixinhas
  js/tema.js                    o tema claro/escuro (a chave "tema", a mesma de todos)
  img/sistemas/                 as imagens das caixinhas
  img/link-sistemas.jpg         a imagem da prévia do link (WhatsApp)
  img/                          logos e favicon
```
