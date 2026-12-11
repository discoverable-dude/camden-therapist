// Launch content (prototype v3, approved by the client).
// Used when Sanity is not configured or a field is empty, and by scripts/seed.ts
// to populate Sanity on first setup.
import privacyBlocks from './privacy-default.json'
import type {
  AboutPage,
  ContactPage,
  FeesPage,
  HomePage,
  PrivacyBlock,
  PrivacyPage,
  ServicePage,
  SiteSettings,
} from './types'

const img = (src: string, alt: string, w: number, h: number) => ({ src, alt, w, h })

export const IMAGES = {
  cordy: img('/images/cordy-griffiths.jpg', 'Cordy Griffiths, psychotherapist in Camden', 700, 1050),
  cordyPortrait: img('/images/cordy-griffiths-portrait.jpg', 'Cordy Griffiths', 1000, 1250),
  room: img('/images/therapy-room.jpg', 'Calm therapy room with two armchairs', 1200, 900),
  individual: img(
    '/images/individual-therapy.jpg',
    'Illustration of a client talking with a therapist',
    1400,
    1050,
  ),
  couples: img(
    '/images/couples-therapy.jpg',
    'Illustration of a couple talking with a therapist',
    1400,
    1050,
  ),
  park: img('/images/north-london-park.jpg', 'Tree-lined path in a North London park', 1400, 1050),
  bacp: img(
    '/images/bacp-accredited.png',
    'BACP accredited register, Registered Member 395913 MBACP (Accred)',
    800,
    357,
  ),
}

export const defaultSettings: SiteSettings = {
  siteName: 'Camden Therapist',
  email: 'cordygriffithstherapy@gmail.com',
  phone: '07803 722300',
  individualFee: 80,
  couplesFee: 110,
  bupaNote: 'I am a BUPA-recognised counsellor and can offer BUPA-funded treatment.',
  trustPoints: [
    { icon: 'shield', text: 'BACP accredited member' },
    { icon: 'heart', text: 'BUPA recognised counsellor' },
    { icon: 'pin', text: 'Kentish Town and Dartmouth Park' },
    { icon: 'screen', text: 'In person or by Zoom' },
  ],
  ctaHeading: 'Ready to talk?',
  ctaText:
    'Get in touch to ask a question or arrange a first session. I offer therapy in Kentish Town, Dartmouth Park and by Zoom.',
  footerText:
    'Counselling and psychotherapy for individuals and couples in Kentish Town, Dartmouth Park and online.',
  bacpBadge: IMAGES.bacp,
}

export const defaultHome: HomePage = {
  seo: {
    title: 'Counselling & Psychotherapy in Camden',
    description:
      'BACP-accredited therapist Cordy Griffiths offers counselling and psychotherapy for individuals and couples in Kentish Town, Dartmouth Park and online. Specialising in anxiety and relationships.',
  },
  heroHeading: 'Counselling and psychotherapy for individuals and couples',
  heroText:
    "I'm Cordy Griffiths, a BACP-accredited therapist. I offer a supportive, non-judgemental space where you can explore what is troubling you, understand yourself and your relationships more deeply, and begin making meaningful, lasting change.",
  heroImage: IMAGES.cordy,
  servicesHeading: 'Therapy for individuals and couples',
  servicesIntro:
    'Whether you are looking for support on your own or as a couple, therapy is a chance to explore the patterns and ways of relating that may be affecting your wellbeing.',
  individualCard: {
    title: 'Individual therapy',
    text: 'We explore your personal history, relationships and emotional experiences to understand how old patterns formed and how they shape your life today.',
    image: IMAGES.individual,
    linkLabel: 'About individual therapy',
  },
  couplesCard: {
    title: 'Couples therapy',
    text: 'I help you identify the recurring dynamics that keep you stuck, and give you practical tools to communicate without reactivity and defensiveness.',
    image: IMAGES.couples,
    linkLabel: 'About couples therapy',
  },
  specialismHeading: 'Specialist support for anxiety and relationship problems',
  specialismText:
    'I specialise in anxiety and relationship difficulties, and also support people through grief, loss and trauma. I have worked with people of all ages, ethnicities and backgrounds.',
  specialismTags: [
    'General anxiety',
    'Social anxiety',
    'Panic attacks',
    'Relationship breakdown',
    'Infidelity',
    'Divorce',
    'Bereavement',
    'Trauma',
  ],
  specialismImage: IMAGES.room,
  aboutHeading: 'About me',
  aboutText: [
    'I work as a relational therapist, because I believe most of our challenges stem from our relationship with ourselves and with others.',
    'My approach is integrative. I combine humanistic, psychodynamic and cognitive behavioural therapy (CBT), while paying close attention to the connection between mind and body. Above all, this is your therapy, and we work at a pace that feels right for you.',
  ],
  aboutImage: IMAGES.cordyPortrait,
}

