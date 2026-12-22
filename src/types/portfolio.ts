export type PageRoute =
  | { name: 'home' }
  | { name: 'experiments' }
  | { name: 'about' }
  | { name: 'resume' }
  | { name: 'contact' }
  | { name: 'case-study'; slug: string };

export interface LightboxItem {
  id: string;
  title: string;
  caption?: string;
  category?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  artifactKey?: string;
  showcaseSlug?: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudyPersona {
  role: string;
  archetype: string;
  primaryGoal: string;
  keyFriction: string;
}

export interface CaseStudyJourneyStage {
  stage: string;
  userAction: string;
  painPoint: string;
  designOpportunity: string;
}

export interface CaseStudyInsight {
  index: string;
  title: string;
  finding: string;
  implication: string;
}

export interface CaseStudyWireframe {
  id: string;
  title: string;
  caption: string;
  artifactKey: string;
}

export interface CaseStudyBeforeAfter {
  context: string;
  beforeLabel: string;
  beforeSummary: string;
  beforePoints: string[];
  afterLabel: string;
  afterSummary: string;
  afterPoints: string[];
}

export interface CaseStudyDesignHighlight {
  id: string;
  title: string;
  description: string;
  artifactKey: string;
  aspect?: 'wide' | 'standard';
}

export interface CaseStudyImageBlock {
  id: string;
  src?: string;
  videoSrc?: string;
  alt: string;
  caption?: string;
  category: string;
  title: string;
  compactPortrait?: boolean;
}

export interface EnterpriseFramerStory {
  overview: {
    overline: string;
    heading: string;
    paragraphs: string[];
    image?: CaseStudyImageBlock;
  };
  whyItMattered: {
    overline: string;
    heading: string;
    paragraphs: string[];
    keyResultsHeading: string;
    keyResults: string[];
    image?: CaseStudyImageBlock;
  };
  whereWeStarted: {
    overline: string;
    heading: string;
    paragraphs: string[];
    image?: CaseStudyImageBlock;
    images?: CaseStudyImageBlock[];
    challengesHeading: string;
    challenges: { title: string; detail: string }[];
    challengesFooter?: string;
  };
  ourApproach: {
    overline: string;
    heading: string;
    paragraphs?: string[];
    image?: CaseStudyImageBlock;
    pillars: { title: string; detail: string }[];
  };
  theDesign: {
    overline: string;
    heading: string;
    introParagraphs?: string[];
    blocks: {
      title: string;
      paragraphs: string[];
      images: CaseStudyImageBlock[];
    }[];
  };
  outcomesAndTakeaway: {
    overline: string;
    heading: string;
    paragraphs?: string[];
    sharedFoundationTitle: string;
    sharedFoundationParagraph: string;
    enablementTitle: string;
    enablementPoints: string[];
    whatILearnedTitle: string;
    whatILearnedParagraphs: string[];
    image?: CaseStudyImageBlock;
  };
}

export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  metadata: {
    role: string;
    timeline: string;
    team: string;
    platform: string;
    responsibilities: string;
  };
  overview: {
    paragraphs: string[];
    objectives: string[];
    metricsNote: string;
    metrics: CaseStudyMetric[];
  };
  problem: {
    lead: string;
    paragraphs: string[];
    challenges: { title: string; detail: string }[];
    diagnosticArtifactKey: string;
    diagnosticCaption: string;
  };
  research: {
    methodology: string;
    sampleSummary: string;
    personas: CaseStudyPersona[];
    insights: CaseStudyInsight[];
    journeyStages: CaseStudyJourneyStage[];
  };
  ideation: {
    narrative: string;
    directions: { title: string; rationale: string; outcome: string }[];
    wireframes: CaseStudyWireframe[];
  };
  designs: {
    narrative: string;
    beforeAfter: CaseStudyBeforeAfter;
    highlights: CaseStudyDesignHighlight[];
    systemNotes: { token: string; value: string; usage: string }[];
  };
  lessons: {
    outcomes: string[];
    learnings: { title: string; reflection: string }[];
    nextOpportunities: string[];
  };
  framerStory?: EnterpriseFramerStory;
}

export interface ExperimentItem {
  id: string;
  title: string;
  category: 'Interface' | 'Typography' | 'Motion' | 'Systems';
  year: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  artifactKey?: string;
  span?: 'wide' | 'tall' | 'standard';
}
