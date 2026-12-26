export type CampaignPostSection = {
  heading: string
  paragraphs: string[]
  points?: string[]
}

export type CampaignPost = {
  kind: 'campaign'
  slug: string
  title: string
  category: string
  description: string
  image: string
  alt: string
  intro: string
  highlights: string[]
  sections: CampaignPostSection[]
  takeaway: string
}

export const campaignPosts: CampaignPost[] = [
  {
    kind: 'campaign',
    slug: 'recognize-the-signs',
    title: 'Recognize the signs',
    category: 'Breast health',
    description:
      'A visual guide to changes worth discussing with a qualified health professional.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GERJ9094.JPG-yg01H8rDFXNrFZWTaUnpPhINS0aK8V.jpeg',
    alt: 'Her Cycle Project infographic about breast changes, including a new lump, changes in size or shape, skin dimpling, and nipple changes.',
    intro:
      'This guide explains what the breast-health visual is asking us to notice—and why a poster can prompt a conversation, but cannot diagnose a change.',
    highlights: [
      'A new lump or thickening',
      'A change in size or shape',
      'Skin dimpling or puckering',
      'Nipple changes',
    ],
    sections: [
      {
        heading: 'What the visual points out',
        paragraphs: [
          'The infographic names several changes to pay attention to: a new lump, a change in size or shape, skin dimpling, and nipple changes. It is a reminder to notice what is different for your body.',
          'These signs are prompts to seek information, not a checklist that can confirm or rule out cancer.',
        ],
      },
      {
        heading: 'A sign is not a diagnosis',
        paragraphs: [
          'Breast changes can have many causes, and many are not cancer. A poster cannot tell what is causing a change; a qualified health professional can assess it and advise whether an examination or tests are appropriate.',
        ],
      },
      {
        heading: 'Taking the next step',
        paragraphs: [
          'If you notice a new, unusual, or persistent change, arrange a conversation with a qualified health professional. Share what changed and when you first noticed it, then follow their advice about care and follow-up.',
        ],
        points: [
          'Make a note of the change and when it began.',
          'Ask what assessment or follow-up is appropriate for you.',
          'Use trusted health services rather than trying to diagnose yourself from an image or online post.',
        ],
      },
    ],
    takeaway:
      'If you notice a new or unusual change, seek professional advice. Only a qualified clinician can assess its cause.',
  },
  {
    kind: 'campaign',
    slug: 'breast-cancer-basics',
    title: 'The breast cancer basics',
    category: 'Start here',
    description:
      'A friendly introduction to the fundamentals behind the awareness campaign.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BPHP9912.JPG-NFVbm7DVHEQE5uDSEyPhLjK3ClpG2b.jpeg',
    alt: 'Pink breast cancer awareness poster titled Breast Cancer: The Fundamentals.',
    intro:
      'The post titled “Breast Cancer: The Fundamentals” is a starting point for learning the language of breast cancer and knowing where reliable guidance comes from.',
    highlights: [
      'Breast cancer involves abnormal cell growth in breast tissue.',
      'A symptom can have many causes and needs professional assessment.',
      'Screening and diagnostic care serve different purposes.',
    ],
    sections: [
      {
        heading: 'Start with the fundamentals',
        paragraphs: [
          'Breast cancer is a group of diseases involving abnormal growth of cells in breast tissue. Different people can have different experiences, so a general awareness post is only an introduction—not personal medical guidance.',
          'Learning clear, accurate information can make it easier to ask questions and have an informed conversation with a health professional.',
        ],
      },
      {
        heading: 'Awareness, screening, and diagnosis are different',
        paragraphs: [
          'Awareness helps people learn about breast health and notice changes. Screening looks for signs of disease in people who may not have symptoms, while diagnostic care evaluates a particular concern. A health professional can explain what is appropriate for an individual’s age, history, and circumstances.',
        ],
      },
      {
        heading: 'Questions to bring to a conversation',
        paragraphs: [
          'If you are unsure where to begin, these questions can help you get a useful, personal answer:',
        ],
        points: [
          'What breast-health changes should I pay attention to?',
          'What screening, if any, is recommended for my age and health history?',
          'If I have a concern, what should my next step be?',
        ],
      },
    ],
    takeaway:
      'Use awareness materials as a starting point, then get personal guidance from a qualified health professional.',
  },
  {
    kind: 'campaign',
    slug: 'awareness-includes-everyone',
    title: 'Awareness includes everyone',
    category: 'Inclusive awareness',
    description:
      'Breast health is a conversation everyone can help carry forward.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FMPM0192.JPG-Q4gRla9ReDCRvmI0EEn09aJTAj4lzB.jpeg',
    alt: 'Black-and-white breast cancer awareness image with a pink ribbon and a message that men can develop breast cancer too.',
    intro:
      'This campaign visual challenges the assumption that breast cancer only affects women and reminds readers that men can be diagnosed too.',
    highlights: [
      'Breast cancer can affect men, though it is less common.',
      'A new or unusual breast or chest change deserves attention.',
      'Inclusive conversations can make it easier to seek care.',
    ],
    sections: [
      {
        heading: 'Who this message includes',
        paragraphs: [
          'The pink ribbon is a familiar awareness symbol, but breast health is not limited to one gender. Men can also develop breast cancer, even though it is much less common than in women.',
          'Including men in awareness helps more people recognize that they are allowed to ask questions and seek care without embarrassment.',
        ],
      },
      {
        heading: 'Notice changes without assuming what they mean',
        paragraphs: [
          'A new lump or thickening in the breast or chest area, or a persistent change to the skin or nipple, is worth discussing with a qualified health professional. These changes can have different causes; only an assessment can help explain what is happening.',
        ],
      },
      {
        heading: 'How to make awareness more inclusive',
        paragraphs: [
          'Use language that welcomes everyone, share health information without jokes or shame, and encourage people to speak with a health professional when something concerns them. Listening without judgment is a practical way to support someone seeking care.',
        ],
      },
    ],
    takeaway:
      'Men can also be affected by breast cancer. Health information and access to care should include everyone.',
  },
  {
    kind: 'campaign',
    slug: 'lets-discuss-hiv',
    title: 'Let’s discuss HIV',
    category: 'Sexual health',
    description:
      'Open, stigma-free conversations can help people make informed health decisions.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JTKF4031.JPG-2lAVky2WbG5JIzMfUTknORN6fQmIZW.jpeg',
    alt: 'Her Cycle Project poster inviting people to discuss HIV and know their status.',
    intro:
      'This post invites people to talk openly about HIV and learn their status through testing—not guesswork, assumptions, or stigma.',
    highlights: [
      'Testing is how you learn your HIV status.',
      'A testing service can explain timing and next steps.',
      'Respectful, stigma-free conversations support care.',
    ],
    sections: [
      {
        heading: 'Why knowing your status matters',
        paragraphs: [
          'Some people with HIV may not notice symptoms, so testing is the way to know your status. A qualified provider or testing service can explain the available tests and whether the timing of a test matters for your situation.',
          'Knowing your status can help you make informed decisions about your health and any next steps.',
        ],
      },
      {
        heading: 'Testing is a starting point',
        paragraphs: [
          'A testing service can explain how results are shared, what a result means, and whether follow-up testing is recommended. If a result is positive, a healthcare provider can guide you through confirmatory testing and treatment options. If it is negative, you can ask about timing and prevention choices that fit your needs.',
        ],
      },
      {
        heading: 'Keep the conversation respectful',
        paragraphs: [
          'HIV is a health condition, not a reason to judge or exclude someone. Listening, protecting people’s privacy, and sharing reliable information help make it easier for anyone to ask questions and reach care.',
        ],
      },
    ],
    takeaway:
      'Talk with a trusted health service about testing and next steps. Everyone deserves accurate information and respectful care.',
  },
]

export function getCampaignPostBySlug(slug: string) {
  return campaignPosts.find((post) => post.slug === slug)
}
