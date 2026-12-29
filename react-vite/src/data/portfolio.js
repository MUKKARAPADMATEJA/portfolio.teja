/**
 * Single source of truth for all portfolio content.
 * Replace the remaining placeholders (name, film titles, watch links, email, socials) anytime.
 */

export const profile = {
  // Replace with your real name & initial
  name: 'Your Name',
  initials: 'Y',
  role: 'Editor & Cinematographer',
  indexLabel: 'Film Index — 2020 to 2026',
  availability: 'Open to collaborations',

  // Hero headline (middle word renders in italic editorial serif)
  headlineStart: 'Crafting',
  headlineEmphasis: 'rhythm',
  headlineEnd: '& visual stories for the screen.',

  summary:
    'Video editor and cinematographer who started editing in 2020. With 3 short films edited and 1 shot as cinematographer, I am currently in my first year of B.Tech CSE at Vardhaman College of Engineering while expanding into Adobe creative tools and Blender.',

  // Quick 2x2 overview card beside the hero
  facts: [
    { label: 'Editing Since', value: '2020' },
    { label: 'Short Films', value: '3 Edited · 1 Shot' },
    { label: 'Main Tool', value: 'CapCut Pro' },
    { label: 'College', value: 'Vardhaman CSE · Yr 1' },
  ],

  resumeUrl: '#contact',
  resumeLabel: 'Get in touch',

  // Replace with your real email & social profile URLs
  email: 'your.email@example.com',
  locationNote:
    'First-year B.Tech CSE student at Vardhaman College of Engineering, Hyderabad.',
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'YouTube', url: '' },
    { label: 'LinkedIn', url: '' },
    { label: 'GitHub', url: '' },
  ],

  // About section
  about: {
    pullQuoteStart: 'Editing began in',
    pullQuoteEmphasis: '2020',
    pullQuoteEnd: '— and every cut since has been about pacing, mood, and story.',
    paragraphs: [
      'I started my editing journey in 2020 and have since worked as the editor on 3 short films and stepped behind the camera as cinematographer on 1 short film. Most of my editing workflow is built on CapCut Pro, focusing on rhythm, transitions, and clean visual storytelling.',
      'Alongside filmmaking, I am currently in my first year of B.Tech in Computer Science & Engineering at Vardhaman College of Engineering. I am also actively learning Adobe software and Blender at a beginner level to broaden both my post-production and 3D visual toolkit.',
    ],
  },
};

export const projectCategories = ['All', 'Editing', 'Cinematography'];

/**
 * Your actual short film credits (3 as Editor, 1 as Cinematographer).
 * Replace titles, years, descriptions, and watchUrl with your film details when ready.
 * Available visualTheme values: 'cut-one' | 'cut-two' | 'cut-three' | 'camera'
 */
export const projects = [
  {
    id: 'short-film-edit-1',
    index: '01',
    title: 'MAD x 808',
    category: 'Editing',
    year: '2024',
    releaseDate: 'Oct 20, 2024',
    role: 'Editor',
    duration: 'Add runtime',
    visualTheme: 'cut-one',
    poster: '/assets/mad-x-808.png',
    verticalPoster: '/assets/mad-x-808-poster.jpg',
    presentedBy: 'Team Skibidi Squad',
    summary:
      'Presented by Team Skibidi Squad and released Oct 20, 2024. Open to view the official vertical poster, credits, and watch link.',
    tags: ['Editor', 'Short Film', '2024'],
    watchUrl: 'https://drive.google.com/file/d/1DUj5xJ50kvSeoN7PkQtE8B12TrGPE9pN/view',
    btsUrl: '',
    caseStudy: {
      overview:
        'Presented by Team Skibidi Squad — released 20.10.2024. Credits listed on the official poster: Dinesh Karthik, Yashwanth, and Chaithanya Vamsi.',
      approach:
        'Describe your editing workflow — assembly cut, pacing decisions, sound/music timing, transitions, and color adjustments.',
      outcome:
        'Full short film linked on Google Drive — click Watch film below to open it.',
      metrics: [
        { value: 'Editor', label: 'Primary credit' },
        { value: '20.10.2024', label: 'Release date' },
        { value: 'Short Film', label: 'Format' },
      ],
    },
  },
  {
    id: 'short-film-edit-2',
    index: '02',
    title: 'THE DESTINY',
    category: 'Editing',
    year: 'Add year',
    role: 'Editor',
    duration: 'Add runtime',
    visualTheme: 'cut-two',
    poster: '/assets/the-destiny.jpg',
    posterBg: '#1b0405',
    verticalPoster: '/assets/the-destiny.jpg',
    presentedBy: 'Yash & Billa',
    summary:
      'Short film featuring Yash & Billa, with Dinesh Karthik credited prominently on the official poster. Add the release date, runtime, and watch link when ready.',
    tags: ['Editor', 'Short Film', 'Yash & Billa'],
    watchUrl: '',
    btsUrl: '',
    caseStudy: {
      overview:
        'Poster billing: Yash & Billa in "The Destiny" — Dinesh Karthik. Additional cast & crew credited on the official poster include Yashwanth, Billa Praveen, Chaithanya Vamsi, Chaitanya Bathina, Hasini, Shasank, Saichu, Harsha, Suswara, Bhavya, Prabhas, Srikar, Varshith Reddy, Rahul Narasimha, Sriram, Vibhav, Poojitha, Vishnu, Harshini Chunduri, Haripriya, Padmateja, Lakshman, Manikanta, Rohith Arem, Surya Chandra, Rishitha, and Harith Yerragolam.',
      approach:
        'Explain how you shaped tension, scene transitions, audio rhythm, or dialogue flow from rough cut to final export.',
      outcome:
        'Drop in the release date, runtime, screening notes, and watch link once ready.',
      metrics: [
        { value: 'Editor', label: 'Primary credit' },
        { value: 'Short Film', label: 'Format' },
        { value: 'Add date', label: 'Release date' },
      ],
    },
  },
  {
    id: 'short-film-edit-3',
    index: '03',
    title: 'Short Film 03',
    category: 'Editing',
    year: 'Add year',
    role: 'Editor',
    duration: 'Add runtime',
    visualTheme: 'cut-three',
    summary:
      'Third short film editing credit. Update this entry with the film title, release year, software used, and a link to the final film or reel clip.',
    tags: ['Editor', 'Storytelling', 'Short Film'],
    watchUrl: '',
    btsUrl: '',
    caseStudy: {
      overview:
        'Add context on the film — whether it was a narrative, thriller, drama, or experimental piece — and your responsibilities in post.',
      approach:
        'Detail the creative choices that defined the final cut, including shot selection, sound design cues, or visual polish.',
      outcome:
        'Include a watch link, college showcase note, or a frame grab once ready.',
      metrics: [
        { value: 'Editor', label: 'Primary credit' },
        { value: 'Short Film', label: 'Format' },
        { value: 'Add year', label: 'Release' },
      ],
    },
  },
  {
    id: 'short-film-dop-1',
    index: '04',
    title: 'Short Film 04',
    category: 'Cinematography',
    year: 'Add year',
    role: 'Cinematographer',
    duration: 'Add runtime',
    visualTheme: 'camera',
    summary:
      'Worked as cinematographer on this short film. Replace this description with the film title, visual look, lighting approach, and camera setup.',
    tags: ['Cinematographer', 'Framing', 'Short Film'],
    watchUrl: '',
    btsUrl: '',
    caseStudy: {
      overview:
        'Add the story background and the visual mood you discussed with the director before stepping onto set.',
      approach:
        'Share details on framing, camera movement, lens or camera setup used, and natural or practical lighting choices.',
      outcome:
        'Include the final link, stills, or what you learned from shooting a complete short film.',
      metrics: [
        { value: 'DP', label: 'Cinematographer credit' },
        { value: 'Short Film', label: 'Format' },
        { value: 'Add gear', label: 'Camera / setup' },
      ],
    },
  },
];

