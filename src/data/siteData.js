import { EVENT_ASSETS, HERO_ASSETS, PARTNER_LOGOS, TEAM_PORTRAITS } from './assets';

export const SITE_INFO = {
  name: 'IoT Network Hub Africa',
  shortName: 'IoT Network Hub',
  tagline: 'The Community of the Future',
  domain: 'https://iotnetworkhub.org',
  email: 'office@iotnetworkhub.org',
  partnershipsEmail: 'office@iotnetworkhub.org',
  phone: '+233 548 889 998',
  digitalAddress: 'GA-079-3146',
  location: 'GI-KACE (formerly AITI-KACE), Accra, Ghana',
  foundedYear: 2018,
  socials: {
    telegram: 'https://t.me/iotnetworkhub',
    twitter: 'https://twitter.com/iotnetworkhub',
    instagram: 'https://www.instagram.com/iotnetworkhub/',
    facebook: 'https://www.facebook.com/IoTNetworkHub',
    linkedin: 'https://www.linkedin.com/in/iot-network-hub-africa-a88b9b256/',
    stemaide: 'https://stemaide.com',
  },
};

export const IMPACT_METRICS = [
  {
    value: '50,000+',
    label: 'IoT Hub Reach',
    detail: 'Community members across 20+ countries & 16 chapters',
    accent: 'emerald',
  },
  {
    value: '175,000+',
    label: 'Combined Impact',
    detail: 'Young people reached with STEMAIDE & Yamoransa Labs',
    accent: 'brand',
  },
  {
    value: '6,000+',
    label: 'STEMAIDE Kits',
    detail: '1,200+ guided projects across Africa, UK, USA & Europe',
    accent: 'brand',
  },
  {
    value: '274',
    label: 'Schools & Centres',
    detail: '54 STEMAIDE schools, 30 GIFEC centres & 190+ YM Lab schools',
    accent: 'amber',
  },
];

export const RECOGNITION_AWARDS = [
  {
    year: '2025',
    title: 'Top 40 AI 2025 · BBC Feature (STEMAIDE) · Inspiring Change Award',
    issuer: 'Global AI & National Service / Startup Week Awards',
  },
  {
    year: '2023–2024',
    title: 'National STEM, National Service & Youth Volunteer Excellence Awards',
    issuer: 'Ghana SMEs & Startup Week · Mentorship Excellence Awards',
  },
  {
    year: '2022',
    title: 'BBC World Feature (IoT) & UNICEF StartUp Lab',
    issuer: 'BBC · UNICEF Innovation Ecosystem',
  },
  {
    year: '2021',
    title: 'Forbes Africa — The 100 Issues',
    issuer: '100 Icons, Inventors & Innovations Across Africa',
  },
  {
    year: '2020',
    title: 'UNDP AI4DEV — 50 Homegrown Innovations',
    issuer: 'United Nations Development Programme',
  },
  {
    year: '2018',
    title: 'African Entrepreneurship Award',
    issuer: 'BMCE Bank of Africa',
  },
];

export const TECH_PILLARS = [
  {
    id: 'iot',
    code: '01 / IOT',
    title: 'Internet of Things (IoT)',
    summary:
      'Microcontrollers, LoRaWAN telemetry, edge sensor nodes, and smart agriculture prototypes engineered for local African infrastructure.',
    tags: ['Arduino', 'ESP32', 'LoRaWAN', 'Smart Ag'],
  },
  {
    id: 'ai',
    code: '02 / AI',
    title: 'Artificial Intelligence (AI)',
    summary:
      'TinyML on microcontrollers, computer vision at the edge, and applied machine learning workshops via Experience AI.',
    tags: ['TinyML', 'Edge Vision', 'Experience AI', 'Python'],
  },
  {
    id: 'robotics',
    code: '03 / ROBOTICS',
    title: 'Robotics & Automation',
    summary:
      'Autonomous rovers, 3D-printed actuators, industrial automation kits, and competitive school robotics labs.',
    tags: ['Autonomous Cars', '3D Printing', 'Kinematics', 'STEMAIDE'],
  },
  {
    id: '5g',
    code: '04 / 5G',
    title: '5G & Connected Systems',
    summary:
      'High-bandwidth low-latency telemetry, smart city mesh networks, and resilient rural connectivity architectures.',
    tags: ['Mesh Networks', 'Telemetry', 'Smart Cities'],
  },
  {
    id: 'blockchain',
    code: '05 / LEDGER',
    title: 'Blockchain & Distributed Ledger',
    summary:
      'Verifiable supply-chain sensor attestation, hardware wallets, and decentralized physical infrastructure (DePIN).',
    tags: ['DePIN', 'Hardware Security', 'Supply Chain'],
  },
  {
    id: 'vrar',
    code: '06 / XR',
    title: 'Extended Reality (VR/AR)',
    summary:
      'Immersive spatial interfaces for industrial equipment maintenance, virtual STEM laboratories, and architectural simulation.',
    tags: ['Spatial UI', 'Virtual Labs', 'Simulation'],
  },
];

