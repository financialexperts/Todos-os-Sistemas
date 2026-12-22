(function () {
  "use strict";

  // A lista dos sistemas, na ordem em que aparecem na página.
  //
  // Para colocar um sistema novo, copie um bloco e troque:
  //   nome, texto  o título e a frase da caixinha
  //   pasta        o nome do repositório (o pedaço do endereço depois de
  //                financialexperts.github.io/)
  //   img          o começo do nome das imagens em frontend/img/sistemas/:
  //                <img>-figura.webp, <img>-claro.webp e <img>-escuro.webp
  //   cor          o fundo da imagem: verde, lilas, amarelo ou azul
  //   gente        true quando a figura é uma pessoa (ela encosta embaixo)
  //   larga        true para a caixinha ocupar dois lugares; mais: a segunda
  //                tela dela
  //
  // A grade tem 2, 3 ou 4 colunas. Com 12 sistemas, nenhuma linha fica com
  // buraco. Se a conta mudar, uma caixinha larga ajuda a fechar.
  var SISTEMAS = [
    { nome: "Vanessa e Karine", texto: "As contas das escolhas das duas, o Ligue os pontos e a Cruzadinha.", pasta: "Escolhas-Vanessa-e-Karine", img: "vk", cor: "lilas", gente: true },
    { nome: "Simulador de Renda da Laura", texto: "Combine as fontes de renda dela com o capital e as horas do dia.", pasta: "Simulador-de-renda", img: "laura", cor: "amarelo", gente: true },
    { nome: "Simulador da Cíntia", texto: "Ajude a Cíntia nas compras e veja o fluxo de caixa dela mudar.", pasta: "Simulador-Cintia", img: "cintia", cor: "verde", gente: true },
    { nome: "Simulador do Carro", texto: "Descubra quanto custa ter um carro e se ele é um ativo ou um passivo.", pasta: "Simulador-do-carro", img: "carro", cor: "azul" },
    { nome: "Fluxo de Caixa", texto: "Registre a sua receita e os seus gastos, mês a mês.", pasta: "Fluxo-de-Caixa", img: "fluxo", cor: "verde" },
    { nome: "Carteira de Investimentos", texto: "Descubra o seu perfil de investidor e monte a sua carteira.", pasta: "Carteira-de-Investimentos", img: "carteira", cor: "lilas" },
    { nome: "Montagem de Carteira", texto: "Em grupo, monte 2 carteiras e dispute com a turma.", pasta: "Montagem-de-carteira", img: "montagem", cor: "azul" },
    { nome: "Teoria das Caixas", texto: "Planeje os seus sonhos e jogue o Qual é a caixa?", pasta: "Teoria-das-Caixas", img: "plano", cor: "amarelo" },
    { nome: "Milionário em 3 Passos", texto: "Troque, diminua e cancele gastos e veja quanto isso vira.", pasta: "Milionario-em-3-Passos", img: "passos", cor: "lilas" },
    { nome: "Calculadora Financeira", texto: "Valor final, parcela, valor inicial, taxa de juros e períodos.", pasta: "Calculadora-Financeira", img: "financeira", cor: "amarelo" },
    { nome: "Calculadora de Juros", texto: "Quanto poupar e quanto você terá na aposentadoria.", pasta: "Calculadora-de-Juros", img: "juros", cor: "verde" },
    { nome: "Calculadora Custo por Uso", texto: "O caro que você usa muito ou o barato que quase não usa?", pasta: "Calculadora-custo-por-uso", img: "custo", cor: "azul" }
  ];

  var SITE = "https://financialexperts.github.io/";
  var PASTA = "frontend/img/sistemas/";

  function img(classe, arquivo, w, h, logo) {
    return '<img class="' + classe + '" src="' + PASTA + arquivo + '.webp" alt="" width="' + w + '" height="' + h + '"' +
      (logo ? "" : ' loading="lazy"') + ">";
  }
  // o celular com a tela do sistema (só a imagem do tema atual é baixada)
  function fone(nome, n, logo) {
    return '<span class="fone fone--' + n + '"><span class="fone__tela">' +
      img("fone__claro", nome + "-claro", 340, 580, logo) + img("fone__escuro", nome + "-escuro", 340, 580, false) + "</span></span>";
  }

  document.getElementById("grade").innerHTML = SISTEMAS.map(function (s, i) {
    var logo = i < 4; // as primeiras aparecem sem rolar a página
    return '<li class="grade__item' + (s.larga ? " grade__item--larga" : "") + '">' +
      '<a class="sis sis--' + s.cor + (s.gente ? " sis--gente" : "") + '" data-sis="' + s.img + '" href="' + SITE + s.pasta + '/">' +
        '<span class="sis__capa" aria-hidden="true">' +
          fone(s.img, 1, logo) + (s.mais ? fone(s.mais, 2, logo) : "") +
          '<img class="sis__figura" src="' + PASTA + s.img + '-figura.webp" alt="">' +
        "</span>" +
        '<span class="sis__texto"><strong class="sis__nome">' + s.nome + '</strong><span class="sis__frase">' + s.texto + "</span></span>" +
      "</a></li>";
  }).join("");
})();
