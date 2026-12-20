/*
 * Configuração do site. Altere aqui sem mexer no resto do código.
 */
window.WEBSALES = {
  // Endereços do portal
  portal: {
    login: "https://portal.websales-mz.com/",
    signup: "https://portal.websales-mz.com/" // ex.: "https://portal.websales-mz.com/register"
  },

  // Formulário de contacto.
  // endpoint: URL que recebe um POST JSON {nome, empresa, telefone, email, mensagem, origem}.
  // Se ficar vazio, o formulário abre o WhatsApp com a mensagem preenchida (whatsapp)
  // ou, sem WhatsApp, o e-mail (email).
  contact: {
    endpoint: "",
    whatsapp: "", // só dígitos com indicativo, ex.: "25884xxxxxxx"
    email: ""     // ex.: "comercial@websales-mz.com"
  },

  // Planos (MT por mês). O preço anual é calculado como 10 meses.
  // Os limites e funções de cada plano são uma proposta: confirme antes de publicar.
  annualMonthsCharged: 10,
  plans: [
    {
      name: "Básico",
      price: 550,
      tagline: "Para quem está a começar",
      features: ["1 utilizador", "1 empresa", "Vendas e facturação", "Stock básico", "Exportação Excel e PDF"]
    },
    {
      name: "Essencial",
      price: 1500,
      tagline: "Pequenas lojas e serviços",
      features: ["Até 3 utilizadores", "1 empresa", "Vendas, facturação e stock", "App offline (1 dispositivo)", "Suporte por ticket (48h)"]
    },
    {
      name: "Profissional",
      price: 4500,
      tagline: "Empresas em crescimento",
      highlight: true,
      features: ["Até 10 utilizadores", "Até 3 empresas", "Contabilidade", "Portal do cliente", "Ligação ao Power BI", "Suporte em 24h"]
    },
    {
      name: "Empresarial",
      price: 12000,
      tagline: "Várias filiais e armazéns",
      features: ["Até 30 utilizadores", "Até 10 empresas", "Tudo do Profissional", "App offline ilimitada", "Suporte em 8h"]
    },
    {
      name: "Corporativo",
      price: 25000,
      tagline: "Grupos e grandes operações",
      features: ["Utilizadores ilimitados", "Empresas ilimitadas", "Tudo do Empresarial", "Gestor de conta dedicado", "Suporte em 2h"]
    }
  ]
};