export const INITIATIVES = [
  {
    id: 'stemaide',
    badge: 'FLAGSHIP HARDWARE LAB',
    title: 'STEMAIDE',
    subtitle: 'Hands-on STEM & IoT hardware kits for African schools',
    summary:
      'Built to close the theory-to-practice gap in STEM education, STEMAIDE equips junior high, senior high, and university campuses with localized microcontroller kits, micro-labs, and open-source project curricula.',
    highlights: [
      'Turnkey STEMAIDE hardware kits with sensors, actuators, and 1,200+ guided projects',
      'Teacher certification delivered across 54 schools alongside Ghana Education Service (GES)',
      '25,399+ learners reached across 7+ African countries, plus kits shipped to the UK, USA & Czech Republic',
    ],
    stats: [
      { label: 'Learners Reached', value: '25,399+' },
      { label: 'Kits Distributed', value: '6,000+' },
      { label: 'Partner Schools', value: '54 Schools' },
    ],
    image: EVENT_ASSETS.stemaideKitsTable,
    secondaryImage: EVENT_ASSETS.stemaideClassroom,
    externalUrl: 'https://stemaide.com',
    ctaLabel: 'Explore STEMAIDE',
  },
  {
    id: 'iot-meetup',
    badge: 'MONTHLY CONVENING',
    title: 'IoT Meetup Series',
    subtitle: 'Recurring maker sprints, circuit labs & hardware show-and-tells',
    summary:
      'Our flagship community gathering brings together hardware engineers, software developers, and curious students every month in Accra and partner campuses for live prototyping sprints and peer demos.',
    highlights: [
      'Hands-on circuit design, firmware flashing, and sensor integration clinics',
      'Live lightning demos showcasing community-built hardware startups and prototypes',
      'Direct mentorship from industry engineers and ecosystem partners',
    ],
    stats: [
      { label: 'Hub Reach', value: '50,000+' },
      { label: 'Footprint', value: '20+ Countries' },
      { label: 'Chapters & Labs', value: '16 Chapters · 30 GIFEC' },
    ],
    image: EVENT_ASSETS.iotMeetupWorkshop,
    secondaryImage: HERO_ASSETS.events,
    ctaLabel: 'See Upcoming Meetups',
    internalUrl: '/events',
  },
  {
    id: 'iot-4-her',
    badge: 'GENDER INCLUSION',
    title: 'IoT 4 Her',
    subtitle: 'Closing the gender gap in African hardware & systems engineering',
    summary:
      'IoT 4 Her creates dedicated, high-support pathways for young women and girls to master electronics, embedded programming, robotics, and AI through all-female bootcamps, hackathons, and executive mentorship.',
    highlights: [
      'Dedicated hardware bootcamps and safe-space prototyping labs for female learners',
      'Executive mentorship pairing students with women leading engineering teams',
      'Project showcase tracks at national conferences including Ghana Digital Innovation Week',
    ],
    stats: [
      { label: 'Focus', value: 'Women in Hardware' },
      { label: 'Format', value: 'Bootcamps + Mentorship' },
      { label: 'Pathway', value: 'School to Industry' },
    ],
    image: EVENT_ASSETS.iot4HerSession,
    secondaryImage: EVENT_ASSETS.gdiwNaoRobotTeam,
    ctaLabel: 'Sponsor or Join IoT 4 Her',
    internalUrl: '/join',
  },
  {
    id: 'experience-ai',
    badge: 'APPLIED INTELLIGENCE · DIVE+',
    title: 'Experience AI & DIVE+ Program',
    subtitle: 'Practical AI literacy, prompt engineering & edge intelligence for youth',
    summary:
      'Delivered in collaboration with pan-African and global AI partners, our Experience AI and DIVE+ modules guide students through Discover → Understand → Prompt → Create → Verify → Apply → Showcase.',
    highlights: [
      'Structured DIVE+ curriculum covering pattern recognition, language models, and bias verification',
      'Edge AI & TinyML demonstrations connecting hardware sensors with lightweight inference models',
      'Co-facilitated with university departments (UG, KNUST, Academic City) and AI Association of Ghana',
    ],
    stats: [
      { label: 'Framework', value: 'DIVE+ 7-Stage' },
      { label: 'Stack', value: 'AI Literacy & TinyML' },
      { label: 'Recognition', value: 'Top 40 AI 2025' },
    ],
    image: EVENT_ASSETS.stemaideDemoBooth,
    secondaryImage: HERO_ASSETS.hardware,
    ctaLabel: 'Request a Campus Session',
    internalUrl: '/contact',
  },
  {
    id: 'yamoransa-labs',
    badge: 'STEAM LABS PARTNERSHIP',
    title: 'Yamoransa Model Labs (YM Labs)',
    subtitle: '19 community STEAM, solar ICT & robotics labs across West Africa',
    summary:
      'For 8 years, IoT Network Hub Africa has trained educators powering the Yamoransa Model Lab network—bringing solar-powered ICT, 3D printing, and robotics laboratories to over 100,000 students across 190+ schools.',
    highlights: [
      '19 community STEAM labs operating across Ghana, The Gambia, and Liberia',
      '8 consecutive years of hands-on educator capacity building by IoT Network Hub trainers',
      'Combines with STEMAIDE & GIFEC centres for 274 schools and centres impacted',
    ],
    stats: [
      { label: 'Students Reached', value: '100,000+' },
      { label: 'Community Labs', value: '19 STEAM Labs' },
      { label: 'Countries', value: 'GH · GM · LR' },
    ],
    image: EVENT_ASSETS.stemaideClassroom,
    secondaryImage: EVENT_ASSETS.gdiw3dPrinterBooth,
    ctaLabel: 'Partner on a Lab Deployment',
    internalUrl: '/partners',
  },
];

