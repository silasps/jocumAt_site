'use client'

import { createContext, useContext, useState } from 'react'

export type Lang = 'pt' | 'en' | 'es'

export const ETED_BASES: Record<Lang, string[]> = {
  pt: ['E', 'T', 'E', 'D'],
  en: ['D', 'T', 'S'],
  es: ['E', 'D', 'E'],
}

// ── Static anchor hrefs (not translated) ────────────────────────────────────
export const NAV_HREFS = [
  ['#missao', '#programas', '#eventos', '#depoimentos'],
  ['#programas', '#programas', '#programas'],
  ['#nossa-base', '#missao', '#contato'],
  ['#missao', '#faq', '#contato'],
]
export const NAV_CTA_HREF = '#eventos'

// ── Translations ─────────────────────────────────────────────────────────────
export const T = {
  pt: {
    nav: {
      cta: 'Inscreva-se',
      contribute: 'Contribuir',
      menu: [
        {
          label: 'ETED',
          items: [
            { label: 'O que é a ETED', sub: 'Conheça o programa' },
            { label: 'Especialidades', sub: 'Encontre seu chamado' },
            { label: 'Como se Inscrever', sub: 'Próxima turma: jul 2026' },
            { label: 'Depoimentos', sub: 'Histórias reais' },
          ],
        },
        {
          label: 'Programas',
          items: [
            { label: 'Escolas UofN', sub: 'Universidade das Nações' },
            { label: 'Seminários', sub: '13 formações especializadas' },
            { label: 'Faculdades', sub: '6 áreas de estudo' },
          ],
        },
        {
          label: 'A Base',
          items: [
            { label: 'Nossa Base', sub: 'Chácara em Alm. Tamandaré' },
            { label: 'Ministérios', sub: '8 ministérios ativos' },
            { label: 'Hospitalidade', sub: 'Hospede seu grupo' },
          ],
        },
        {
          label: 'Sobre',
          items: [
            { label: 'Quem Somos', sub: 'JOCUM em 180 países' },
            { label: 'FAQ', sub: 'Dúvidas frequentes' },
            { label: 'Contato', sub: 'Fale com a equipe' },
          ],
        },
      ],
    },
    hero: {
      overline: 'Jovens Com Uma Missão · Almirante Tamandaré',
      acronymFull: 'Escola de Treinamento e Envio para o Discipulado',
      tagline: 'A jornada do seu chamado começa aqui.\nAs nações estão esperando o seu sim.',
      ctaPrimary: 'Inscreva-se agora',
      ctaSecondary: 'Ver programas →',
    },
    events: {
      overline: 'Próximas turmas', title: 'Próximos Eventos',
      subtitle: 'As nações estão esperando. Encontre a turma certa para o seu chamado.',
      join: 'Quero participar →', seeAll: 'Ver todos os programas →',
      empty: 'Nenhuma turma programada no momento.', emptySub: 'Novas datas em breve — fique ligado!',
      starts: 'Início', today: 'Hoje',
    },
    pathways: {
      overline: 'Especializações', title: 'Encontre seu chamado',
      subtitle: 'A ETED tem trilhas para diferentes chamados. Qual é o seu?',
      cta: 'Saiba mais →',
      items: [
        { icon: '🌍', name: 'Povos e Nações', tagline: 'Alcance os não-alcançados do mundo' },
        { icon: '📡', name: 'Comunicadores', tagline: 'Mídia e comunicação a serviço do Reino' },
        { icon: '🎨', name: 'Artes – Sakura', tagline: 'Arte como linguagem de missão' },
        { icon: '🎵', name: 'Louvor', tagline: 'Adoração que vai além dos muros da igreja' },
      ],
    },
    journey: {
      overline: 'Como funciona', title: 'A jornada da ETED',
      subtitle: '20 semanas que vão transformar sua vida e missão.',
      steps: [
        {
          number: '01', phase: 'Fase Teórica', duration: '12 semanas',
          desc: 'Aulas bíblicas, tempo pessoal com Deus, evangelismo, teatro, intercessão e seminários Perspectivas Brasil.',
          tags: ['Cordas', 'Impacto de Barretos', 'Go Legacy'],
        },
        {
          number: '02', phase: 'Fase de Campo', duration: '8 semanas',
          desc: 'Missão prática em equipe — nacional ou internacional. Evangelismo, discipulado e implantação de igrejas.',
          tags: ['Nacional ou internacional', 'Em equipe', 'Missão real'],
        },
        {
          number: '03', phase: 'Próxima Escola', duration: 'Continuidade',
          desc: 'Continue com escolas de 2º nível, faculdades da UofN ou retorne como missionário em tempo integral.',
          tags: ['Escolas UofN', 'Faculdades', 'Missão contínua'],
        },
      ],
    },
    stats: {
      overline: 'Por que ir', title: 'O mundo precisa de você',
      items: [
        { value: '3,56 bi', label: 'pessoas sem acesso ao evangelho' },
        { value: '7.295+', label: 'povos não-alcançados no mundo' },
        { value: '43%', label: 'da população mundial aguarda o sim' },
        { value: '1970', label: 'JOCUM fundada, presente em 180 países' },
      ],
    },
    programs: {
      overline: 'Programas', title: 'Escolas e Treinamentos',
      subtitle: 'Encontre a escola certa para o próximo passo no seu chamado missionário.',
      learnMore: 'Saiba mais →', empty: 'Nenhum programa disponível no momento.',
    },
    base: {
      overline: 'Nossa base', title: 'Um lugar para encontrar a Deus',
      desc: 'Em Almirante Tamandaré/PR, nossa chácara tem araucárias nativas, jardins, lagos e trilhas — ambiente propício para crescimento espiritual e treinamento missionário.',
      lema: 'Mobilizando pessoas, comunicando valores e transformando vidas.',
      stats: [
        { value: '50+', label: 'quartos' },
        { value: '5', label: 'salas de treinamento' },
        { value: '300', label: 'alunos por turma' },
        { value: '120+', label: 'missionários' },
        { value: '2.000+', label: 'treinados por ano' },
        { value: '11', label: 'escolas UofN' },
      ],
    },
    mission: {
      overline: 'Quem somos', title: 'Para conhecer a Deus', titleAccent: 'e fazê-lo conhecido',
      p1: 'A JOCUM (Jovens Com Uma Missão) é um movimento missionário cristão interdenominacional, presente em mais de 180 países. Em Almirante Tamandaré, PR, treinamos e enviamos pessoas para alcançar os povos não-alcançados do mundo.',
      p2: 'Através das ETEDs e escolas de 2º nível, preparamos missionários com ensino bíblico sólido, experiência prática e envio real para as nações.',
      cta: 'Quero participar', ctaLink: 'Saiba mais sobre a JOCUM',
      pillars: ['Formação bíblica', 'Experiência prática', 'Comunidade', 'Envio missionário'],
    },
    testimonials: {
      overline: 'Depoimentos', title: 'Transformações reais',
      items: [
        { quote: 'Quanto mais alguém foge do que deve enfrentar, mais afasta-se do que deve se tornar. Coragem é virtude indispensável.', author: 'Marcos Borges', role: 'COTY · JOCUM AT' },
        { quote: 'A forma de descobrir dons é servindo, não procurando.', author: 'Loren Cunningham', role: 'Fundador da JOCUM', ref: 'João 12:26' },
      ],
    },
    faq: {
      overline: 'FAQ', title: 'Perguntas frequentes',
      items: [
        { q: 'O que é a ETED?', a: 'A ETED (Escola de Treinamento e Envio para o Discipulado) é um programa de 20 semanas da JOCUM que combina ensino bíblico aprofundado com experiência missionária prática no campo.' },
        { q: 'Qual é a duração e estrutura?', a: '20 semanas: 12 de fase teórica na base (aulas, devocional, evangelismo, seminários) + 8 de fase prática em campo missionário nacional ou internacional.' },
        { q: 'Quais são os requisitos?', a: 'Ser cristão com mínimo 2 anos de conversão, em comunhão com uma igreja local, aprovação do pastor/líder, 17 anos ou mais e disponibilidade integral por 5 meses.' },
        { q: 'Quanto custa a ETED?', a: 'R$ 600 de inscrição + R$ 5.100 (parcelado) ou R$ 4.845 à vista (5% off) para o curso com hospedagem e alimentação. Despesas da fase prática são acertadas durante o curso.' },
        { q: 'O que acontece na fase de campo?', a: 'Você vai em equipe para um campo missionário — dentro do Brasil ou no exterior — para praticar evangelismo, discipulado e contribuir diretamente na missão das nações.' },
        { q: 'Posso continuar depois da ETED?', a: 'Sim! A ETED é a porta de entrada. Depois você pode fazer escolas de 2º nível, faculdades da UofN ou seguir como missionário de tempo integral.' },
      ],
    },
    media: {
      overline: 'Conteúdo', title: 'Acompanhe a missão',
      items: [
        { icon: '▶', platform: 'YouTube', name: 'CM Jocum', desc: 'Vídeos, documentários e lives sobre missões e formação.', cta: 'Assistir', href: 'https://www.youtube.com/@cmjocum' },
        { icon: '◈', platform: 'Instagram', name: '@etedalmirante', desc: 'Vida na base, histórias e atualizações em tempo real.', cta: 'Seguir', href: 'https://instagram.com/etedalmirante' },
        { icon: '◉', platform: 'Facebook', name: 'ETED Almirante', desc: 'Notícias, eventos e novidades da base JOCUM AT.', cta: 'Acessar', href: 'https://facebook.com/etedalmirante' },
      ],
    },
    finalCta: {
      line1: 'É hora', line2: 'de ir.',
      sub: 'As nações estão esperando o seu sim. Cada dia, 3,56 bilhões de pessoas ainda não ouviram o evangelho.',
      cta: 'Quero me inscrever', ctaSecondary: 'Falar com a equipe →',
    },
    footer: {
      tagline: 'Jovens Com Uma Missão', address: 'Av. Wadislau Bugalski, 3826 · Almirante Tamandaré/PR',
      columns: [
        { title: 'ETED', links: [{ label: 'O que é a ETED', href: '#missao' }, { label: 'Especialidades', href: '#programas' }, { label: 'Inscrição', href: '#eventos' }, { label: 'Depoimentos', href: '#depoimentos' }] },
        { title: 'Programas', links: [{ label: 'Escolas UofN', href: '#programas' }, { label: 'Seminários', href: '#programas' }, { label: 'Faculdades', href: '#programas' }] },
        { title: 'A Base', links: [{ label: 'Nossa Base', href: '#nossa-base' }, { label: 'Ministérios', href: '#missao' }, { label: 'Hospitalidade', href: '#contato' }] },
        { title: 'Contato', links: [{ label: 'eted@jocumpr.com.br', href: 'mailto:eted@jocumpr.com.br' }, { label: '+55 41 99562-0699', href: 'https://wa.me/5541995620699' }, { label: '@etedalmirante', href: 'https://instagram.com/etedalmirante' }] },
      ],
      managed: 'Gerenciado pelo', rights: 'Todos os direitos reservados',
    },
  },

  en: {
    nav: {
      cta: 'Apply now',
      contribute: 'Give',
      menu: [
        {
          label: 'DTS',
          items: [
            { label: 'What is DTS?', sub: 'Discover the program' },
            { label: 'Specialties', sub: 'Find your calling' },
            { label: 'How to Apply', sub: 'Next cohort: Jul 2026' },
            { label: 'Testimonials', sub: 'Real stories' },
          ],
        },
        {
          label: 'Programs',
          items: [
            { label: 'UofN Schools', sub: 'University of the Nations' },
            { label: 'Seminars', sub: '13 specialized trainings' },
            { label: 'Colleges', sub: '6 areas of study' },
          ],
        },
        {
          label: 'Campus',
          items: [
            { label: 'Our Campus', sub: 'Farm in Alm. Tamandaré' },
            { label: 'Ministries', sub: '8 active ministries' },
            { label: 'Hospitality', sub: 'Host your group here' },
          ],
        },
        {
          label: 'About',
          items: [
            { label: 'Who We Are', sub: 'YWAM in 180 countries' },
            { label: 'FAQ', sub: 'Frequently asked questions' },
            { label: 'Contact', sub: 'Talk to the team' },
          ],
        },
      ],
    },
    hero: {
      overline: 'Youth With A Mission · Almirante Tamandaré',
      acronymFull: 'Discipleship Training School',
      tagline: 'Your calling journey starts here.\nThe nations are waiting for your yes.',
      ctaPrimary: 'Apply now', ctaSecondary: 'See programs →',
    },
    events: {
      overline: 'Upcoming schools', title: 'Upcoming Events',
      subtitle: 'The nations are waiting. Find the right school for your calling.',
      join: 'I want to join →', seeAll: 'See all programs →',
      empty: 'No schools scheduled at the moment.', emptySub: 'New dates coming soon — stay tuned!',
      starts: 'Starts', today: 'Today',
    },
    pathways: {
      overline: 'Specialties', title: 'Find your calling',
      subtitle: 'The DTS has tracks for different callings. Which one is yours?',
      cta: 'Learn more →',
      items: [
        { icon: '🌍', name: 'Peoples & Nations', tagline: 'Reach the unreached of the world' },
        { icon: '📡', name: 'Communicators', tagline: 'Media and communication for the Kingdom' },
        { icon: '🎨', name: 'Arts – Sakura', tagline: 'Art as the language of mission' },
        { icon: '🎵', name: 'Worship', tagline: 'Worship that goes beyond the walls' },
      ],
    },
    journey: {
      overline: 'How it works', title: 'The DTS Journey',
      subtitle: '20 weeks that will transform your life and calling.',
      steps: [
        { number: '01', phase: 'Lecture Phase', duration: '12 weeks', desc: 'Biblical teaching, personal time with God, outreach, theater, intercession and Perspectives seminars.', tags: ['Ropes Course', 'Impact Barretos', 'Go Legacy'] },
        { number: '02', phase: 'Outreach Phase', duration: '8 weeks', desc: 'Practical mission in teams — national or international. Evangelism, discipleship and church planting.', tags: ['National or international', 'Team-based', 'Real mission'] },
        { number: '03', phase: 'Next School', duration: 'Continuity', desc: 'Continue with 2nd level schools, UofN colleges, or return as a full-time missionary.', tags: ['UofN Schools', 'Colleges', 'Ongoing mission'] },
      ],
    },
    stats: {
      overline: 'Why go', title: 'The world needs you',
      items: [
        { value: '3.56 B', label: 'people without access to the gospel' },
        { value: '7,295+', label: 'unreached people groups in the world' },
        { value: '43%', label: 'of the world population awaits your yes' },
        { value: '1970', label: 'YWAM founded, present in 180 countries' },
      ],
    },
    programs: {
      overline: 'Programs', title: 'Schools & Training',
      subtitle: 'Find the right school for the next step in your missionary calling.',
      learnMore: 'Learn more →', empty: 'No programs available at the moment.',
    },
    base: {
      overline: 'Our campus', title: 'A place to encounter God',
      desc: 'Located in Almirante Tamandaré/PR, our grounds feature native araucária trees, gardens, lakes and trails — designed for spiritual growth and missionary training.',
      lema: 'Mobilizing people, communicating values and transforming lives.',
      stats: [
        { value: '50+', label: 'rooms' }, { value: '5', label: 'training rooms' },
        { value: '300', label: 'students per cohort' }, { value: '120+', label: 'missionaries' },
        { value: '2,000+', label: 'trained per year' }, { value: '11', label: 'UofN schools' },
      ],
    },
    mission: {
      overline: 'Who we are', title: 'To know God', titleAccent: 'and make Him known',
      p1: 'YWAM (Youth With A Mission) is an interdenominational Christian missionary movement present in more than 180 countries. In Almirante Tamandaré, PR, we train and send people to reach the unreached peoples of the world.',
      p2: 'Through DTS and second-level schools, we prepare missionaries with solid biblical teaching, practical experience and real deployment to the nations.',
      cta: 'I want to join', ctaLink: 'Learn more about YWAM',
      pillars: ['Biblical training', 'Practical experience', 'Community', 'Missionary sending'],
    },
    testimonials: {
      overline: 'Testimonials', title: 'Real transformations',
      items: [
        { quote: 'The more someone flees what they must face, the further they move from who they must become. Courage is an indispensable virtue.', author: 'Marcos Borges', role: 'COTY · JOCUM AT' },
        { quote: 'The way to discover your gifts is through serving, not searching.', author: 'Loren Cunningham', role: 'YWAM Founder', ref: 'John 12:26' },
      ],
    },
    faq: {
      overline: 'FAQ', title: 'Frequently asked questions',
      items: [
        { q: 'What is the DTS?', a: 'The DTS (Discipleship Training School) is a 20-week YWAM program combining in-depth biblical teaching with practical missionary experience in the field.' },
        { q: 'What is the duration and structure?', a: '20 weeks: 12 weeks lecture phase (classes, devotional, outreach, seminars) + 8 weeks outreach phase in a national or international mission field.' },
        { q: 'What are the requirements?', a: "Be a Christian for at least 2 years, in fellowship with a local church, have your pastor's approval, be 17 years or older and fully available for 5 months." },
        { q: 'How much does the DTS cost?', a: 'R$ 600 application + R$ 5,100 (installments) or R$ 4,845 cash (5% off) for the course including accommodation and meals. Outreach costs are arranged during the lecture phase.' },
        { q: 'What happens during the outreach phase?', a: 'You join a team going to a mission field — within Brazil or abroad — to practice evangelism, discipleship and contribute directly to reaching the nations.' },
        { q: 'Can I continue after the DTS?', a: 'Yes! The DTS is the gateway. After completing it you can attend 2nd level schools, UofN colleges, or continue as a full-time missionary.' },
      ],
    },
    media: {
      overline: 'Content', title: 'Follow the mission',
      items: [
        { icon: '▶', platform: 'YouTube', name: 'CM Jocum', desc: 'Videos, documentaries and live streams about missions and training.', cta: 'Watch', href: 'https://www.youtube.com/@cmjocum' },
        { icon: '◈', platform: 'Instagram', name: '@etedalmirante', desc: 'Campus life, stories and real-time updates.', cta: 'Follow', href: 'https://instagram.com/etedalmirante' },
        { icon: '◉', platform: 'Facebook', name: 'ETED Almirante', desc: 'News, events and updates from JOCUM AT base.', cta: 'Visit', href: 'https://facebook.com/etedalmirante' },
      ],
    },
    finalCta: {
      line1: "It's time", line2: 'to go.',
      sub: "The nations are waiting for your yes. Each day, 3.56 billion people still haven't heard the gospel.",
      cta: 'Apply now', ctaSecondary: 'Talk to the team →',
    },
    footer: {
      tagline: 'Youth With A Mission', address: 'Av. Wadislau Bugalski, 3826 · Almirante Tamandaré/PR',
      columns: [
        { title: 'DTS', links: [{ label: 'What is DTS?', href: '#missao' }, { label: 'Specialties', href: '#programas' }, { label: 'Apply', href: '#eventos' }, { label: 'Testimonials', href: '#depoimentos' }] },
        { title: 'Programs', links: [{ label: 'UofN Schools', href: '#programas' }, { label: 'Seminars', href: '#programas' }, { label: 'Colleges', href: '#programas' }] },
        { title: 'Campus', links: [{ label: 'Our Campus', href: '#nossa-base' }, { label: 'Ministries', href: '#missao' }, { label: 'Hospitality', href: '#contato' }] },
        { title: 'Contact', links: [{ label: 'eted@jocumpr.com.br', href: 'mailto:eted@jocumpr.com.br' }, { label: '+55 41 99562-0699', href: 'https://wa.me/5541995620699' }, { label: '@etedalmirante', href: 'https://instagram.com/etedalmirante' }] },
      ],
      managed: 'Managed by', rights: 'All rights reserved',
    },
  },

  es: {
    nav: {
      cta: 'Inscríbete',
      contribute: 'Contribuir',
      menu: [
        {
          label: 'EDE',
          items: [
            { label: '¿Qué es la EDE?', sub: 'Conoce el programa' },
            { label: 'Especialidades', sub: 'Encuentra tu llamado' },
            { label: 'Cómo inscribirse', sub: 'Próximo grupo: jul 2026' },
            { label: 'Testimonios', sub: 'Historias reales' },
          ],
        },
        {
          label: 'Programas',
          items: [
            { label: 'Escuelas UofN', sub: 'Universidad de las Naciones' },
            { label: 'Seminarios', sub: '13 formaciones especializadas' },
            { label: 'Facultades', sub: '6 áreas de estudio' },
          ],
        },
        {
          label: 'La Base',
          items: [
            { label: 'Nuestra Base', sub: 'Granja en Alm. Tamandaré' },
            { label: 'Ministerios', sub: '8 ministerios activos' },
            { label: 'Hospitalidad', sub: 'Hospeda tu grupo aquí' },
          ],
        },
        {
          label: 'Sobre',
          items: [
            { label: 'Quiénes Somos', sub: 'JUCUM en 180 países' },
            { label: 'FAQ', sub: 'Preguntas frecuentes' },
            { label: 'Contacto', sub: 'Habla con el equipo' },
          ],
        },
      ],
    },
    hero: {
      overline: 'Jóvenes Con Una Misión · Almirante Tamandaré',
      acronymFull: 'Escuela de Discipulado y Evangelismo',
      tagline: 'El viaje de tu llamado comienza aquí.\nLas naciones esperan tu sí.',
      ctaPrimary: 'Inscríbete ahora', ctaSecondary: 'Ver programas →',
    },
    events: {
      overline: 'Próximos grupos', title: 'Próximos Eventos',
      subtitle: 'Las naciones esperan. Encuentra el grupo correcto para tu llamado.',
      join: 'Quiero participar →', seeAll: 'Ver todos los programas →',
      empty: 'Ningún grupo programado por el momento.', emptySub: '¡Nuevas fechas próximamente!',
      starts: 'Inicio', today: 'Hoy',
    },
    pathways: {
      overline: 'Especialidades', title: 'Encuentra tu llamado',
      subtitle: 'La EDE tiene rutas para diferentes llamados. ¿Cuál es el tuyo?',
      cta: 'Saber más →',
      items: [
        { icon: '🌍', name: 'Pueblos y Naciones', tagline: 'Alcanza a los no alcanzados del mundo' },
        { icon: '📡', name: 'Comunicadores', tagline: 'Medios y comunicación al servicio del Reino' },
        { icon: '🎨', name: 'Artes – Sakura', tagline: 'El arte como lenguaje de misión' },
        { icon: '🎵', name: 'Alabanza', tagline: 'Adoración que va más allá de los muros' },
      ],
    },
    journey: {
      overline: 'Cómo funciona', title: 'El viaje de la EDE',
      subtitle: '20 semanas que transformarán tu vida y llamado.',
      steps: [
        { number: '01', phase: 'Fase Teórica', duration: '12 semanas', desc: 'Enseñanza bíblica, tiempo personal con Dios, evangelismo, teatro, intercesión y seminarios de Perspectivas.', tags: ['Cuerdas', 'Impacto Barretos', 'Go Legacy'] },
        { number: '02', phase: 'Fase de Campo', duration: '8 semanas', desc: 'Misión práctica en equipo — nacional o internacional. Evangelismo, discipulado y plantación de iglesias.', tags: ['Nacional o internacional', 'En equipo', 'Misión real'] },
        { number: '03', phase: 'Siguiente Escuela', duration: 'Continuidad', desc: 'Continúa con escuelas de 2º nivel, facultades de la UofN o regresa como misionero de tiempo completo.', tags: ['Escuelas UofN', 'Facultades', 'Misión continua'] },
      ],
    },
    stats: {
      overline: 'Por qué ir', title: 'El mundo te necesita',
      items: [
        { value: '3,56 B', label: 'personas sin acceso al evangelio' },
        { value: '7.295+', label: 'grupos no alcanzados en el mundo' },
        { value: '43%', label: 'de la población mundial espera tu sí' },
        { value: '1970', label: 'JUCUM fundada, presente en 180 países' },
      ],
    },
    programs: {
      overline: 'Programas', title: 'Escuelas y Entrenamientos',
      subtitle: 'Encuentra la escuela correcta para el siguiente paso en tu llamado misionero.',
      learnMore: 'Saber más →', empty: 'Ningún programa disponible por el momento.',
    },
    base: {
      overline: 'Nuestra base', title: 'Un lugar para encontrar a Dios',
      desc: 'Ubicada en Almirante Tamandaré/PR, nuestra granja tiene araucarias nativas, jardines, lagos y senderos — ambiente propicio para el crecimiento espiritual y el entrenamiento misionero.',
      lema: 'Movilizando personas, comunicando valores y transformando vidas.',
      stats: [
        { value: '50+', label: 'habitaciones' }, { value: '5', label: 'salas de entrenamiento' },
        { value: '300', label: 'alumnos por turno' }, { value: '120+', label: 'misioneros' },
        { value: '2.000+', label: 'entrenados por año' }, { value: '11', label: 'escuelas UofN' },
      ],
    },
    mission: {
      overline: 'Quiénes somos', title: 'Para conocer a Dios', titleAccent: 'y darlo a conocer',
      p1: 'JUCUM (Jóvenes Con Una Misión) es un movimiento misionero cristiano interdenominacional presente en más de 180 países. En Almirante Tamandaré, PR, entrenamos y enviamos personas para alcanzar los pueblos no alcanzados del mundo.',
      p2: 'A través de las EDEs y escuelas de 2º nivel, preparamos misioneros con enseñanza bíblica sólida, experiencia práctica y envío real a las naciones.',
      cta: 'Quiero participar', ctaLink: 'Conoce más sobre JUCUM',
      pillars: ['Formación bíblica', 'Experiencia práctica', 'Comunidad', 'Envío misionero'],
    },
    testimonials: {
      overline: 'Testimonios', title: 'Transformaciones reales',
      items: [
        { quote: 'Cuanto más alguien huye de lo que debe enfrentar, más se aleja de quien debe llegar a ser. El coraje es una virtud indispensable.', author: 'Marcos Borges', role: 'COTY · JOCUM AT' },
        { quote: 'La forma de descubrir los dones es sirviendo, no buscándolos.', author: 'Loren Cunningham', role: 'Fundador de JUCUM', ref: 'Juan 12:26' },
      ],
    },
    faq: {
      overline: 'FAQ', title: 'Preguntas frecuentes',
      items: [
        { q: '¿Qué es la EDE?', a: 'La EDE (Escuela de Discipulado y Evangelismo) es un programa de 20 semanas de JUCUM que combina enseñanza bíblica profunda con experiencia misionera práctica.' },
        { q: '¿Cuánto dura y cómo se estructura?', a: '20 semanas: 12 de fase teórica en la base + 8 de fase práctica en un campo misionero nacional o internacional.' },
        { q: '¿Cuáles son los requisitos?', a: 'Ser cristiano por al menos 2 años, en comunión con una iglesia, contar con aprobación del pastor, tener 17 años o más y disponibilidad completa por 5 meses.' },
        { q: '¿Cuánto cuesta la EDE?', a: 'R$ 600 de inscripción + R$ 5.100 (en cuotas) o R$ 4.845 al contado (5% off) para el curso con alojamiento y comidas.' },
        { q: '¿Qué pasa en la fase de campo?', a: 'Vas con un equipo a un campo misionero — dentro de Brasil o en otro país — para evangelismo, discipulado y contribuir directamente al alcance de las naciones.' },
        { q: '¿Puedo continuar después de la EDE?', a: 'Sí. La EDE es la puerta de entrada. Después puedes hacer escuelas de 2º nivel, facultades de la UofN o seguir como misionero de tiempo completo.' },
      ],
    },
    media: {
      overline: 'Contenido', title: 'Sigue la misión',
      items: [
        { icon: '▶', platform: 'YouTube', name: 'CM Jocum', desc: 'Videos, documentales y transmisiones en vivo sobre misiones y formación.', cta: 'Ver', href: 'https://www.youtube.com/@cmjocum' },
        { icon: '◈', platform: 'Instagram', name: '@etedalmirante', desc: 'Vida en la base, historias y actualizaciones en tiempo real.', cta: 'Seguir', href: 'https://instagram.com/etedalmirante' },
        { icon: '◉', platform: 'Facebook', name: 'ETED Almirante', desc: 'Noticias, eventos y novedades de la base JUCUM AT.', cta: 'Visitar', href: 'https://facebook.com/etedalmirante' },
      ],
    },
    finalCta: {
      line1: 'Es tiempo', line2: 'de ir.',
      sub: 'Las naciones esperan tu sí. Cada día, 3.560 millones de personas aún no han escuchado el evangelio.',
      cta: 'Quiero inscribirme', ctaSecondary: 'Hablar con el equipo →',
    },
    footer: {
      tagline: 'Jóvenes Con Una Misión', address: 'Av. Wadislau Bugalski, 3826 · Almirante Tamandaré/PR',
      columns: [
        { title: 'EDE', links: [{ label: '¿Qué es la EDE?', href: '#missao' }, { label: 'Especialidades', href: '#programas' }, { label: 'Inscripción', href: '#eventos' }, { label: 'Testimonios', href: '#depoimentos' }] },
        { title: 'Programas', links: [{ label: 'Escuelas UofN', href: '#programas' }, { label: 'Seminarios', href: '#programas' }, { label: 'Facultades', href: '#programas' }] },
        { title: 'La Base', links: [{ label: 'Nuestra Base', href: '#nossa-base' }, { label: 'Ministerios', href: '#missao' }, { label: 'Hospitalidad', href: '#contato' }] },
        { title: 'Contacto', links: [{ label: 'eted@jocumpr.com.br', href: 'mailto:eted@jocumpr.com.br' }, { label: '+55 41 99562-0699', href: 'https://wa.me/5541995620699' }, { label: '@etedalmirante', href: 'https://instagram.com/etedalmirante' }] },
      ],
      managed: 'Gestionado por', rights: 'Todos los derechos reservados',
    },
  },
}

type LangCtx = { lang: Lang; setLang: (l: Lang) => void }
const LangContext = createContext<LangCtx>({ lang: 'pt', setLang: () => {} })

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('pt')
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
export const useT = () => { const { lang } = useLang(); return T[lang] }
