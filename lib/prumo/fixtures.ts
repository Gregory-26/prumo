export type TaskStatus = "todo" | "doing" | "review" | "done";
export type Priority = "alta" | "média" | "baixa";

export type Task = {
  id: string;
  title: string;
  description: string;
  project: string;
  status: TaskStatus;
  priority: Priority;
  assignee: string;
  due: string;
};

export const statuses: { value: TaskStatus; label: string }[] = [
  { value: "todo", label: "A fazer" },
  { value: "doing", label: "Em andamento" },
  { value: "review", label: "Em revisão" },
  { value: "done", label: "Concluído" },
];

export const priorities: Priority[] = ["alta", "média", "baixa"];
export const boardProjects = ["App do Mirante", "Site da Cumbuca", "Interno"];
export const people = ["Iara Quintela", "Otto Bezerra", "Dalva Moraes", "Caio Ferraz"];

export const initialTasks: Task[] = [
  { id: "PRM-218", title: "Desenhar a tela de reserva sem conexão", description: "A trilha perde sinal depois do segundo mirante. A reserva precisa abrir com os dados salvos no aparelho.", project: "App do Mirante", status: "doing", priority: "alta", assignee: "Iara Quintela", due: "14 mai" },
  { id: "PRM-221", title: "Revisar textos do cardápio de inverno", description: "Onze pratos novos. Conferir alérgenos com a cozinha antes de publicar.", project: "Site da Cumbuca", status: "review", priority: "média", assignee: "Dalva Moraes", due: "12 mai" },
  { id: "PRM-224", title: "Reduzir o peso das fotos da home", description: "A página inicial carrega 4,7 MB no celular. A meta é ficar abaixo de 900 KB.", project: "Site da Cumbuca", status: "todo", priority: "alta", assignee: "Otto Bezerra", due: "19 mai" },
  { id: "PRM-226", title: "Combinar a pauta da retrospectiva", description: "Trazer dois exemplos de decisão que voltou atrás neste ciclo.", project: "Interno", status: "todo", priority: "baixa", assignee: "Caio Ferraz", due: "21 mai" },
  { id: "PRM-229", title: "Testar pagamento por Pix no checkout", description: "Cobrir expiração do código e pagamento em duplicidade.", project: "App do Mirante", status: "doing", priority: "alta", assignee: "Otto Bezerra", due: "16 mai" },
  { id: "PRM-230", title: "Mapear permissões da equipe de campo", description: "Guias podem ver reservas do dia, mas não os dados de pagamento.", project: "App do Mirante", status: "todo", priority: "média", assignee: "Iara Quintela", due: "23 mai" },
  { id: "PRM-209", title: "Publicar o guia de marca atualizado", description: "Versão 3 aprovada pelo time comercial.", project: "Interno", status: "done", priority: "baixa", assignee: "Dalva Moraes", due: "6 mai" },
  { id: "PRM-213", title: "Corrigir o horário de funcionamento no mapa", description: "O domingo aparecia como fechado.", project: "Site da Cumbuca", status: "done", priority: "média", assignee: "Caio Ferraz", due: "8 mai" },
];

export type Plan = {
  name: string;
  audience: string;
  monthly: number;
  annual: number;
  items: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  { name: "Esquadro", audience: "Para começar com um time só.", monthly: 0, annual: 0, items: ["Até 5 pessoas", "2 projetos ativos", "Quadro e lista"], cta: "Começar grátis" },
  { name: "Nível", audience: "Para times que entregam toda semana.", monthly: 34, annual: 27, items: ["Pessoas e projetos sem limite", "Fio de prumo com previsão de prazo", "Resumo semanal automático", "Convidados sem custo"], cta: "Testar por 21 dias", featured: true },
  { name: "Prumo", audience: "Para empresas com várias frentes.", monthly: 68, annual: 56, items: ["Tudo do Nível", "Login único e auditoria", "Portfólio entre times", "Atendimento dedicado"], cta: "Falar com a equipe" },
];

export const testimonials = [
  { quote: "Na segunda semana o fio entortou. Cortamos duas telas e entregamos na data.", name: "Iara Quintela", role: "Coordenadora de produto, Mirante" },
  { quote: "A reunião de status acabou. O quadro já responde o que eu ia perguntar.", name: "Benício Tavares", role: "Sócio, Cumbuca" },
  { quote: "Meu time tem designer, cozinheiro e contador. Todos entenderam no primeiro dia.", name: "Dalva Moraes", role: "Operações, Cumbuca" },
];

export const faq = [
  { q: "Como o fio de prumo calcula o desvio?", a: "Ele compara o trabalho que falta com o ritmo das últimas entregas do time. Se a conta passa da data combinada, o fio inclina e mostra quantas semanas de diferença." },
  { q: "Dá para trazer projetos de outra ferramenta?", a: "Sim. A importação aceita planilhas CSV e mantém responsáveis, prazos e comentários." },
  { q: "Clientes e fornecedores pagam?", a: "Não. No plano Nível e no Prumo, convidados comentam e acompanham o andamento sem custo." },
  { q: "Posso cancelar quando quiser?", a: "Pode. O acesso segue até o fim do período pago, e a exportação completa fica disponível por 90 dias." },
  { q: "O Prumo existe de verdade?", a: "Não. É uma marca fictícia criada para este portfólio. O quadro e o simulador da página funcionam, mas nenhum dado sai do seu navegador." },
];