export const EVENTS = [
  {
    id: 'gdiw-showcase',
    title: 'Ghana Digital Innovation Week — Hardware & Robotics Showcase',
    category: 'Flagship Conferences',
    status: 'Featured Exhibition',
    date: 'October 2026',
    time: '09:00 – 17:00 GMT',
    location: 'Accra International Conference Centre, Accra',
    summary:
      'Our annual flagship hardware pavilion featuring automated touchless Veronica buckets, live 3D printing, STEMAIDE school kits, autonomous rovers, and our Dashiki-clad humanoid robot demos.',
    image: EVENT_ASSETS.gdiwNaoRobotTeam,
    gallery: [
      EVENT_ASSETS.gdiwSmartBucket,
      EVENT_ASSETS.gdiw3dPrinterBooth,
      EVENT_ASSETS.stemaideKitsTable,
    ],
    featured: true,
    spotsRemaining: 120,
  },
  {
    id: 'accra-iot-meetup-q1',
    title: 'Accra Monthly IoT Meetup: LoRaWAN & Smart Agriculture Nodes',
    category: 'Monthly Meetups',
    status: 'Open for RSVP',
    date: 'Saturday, Jan 24, 2027',
    time: '10:00 – 14:00 GMT',
    location: 'AITI-KACE Innovation Lab, Ridge, Accra',
    summary:
      'Hands-on circuit build and field telemetry lab covering soil moisture sensors, ESP32 deep-sleep power budgeting, and long-range LoRaWAN gateways.',
    image: EVENT_ASSETS.iotMeetupWorkshop,
    featured: false,
    spotsRemaining: 42,
  },
  {
    id: 'iot-4-her-hackathon',
    title: 'IoT 4 Her Hardware Sprint & Robotics Hackathon',
    category: 'Hackathons',
    status: 'Open for RSVP',
    date: 'Saturday, Feb 14, 2027',
    time: '09:00 – 18:00 GMT',
    location: 'Academic City University College, Haatso, Accra',
    summary:
      'A full-day prototyping sprint where female student teams design, wire, and pitch connected hardware solutions addressing healthcare, sanitation, and campus sustainability.',
    image: EVENT_ASSETS.iot4HerSession,
    featured: false,
    spotsRemaining: 28,
  },
  {
    id: 'stemaide-educator-clinic',
    title: 'STEMAIDE Educator Certification & Micro-Lab Workshop',
    category: 'Workshops',
    status: 'Applications Open',
    date: 'Friday, Mar 06, 2027',
    time: '09:30 – 15:30 GMT',
    location: 'Accra Digital Centre, Ring Road West',
    summary:
      'Practical curriculum onboarding for JHS and SHS STEM teachers covering Arduino fundamentals, ultrasonic sensors, classroom lab management, and student assessment.',
    image: EVENT_ASSETS.stemaideClassroom,
    featured: false,
    spotsRemaining: 35,
  },
  {
    id: 'tinyml-edge-workshop',
    title: 'Experience AI: TinyML & Computer Vision on Edge Devices',
    category: 'Workshops',
    status: 'Open for RSVP',
    date: 'Saturday, Mar 21, 2027',
    time: '10:00 – 15:00 GMT',
    location: 'OpenLabs NIIT Campus, Ring Road Central, Accra',
    summary:
      'Train and quantize lightweight neural networks for audio keyword spotting and visual defect detection running directly on low-power microcontrollers.',
    image: EVENT_ASSETS.stemaideDemoBooth,
    featured: false,
    spotsRemaining: 30,
  },
];

