import type { MenuContent, MenuKey, Testimonial } from "@/types/menu";

export const menuContent: Record<MenuKey, MenuContent> = {
  inicio: {
    title: "Excelência em Odontologia",
    subtitle: "Cuidado, tecnologia e confiança para o seu sorriso",
    body: "Na Provietti Odontologia, unimos tecnologia de ponta, profissionais altamente qualificados e um ambiente acolhedor para oferecer o melhor em saúde bucal. Cada tratamento é planejado de forma personalizada, com foco no seu bem-estar e na estética do seu sorriso.",
    cta: { label: "Agendar Consulta", href: "#contato" },
  },
  sobre: {
    title: "Sobre a Clínica",
    subtitle: "Tradição e inovação em cada atendimento",
    body: "Com mais de 15 anos de experiência, a Provietti Odontologia nasceu do desejo de transformar a relação das pessoas com a odontologia. Nossa equipe é formada por especialistas dedicados, em um espaço projetado para proporcionar conforto e segurança em cada consulta. Investimos continuamente em formação e equipamentos de última geração para garantir resultados excepcionais.",
    benefits: [
      "Equipe multidisciplinar de especialistas",
      "Tecnologia digital de última geração",
      "Ambiente projetado para conforto e bem-estar",
      "Atendimento humanizado e personalizado",
    ],
  },
  tratamentos: {
    title: "Nossos Tratamentos",
    subtitle: "Soluções completas para a saúde do seu sorriso",
    body: "Oferecemos uma ampla gama de tratamentos odontológicos, desde procedimentos preventivos até as mais avançadas técnicas estéticas e reabilitadoras. Cada caso é avaliado individualmente para garantir o melhor resultado possível.",
    benefits: [
      "Endodontia e tratamento de canal",
      "Próteses fixas e removíveis",
      "Facetas e lentes de contato dental",
      "Clareamento profissional",
      "Implantes dentários",
      "Harmonização orofacial",
    ],
  },
  canal: {
    title: "Canal (Endodontia)",
    subtitle: "Tratamento preciso com conforto e segurança",
    body: "O tratamento de canal é realizado com tecnologia avançada, incluindo microscopia e instrumentação mecanizada, garantindo maior precisão, conforto e resultados duradouros. Nossa equipe especializada atua para preservar seu dente natural com o mínimo de desconforto.",
    benefits: [
      "Microscopia operatória para maior precisão",
      "Instrumentação mecanizada de última geração",
      "Anestesia eficiente e confortável",
      "Preservação do dente natural",
    ],
  },
  proteses: {
    title: "Próteses Dentárias",
    subtitle: "Recupere a função e a estética do seu sorriso",
    body: "Trabalhamos com próteses fixas e removíveis de alta qualidade, utilizando materiais biocompatíveis e técnicas modernas para restaurar a funcionalidade e a beleza do seu sorriso de forma natural e confortável.",
    benefits: [
      "Próteses fixas sobre implantes",
      "Próteses removíveis de precisão",
      "Materiais biocompatíveis premium",
      "Resultado estético natural",
    ],
  },
  facetas: {
    title: "Facetas e Lentes de Contato",
    subtitle: "Transforme seu sorriso com naturalidade",
    body: "As facetas e lentes de contato dental são a solução ideal para corrigir forma, cor e alinhamento dos dentes. Com lâminas ultrafinas de porcelana, alcançamos um resultado natural e harmonioso, respeitando as características individuais de cada paciente.",
    benefits: [
      "Lâminas ultrafinas de porcelana",
      "Resultado extremamente natural",
      "Correção de cor, forma e alinhamento",
      "Procedimento minimamente invasivo",
    ],
  },
  clareamento: {
    title: "Clareamento Dental",
    subtitle: "Um sorriso mais branco com segurança",
    body: "Nosso clareamento dental é realizado com técnicas seguras e eficazes, tanto em consultório quanto com moldeiras personalizadas para uso domiciliar. O resultado é um sorriso visivelmente mais branco, sem comprometer a saúde dos dentes.",
    benefits: [
      "Clareamento em consultório com LED",
      "Kit domiciliar personalizado",
      "Resultados visíveis desde a primeira sessão",
      "Seguro e supervisionado por especialista",
    ],
  },
  restauracoes: {
    title: "Restaurações Estéticas",
    subtitle: "Reparação com excelência e naturalidade",
    body: "Utilizamos resinas compostas de última geração e técnicas de estratificação avançadas para restaurar dentes comprometidos por cáries, fraturas ou desgastes, devolvendo forma, função e estética de maneira imperceptível.",
    benefits: [
      "Resinas de alta performance",
      "Técnica de estratificação natural",
      "Resultado estético imperceptível",
      "Durabilidade e resistência",
    ],
  },
  implante: {
    title: "Implantes Dentários",
    subtitle: "A solução definitiva para dentes perdidos",
    body: "Os implantes dentários são a melhor alternativa para substituir dentes perdidos, oferecendo estabilidade, funcionalidade e estética semelhantes aos dentes naturais. Utilizamos implantes de titânio de alta qualidade e planejamento digital para resultados previsíveis.",
    benefits: [
      "Planejamento digital 3D",
      "Implantes de titânio premium",
      "Cirurgia minimamente invasiva",
      "Resultado funcional e estético superior",
    ],
  },
  botox: {
    title: "Botox",
    subtitle: "Harmonização e bem-estar facial",
    body: "A aplicação de toxina botulínica é realizada por profissionais capacitados, com foco em harmonização facial, tratamento de bruxismo e DTM. Resultados naturais que valorizam sua expressão sem exageros.",
    benefits: [
      "Tratamento de bruxismo e DTM",
      "Harmonização facial natural",
      "Aplicação segura por especialista",
      "Resultados sutis e elegantes",
    ],
  },
  preenchimento: {
    title: "Preenchimento Facial",
    subtitle: "Volume e contorno com naturalidade",
    body: "O preenchimento com ácido hialurônico é indicado para restaurar volume, definir contornos e suavizar linhas de expressão. Nossos profissionais realizam o procedimento com técnicas avançadas para um resultado harmonioso e natural.",
    benefits: [
      "Ácido hialurônico de alta qualidade",
      "Definição de contornos faciais",
      "Resultados imediatos e naturais",
      "Procedimento seguro e reversível",
    ],
  },
  contato: {
    title: "Entre em Contato",
    subtitle: "Estamos prontos para cuidar do seu sorriso",
    body: "Agende sua consulta ou tire suas dúvidas. Nossa equipe está à disposição para atendê-lo com todo o cuidado e atenção que você merece.",
    benefits: [
      "📍 Rua Exemplo, 123 — Centro, São Paulo - SP",
      "📞 (11) 99999-0000",
      "✉️ contato@Provietti.com.br",
      "🕐 Seg a Sex: 8h às 18h | Sáb: 8h às 12h",
    ],
    cta: { label: "Enviar Mensagem pelo WhatsApp", href: "https://wa.me/5511999990000" },
  },
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ana Carolina M.",
    text: "Experiência incrível! Fiz minhas facetas na Provietti e o resultado superou todas as expectativas. Equipe atenciosa e ambiente impecável.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ricardo S.",
    text: "Profissionalismo de altíssimo nível. Desde a recepção até o procedimento, tudo foi conduzido com muito cuidado e competência.",
    rating: 5,
  },
  {
    id: 3,
    name: "Juliana F.",
    text: "Sempre tive medo de dentista, mas aqui me senti acolhida desde o primeiro momento. Recomendo de olhos fechados!",
    rating: 5,
  },
  {
    id: 4,
    name: "Fernando L.",
    text: "Fiz implante e o resultado ficou perfeito. O planejamento digital fez toda a diferença. Clínica de referência!",
    rating: 5,
  },
  {
    id: 5,
    name: "Mariana T.",
    text: "O clareamento ficou maravilhoso e muito natural. Ambiente sofisticado e equipe extremamente qualificada. Nota 10!",
    rating: 5,
  },
  {
    id: 6,
    name: "Carlos Eduardo B.",
    text: "Atendimento humanizado e resultados impressionantes. A Provietti redefiniu minha experiência com odontologia.",
    rating: 5,
  },
];

export const menuItems = [
  { key: "inicio" as MenuKey, label: "Início" },
  { key: "sobre" as MenuKey, label: "Sobre" },
  {
    key: "tratamentos" as MenuKey,
    label: "Tratamentos",
    children: [
      { key: "canal" as MenuKey, label: "Canal (Endodontia)" },
      { key: "proteses" as MenuKey, label: "Próteses" },
      { key: "facetas" as MenuKey, label: "Facetas" },
      { key: "clareamento" as MenuKey, label: "Clareamento" },
      { key: "restauracoes" as MenuKey, label: "Restaurações" },
      { key: "implante" as MenuKey, label: "Implante" },
      { key: "botox" as MenuKey, label: "Botox" },
      { key: "preenchimento" as MenuKey, label: "Preenchimento" },
    ],
  },
  { key: "contato" as MenuKey, label: "Contato" },
];
