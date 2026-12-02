const gh = 'https://github.com/G-Delboni'

// Os três projetos do campo escuro, na ordem da página.
export const featured = [
  {
    id: 'belissima',
    name: 'Belíssima',
    state: {
      pt: 'aFill · em produção · código privado',
      en: 'aFill · in production · private code',
    },
    text: {
      pt: 'Meu trabalho do dia a dia: um produto de IA em produção para os clientes da aFill. O código é privado. Minha parte vai do problema do cliente ao sistema que o atende.',
      en: "My day job: an AI product running in production for aFill's customers. The code is private. My part goes from the customer's problem to the system that serves them.",
    },
  },
  {
    id: 'iris',
    name: 'Íris',
    state: { pt: 'pública em breve', en: 'public soon' },
    problem: {
      pt: 'Uma assistente pessoal só é útil se conhece a sua rotina e age nos seus apps, e só é segura se nunca age sozinha.',
      en: 'A personal assistant is only useful if it knows your routine and acts in your apps, and only safe if it never acts on its own.',
    },
    system: {
      pt: 'Uma assistente construída sobre o Claude que cuida de tarefas, rotinas e projetos de programação. Toda ação que cria, muda ou apaga espera um clique.',
      en: 'An assistant built on Claude that handles tasks, routines and coding projects. Every action that creates, changes or deletes waits for one click.',
    },
    status: {
      pt: 'Núcleo por texto em revisão, voz em seguida. O repositório abre quando esta fase fechar.',
      en: 'Text core in review, voice next. The repository opens when this phase closes.',
    },
  },
  {
    id: 'nyx',
    name: 'Nyx',
    state: { pt: 'lançado', en: 'shipped' },
    url: `${gh}/nyx`,
    problem: {
      pt: 'Agentes de código terminam ou travam enquanto você olha para outro lado, e delegar sem revisão é um risco.',
      en: 'Coding agents finish or stall while you look away, and delegating without review is a risk.',
    },
    system: {
      pt: 'Um aplicativo de bandeja para Windows em Tauri 2, Rust e React. Acompanha sessões do Claude Code por hooks, mostra o uso da semana, fala os avisos e delega em etapas.',
      en: "A Windows tray app in Tauri 2, Rust and React. It follows Claude Code sessions through hooks, shows the week's usage, speaks its alerts and delegates in stages.",
    },
    result: {
      pt: 'Aprovação humana por construção.',
      en: 'Human approval by construction.',
    },
  },
]

export const moreCode = [
  {
    name: 'agente-whatsapp-ia',
    url: `${gh}/agente-whatsapp-ia`,
    line: {
      pt: 'Atendente de WhatsApp com Claude, em Python e FastAPI',
      en: 'WhatsApp attendant with Claude, in Python and FastAPI',
    },
  },
  {
    name: 'Lume',
    url: `${gh}/AITaskAssistant`,
    line: {
      pt: 'Assistente de produtividade com Spring AI e Gemini',
      en: 'Productivity assistant with Spring AI and Gemini',
    },
  },
  {
    name: 'SpringAiFinancial',
    url: `${gh}/SpringAiFinancial`,
    line: {
      pt: 'Assistente financeiro por texto e áudio',
      en: 'Finance assistant by text and audio',
    },
  },
  {
    name: 'yoru',
    url: `${gh}/yoru`,
    line: {
      pt: 'Organizador pessoal, FastAPI e app Android em Kotlin',
      en: 'Personal organizer, FastAPI and an Android app in Kotlin',
    },
  },
]