export const PARTNER_CATEGORIES = [
  {
    id: 'technology',
    title: 'Technology & Research Networks',
    description:
      'Global technology leaders, hardware platforms, and research networks powering developer tools, connectivity, and edge AI.',
    partners: [
      { name: 'Google', role: 'Global technology & developer ecosystem collaboration', logo: PARTNER_LOGOS.google },
      { name: 'NVIDIA', role: 'Edge AI & accelerated computing ecosystem support', logo: PARTNER_LOGOS.nvidia },
      { name: 'Arduino', role: 'Open-source microcontroller platform & maker alignment', logo: PARTNER_LOGOS.arduino },
      { name: 'Elite Algorithm Dev Group', role: 'Official Technology Partner — web platform architecture, performance engineering & digital infrastructure', logo: PARTNER_LOGOS.eaDevGroup },
      { name: 'ALX', role: 'Pan-African software engineering & tech talent pipeline', logo: PARTNER_LOGOS.alx },
      { name: 'WACREN', role: 'West and Central African Research and Education Network', logo: PARTNER_LOGOS.wacren },
      { name: 'EURIDICE', role: 'Digital education & interdisciplinary research collaboration', logo: PARTNER_LOGOS.euridice },
      { name: 'Internet Society', role: 'Open internet governance, connectivity & technical training', logo: PARTNER_LOGOS.internetSociety },
    ],
  },
  {
    id: 'government',
    title: 'Government & Public Agencies',
    description:
      'National education, scientific research, and digital inclusion agencies scaling STEM labs and 30+ GIFEC training centres.',
    partners: [
      { name: 'Ghana Education Service (GES)', role: 'National STEM curriculum & public school deployment partner', logo: PARTNER_LOGOS.ges },
      { name: 'GI-KACE (formerly AITI-KACE)', role: 'Ghana-India Kofi Annan Centre of Excellence in ICT — Accra hub & training', logo: PARTNER_LOGOS.aitiKace },
      { name: 'CSIR Ghana', role: 'Council for Scientific and Industrial Research — applied R&D collaboration', logo: PARTNER_LOGOS.csir },
      { name: 'GIFEC', role: 'Ghana Investment Fund for Electronic Communications — 30 community training centres', logo: PARTNER_LOGOS.gifec },
      { name: 'MESTI', role: 'Ministry of Environment, Science, Technology and Innovation', logo: PARTNER_LOGOS.mesti },
      { name: 'NEIP', role: 'National Entrepreneurship and Innovation Programme', logo: PARTNER_LOGOS.neip },
      { name: 'NYA', role: 'National Youth Authority — youth digital skills & outreach', logo: PARTNER_LOGOS.nya },
      { name: 'NSA', role: 'National Service Authority — STEM & volunteerism excellence', logo: PARTNER_LOGOS.nsa },
    ],
  },
  {
    id: 'academia',
    title: 'Universities & Training Institutions',
    description:
      'Leading universities, technical institutes, and professional associations hosting campus chapters, hackathons, and robotics sprints.',
    partners: [
      { name: 'University of Ghana', role: 'UG Computer Science & campus emerging-tech collaboration', logo: PARTNER_LOGOS.ug },
      { name: 'KNUST', role: 'Kwame Nkrumah University of Science and Technology — engineering ecosystem', logo: PARTNER_LOGOS.knust },
      { name: 'Academic City University College', role: 'Campus robotics, engineering hackathons & student innovation partner', logo: PARTNER_LOGOS.academicCity },
      { name: 'Ashesi Venture', role: 'Student entrepreneurship & venture incubation partner', logo: PARTNER_LOGOS.ashesi },
      { name: 'OpenLabs NIIT Ghana', role: 'Technical workshops, developer bootcamps & classroom host', logo: PARTNER_LOGOS.openlabsNiit },
      { name: 'IIPGH', role: 'Institute of ICT Professionals Ghana — industry standards & mentorship', logo: PARTNER_LOGOS.iipgh },
      { name: 'AI Association of Ghana (AIAG)', role: 'Joint AI literacy workshops, summits & research community', logo: PARTNER_LOGOS.aiag },
      { name: 'Ghana STEM Network', role: 'National coalition advancing hands-on STEM education', logo: PARTNER_LOGOS.ghanaStem },
      { name: 'BlueCrest College', role: 'Tertiary technology training & student chapter host', logo: PARTNER_LOGOS.bluecrest },
      { name: 'Design & Technology Institute (DTI)', role: 'Precision fabrication & applied engineering skills', logo: PARTNER_LOGOS.dti },
      { name: 'Palm University', role: 'Higher education STEM & leadership collaboration', logo: PARTNER_LOGOS.palmUniversity },
      { name: 'Jackson Institute of Technology', role: 'Technical training & youth capacity building', logo: PARTNER_LOGOS.jacksonInstitute },
    ],
  },
  {
    id: 'foundations',
    title: 'Development Partners & Foundations',
    description:
      'International foundations and development agencies scaling equitable STEM access, youth employability, and digital labs.',
    partners: [
      { name: 'Mastercard Foundation', role: 'Youth skills, entrepreneurship & continental impact alignment', logo: PARTNER_LOGOS.mastercardFoundation },
      { name: 'UNICEF', role: 'UNICEF StartUp Lab & youth innovation ecosystem partner', logo: PARTNER_LOGOS.unicef },
      { name: 'GIZ', role: 'Digital transformation & skills development collaboration', logo: PARTNER_LOGOS.giz },
      { name: 'British Council', role: 'Education, innovation & cross-border youth programs', logo: PARTNER_LOGOS.britishCouncil },
      { name: 'ITU', role: 'International Telecommunication Union — digital inclusion & standards', logo: PARTNER_LOGOS.itu },
      { name: 'Vodafone Ghana Foundation', role: 'Community connectivity & STEM outreach support', logo: PARTNER_LOGOS.vodafoneFoundation },
      { name: 'Orange Digital Center', role: 'Digital fabrication, coding & startup acceleration partner', logo: PARTNER_LOGOS.orangeDigitalCenter },
    ],
  },
  {
    id: 'industry',
    title: 'Business & Innovation Ecosystem',
    description:
      'Corporate institutions, venture hubs, and implementation partners powering kits, mentorship, and continental scale.',
    partners: [
      { name: 'Standard Chartered Bank', role: 'Corporate innovation & youth entrepreneurship partner', logo: PARTNER_LOGOS.standardChartered },
      { name: 'MEST Africa', role: 'Tech entrepreneurship training & startup ecosystem collaboration', logo: PARTNER_LOGOS.mestAfrica },
      { name: 'Growth Africa', role: 'Venture acceleration & business scaling support', logo: PARTNER_LOGOS.growthAfrica },
      { name: 'Djembe Consult', role: 'Pan-African strategic communications & advisory', logo: PARTNER_LOGOS.djembeConsult },
      { name: 'Ghana Hubs Network', role: 'National coalition of innovation hubs & maker spaces', logo: PARTNER_LOGOS.ghanaHubsNetwork },
      { name: 'STEMAIDE', role: 'Flagship hardware kit manufacturing & school lab spinout', logo: PARTNER_LOGOS.stemaide },
      { name: 'TechAide', role: 'Educational technology deployment & Yamoransa Labs delivery', logo: PARTNER_LOGOS.techaide },
      { name: 'AI Ghana', role: 'Artificial intelligence developer network & research exchange', logo: PARTNER_LOGOS.aiGhana },
      { name: 'Implementers', role: 'Community project delivery & social impact execution', logo: PARTNER_LOGOS.implementers },
      { name: 'PESONET', role: 'Connectivity and network infrastructure collaboration', logo: PARTNER_LOGOS.pesonet },
      { name: 'BRICH', role: 'Ecosystem design & innovation support', logo: PARTNER_LOGOS.brich },
    ],
  },
];

