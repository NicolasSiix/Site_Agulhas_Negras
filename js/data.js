/* ============================================================
   AGULHAS NEGRAS — SQUAD ITU
   data.js — Dados do time: jogos e membros
   ============================================================
   Para adicionar um novo jogo manualmente, copie o bloco
   abaixo e cole dentro do array "games":

   {
     id: 99,
     name: 'Nome da Operação',
     date: 'AAAA-MM-DD',
     time: '08:00',
     local: 'Nome do campo, Cidade-SP',
     mode: 'Modalidade',
     slots: 20,
     desc: 'Briefing da operação...',
     checkins: []
   },

   Para adicionar um membro, copie dentro do array "members":
   { name: 'Nome Completo', role: 'Função' },
   ============================================================ */

const games = [
  {
    id: 1,
    name: 'Operação Caranguejo',
    date: '2025-06-21',
    time: '08:00',
    local: 'Arena WARFARE Airsoft, Itu-SP',
    mode: 'Operação',
    slots: 20,
    desc: 'Não informado ainda. Fique atento aos próximos comunicados para mais detalhes sobre a missão e os objetivos. Prepare-se para um desafio intenso e estratégico!',
    checkins: []
  },
  {
    id: 2,
    name: 'Operação MIRAFLORES',
    date: '2025-06-14',
    time: '08:00',
    local: 'GHOST-HOTEL, Atibaia-SP',
    mode: 'Operação',
    slots: 20,
    desc: 'Não informado ainda. Fique atento aos próximos comunicados para mais detalhes sobre a missão e os objetivos. Prepare-se para um desafio intenso e estratégico!',
    checkins: []
  },
  {
    id: 3,
    name: 'WASTELAND',
    date: '2025-07-26',
    time: '11:00',
    local: 'Base Araça, Araçariguama-SP',
    mode: 'Operação',
    slots: 24,
    desc: 'Não informado ainda. Fique atento aos próximos comunicados para mais detalhes sobre a missão e os objetivos. Prepare-se para um desafio intenso e estratégico!',
    checkins: []
  },
  {
    id: 4,
    name: 'Operação Lobo de Roma',
    date: '2025-05-31',
    time: '08:00',
    local: 'Villa Carcará, Campinas-SP',
    mode: 'Legionários vs Bárbaros',
    slots: 20,
    desc: 'Não informado ainda. Fique atento aos próximos comunicados para mais detalhes sobre a missão e os objetivos. Prepare-se para um desafio intenso e estratégico!',
    checkins: []
  },
  {
    id: 5,
    name: 'COMPUESTO',
    date: '2025-05-24',
    time: '06:00',
    local: 'Base Carcará, Campinas-SP',
    mode: 'Operação',
    slots: 20,
    desc: 'Não informado ainda. Fique atento aos próximos comunicados para mais detalhes sobre a missão e os objetivos. Prepare-se para um desafio intenso e estratégico!',
    checkins: []
  }
];

const members = [
  { name: 'Richard Dias',        role: 'Líder / Admin' },
  { name: 'Renato Oliveira',     role: 'Operador'      },
  { name: 'Nicolas Monsalvo',    role: 'Operador'      },
  { name: 'Jhon Barros',         role: 'Operador'      },
  { name: 'Helder Monteiro',     role: 'Operador'      },
  { name: 'Douglas Ribeiro',     role: 'Operador'      },
  { name: 'Tiago Dutra',         role: 'Operador'      },
  { name: 'Jhonata Barros',      role: 'Operador'      },
  { name: 'Rafael Prospero',     role: 'Operador'      },
  { name: 'João Marcos Rufino',  role: 'Operador'      }
];