export const capabilities = [
  {
    name: 'Video Editing',
    level: 'Pro · CapCut',
    description:
      'Editing since 2020 with hands-on experience assembling 3 short films — focusing on pacing, clean cuts, audio timing, and visual flow.',
    skills: ['CapCut Pro', 'Short Films', 'Pacing & Rhythm', 'Transitions'],
  },
  {
    name: 'Cinematography',
    level: '1 Short Film',
    description:
      'Behind-the-camera experience shooting a short film, translating story moments into intentional framing, composition, and movement.',
    skills: ['Framing', 'Composition', 'Camera Movement', 'Visual Mood'],
  },
  {
    name: 'Adobe Software',
    level: 'Beginner',
    description:
      'Building a foundation across Adobe creative tools to expand post-production, graphics, and finishing capabilities.',
    skills: ['Adobe Suite', 'Beginner', 'Post-Production'],
  },
  {
    name: 'Blender & 3D',
    level: 'Beginner',
    description:
      'Exploring 3D fundamentals in Blender — learning scenes, basic modeling, and lighting to pair with future video work.',
    skills: ['Blender', '3D Basics', 'Beginner'],
  },
  {
    name: 'Computing',
    level: 'B.Tech CSE · Yr 1',
    description:
      'First-year Computer Science & Engineering student at Vardhaman College of Engineering, pairing technical study with creative filmmaking.',
    skills: ['B.Tech CSE', 'Vardhaman College', '1st Year'],
  },
];

export const experience = [
  {
    period: 'Short Films',
    role: 'Video Editor',
    organization: '3 Short Films',
    location: 'Film Credits',
    summary:
      'Edited three complete short films, turning raw footage into cohesive cuts with attention to story rhythm and emotional tone.',
    highlights: [
      'Built strong hands-on editing workflows primarily in CapCut Pro.',
      'Add individual film titles, directors, and screening links in the Work section above.',
    ],
  },
  {
    period: 'Short Film',
    role: 'Cinematographer',
    organization: '1 Short Film',
    location: 'On-Set Credit',
    summary:
      'Shot a short film as cinematographer, focusing on intentional framing, camera angles, and visual continuity for the edit.',
    highlights: [
      'Bridged on-set shooting choices directly with post-production editing flow.',
      'Add the film title, camera setup, and watch link when ready.',
    ],
  },
  {
    period: '2020 — Present',
    role: 'Self-Taught Editor & Visual Learner',
    organization: 'Personal Editing Journey',
    location: 'Ongoing',
    summary:
      'Started editing in 2020 and steadily built practical proficiency in CapCut Pro while branching into Adobe software and Blender.',
    highlights: [
      'Practicing visual storytelling, cut timing, and creative pacing across edits.',
      'Currently expanding beginner skills in Adobe creative software and Blender 3D.',
    ],
  },
];

export const education = [
  {
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Vardhaman College of Engineering',
    period: '1st Year · Current',
  },
  {
    title: 'Editing & Filmmaking Practice',
    institution: 'CapCut Pro · Adobe (Beginner) · Blender (Beginner)',
    period: '2020 — Present',
  },
];