export const FEATURED_PARTNER_LOGOS = [
  { name: 'Ghana Education Service (GES)', logo: PARTNER_LOGOS.ges },
  { name: 'CSIR Ghana', logo: PARTNER_LOGOS.csir },
  { name: 'AITI-KACE', logo: PARTNER_LOGOS.aitiKace },
  { name: 'Academic City University College', logo: PARTNER_LOGOS.academicCity },
  { name: 'NVIDIA', logo: PARTNER_LOGOS.nvidia },
  { name: 'Arduino', logo: PARTNER_LOGOS.arduino },
  { name: 'AI Association of Ghana', logo: PARTNER_LOGOS.aiag },
  { name: 'IIPGH', logo: PARTNER_LOGOS.iipgh },
  { name: 'OpenLabs NIIT Ghana', logo: PARTNER_LOGOS.openlabsNiit },
  { name: 'Elite Algorithm Dev Group', logo: PARTNER_LOGOS.eaDevGroup },
];

export const COLLABORATION_FRAMEWORKS = [
  {
    code: 'TRACK 01',
    title: 'Program Sponsorship',
    summary:
      'Underwrite hardware hackathons, monthly IoT Meetups, IoT 4 Her cohorts, and student prototype grants across regional chapters.',
    deliverables: [
      'Co-branded challenge tracks & demo stages',
      'Direct recruiting access to 20,000+ makers',
      'Quarterly impact telemetry & media attribution',
    ],
  },
  {
    code: 'TRACK 02',
    title: 'School & Lab Deployment',
    summary:
      'Fund turnkey STEMAIDE maker labs and kit bundles in public junior and senior high schools alongside GES-certified teacher training.',
    deliverables: [
      'Localized microcontroller & sensor kits per school',
      'On-site educator certification & curriculum guides',
      'End-of-term student exhibition & impact report',
    ],
  },
  {
    code: 'TRACK 03',
    title: 'Technical Mentorship & Masterclasses',
    summary:
      'Deploy your hardware, firmware, cloud, or AI engineers to lead hands-on clinics, code reviews, and career mentorship sessions.',
    deliverables: [
      'Flexible virtual or Accra in-person clinics',
      'Capstone project advisory for student teams',
      'Ecosystem speaking slots at GDIW & Meetups',
    ],
  },
];

