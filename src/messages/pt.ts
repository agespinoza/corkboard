import type { Messages } from "./en";

export const pt: Messages = {
  language: "Idioma",
  portfolio: "← Portfólio",
  title: "Solicitações da Biblioteca Maple Street",
  intro:
    "O que precisa de conserto em uma biblioteca pública inventada. Arraste um cartão ou use os botões dele para movê-lo, e deslize o controle para ver como o quadro estava em qualquer momento.",
  note: "Isto é uma demonstração com dados inventados. O que você mudar fica neste navegador e não é enviado a lugar nenhum.",

  search: "Buscar",
  person: "Pessoa",
  priority: "Prioridade",
  anyone: "Qualquer pessoa",
  nobody: "Ninguém ainda",
  any: "Qualquer uma",
  clear: "Limpar filtros",
  add: "Nova solicitação",

  time: "Momento",
  now: "Agora",
  backToNow: "Voltar para agora",
  readOnly: "Você está vendo o passado, então nada pode ser alterado.",

  statuses: { new: "Novas", progress: "Em andamento", waiting: "Em espera", done: "Concluídas" },
  priorities: { urgent: "Urgente", normal: "Normal", low: "Baixa" },
  empty: "Nada aqui",
  moveTo: "Mover para",
  move: "Mover “{title}” para: {status}",
  moved: "“{title}” agora está em: {status}",
  notAllowed: "“{title}” não pode ir direto para: {status}",

  what: "O que precisa ser feito?",
  create: "Criar solicitação",
  created: "“{title}” foi criada",
  cancel: "Cancelar",
  close: "Fechar",
  comment: "Comentário",
  addComment: "Adicionar comentário",
  history: "Histórico",
  events: {
    created: "Criada",
    moved: "Movida para: {status}",
    assigned: "Atribuída a {person}",
    unassigned: "Atribuída a ninguém",
    commented: "Comentário: {text}",
  },

  reset: "Restaurar os dados de exemplo",
  wasReset: "Os dados de exemplo foram restaurados",

  samples: {
    projector: "O projetor da sala de reuniões mostra a imagem rosada",
    lamp: "A luminária de leitura perto da janela pisca",
    door: "A porta da frente fecha rápido demais",
    printer: "A impressora do segundo andar trava o papel",
    chairs: "Quatro cadeiras para o cantinho infantil",
    leak: "Pinga água perto das estantes de história",
    signs: "Placas novas para as máquinas de autoatendimento",
    wifi: "O Wi-Fi cai nas salas de estudo",
    cart: "O carrinho de livros está com uma roda quebrada",
    clock: "O relógio do corredor está dez minutos atrasado",
    plants: "Trocar os vasos das plantas da entrada",
    ramp: "O corrimão da rampa está solto",
    part: "O cabo novo chega na quinta-feira.",
    roof: "A inspeção do telhado encontrou uma telha rachada.",
    tested: "Testada com cinquenta páginas, sem travar.",
  },
};
