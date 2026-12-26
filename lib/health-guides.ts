import type { CampaignPostSection } from '@/lib/campaign-posts'

export type HealthGuideSource = {
  label: string
  href: string
}

export type HealthGuide = {
  kind: 'guide'
  slug: string
  title: string
  category: string
  description: string
  intro: string
  highlights: string[]
  sections: CampaignPostSection[]
  takeaway: string
  sources: HealthGuideSource[]
}

export const healthGuides: HealthGuide[] = [
  {
    kind: 'guide',
    slug: 'sexual-health-and-wellbeing',
    title: 'Sexual health is part of overall health',
    category: 'Sexual health basics',
    description:
      'A whole-person introduction to wellbeing, relationships, safety, and access to care.',
    intro:
      'Sexual health is physical, emotional, mental, and social well-being in relation to sexuality. It is more than the absence of disease.',
    highlights: [
      'Sexual health includes wellbeing, relationships, and access to care.',
      'Respect, safety, and informed choice are essential.',
      'Reliable information and services should be accessible to everyone.',
    ],
    sections: [
      {
        heading: 'What sexual health includes',
        paragraphs: [
          'Sexual health includes information about the body, relationships, sexuality, and reproductive health. It is relevant throughout life, not only during the years when someone may become pregnant.',
          'A positive approach to sexual health supports respectful relationships and safe experiences free from coercion, discrimination, and violence.',
        ],
      },
      {
        heading: 'What supports sexual wellbeing',
        paragraphs: ['People need accurate information and access to respectful health services.'],
        points: [
          'Information that is clear, reliable, and appropriate to a person’s needs.',
          'The ability to ask questions and make informed decisions.',
          'Care that respects privacy, dignity, and individual circumstances.',
          'Relationships and environments that support safety and respect.',
        ],
      },
      {
        heading: 'Finding reliable support',
        paragraphs: [
          'A qualified health worker can answer questions about symptoms, testing, contraception, and care. Services and confidentiality rules vary by location. Ask a service how your information will be handled if privacy is a concern.',
        ],
      },
    ],
    takeaway:
      'Sexual health is part of overall wellbeing. Everyone deserves accurate information, respectful care, and freedom from coercion and discrimination.',
    sources: [
      {
        label: 'WHO: Sexual health',
        href: 'https://www.who.int/health-topics/sexual-health',
      },
    ],
  },
  {
    kind: 'guide',
    slug: 'stis-testing-prevention-care',
    title: 'STIs: testing, prevention, and care',
    category: 'STI information',
    description:
      'What to know about sexually transmitted infections, testing, and practical prevention.',
    intro:
      'Sexually transmitted infections can be caused by bacteria, viruses, or parasites. Many do not cause symptoms, so testing may be important even when a person feels well.',
    highlights: [
      'Many STIs can be present without noticeable symptoms.',
      'Condoms reduce risk when used correctly and consistently.',
      'Testing and treatment depend on the infection and local services.',
    ],
    sections: [
      {
        heading: 'STIs can be present without symptoms',
        paragraphs: [
          'STIs can be passed through vaginal, anal, or oral sex. Some can also pass from parent to child during pregnancy, birth, or breastfeeding, or through infected blood.',
          'Many infections do not cause symptoms. A person cannot confirm that they do not have an STI by looking for symptoms alone.',
        ],
      },
      {
        heading: 'Reduce the risk of infection',
        paragraphs: [
          'Using condoms correctly and consistently helps reduce the risk of many STIs, including HIV. Condoms do not prevent every infection or every form of skin-to-skin transmission.',
        ],
        points: [
          'Ask a health service whether testing is recommended for you or a partner.',
          'Vaccines are available to prevent some infections, including HPV and hepatitis B.',
          'If you have sex, use a condom correctly and consistently to reduce risk.',
        ],
      },
      {
        heading: 'Testing and treatment',
        paragraphs: [
          'A health worker can recommend tests based on your situation. Testing options and availability differ by location. Several STIs can be cured with the right treatment; others can be managed with ongoing care.',
          'Do not use leftover antibiotics or medicine prescribed to someone else. Follow the advice of a qualified health professional, and ask whether partners should also be tested or treated.',
        ],
      },
    ],
    takeaway:
      'If you may have been exposed to an STI or notice a change that concerns you, ask a health service about testing. No symptoms does not always mean no infection.',
    sources: [
      {
        label: 'WHO: Sexually transmitted infections (STIs)',
        href: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)',
      },
    ],
  },
  {
    kind: 'guide',
    slug: 'contraception-options',
    title: 'Contraception: choosing what works for you',
    category: 'Pregnancy prevention',
    description:
      'A clear overview of contraceptive options and the questions to consider when choosing a method.',
    intro:
      'Contraceptive methods differ in how they work, how often they are used, and whether they also reduce the risk of sexually transmitted infections.',
    highlights: [
      'Many contraceptive methods are available.',
      'The right option depends on a person’s health, preferences, and needs.',
      'Condoms are the only contraceptive method that also helps prevent STIs, including HIV.',
    ],
    sections: [
      {
        heading: 'Methods work in different ways',
        paragraphs: [
          'Options include condoms and other barrier methods, pills, injections, implants, intrauterine devices (IUDs), fertility-awareness methods, and permanent methods. Availability varies by location.',
          'Methods differ in how often they are used and how well they prevent pregnancy. A health worker can explain how each option works and what side effects may occur.',
        ],
      },
      {
        heading: 'Choose with accurate information',
        paragraphs: [
          'A person’s health history, preferences, plans, and access to services can all matter. A qualified health worker can help compare options. The decision should be informed and voluntary.',
        ],
        points: [
          'How often does the method need to be used or replaced?',
          'What side effects or health considerations should I know about?',
          'Where can I get the method and follow-up care?',
        ],
      },
      {
        heading: 'Contraception and STI prevention',
        paragraphs: [
          'Condoms are the only contraceptive method that helps prevent both pregnancy and the transmission of STIs, including HIV. Other contraceptive methods do not protect against STIs. If you need protection from both, ask a health worker about using condoms with another method.',
        ],
      },
    ],
    takeaway:
      'You can ask a qualified health worker to compare methods without pressure. Choose an option that fits your health, preferences, and circumstances.',
    sources: [
      {
        label: 'WHO: Family planning and contraception methods',
        href: 'https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception',
      },
    ],
  },
  {
    kind: 'guide',
    slug: 'hpv-and-cervical-health',
    title: 'HPV and cervical health',
    category: 'HPV and cancer prevention',
    description:
      'How HPV vaccination and cervical screening help prevent cervical cancer.',
    intro:
      'HPV is common. Persistent infection with certain types of HPV can cause cervical cancer, but vaccination and screening can prevent many cases.',
    highlights: [
      'Most HPV infections clear on their own, but some persist.',
      'HPV vaccination can prevent many HPV-related cancers.',
      'Screening is important even for people who have been vaccinated.',
    ],
    sections: [
      {
        heading: 'What HPV is',
        paragraphs: [
          'Human papillomavirus (HPV) is a common infection that can affect the skin and areas such as the genitals, anus, and throat. Most infections do not cause symptoms and clear naturally. Persistent infection with high-risk types can cause changes that may develop into cervical cancer.',
        ],
      },
      {
        heading: 'Vaccination and screening',
        paragraphs: [
          'HPV vaccination protects against the types of HPV responsible for many cervical cancers. National programmes set the recommended age and schedule for vaccination.',
          'Cervical screening can find early cell changes before they become cancer. Screening recommendations vary by age, health history, and country. Screening is still important after HPV vaccination; ask a local health service when it is recommended for you.',
        ],
      },
      {
        heading: 'When to seek care',
        paragraphs: [
          'Cervical precancer often has no symptoms. Unusual bleeding after sex, between periods, or after menopause, or persistent unusual discharge or pelvic pain should be discussed with a qualified health professional. These symptoms can have different causes and do not by themselves mean cancer.',
        ],
      },
    ],
    takeaway:
      'Follow local recommendations for HPV vaccination and cervical screening. Seek professional advice about symptoms or questions about your screening schedule.',
    sources: [
      {
        label: 'WHO: Cervical cancer',
        href: 'https://www.who.int/news-room/fact-sheets/detail/cervical-cancer',
      },
    ],
  },
  {
    kind: 'guide',
    slug: 'hiv-testing-prevention-treatment',
    title: 'HIV: testing, prevention, and treatment',
    category: 'HIV information',
    description:
      'Reliable information on HIV testing, prevention options, treatment, and stigma.',
    intro:
      'HIV is a virus that affects the immune system. Effective treatment helps people living with HIV stay healthy and, when the viral load is undetectable, prevents sexual transmission.',
    highlights: [
      'Testing is the way to know your HIV status.',
      'Prevention options include condoms, PrEP, and PEP.',
      'Effective treatment supports health and can prevent sexual transmission.',
    ],
    sections: [
      {
        heading: 'What HIV is—and how it is not spread',
        paragraphs: [
          'HIV affects the body’s immune system. AIDS is the most advanced stage of HIV infection. With effective treatment, many people with HIV live long and healthy lives.',
          'HIV is not spread through everyday contact such as hugging, sharing food, or shaking hands. It can be transmitted through certain body fluids, including blood, semen, vaginal fluids, and breast milk.',
        ],
      },
      {
        heading: 'Testing and prevention',
        paragraphs: [
          'Testing is the way to know your HIV status. A trained health worker can explain the test, whether a follow-up test is needed, and how timing after a possible exposure may affect the result.',
          'Condoms, pre-exposure prophylaxis (PrEP), and post-exposure prophylaxis (PEP) are among the prevention options. If you think you may have had a recent exposure, seek health advice as soon as possible to ask whether PEP is suitable.',
        ],
      },
      {
        heading: 'Treatment and undetectable viral load',
        paragraphs: [
          'Antiretroviral therapy (ART) treats HIV. People who take ART and maintain an undetectable viral load do not transmit HIV through sex. A health worker can explain treatment, monitoring, and support.',
        ],
      },
    ],
    takeaway:
      'HIV is preventable and treatable. Testing, respectful care, and access to treatment support health and help prevent transmission.',
    sources: [
      {
        label: 'WHO: HIV and AIDS',
        href: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids',
      },
    ],
  },
  {
    kind: 'guide',
    slug: 'consent-and-respectful-relationships',
    title: 'Consent and respectful relationships',
    category: 'Relationships and consent',
    description:
      'A practical guide to communication, boundaries, safety, and seeking support.',
    intro:
      'Consent, communication, privacy, and safety are important parts of sexual health and respectful relationships.',
    highlights: [
      'Consent must be freely given and can be withdrawn.',
      'Respect includes listening to boundaries and protecting privacy.',
      'Support is available if a person feels unsafe or pressured.',
    ],
    sections: [
      {
        heading: 'Consent is freely given',
        paragraphs: [
          'Consent means agreeing freely to a specific activity. Pressure, threats, fear, or force are not consent. A person can change their mind at any time.',
          'Being in a relationship or agreeing to something in the past does not mean someone has agreed to it now. If a person is unsure, pause and ask.',
        ],
      },
      {
        heading: 'Communication supports respect',
        paragraphs: [
          'People can talk about boundaries, contraception, STI testing, and what feels safe. Listening without pressure helps people make informed choices. Respect also includes protecting another person’s privacy and avoiding stigma or discrimination.',
        ],
      },
      {
        heading: 'When support is needed',
        paragraphs: [
          'If you feel pressured, controlled, or unsafe, consider speaking with a trusted person or a qualified health worker. Local support services can explain available options. If someone is in immediate danger, contact local emergency services.',
        ],
      },
    ],
    takeaway:
      'Healthy relationships are built on respect and freedom from coercion. Everyone has the right to ask for support.',
    sources: [
      {
        label: 'WHO: Comprehensive sexuality education',
        href: 'https://www.who.int/news-room/fact-sheets/detail/comprehensive-sexuality-education',
      },
      {
        label: 'WHO: Sexual health',
        href: 'https://www.who.int/health-topics/sexual-health',
      },
    ],
  },
]

export function getHealthGuideBySlug(slug: string) {
  return healthGuides.find((guide) => guide.slug === slug)
}