export const FOUNDING_TEAM = [
  {
    name: 'Joshua Opoku Agyemang',
    role: 'Co-Founder & President',
    orgNote: 'Chief Evangelist Officer, STEMAIDE Africa',
    bio: 'Ecosystem architect and hardware evangelist driving IoT Network Hub Africa’s continental community expansion, institutional alliances, and youth STEM mobilization since 2018.',
    tags: ['Ecosystem Strategy', 'IoT Evangelism', 'Partnerships'],
    portrait: TEAM_PORTRAITS[13],
  },
  {
    name: 'Prince Boateng Asare',
    role: 'Co-Founder & Vice President',
    orgNote: 'Chief Executive Officer, STEMAIDE Africa',
    bio: 'Embedded systems leader overseeing STEMAIDE hardware kit engineering, school micro-lab deployments, and technical curriculum delivery across Ghana.',
    tags: ['Embedded Systems', 'STEMAIDE', 'Product Leadership'],
    portrait: TEAM_PORTRAITS[14],
  },
];

// Populated once the updated Executive Team roster is finalized.
export const EXECUTIVE_TEAM = [];

export const LEADERSHIP_TEAM = FOUNDING_TEAM;

export const CORE_COMMUNITY_LEADS = [
  { id: 'theorose-elikplim-dzineku', name: 'Theorose Elikplim Dzineku', portrait: TEAM_PORTRAITS[15] },
  { id: 'michealla-karikari', name: 'Michealla Karikari', portrait: TEAM_PORTRAITS[12] },
  { id: 'shaibu-adamu', name: 'Shaibu Adamu', portrait: TEAM_PORTRAITS[11] },
  { id: 'vivian-opoku', name: 'Vivian Opoku', portrait: TEAM_PORTRAITS[10] },
  { id: 'mavis-nyamesah', name: 'Mavis Nyamesah', portrait: TEAM_PORTRAITS[9] },
  { id: 'godfred-sam', name: 'Godfred Sam', portrait: TEAM_PORTRAITS[8] },
  { id: 'moyan-eugene', name: 'Moyan Eugene', portrait: TEAM_PORTRAITS[7] },
  { id: 'mavis-akaribo', name: 'Mavis Akaribo', portrait: TEAM_PORTRAITS[6] },
  { id: 'christian-kusi', name: 'Christian Kusi', portrait: TEAM_PORTRAITS[5] },
  { id: 'nelson-anyigba', name: 'Nelson Anyigba', portrait: TEAM_PORTRAITS[4] },
  { id: 'samuel-agyemang-kodom', name: 'Samuel Agyemang Kodom', portrait: TEAM_PORTRAITS[3] },
  { id: 'henry-senyegbe-agbemabiese', name: 'Henry Senyegbe Agbemabiese', portrait: TEAM_PORTRAITS[2] },
  { id: 'david-nintang-junior', name: 'David Nintang Junior', portrait: TEAM_PORTRAITS[1] },
  { id: 'emmanuel-arthur', name: 'Emmanuel Arthur', portrait: TEAM_PORTRAITS[0] },
];

