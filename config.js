// ===== TUDO O QUE VOCÊ PRECISA MUDAR FICA NESTE ARQUIVO =====
globalThis.LOJA = {
  nome: "Última Rep",
  demonstracao: true,      // true = mostra tudo como "Em breve", sem carrinho. Troque para false só quando for vender de verdade.
  whatsapp: "5563981083239", // só números, com 55 e DDD
  email: "",               // e-mail da loja
  responsavel: "70.982.271 NATHAN HENRIQUE DE SOUSA",
  documento: "CNPJ 70.982.271/0001-75",
  endereco: "Quadra ARSO 112, Alameda 3, S/N, Plano Diretor Sul, Palmas/TO, CEP 77019-104",
  frete: null,             // valor fixo do frete no pagamento pelo site. Ex.: 24.90. null = só vende pelo WhatsApp
  pagamentoNoSite: false,  // troque para true depois de ligar o Mercado Pago (ver LEIA-ME)
  prazoPostagem: "",       // ex.: "1 dia útil". Preencher depois da resposta do fornecedor
};

// preco: valor em reais, ex.: 49.90. null = aparece como "Em breve" e não pode ser comprado. ml: link do seu anúncio no Mercado Livre (se vazio, a compra vai para o carrinho/WhatsApp).
// anvisa: número da notificação. foto: nome do arquivo em /fotos (se vazio, usa o desenho).
globalThis.PRODUTOS = [
  { id: "CR150", nome: "Creatina monohidratada", peso: "150 g", tipo: "Creatina", preco: null, cor: "#d3202b", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "CR300", nome: "Creatina monohidratada", peso: "300 g", tipo: "Creatina", preco: null, cor: "#d3202b", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "GL150", nome: "Glutamina em pó", peso: "150 g", tipo: "Aminoácidos", preco: null, cor: "#1f56b5", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "BA120", nome: "Beta-alanina", peso: "120 g", tipo: "Aminoácidos", preco: null, cor: "#1f56b5", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "CF060", nome: "Cafeína", peso: "60 cápsulas", tipo: "Pré-treino", preco: null, cor: "#f2b80c", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "PT150", nome: "Pré-treino em pó", peso: "150 g", tipo: "Pré-treino", preco: null, cor: "#f2b80c", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "WH900", nome: "Whey concentrado", peso: "900 g", tipo: "Proteína", preco: null, cor: "#24824a", ml: "", anvisa: "", foto: "", ativo: true },
  { id: "WH030", nome: "Whey em sachê", peso: "30 g", tipo: "Proteína", preco: null, cor: "#24824a", ml: "", anvisa: "", foto: "", ativo: true },
];
