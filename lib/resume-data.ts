export type Role = {
  title: string
  dates: string
  details: string[]
}

export type Job = {
  org: string
  meta: string
  dates: string
  roles?: Role[]
  title?: string
  details?: string[]
}

export const resume = {
  name: 'Lila Rose Simpson',
  pronouns: 'They/them',
  location: 'Berkeley, CA',
  email: 'lilasimpson24@gmail.com',
  summary:
    'AI training specialist focused on multimodal prompt development, model evaluation, and audio/video annotation. Background in scientific research and machine-learning data labeling with strengths in rubric-based assessment and edge-case resolution.',
  experience: [
    {
      org: 'Micro1',
      meta: 'Contract, Remote',
      dates: 'Sept 2026 – present',
      roles: [
        {
          title: 'AI Quality and English Voice Expert',
          dates: 'Nov 2026 – present',
          details: [
            'Develop 18+ conversational prompts with constraints and goals.',
            'Perform rubric-based comparative analysis of two models, scoring conversational dynamics, turn-taking and pleasantness.',
            'Evaluate 472+ English audio samples and provide detailed feedback on rubric-specific dimensions.',
            'Analyze and compare audio quality and naturalness between models.',
          ],
        },
        {
          title: 'Video Annotation Specialist',
          dates: 'Sept 2026 – Oct 2026',
          details: [
            'Annotated 20+ robotic task videos based on annotation guidelines.',
            'Collaborated with project stakeholders to resolve ambiguities and make consistent decisions on edge cases.',
          ],
        },
      ],
    },
    {
      org: 'Handshake AI Fellowship',
      meta: 'Contract, Remote',
      dates: 'Aug 2026 – present',
      roles: [
        {
          title: 'Agentic AI Trainer',
          dates: 'Sept 2026 – present',
          details: [
            'Created 26+ persona-based tasks, compared model outputs, and performed preference ranking across eight dimensions.',
          ],
        },
        {
          title: 'Multimodal AI Trainer (speech characteristics)',
          dates: 'Aug 2026 – Oct 2026',
          details: [
            'Engineered 121 conversational prompts to test target skills and evaluated performance across six rubric-based dimensions.',
          ],
        },
        {
          title: 'Multimodal AI Trainer (image-based)',
          dates: 'Aug 2026',
          details: [
            'Designed 30 visual question answering (VQA) tasks to test model reasoning and application of real-world knowledge.',
          ],
        },
      ],
    },
    {
      org: 'SME Careers',
      title: 'AI Data Auditor',
      meta: 'Contract, Remote',
      dates: 'Aug 2026 – Oct 2026',
      details: [
        'Validated 70+ English audio transcriptions for faithfulness and compliance with transcription rules.',
        'Provided structured feedback to annotators and applied guidelines consistently for data quality control.',
      ],
    },
    {
      org: 'Cabrillo Community College, Visual and Performing Arts Dept',
      title: 'Project Assistant',
      meta: 'Aptos, CA',
      dates: 'Jan 2023 – Dec 2023',
      details: [
        'Collaborated with a small team to implement a grant project increasing visibility of student artwork on campus by installing two exhibitions on campus.',
        'Developed submission forms, recruited student participants and communicated project details.',
      ],
    },
    {
      org: 'UC Davis Plant Sciences Department, Schmitt Lab',
      title: 'Research Assistant',
      meta: 'Davis, CA',
      dates: 'June 2019 – Sept 2020',
      details: [
        'Labeled plant data for 1,000+ herbarium specimens using Fiji (ImageJ) to train a machine-learning model.',
        'Generated graphs using R Studio to visualize relationships between climate and biotic factors; presented findings.',
      ],
    },
  ] satisfies Job[],
  education: [
    {
      school: 'Cabrillo College',
      meta: 'Aptos, CA',
      dates: 'Jan 2022 – present',
      title: 'Continuing Education, Visual and Performing Arts Department',
      details: [
        'Relevant Coursework: Photoshop techniques, Digital Graphics, Fiction Writing, Intro to Creative Writing',
      ],
    },
    {
      school: 'University of California, Davis',
      meta: '',
      dates: 'June 2020',
      title: 'B.S. in Evolution, Ecology, and Biodiversity',
      details: [
        'Minor in Spanish',
        'Relevant Coursework: Cell Biology, Genes and Gene Expression, Behavioral Ecology of Insects, Animal Communication',
      ],
    },
  ],
  skills: [
    {
      group: 'AI & Data',
      items: [
        'Model output evaluation',
        'Multimodal AI',
        'Data annotation and labeling',
        'Data validation',
        'Video/audio annotation',
        'Visual question answering (VQA)',
        'Rubric-based evaluation',
        'Edge-case resolution',
        'Quality assurance',
        'Error identification',
      ],
    },
    {
      group: 'Platforms & Technical',
      items: [
        'SuperAnnotate',
        'Multimango',
        'Feather (OpenAI)',
        'Hatch (Meta)',
        'Visual Studio Code',
        'Google AI Studio',
        'RStudio',
        'Fiji (ImageJ)',
        'Liquid',
        'HTML, CSS and JSON (basic proficiency)',
      ],
    },
    {
      group: 'Professional',
      items: [
        'Critical thinking and analytical reasoning',
        'Attention to detail',
        'Written and verbal communication',
        'Following complex instructions',
        'Time management',
        'Collaboration',
        'Google Workspace',
        'Microsoft Office Suite',
        'Spanish fluency',
      ],
    },
  ],
}