export const JOIN_TRACKS = [
  {
    id: 'makers',
    code: 'PATH A / COMMUNITY',
    title: 'Students, Makers & Developers',
    audience: 'Learners, engineers, builders & hobbyists',
    summary:
      'Jump straight into Africa’s largest hands-on hardware and emerging-tech community. Access weekly code labs, project troubleshooting, and meetup RSVPs.',
    benefits: [
      'Instant access to our active Telegram developer & maker group',
      'Monthly IoT Meetup invitations & hardware library access',
      'Open-source starter guides for Arduino, ESP32, and TinyML',
    ],
    primaryAction: {
      label: 'Join Telegram Community',
      href: SITE_INFO.socials.telegram,
      external: true,
    },
    secondaryAction: {
      label: 'Browse Upcoming Events',
      href: '/events',
      external: false,
    },
  },
  {
    id: 'educators',
    code: 'PATH B / INSTITUTIONS',
    title: 'Educators & School Institutions',
    audience: 'JHS, SHS, universities & STEM coordinators',
    summary:
      'Bring practical electronics, robotics, and AI literacy to your students with turnkey STEMAIDE kits and certified teacher onboarding.',
    benefits: [
      'Localized STEMAIDE kit bundles aligned with classroom terms',
      'Hands-on teacher training & lesson-plan playbooks',
      'Support launching an official school IoT & Robotics Club',
    ],
    primaryAction: {
      label: 'Request STEMAIDE Lab Intake',
      href: '/contact?category=STEMAIDE%20Program',
      external: false,
    },
    secondaryAction: {
      label: 'Visit STEMAIDE.com',
      href: SITE_INFO.socials.stemaide,
      external: true,
    },
  },
  {
    id: 'partners',
    code: 'PATH C / IMPACT',
    title: 'Partners, Sponsors & Volunteers',
    audience: 'Industry engineers, NGOs, corporates & mentors',
    summary:
      'Co-sponsor a hackathon, fund a public school maker lab, or volunteer your technical expertise to mentor the next generation of African hardware builders.',
    benefits: [
      'Structured sponsorship & lab-adoption impact reporting',
      'Flexible engineering mentorship & guest masterclass slots',
      'Co-host opportunities for IoT 4 Her & Ghana Digital Innovation Week',
    ],
    primaryAction: {
      label: 'Start Partnership / Volunteer Form',
      href: '/contact?category=Partnership',
      external: false,
    },
    secondaryAction: {
      label: 'View Partner Frameworks',
      href: '/partners',
      external: false,
    },
  },
];