export const defaultAbout: AboutPage = {
  seo: {
    title: 'About Cordy Griffiths',
    description:
      'Cordy Griffiths is a BACP-accredited relational, integrative therapist offering person-centred counselling and psychotherapy in Camden. Qualifications, approach and what to expect.',
  },
  heading: 'About me and how I work',
  intro: [
    'I work as a relational therapist as I believe most of our challenges stem from our relationship with ourselves and with others.',
    'I offer person-centred therapy, which means I help you make sense of your own experience so you can trust yourself and find your own way forward.',
  ],
  image: IMAGES.cordyPortrait,
  approachHeading: 'My approach',
  approachText: [
    'My approach is integrative, meaning I combine humanistic, psychodynamic and cognitive behavioural therapy (CBT), while paying close attention to the connection between mind and body.',
    'Above all, this is your therapy. We work collaboratively, with you setting the pace. My aim is to help you develop a deeper sense of safety, connection and joy in your life.',
  ],
  expectHeading: 'What to expect when we start',
  expectIntro: 'There is no "right" way to do therapy. We move at a pace that feels manageable for you.',
  steps: [
    {
      title: 'Get in touch',
      text: "Send me a message or call. Let me know whether you're looking for individual or couples therapy.",
    },
    {
      title: 'Our first session',
      text: 'We talk about what has brought you to therapy and what you would like to change or understand more deeply.',
    },
    {
      title: 'Working together',
      text: 'We agree your goals and check in regularly to make sure the work feels supportive and relevant to you.',
    },
  ],
  qualificationsHeading: 'Qualifications and memberships',
  qualifications: [
    { title: 'Advanced Diploma in Integrative Counselling', institution: 'CPPD Counselling School' },
    { title: 'Diploma in Integrative Counselling', institution: 'CPPD Counselling School' },
    { title: 'Certificate in Couple/Relationship Therapy', institution: 'The Grove' },
    { title: 'Ongoing training in Relational Life Therapy (RLT)', institution: 'Relational Life Institute' },
    { title: 'MA Honours', institution: 'University of Cambridge' },
  ],
  accreditationText:
    'I am an accredited member of the British Association for Counselling & Psychotherapy (BACP) and follow its ethical framework. I am a BUPA-recognised counsellor and hold an Enhanced DBS check.',
}

export const defaultIndividual: ServicePage = {
  seo: {
    title: 'Individual Therapy in Camden',
    description:
      'One-to-one counselling and psychotherapy in Kentish Town, Dartmouth Park or online. Support with anxiety, grief, loss and trauma from a BACP-accredited therapist. £80 per session.',
  },
  heading: 'Individual therapy',
  intro:
    'One-to-one counselling and psychotherapy for adults, in Kentish Town, Dartmouth Park or online. I specialise in anxiety and relationship difficulties.',
  image: IMAGES.individual,
  bodyHeading: 'What individual therapy involves',
  body: [
    'In individual therapy, we explore your personal history, relationships and emotional experiences to see how old patterns formed and how they shape your life today.',
    'As unconscious habits become conscious, you gain clearer self-awareness and more freedom in how you respond. Whether that means managing anxiety, building confidence or working through painful experiences from the past, we will agree your goals together.',
    'I offer both short and long-term therapy.',
  ],
  listHeading: 'Issues I help with',
  listIntro:
    'I have worked with people of all ages, ethnicities and backgrounds who are coping with issues including:',
  listItems: [
    { title: 'Anxiety', icon: 'wave', points: ['General anxiety', 'Social anxiety', 'Panic attacks'] },
    { title: 'Grief and loss', icon: 'leaf', points: ['Bereavement', 'Boarding school issues', 'Infertility'] },
    { title: 'Trauma', icon: 'shield', points: ['Sexual abuse', 'Childhood abuse', 'Bullying'] },
  ],
  listFootnote:
    "If what you're facing isn't listed here, please still get in touch. Therapy can help with concerns of any size.",
  sessionHeading: 'Individual sessions',
  sessionNote: 'BUPA-funded treatment available.',
  sideHeading: 'Where we meet',
  sideText:
    'Therapy rooms in Kentish Town and Dartmouth Park, North London. Some sessions are also available by Zoom.',
  sideLinkLabel: 'Fees & locations',
  sideLinkHref: '/fees-and-locations',
}

export const defaultCouples: ServicePage = {
  seo: {
    title: 'Couples Therapy in Camden',
    description:
      'Couples counselling in Kentish Town, Dartmouth Park or online for couples stuck in the same arguments or working through infidelity or separation. £110 per session.',
  },
  heading: 'Couples therapy',
  intro:
    'Relationship counselling for couples who feel stuck in the same arguments, or who are working through a crisis such as infidelity or separation.',
  image: IMAGES.couples,
  bodyHeading: 'How couples therapy works',
  body: [
    "In couples therapy, I help you identify the recurring dynamics that keep you stuck. We look closely at what triggers each partner's automatic reactions and trace where those habits came from.",
    'By combining this insight with practical communication tools, you can break free from reactivity and defensiveness, and build the loving, connected partnership you both want.',
    'My couples work is informed by a Certificate in Couple/Relationship Therapy from The Grove and ongoing training in Relational Life Therapy (RLT).',
  ],
  listHeading: 'Common reasons couples come to see me',
  listItems: [
    {
      title: 'Communication',
      icon: 'chat',
      text: 'Recurring arguments, feeling unheard, or falling into the same reactive patterns.',
    },
    { title: 'Infidelity', icon: 'heart', text: 'Understanding what happened and deciding together how to move forward.' },
    {
      title: 'Separation and divorce',
      icon: 'split',
      text: 'Support through relationship breakdown, whether you stay together or part.',
    },
  ],
  sessionHeading: 'Couples sessions',
  sessionNote: 'Sessions in Kentish Town or Dartmouth Park, with some available by Zoom.',
  sideHeading: 'Not sure where to start?',
  sideText:
    "Either partner can get in touch first. Tell me a little about what's happening and I'll explain how we could work together.",
  sideLinkLabel: 'Send a message',
  sideLinkHref: '/contact',
}

export const defaultFees: FeesPage = {
  seo: {
    title: 'Fees & Locations',
    description:
      'Therapy fees: £80 for individual sessions and £110 for couples. BUPA-recognised. Sessions in Kentish Town and Dartmouth Park, North London, or by Zoom.',
  },
  heading: 'Fees and locations',
  intro: 'I see clients in person in Kentish Town and Dartmouth Park, North London, and offer some sessions by Zoom.',
  image: IMAGES.park,
  feesHeading: 'Fees',
  locationsHeading: 'Where I see clients',
  locations: [
    {
      title: 'Kentish Town',
      icon: 'pin',
      text: 'Therapy rooms in Kentish Town, North London. Full address shared when we book.',
    },
    {
      title: 'Dartmouth Park',
      icon: 'pin',
      text: 'Therapy rooms in Dartmouth Park, close to Hampstead Heath. Full address shared when we book.',
    },
    { title: 'Online', icon: 'screen', text: "Some sessions are available by Zoom if you can't make it in person." },
  ],
  faqHeading: 'Common questions',
  faqs: [
    {
      question: 'Can I use my BUPA cover?',
      answer: 'Yes. I am registered as a recognised counsellor with BUPA and can offer BUPA-funded treatment.',
    },
    {
      question: 'Do you offer short-term or long-term therapy?',
      answer:
        "Both. We'll talk about what you'd like from therapy in our first session and agree an approach that suits you.",
    },
    { question: 'Can we meet online?', answer: 'Yes, I offer some sessions by Zoom as well as in person.' },
    {
      question: 'Is therapy confidential?',
      answer: 'Yes. As an accredited member of the BACP, I follow its ethical framework, which includes confidentiality.',
    },
  ],
}

export const defaultContact: ContactPage = {
  seo: {
    title: 'Contact',
    description:
      'Get in touch with Cordy Griffiths to ask a question or arrange a first therapy session in Kentish Town, Dartmouth Park or online.',
  },
  heading: 'Get in touch',
  intro: "Send me a message and I'll get back to you. Everything you share is kept confidential.",
  formNote: 'Your details are only used to reply to your enquiry.',
  successMessage: "Thank you for your message. I'll be in touch soon.",
  autoReply: {
    enabled: true,
    subject: 'Thank you for getting in touch',
    paragraphs: [
      'Hi {firstName},',
      "Thank you for your message. I've received it and will get back to you as soon as I can to talk about next steps.",
      "If you'd like to speak sooner, you're welcome to call me on {phone}. If I'm with a client, please leave a message and I'll return your call.",
      'If you need urgent support, please call NHS 111 or contact Samaritans free on 116 123, any time of day or night. In an emergency, call 999.',
    ],
    signOff: 'Warm wishes,\nCordy Griffiths\nBACP-accredited therapist\nCamden Therapist',
  },
}

export const defaultPrivacy: PrivacyPage = {
  seo: {
    title: 'Privacy Notice',
    description: 'How Camden Therapist collects, uses and protects your personal information.',
  },
  heading: 'Privacy notice',
  body: privacyBlocks as PrivacyBlock[],
}
