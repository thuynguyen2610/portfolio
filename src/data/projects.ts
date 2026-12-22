import { CaseStudy } from '../types/portfolio';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'enterprise-design-system',
    slug: 'enterprise-design-system',
    number: '01',
    title: 'Scaling Consistency with Enterprise Design System',
    shortTitle: 'Scaling Consistency with Enterprise Design System',
    client: 'Blue Yonder',
    category: 'Enterprise SaaS · Supply Chain Management',
    year: '2021 - now',
    summary:
      "Contributing to an enterprise design system through reusable components and comprehensive documentation, strengthening design consistency, usability, and scalability across Blue Yonder's ecosystem.",
    heroImage: '/assets/case-studies/eds/01-hero.png',
    heroAlt:
      'Scaling Consistency with Enterprise Design System showcase featuring Expectation Dashboard, foundations, and product icons',
    metadata: {
      role: 'UX Designer · DS Documentation Manager',
      timeline: '2021 - 2025',
      team: '7 Designers',
      platform: 'Enterprise SaaS · Supply Chain Management',
      responsibilities: 'Design System Architecture, Reusable Components, UX Documentation',
    },
    overview: {
      paragraphs: [
        'Blue Yonder is a global supply chain software company and part of Panasonic Connect. With over 5,000 employees worldwide, it delivers end-to-end solutions for supply chain planning, manufacturing, warehousing, transportation, and retail operations, helping businesses build more connected, agile, and resilient supply chains. Luminate UX (LUX) was established as a unified design language to bring consistency to a growing ecosystem of enterprise applications. The initiative focused on evolving a consumer-oriented component library into an enterprise-grade design system.',
        'As part of the Platform UX team, I contributed to building, maintaining and documenting the design system. We work closely with UX leadership, platform development, product owners, and product designers to set a strategy and position the design system as a competitive advantage for our internal and external stakeholders.',
      ],
      objectives: [
        'Defined the design system architecture and roadmap.',
        'Established a structured process for design system requirements.',
        'Expanded the component library with reusable, enterprise-grade components, from atoms to organisms.',
        'Equipped product designers with UX guidelines and a shared stencil library.',
        'Drove design system adoption through cross-functional collaboration, design support, and engineering enablement.',
      ],
      metricsNote: 'Luminate UX (LUX) Design System · Blue Yonder',
      metrics: [
        {
          value: '$3.9M',
          label: 'Internal ROI / Year',
          context: '3 hours saved per day across 100 front-end developers and designers',
        },
        {
          value: '400+',
          label: 'Weekly Visits',
          context: 'Guideline portal usage across design and engineering teams',
        },
        {
          value: '50+',
          label: 'Documentation Articles',
          context: 'Component specifications, usage guidelines, and UX patterns',
        },
      ],
    },
    problem: {
      lead: 'Without a shared system, teams solved the same problems repeatedly.',
      paragraphs: [
        "As Blue Yonder's product ecosystem has grown, various teams have encountered distinct requirements across complex enterprise applications. Designers have frequently duplicated similar components, while engineers have implemented patterns in inconsistent ways. Consequently, the alignment and maintenance of product experiences across teams have become increasingly challenging.",
        'This situation has resulted in duplicated efforts, inconsistent user interactions, and a fragmented user experience.',
        "Although the existing Material UI-based library has provided a foundational resource, it is imperative that it evolves into a flexible, enterprise-ready design system capable of addressing the platform's expanding requirements.",
      ],
      challenges: [
        {
          title: 'Growing UX Maturity.',
          detail:
            'The organization was transitioning to a more mature UX practice, which required a design system that teams across the company could understand and adopt.',
        },
        {
          title: 'Adapting Material UI for Enterprise Needs.',
          detail:
            "Material UI library and its consumer-focused design did not fully support complex enterprise workflows. It required extensions and refinements to align with the platform's evolving requirements.",
        },
        {
          title: 'Balancing Branding with Flexibility.',
          detail:
            'The initial design system had a strong visual identity driven by marketing needs. The challenge was to evolve the visual language while reducing workarounds and meeting broader product requirements.',
        },
      ],
      diagnosticArtifactKey: 'ds-diagnostic',
      diagnosticCaption:
        'Positioning of design system. Challenges with open source library and inheritance of built-in UX issues.',
    },
    research: {
      methodology: 'Cross-functional platform UX alignment and design system audits',
      sampleSummary:
        'Collaborated with 7 designers, UX leadership, platform developers, and product owners across Blue Yonder.',
      personas: [],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'Our team focused on developing reusable components for Blue Yonder’s enterprise applications, ensuring they were visually appealing, functional, adaptable to different use cases, and integrated seamlessly into existing workflows.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'Blue Yonder’s applications handled information-dense workflows, complex data, and a wide range of user interactions.',
      beforeAfter: {
        context: 'Design System Upgrade',
        beforeLabel: 'Before',
        beforeSummary: 'Initial Material UI-based foundation.',
        beforePoints: [],
        afterLabel: 'After',
        afterSummary: 'LUX Enterprise Design System.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Expanded reusable components for enterprise applications.',
        'Maintained consistent visual foundations through design tokens.',
        'Improved the design handoff with clear specifications.',
        'Strengthened collaboration between design and engineering teams.',
        'Supported adoption through shared documentation and UX guidelines.',
      ],
      learnings: [
        {
          title: 'What I Learned',
          reflection:
            'This work reinforced that a design system is more than a collection of components. It depends on clear communication, shared ownership, and continuous collaboration. In complex enterprise environments, flexibility and well-maintained documentation are essential to create a system that teams can trust, adopt, and grow with.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Scaling Consistency with Enterprise Design System',
        paragraphs: [
          'Blue Yonder is a global supply chain software company and part of Panasonic Connect. With over 5,000 employees worldwide, it delivers end-to-end solutions for supply chain planning, manufacturing, warehousing, transportation, and retail operations, helping businesses build more connected, agile, and resilient supply chains. Luminate UX (LUX) was established as a unified design language to bring consistency to a growing ecosystem of enterprise applications. The initiative focused on evolving a consumer-oriented component library into an enterprise-grade design system.',
          'As part of the Platform UX team, I contributed to building, maintaining and documenting the design system. We work closely with UX leadership, platform development, product owners, and product designers to set a strategy and position the design system as a competitive advantage for our internal and external stakeholders.',
        ],
      },
      whyItMattered: {
        overline: 'Why It Mattered',
        heading: 'Creating consistency at scale through a shared design language.',
        paragraphs: [
          "As Blue Yonder's product ecosystem expanded, maintaining a consistent, intuitive experience across its applications became increasingly important.",
          'LUX established a shared design system with reusable, enterprise-grade components, a scalable architecture, and comprehensive documentation.',
        ],
        keyResultsHeading: 'Key Results',
        keyResults: [
          'Defined the design system architecture and roadmap.',
          'Established a structured process for design system requirements.',
          'Expanded the component library with reusable, enterprise-grade components, from atoms to organisms.',
          'Equipped product designers with UX guidelines and a shared stencil library.',
          'Drove design system adoption through cross-functional collaboration, design support, and engineering enablement.',
        ],
        image: {
          id: 'eds-why-it-mattered',
          src: '/assets/case-studies/eds/02-why-it-mattered.png',
          alt: 'Design System is a Competitive Advantage showing internal ROI and lower total cost of ownership',
          caption: 'Positioning of design system. Mapping to business objectives.',
          category: 'Why It Mattered',
          title: 'Positioning of design system. Mapping to business objectives.',
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'Without a shared system, teams solved the same problems repeatedly.',
        paragraphs: [
          "As Blue Yonder's product ecosystem has grown, various teams have encountered distinct requirements across complex enterprise applications. Designers have frequently duplicated similar components, while engineers have implemented patterns in inconsistent ways. Consequently, the alignment and maintenance of product experiences across teams have become increasingly challenging.",
          'This situation has resulted in duplicated efforts, inconsistent user interactions, and a fragmented user experience.',
          "Although the existing Material UI-based library has provided a foundational resource, it is imperative that it evolves into a flexible, enterprise-ready design system capable of addressing the platform's expanding requirements.",
        ],
        image: {
          id: 'eds-where-we-started',
          src: '/assets/case-studies/eds/03-where-we-started.png',
          alt: 'Luminate UI vs Material UI diagram comparing LUX, Common Component Library, and Material UI',
          caption:
            'Positioning of design system. Challenges with open source library and inheritance of built-in UX issues.',
          category: 'Where we started',
          title: 'Luminate UI vs Material UI',
        },
        challengesHeading: 'Challenges',
        challenges: [
          {
            title: 'Growing UX Maturity.',
            detail:
              'The organization was transitioning to a more mature UX practice, which required a design system that teams across the company could understand and adopt.',
          },
          {
            title: 'Adapting Material UI for Enterprise Needs.',
            detail:
              "Material UI library and its consumer-focused design did not fully support complex enterprise workflows. It required extensions and refinements to align with the platform's evolving requirements.",
          },
          {
            title: 'Balancing Branding with Flexibility.',
            detail:
              'The initial design system had a strong visual identity driven by marketing needs. The challenge was to evolve the visual language while reducing workarounds and meeting broader product requirements.',
          },
        ],
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'Building a system that works across products and teams.',
        image: {
          id: 'eds-our-approach',
          src: '/assets/case-studies/eds/04-our-approach.png',
          alt: 'Design system themes, maturity analysis, prioritization, and requirements mapping',
          category: 'Our Approach',
          title: 'Building a system that works across products and teams.',
        },
        pillars: [
          {
            title: 'Building a system that worked for real product needs.',
            detail:
              "Our team focused on developing reusable components for Blue Yonder's enterprise applications, ensuring they were visually appealing, functional, adaptable to different use cases, and integrated seamlessly into existing workflows.",
          },
          {
            title: 'Making design decisions clear and actionable',
            detail:
              'I led the effort to create and maintain LUX documentation, keeping component specifications and design guidelines clear, accurate, and aligned with the evolving system. This provided designers and developers with a shared resource to understand how components should look, behave, and be utilized.',
          },
          {
            title: 'Keeping the system aligned as products evolved',
            detail:
              'I worked closely with platform engineers and product designers to review requirements, align on implementation, and refine components based on real product needs. This collaboration helped LUX evolve while keeping the experience cohesive across products.',
          },
        ],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'Creating a foundation for complex enterprise products',
        blocks: [
          {
            title: 'Creating consistency through shared design tokens',
            paragraphs: [
              "Blue Yonder's applications handled information-dense workflows, complex data, and a wide range of user interactions.",
              'My team designed and refined reusable components, defining their anatomy, properties, variants, and interaction states to support different product requirements.',
              'To ensure consistent visual decisions, design tokens for colors, typography, spacing, borders, and other visual properties are concretely defined to create shared foundations that could be updated as the system evolved.',
              'This helped create a flexible and comprehensive component library that application teams could use across enterprise applications.',
            ],
            images: [
              {
                id: 'eds-design-element-1',
                src: '/assets/case-studies/eds/05-design-element-1.png',
                alt: 'Design System color palette and Roboto typography foundation',
                caption: 'Design System Element. Details were altered for confidentality.',
                category: 'The Design',
                title: 'Color and Typography Foundations',
              },
              {
                id: 'eds-design-element-2',
                src: '/assets/aistudio/Elements2_b85d8930.png',
                alt: 'Design System UI components, alerts, date inputs, button states, and Expectation Dashboard',
                caption: 'Design System Element. Details were altered for confidentality.',
                category: 'The Design',
                title: 'Components and Application Patterns',
              },
            ],
          },
          {
            title: 'Making documentation part of the design system',
            paragraphs: [
              "A component library alone wasn't enough to understand how components were structured, how they behaved, and when to use them.",
              'I led the initiative to create and maintain LUX documentation, including component specifications, usage guidelines, properties, and best practices. I also worked closely with developers to keep the documentation aligned with implementation requirements.',
              'This gave teams a shared reference for designing, building, and maintaining components.',
            ],
            images: [
              {
                id: 'eds-guideline-process-1',
                src: '/assets/case-studies/eds/07-guideline-process-1.png',
                alt: 'Guideline Process showing quarterly updates, 400+ weekly visits, and 50+ articles',
                caption: 'Design Guideline Process',
                category: 'The Design',
                title: 'Design Guideline Process',
              },
            ],
          },
          {
            title: 'Keeping design system constantly evolved',
            paragraphs: [
              'My team worked closely with platform engineers and product designers to review requirements, align on implementation practices, and refine components based on real product needs.',
              'This ongoing collaboration helped LUX evolve alongside the platform while keeping experiences cohesive across products.',
            ],
            images: [
              {
                id: 'eds-guideline-process-2',
                src: '/assets/case-studies/eds/08-guideline-process-2.png',
                alt: 'LUX Guidelines portal articles and documentation structure',
                caption: 'Design Guideline Process',
                category: 'The Design',
                title: 'LUX Guidelines Documentation',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: "A design system isn't just what teams build; it empowers their creations.",
        sharedFoundationTitle: 'A shared foundation for consistent experiences.',
        sharedFoundationParagraph:
          'LUX Design System helped establish a scalable design foundation across the portal experience and application ecosystem. Through reusable components, shared design tokens, and structured documentation, it supported more consistent product experiences, reduced duplicated effort, and improved alignment between design and engineering.',
        enablementTitle: 'System & Enablement',
        enablementPoints: [
          'Expanded reusable components for enterprise applications.',
          'Maintained consistent visual foundations through design tokens.',
          'Improved the design handoff with clear specifications.',
          'Strengthened collaboration between design and engineering teams.',
          'Supported adoption through shared documentation and UX guidelines.',
        ],
        whatILearnedTitle: 'What I Learned',
        whatILearnedParagraphs: [
          'This work reinforced that a design system is more than a collection of components. It depends on clear communication, shared ownership, and continuous collaboration. In complex enterprise environments, flexibility and well-maintained documentation are essential to create a system that teams can trust, adopt, and grow with.',
          "I'm grateful to the Platform UX team and cross-functional partners whose collaboration helped shape LUX.",
        ],
        image: {
          id: 'eds-outcomes',
          src: '/assets/case-studies/eds/09-outcomes.png',
          alt: 'Design System Upgrade before and after visual enhancement comparison',
          caption: 'Visual Enhancement',
          category: 'Outcomes and Takeaway',
          title: 'Visual Enhancement',
        },
      },
    },
  },

  {
    id: 'platform-experience',
    slug: 'platform-experience',
    number: '02',
    title: 'Turning complexity into a connected platform experience',
    shortTitle: 'Turning complexity into a connected platform experience',
    client: 'Blue Yonder',
    category: 'Enterprise SaaS Platform Service',
    year: '2021-2025',
    summary:
      "I designed core Luminate Portal experiences, including Card Gallery, Card Manager, and Application Management. I collaborated with product and engineering teams to create consistent, scalable platform services that connect applications across Blue Yonder's ecosystem.",
    heroImage: '/assets/case-studies/platform/01-hero.png',
    heroAlt:
      'Turning complexity into a connected platform experience — Luminate Portal showcase',
    metadata: {
      role: 'UX Designer | Design Guideline Manager',
      timeline: '2021 - 2025',
      team: '5 Designers',
      platform: 'Enterprise SaaS Platform Service',
      responsibilities: 'Card Gallery, Card Manager, UI Builder, Platform UX Services',
    },
    overview: {
      paragraphs: [
        "The Luminate Portal integrates Blue Yonder's applications through shared navigation and access. Built on the Luminate Design System, it offers a consistent entry point across the Luminate™ Platform.",
        'As a UX Platform Designer, I created key portal experiences, including the Card Gallery and Card Manager, transforming platform requirements into user-friendly solutions.',
      ],
      objectives: [
        'Designed various core portal experiences, including Card Gallery and Card Manager.',
        'Established consistent interaction patterns across shared platform services.',
        'Collaborated with product and engineering teams to translate platform requirements into scalable solutions.',
        'Ensured consistency between the portal experience and the Design System.',
      ],
      metricsNote: 'Luminate Portal · Blue Yonder',
      metrics: [
        {
          value: '3',
          label: 'Core Portal Pillars',
          context: 'Card Gallery, Card Manager, and UI Builder',
        },
        {
          value: '5',
          label: 'Designers',
          context: 'Collaborating across product and engineering teams',
        },
        {
          value: '2021-2025',
          label: 'Timeline',
          context: 'Ongoing platform releases and UX enablement',
        },
      ],
    },
    problem: {
      lead: 'A larger product ecosystem does not guarantee a connected experience.',
      paragraphs: [
        "As Blue Yonder's product ecosystem expanded, users found it increasingly complex to navigate applications. Each product served its purpose, but the experience lacked consistency.",
        'Users needed a unified environment to discover applications, move between tools, and manage access, rather than treating each product as a separate entity. The ecosystem was growing, but the user experience was not evolving alongside it.',
        'The goal was to create a unified platform layer that connected applications through consistent navigation, access to applications, and management of workspaces.',
        'This shift focused on the experiences that bring together individual product interfaces.',
      ],
      challenges: [
        {
          title: 'The real challenge lies in the interactions between products, not in the products themselves.',
          detail:
            'The goal was to create a unified platform layer that connected applications through consistent navigation, access to applications, and management of workspaces.',
        },
      ],
      diagnosticArtifactKey: 'ds-diagnostic',
      diagnosticCaption: 'Luminate Portal shared experience layer across Blue Yonder applications.',
    },
    research: {
      methodology: 'Cross-functional platform alignment and design system integration',
      sampleSummary: '5 designers collaborating with product and engineering teams across Blue Yonder.',
      personas: [],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'Luminate Portal unified applications into one environment for easy access and discovery of tools.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'Luminate Portal integrates three key components of the platform: discovering applications, creating analytical workspaces, and managing associated services.',
      beforeAfter: {
        context: 'From individual capabilities to a connected platform experience.',
        beforeLabel: 'Before',
        beforeSummary: 'Fragmented individual product interfaces across an expanding ecosystem.',
        beforePoints: [],
        afterLabel: 'After',
        afterSummary: 'Luminate Portal uniting Card Gallery, Card Manager, and UI Builder.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Unified navigation, applications, and card experiences.',
        'Standardized shared services and interactions.',
        'Enabled customizable dashboards and reusable components.',
        'Strengthened adoption through regular releases and UX enablement.',
      ],
      learnings: [
        {
          title: 'Good platform UX makes complexity feel simple',
          reflection:
            'Good platform UX makes complexity feel simple — connecting separate capabilities into an unified experience.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'One platform. Multiple applications. One connected experience.',
        paragraphs: [
          "The Luminate Portal integrates Blue Yonder's applications through shared navigation and access. Built on the Luminate Design System, it offers a consistent entry point across the Luminate™ Platform.",
          'As a UX Platform Designer, I created key portal experiences, including the Card Gallery and Card Manager, transforming platform requirements into user-friendly solutions.',
        ],
      },
      whyItMattered: {
        overline: 'Why it mattered',
        heading: 'Unifying fragmented applications into a seamless and enriched experience.',
        paragraphs: [
          "Blue Yonder's expanding product ecosystem integrates various applications for supply chain operations. Users needed a unified way to easily discover, access, and manage their tools across the platform.",
          'Luminate Portal addressed this need by establishing a shared experience layer that connected applications through common navigation, card-based experiences, and platform services.',
        ],
        keyResultsHeading: 'Key Contributions',
        keyResults: [
          'Designed various core portal experiences, including Card Gallery and Card Manager.',
          'Established consistent interaction patterns across shared platform services.',
          'Collaborated with product and engineering teams to translate platform requirements into scalable solutions.',
          'Ensured consistency between the portal experience and the Design System.',
        ],
        image: {
          id: 'platform-why-it-mattered',
          src: '/assets/aistudio/Portal1_3cc4e012.png',
          alt: 'Luminate Portal Card Gallery and connected workspace showcase',
          category: 'Why it mattered',
          title: 'Unifying fragmented applications into a seamless and enriched experience.',
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'A larger product ecosystem does not guarantee a connected experience.',
        paragraphs: [
          "As Blue Yonder's product ecosystem expanded, users found it increasingly complex to navigate applications. Each product served its purpose, but the experience lacked consistency.",
          'Users needed a unified environment to discover applications, move between tools, and manage access, rather than treating each product as a separate entity. The ecosystem was growing, but the user experience was not evolving alongside it.',
          'The real challenge lies in the interactions between products, not in the products themselves.',
          'The goal was to create a unified platform layer that connected applications through consistent navigation, access to applications, and management of workspaces.',
          'This shift focused on the experiences that bring together individual product interfaces.',
        ],
        image: {
          id: 'platform-where-we-started',
          src: '/assets/aistudio/Portal2_a8343f91.png',
          alt: 'Expectation Dashboard showing KPI Impact, Orders, and Exceptions in Luminate Portal',
          category: 'Where we started',
          title: 'A larger product ecosystem does not guarantee a connected experience.',
        },
        challengesHeading: '',
        challenges: [
          {
            title: 'The real challenge lies in the interactions between products, not in the products themselves.',
            detail:
              'The goal was to create a unified platform layer that connected applications through consistent navigation, access to applications, and management of workspaces.',
          },
        ],
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'Creating a shared entry point across the product ecosystem',
        pillars: [
          {
            title: 'Unified environment',
            detail:
              'Luminate Portal unified applications into one environment for easy access and discovery of tools.',
          },
          {
            title: 'Card Gallery, Card Manager & UI Builder',
            detail:
              'Card Gallery and Card Manager centralized application and content exploration, simplifying tool searches. UI Builder lets users create customized dashboards and applications by combining cards and data points in a no-code environment. I focused on establishing consistent interactions across these services, translating platform requirements into user-friendly workflows that could adapt to the expanding product ecosystem.',
          },
          {
            title: 'Integrated platform experience',
            detail:
              'Together, we transformed the portal from a basic application entry point into an integrated platform experience.',
          },
        ],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'From individual capabilities to a connected platform experience.',
        blocks: [
          {
            title: 'Card Gallery - Bringing data and insights together',
            paragraphs: [
              'Luminate Portal integrates three key components of the platform: discovering applications, creating analytical workspaces, and managing associated services.',
              'Card Gallery is the starting point for the portal dashboard experience. It allows users to browse cards, customize dashboards, and create analytical views. Users can combine different information types, such as KPI cards and tables, into one workspace. Card Containers group related cards for better organization, creating a flexible and personalized workspace.',
            ],
            images: [
              {
                id: 'platform-card-gallery',
                src: '/assets/aistudio/Portal3_c2ccde73.png',
                alt: 'Card Gallery bringing data and insights together in Luminate Portal',
                category: 'The Design',
                title: 'Card Gallery - Bringing data and insights together',
              },
            ],
          },
          {
            title: 'Card Manager — Managing the card ecosystem',
            paragraphs: [
              "Card Manager provided tools for power users and system administrators to manage the portal's card ecosystem. It allowed for the creation and configuration of cards and the management of card data across various Micro Frontends (MFEs) and workspaces, focusing on simplifying complex configurations while ensuring flexibility for diverse applications.",
            ],
            images: [],
          },
          {
            title: 'UI Builder — Creating dashboards without code',
            paragraphs: [
              'UI Builder offers a no-code experience for creating customized dashboards and applications within the Luminate Portal.',
              'Users can easily design interfaces using various cards, data points, and portal components without traditional development workflows. By connecting data sources and configuring cards, UI Builder enables users to tailor experiences to their operational needs while ensuring consistency and flexibility across the platform.',
            ],
            images: [
              {
                id: 'platform-ui-builder',
                src: '/assets/aistudio/Portal4_7ab3b4d7.png',
                alt: 'UI Builder no-code dashboard creation interface in Luminate Portal',
                category: 'The Design',
                title: 'UI Builder — Creating dashboards without code',
              },
            ],
          },
          {
            title: 'A unified platform experience.',
            paragraphs: [
              'Card Gallery, Card Manager, UI Builder, and other portal services work together to help users discover content, manage components, and design personalized experiences on one platform.',
              'Users could move from discovering information to shaping their own workspace within one environment, making the ecosystem feel like one cohesive platform.',
            ],
            images: [
              {
                id: 'platform-unified-experience',
                src: '/assets/aistudio/portalservice2_cda5298d.png',
                alt: 'Unified visibility across products showing Forecasting KPIs, Activity Feed, and Exceptions',
                category: 'The Design',
                title: 'A unified platform experience.',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: 'A unified experience for a growing ecosystem.',
        sharedFoundationTitle: 'A unified experience for a growing ecosystem.',
        sharedFoundationParagraph:
          'Luminate Portal unified Blue Yonder’s applications and services into a connected platform, providing a consistent environment for accessing information, managing content, and building customized workspaces. Reusable components and shared interaction patterns created a scalable foundation for evolving portal experiences across the product ecosystem.',
        enablementTitle: 'Key Results',
        enablementPoints: [
          'Unified navigation, applications, and card experiences.',
          'Standardized shared services and interactions.',
          'Enabled customizable dashboards and reusable components.',
          'Strengthened adoption through regular releases and UX enablement.',
        ],
        whatILearnedTitle: 'Takeaway',
        whatILearnedParagraphs: [
          'Good platform UX makes complexity feel simple — connecting separate capabilities into an unified experience.',
        ],
      },
    },
  },

  {
    id: 'design-operations',
    slug: 'design-operations',
    number: '03',
    title: 'Design Operations & Enablement',
    shortTitle: 'Design Operations & Enablement',
    client: 'Blue Yonder',
    category: 'Documentation · Design Governance · UX Enablement',
    year: '2021-2025',
    summary:
      'Building the processes that keep design teams connected — managing UX documentation, organizing writing sprints, supporting application design reviews, and communicating platform updates.',
    heroImage: '/assets/case-studies/design-ops/img-01.png',
    heroAlt:
      'Design Deliverables for Design System Components connecting Design Specification, Design Guidelines, Technical Documentation, and Design Stencils',
    metadata: {
      role: 'UX Platform Designer',
      timeline: '2021-2025',
      team: '7 designers + 2 content writers',
      platform: 'Documentation · Design Governance · UX Enablement',
      responsibilities: 'Product Designers · UX · Product Management · Engineering',
    },
    overview: {
      paragraphs: [
        'As Blue Yonder’s Luminate Design System and Platform evolved, maintaining a shared UX foundation required ongoing coordination across documentation, product design, and platform teams.',
        'My role focused on making these practices part of everyday work — managing UX documentation, organizing writing sprints, supporting application design reviews, and communicating platform updates.',
      ],
      objectives: [
        'Established a regular process for UX documentation updates.',
        'Improved access to shared design and platform guidelines.',
        'Supported application teams through ongoing design reviews.',
        'Increased awareness of platform changes and UX improvements.',
      ],
      metricsNote: 'Luminate UX Guidelines & Design Operations · Blue Yonder',
      metrics: [
        {
          value: '400+',
          label: 'Weekly Visits',
          context: 'May – June 2022',
        },
        {
          value: '65+',
          label: 'Articles',
          context: 'Components, patterns, and platform services',
        },
        {
          value: 'Quarterly',
          label: 'Guideline Updates',
          context: 'Writing workshops and roll-out presentations',
        },
      ],
    },
    problem: {
      lead: 'A growing design system needs ongoing support.',
      paragraphs: [
        'As more product teams adopted the Luminate Design System and platform services, the need for clear and up-to-date guidance increased.',
        'Documentation had to evolve alongside new components and platform capabilities. Application designs needed regular review, while product teams needed visibility into changes and guidance on how to apply them.',
        'The challenge was to establish an ongoing connection between design standards, product implementation, and team collaboration.',
      ],
      challenges: [
        {
          title: 'Evolving Documentation',
          detail:
            'Documentation had to evolve alongside new components and platform capabilities.',
        },
        {
          title: 'Design Reviews',
          detail:
            'Application designs needed regular review to stay aligned with shared standards.',
        },
        {
          title: 'Visibility & Guidance',
          detail:
            'Product teams needed visibility into changes and guidance on how to apply them.',
        },
      ],
      diagnosticArtifactKey: 'ds-diagnostic',
      diagnosticCaption: 'Design Deliverables for Design System Components.',
    },
    research: {
      methodology: 'Continuous documentation, governance, and communication',
      sampleSummary: 'Collaborated with Product Designers, UX, Product Management, and Engineering.',
      personas: [],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'I supported the design operations process across documentation, governance, and communication through a continuous workflow.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'From guidelines to everyday design practices across documentation, writing sprints, design reviews, and quarterly UX updates.',
      beforeAfter: {
        context: 'Design Operations Workflow',
        beforeLabel: 'Separate Activities',
        beforeSummary: 'Guidelines, reviews, and updates managed in isolation.',
        beforePoints: [],
        afterLabel: 'Continuous Workflow',
        afterSummary: 'Shared knowledge, regular review, and ongoing team communication.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Established a regular process for UX documentation updates.',
        'Improved access to shared design and platform guidelines.',
        'Supported application teams through ongoing design reviews.',
        'Increased awareness of platform changes and UX improvements.',
      ],
      learnings: [
        {
          title: 'What I took away',
          reflection:
            'Design operations are not just about managing processes. They create the connections between design standards, people, and implementation — allowing a design system to evolve beyond its components.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Building the processes that keep design teams connected.',
        paragraphs: [
          'As Blue Yonder’s Luminate Design System and Platform evolved, maintaining a shared UX foundation required ongoing coordination across documentation, product design, and platform teams.',
          'My role focused on making these practices part of everyday work — managing UX documentation, organizing writing sprints, supporting application design reviews, and communicating platform updates.',
        ],
      },
      whyItMattered: {
        overline: 'Scope & Collaboration',
        heading: 'Partnering across design, product, and engineering.',
        paragraphs: [
          'Scope: Documentation · Design Governance · UX Enablement.',
          'Collaboration: Product Designers · UX · Product Management · Engineering.',
        ],
        keyResultsHeading: 'Guideline Adoption Snapshot',
        keyResults: [
          '400+ Weekly Visits (May – June 2022) to the Luminate UX guideline portal.',
          '65+ Articles covering components, patterns, and platform services.',
          'Continuous development of UX guidelines to drive Partner Enablement and Time To Market.',
          'Regular design reviews and quarterly UX roll-outs keeping application teams aligned.',
        ],
      },
      whereWeStarted: {
        overline: 'The Challenge',
        heading: 'A growing design system needs ongoing support.',
        paragraphs: [
          'As more product teams adopted the Luminate Design System and platform services, the need for clear and up-to-date guidance increased.',
          'Documentation had to evolve alongside new components and platform capabilities. Application designs needed regular review, while product teams needed visibility into changes and guidance on how to apply them.',
          'The challenge was to establish an ongoing connection between design standards, product implementation, and team collaboration.',
        ],
        challengesHeading: 'Core Needs',
        challenges: [
          {
            title: 'Evolving Documentation',
            detail:
              'Documentation had to evolve alongside new components and platform capabilities.',
          },
          {
            title: 'Regular Design Reviews',
            detail:
              'Application designs needed regular review to keep experiences consistent with shared standards.',
          },
          {
            title: 'Visibility & Guidance',
            detail:
              'Product teams needed visibility into changes and guidance on how to apply them.',
          },
        ],
      },
      ourApproach: {
        overline: 'The Approach',
        heading: 'From guidelines to everyday design practices.',
        image: {
          id: 'design-ops-deliverables',
          src: '/assets/case-studies/design-ops/img-01.png',
          alt: 'Design Deliverables for Design System Components showing Design Specification, Design Guidelines, Technical Documentation, and Design Stencils',
          caption: 'Design Deliverables for Design System Components.',
          category: 'The Approach',
          title: 'Design Deliverables for Design System Components',
        },
        pillars: [
          {
            title: 'Documentation, Governance & Communication',
            detail:
              'I supported the design operations process across documentation, governance, and communication.',
          },
          {
            title: 'A Continuous Workflow',
            detail:
              'Rather than treating these as separate activities, I connected them through a continuous workflow: maintaining shared knowledge, reviewing how standards were applied, and communicating updates back to product teams.',
          },
        ],
      },
      theDesign: {
        overline: 'The Work',
        heading: 'Connecting documentation, reviews, and team updates.',
        blocks: [
          {
            title: '01 — Documentation & Guidelines: Keeping shared knowledge current and accessible.',
            paragraphs: [
              'I managed UX documentation for the Luminate Design System and portal/platform services. This included maintaining UX guidelines, updating existing content, reviewing articles and coordinating documentation changes as components, patterns, and platform capabilities evolved.',
            ],
            images: [
              {
                id: 'design-ops-lux-guidelines',
                src: '/assets/case-studies/design-ops/img-02.jpg',
                alt: 'LUX Guidelines Update Q4 2021 slide showing documentation pages for Embedded Code Editor, Nested Card, and Exception Handling',
                caption: 'Guidelines Update. Example from quarterly UX roll-out presentation.',
                category: 'Documentation & Guidelines',
                title: 'LUX Guidelines — Update Q4 2021',
              },
            ],
          },
          {
            title: '02 — Writing Sprints: Turning documentation into a collaborative process.',
            paragraphs: [
              'I organized regular writing sprints to bring relevant designers and stakeholders together to create, review, and refine UX documentation. This helped structure content development and keep guidelines aligned with the latest design decisions.',
            ],
            images: [
              {
                id: 'design-ops-guideline-process',
                src: '/assets/case-studies/design-ops/img-03.png',
                alt: 'Guideline Process diagram showing quarterly guideline updates from Backlog to Scope Definition, Guideline Writing Workshop, Regular Content Updates, and Release with 400+ Weekly Visits and 50+ Articles',
                caption: 'Guidelines Process.',
                category: 'Writing Sprints',
                title: 'Guideline Process — Quarterly Guideline Updates',
              },
            ],
          },
          {
            title: '03 — Design Reviews & Governance: Connecting application design with shared standards.',
            paragraphs: [
              'I supported product designers through design reviews and consultations, evaluating how application experiences used design-system components, interaction patterns, and platform services. I helped identify gaps, clarify guidelines, and resolve design inconsistencies before implementation.',
            ],
            images: [
              {
                id: 'design-ops-review-service',
                src: '/assets/case-studies/design-ops/img-04.jpg',
                alt: 'Design Review Service example showing annotated Figma review report for Measure Manager',
                caption: 'Design Review Service. Example of review report.',
                category: 'Design Reviews & Governance',
                title: 'Design Review Service — Example of Review Report',
              },
            ],
          },
          {
            title: '04 — Quarterly UX Updates: Keeping product teams informed and engaged.',
            paragraphs: [
              'I contributed to quarterly UX updates covering new platform capabilities, design-system enhancements, and UX guidelines. These updates gave product teams visibility into ongoing improvements and supported wider adoption across the ecosystem.',
            ],
            images: [
              {
                id: 'design-ops-quarterly-rollout',
                src: '/assets/case-studies/design-ops/img-05.jpg',
                alt: 'Quarterly roll-out dry run presentation board showing planned topics, owners, target time, and real time tracking',
                caption: "Quarterly roll-out. Example of planning and time measurement during 'dry run' presentation.",
                category: 'Quarterly UX Updates',
                title: 'Quarterly UX Updates — Dry Run Planning',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcome & Takeaway',
        heading: 'Making design operations part of the product lifecycle.',
        sharedFoundationTitle: 'Making design operations part of the product lifecycle.',
        sharedFoundationParagraph:
          'Ongoing documentation, structured writing sprints, regular design reviews, and quarterly UX updates turned standards into everyday habits across Blue Yonder’s product teams.',
        enablementTitle: 'Outcomes',
        enablementPoints: [
          'Established a regular process for UX documentation updates.',
          'Improved access to shared design and platform guidelines.',
          'Supported application teams through ongoing design reviews.',
          'Increased awareness of platform changes and UX improvements.',
        ],
        whatILearnedTitle: 'What I took away',
        whatILearnedParagraphs: [
          'Design operations are not just about managing processes. They create the connections between design standards, people, and implementation — allowing a design system to evolve beyond its components.',
        ],
      },
    },
  },

  {
    id: 'ai-assistant-financial-planning',
    slug: 'ai-assistant-financial-planning',
    number: '04',
    title: 'Enabling AI-Powered Financial Planning',
    shortTitle: 'Enabling AI-Powered Financial Planning',
    client: 'Blue Yonder',
    category: 'Enterprise SaaS · AI Assistant · Cognitive Merchandise Financial Planning',
    year: '2024-2025',
    summary:
      'Reimagining financial planning with conversational AI—turning complex data and workflows into more intuitive, actionable experiences.',
    heroImage: '/assets/case-studies/ai-financial/thumb-cmfp-trimmed.png',
    heroAlt:
      'Blue Yonder Cognitive Merchandise Financial Planning interface with conversational Digital Assistant panel',
    metadata: {
      role: 'UX Designer · Design Manager',
      timeline: '2024-2025',
      team: '4 Designers',
      platform: 'Enterprise SaaS · AI Assistant · Cognitive Merchandise Financial Planning',
      responsibilities: 'UX Design, Discovery & Interviews, Conversational AI Workflows',
    },
    overview: {
      paragraphs: [
        "I led the UX Design for a conversational AI (GenAI) assistant in Blue Yonder's Cognitive Merchandise Financial Planning (CMFP) application.",
        'This pilot project explores how natural language can help planners analyze financial data, generate plans, compare scenarios, and investigate exceptions within existing planning workflows.',
      ],
      objectives: [
        'Explore how natural language simplifies merchandise financial planning workflows.',
        'Enable planners to analyze financial data, generate plans, compare scenarios, and investigate exceptions.',
        'Balance AI automation with reviewable, editable user control.',
      ],
      metricsNote: 'Cognitive Merchandise Financial Planning · Blue Yonder',
      metrics: [
        {
          value: '2024-2025',
          label: 'Timeline',
          context: 'Pilot conversational AI (GenAI) assistant in CMFP',
        },
        {
          value: '4',
          label: 'Designers',
          context: 'Collaborating with product, engineering, and domain experts',
        },
        {
          value: 'Patent',
          label: 'Polytope Analysis UI',
          context: 'Associated with a filed patent application',
        },
      ],
    },
    problem: {
      lead: 'Merchandise planners work with large datasets, multiple financial measures, and interconnected planning tools.',
      paragraphs: [
        'Since this was a new AI capability, we couldn’t assume that conversational interactions would solve users’ issues.',
        'I led the discovery phase by conducting user and stakeholder interviews and discussing with product and domain experts. We analyzed existing CMFP workflows, planning requirements, and user challenges with financial data. Understanding the specialized terminology and business rules in merchandise financial planning was essential.',
        'This knowledge helped us distinguish genuine user needs from opportunities that were only technically feasible with AI.',
      ],
      challenges: [
        {
          title: 'Finding the right functionality takes effort.',
          detail:
            'Users need to understand the application structure and know which features support a particular planning task.',
        },
        {
          title: 'Data exploration is complex.',
          detail:
            'Planners need to analyze performance across products, locations, time periods, and multiple financial measures.',
        },
        {
          title: 'Planning requires context.',
          detail:
            'Generating a financial plan or comparing pricing scenarios involves business assumptions, additional inputs, and an understanding of the results.',
        },
        {
          title: 'Accuracy and control are essential.',
          detail:
            'AI-generated information must be reviewable and editable. Users need to verify outputs, correct values, and understand how changes affect related data.',
        },
      ],
      diagnosticArtifactKey: 'ai-diagnostic',
      diagnosticCaption: "Analyze planner's workflow",
    },
    research: {
      methodology: 'User and stakeholder interviews with product and domain experts',
      sampleSummary:
        'Analyzed existing CMFP workflows, planning requirements, and financial data challenges.',
      personas: [],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'We aimed to connect the assistant to existing CMFP capabilities to support users’ planning activities while letting users review and validate outcomes.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'We translated user stories into key scenarios to show how planners can use natural language for everyday tasks.',
      beforeAfter: {
        context: 'CMFP Conversational AI Pilot',
        beforeLabel: 'Before',
        beforeSummary: 'Navigating multiple features and configuring complex datasets manually.',
        beforePoints: [],
        afterLabel: 'After',
        afterSummary: 'One conversational experience with editable outputs and real-time updates.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Established an initial conversational AI experience for CMFP.',
        'Balanced GenAI automation with editable, reviewable user control.',
        'Contributed to a broader project associated with a filed patent application for a User Interface Tool for Polytope Analysis.',
      ],
      learnings: [
        {
          title: 'Takeaway',
          reflection:
            'Great experiences come from shared understanding and collaboration. This project showed how combining user insight, domain knowledge, and cross-functional expertise can turn an emerging technology into a meaningful user experience.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Bringing conversational AI into enterprise planning.',
        paragraphs: [
          "I led the UX Design for a conversational AI (GenAI) assistant in Blue Yonder's Cognitive Merchandise Financial Planning (CMFP) application.",
          'This pilot project explores how natural language can help planners analyze financial data, generate plans, compare scenarios, and investigate exceptions within existing planning workflows.',
        ],
        image: {
          id: 'ai-fp-overview',
          videoSrc: '/assets/aistudio/walkthough1_2bf828bf.mp4',
          alt: 'Conversational AI assistant walkthrough in Blue Yonder Cognitive Merchandise Financial Planning',
          category: 'Overview',
          title: 'Bringing conversational AI into enterprise planning.',
        },
      },
      whyItMattered: {
        overline: 'Why it mattered',
        heading: 'Making complex planning tasks easier to navigate.',
        paragraphs: [
          'Merchandise planners work with large datasets, multiple financial measures, and interconnected planning tools. Completing everyday tasks often requires navigating different features, configuring data, and interpreting results.',
          'For new users, understanding where to start can be quite daunting.',
          'We saw an opportunity to use GenAI to simplify these workflows and make existing planning capabilities more accessible.',
        ],
        keyResultsHeading: '',
        keyResults: [],
        image: {
          id: 'ai-fp-workflow',
          src: '/assets/case-studies/ai-financial/02-workflow.png',
          alt: "Analyze planner's workflow diagram",
          caption: "Analyze planner's workflow",
          category: 'Why it mattered',
          title: "Analyze planner's workflow",
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'Identifying where planners need support.',
        paragraphs: [
          'Since this was a new AI capability, we couldn’t assume that conversational interactions would solve users’ issues.',
          'I led the discovery phase by conducting user and stakeholder interviews and discussing with product and domain experts. We analyzed existing CMFP workflows, planning requirements, and user challenges with financial data. Understanding the specialized terminology and business rules in merchandise financial planning was essential.',
          'This knowledge helped us distinguish genuine user needs from opportunities that were only technically feasible with AI.',
        ],
        images: [
          {
            id: 'ai-fp-discovery-1',
            src: '/assets/case-studies/ai-financial/03-discovery-1.png',
            alt: 'Discovery research synthesis for Cognitive Merchandise Financial Planning',
            category: 'Where we started',
            title: 'Discovery Synthesis 1',
          },
          {
            id: 'ai-fp-discovery-2',
            src: '/assets/case-studies/ai-financial/04-discovery-2.png',
            alt: 'User challenges and workflow insights for merchandise planners',
            category: 'Where we started',
            title: 'Discovery Synthesis 2',
          },
        ],
        challengesHeading: 'What we learned',
        challenges: [
          {
            title: 'Finding the right functionality takes effort.',
            detail:
              'Users need to understand the application structure and know which features support a particular planning task.',
          },
          {
            title: 'Data exploration is complex.',
            detail:
              'Planners need to analyze performance across products, locations, time periods, and multiple financial measures.',
          },
          {
            title: 'Planning requires context.',
            detail:
              'Generating a financial plan or comparing pricing scenarios involves business assumptions, additional inputs, and an understanding of the results.',
          },
          {
            title: 'Accuracy and control are essential.',
            detail:
              'AI-generated information must be reviewable and editable. Users need to verify outputs, correct values, and understand how changes affect related data.',
          },
        ],
        challengesFooter:
          'These insights shaped our direction: the assistant needed to support complete planning tasks, not just answer isolated questions.',
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'Defining where AI could make a meaningful difference.',
        paragraphs: [
          "By understanding users' challenges, I collaborated with product stakeholders, domain experts, and the design team to identify where AI could add value.",
          "We aimed to connect the assistant to existing CMFP capabilities to support users' planning activities.",
          'This led to a conversational experience that combines knowledge assistance, data analysis, plan generation, and exception handling. We balanced automation with user control, enabling AI to facilitate complex workflows while letting users review and validate outcomes.',
        ],
        image: {
          id: 'ai-fp-approach',
          src: '/assets/aistudio/showcase1_bc62d552.png',
          alt: 'Assistant interface showcasing suggested prompts inside Blue Yonder Merchandise Financial Planning',
          category: 'Our Approach',
          title: 'Defining where AI could make a meaningful difference.',
        },
        pillars: [],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'Bringing planning activities into one conversational experience.',
        introParagraphs: [
          'We translated user stories into key scenarios to show how planners can use natural language for everyday tasks. The assistant helps users understand MFP features, assess financial performance, create plans, compare pricing scenarios, and identify exceptions. Follow-up questions assist with information requests, and structured tables and dashboards enhance result reviews.',
        ],
        blocks: [
          {
            title: '',
            paragraphs: [],
            images: [
              {
                id: 'ai-fp-iteration',
                src: '/assets/case-studies/ai-financial/06-iteration.png',
                alt: 'One of many pages from months of iteration for the AI financial planning assistant',
                caption: 'One of many pages from months of iteration',
                category: 'The Design',
                title: 'One of many pages from months of iteration',
              },
            ],
          },
          {
            title: 'Keeping the user in control',
            paragraphs: [
              'Generated data remains editable. Planners can adjust values, add inputs, and save changes, while related financial data updates in real time.',
            ],
            images: [
              {
                id: 'ai-fp-design-control-video',
                videoSrc: '/assets/aistudio/walkthrough2_df66929c.mp4',
                alt: 'Demo showing editable AI-generated financial planning data updating in real time',
                category: 'The Design',
                title: 'Keeping the user in control',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: 'A first step towards AI-assisted enterprise planning.',
        paragraphs: [
          'The pilot established an initial conversational AI experience for CMFP, exploring how GenAI could support complex planning activities while keeping users in control.',
          'The project was also a collaborative effort. I had the pleasure of working with a talented team across design, product, engineering, and domain expertise. Together, we challenged ideas, shaped solutions, and synthesized our collective experience.',
          'It also contributed to a broader project associated with a filed patent application for a User Interface Tool for Polytope Analysis.',
        ],
        sharedFoundationTitle: '',
        sharedFoundationParagraph: '',
        enablementTitle: '',
        enablementPoints: [],
        whatILearnedTitle: 'Takeaway',
        whatILearnedParagraphs: [
          'Great experiences come from shared understanding and collaboration.',
          'This project showed how combining user insight, domain knowledge, and cross-functional expertise can turn an emerging technology into a meaningful user experience.',
        ],
        image: {
          id: 'ai-fp-outcomes-image',
          src: '/assets/aistudio/showcase2_923f1894.png',
          alt: 'AI-assisted financial planning table seeded with LY data and editable targets',
          category: 'Outcomes and Takeaway',
          title: 'AI-Assisted Financial Planning Showcase',
        },
      },
    },
  },

  {
    id: 'instacolr',
    slug: 'instacolr',
    number: '05',
    title: 'Accelerating Color Innovation Through Digital Experience',
    shortTitle: 'Accelerating Color Innovation Through Digital Experience',
    client: 'Clariant · BU Masterbatch',
    category: 'Digital Transformation · iPad App',
    year: '2019 - 2020',
    summary:
      'Redesigning the color requirement gathering and analyzing process—aiming to save 70% of lead time and enhance requirement collection quality.',
    heroImage: '/assets/case-studies/instacolr/01-hero.png',
    heroAlt: 'My Match tablet application and color sample preview',
    metadata: {
      role: 'UX Designer, User Research, Workshop Facilitator',
      timeline: '2019 - 2020',
      team: 'Sole Designer',
      platform: 'B2B application',
      responsibilities: 'UX Design, User Research, Workshop Facilitation',
    },
    overview: {
      paragraphs: [
        'My Match is one of the key projects in the Digital Transformation Strategy of Clariant BU Masterbatch.',
        'My Match is a tablet-focused app that involves a completely new approach to meeting customer expectations. The aim is to replace the traditional time-consuming product development process with a disruptive approach for color selection that saves 70% of lead time and enhances the quality of the customer requirement collection process.',
      ],
      objectives: [
        'Save time and reduce the duration of the color requirement gathering process.',
        'Increase the quality of initial samples sent to customers.',
        'Reduce repetitive work for lab technicians by increasing the accuracy of requirements.',
      ],
      metricsNote: 'Project goal and stakeholder workshop findings (APAC / Singapore testing).',
      metrics: [
        {
          value: '70%',
          label: 'Lead Time Goal',
          context: 'Target lead-time reduction replacing the traditional sampling cycle',
        },
        {
          value: '20,000+',
          label: 'Customers Served',
          context: 'Across a range of industries with tailored color requirements',
        },
        {
          value: '5 Days',
          label: 'Discovery Workshop',
          context: 'Design Sprint mini-sessions with stakeholders, sales, lab, customers & devs',
        },
      ],
    },
    problem: {
      lead:
        'The business served over 20,000 customers across multiple industries, yet struggled to move as fast as smaller local competitors during requirement gathering.',
      paragraphs: [
        'Traditionally, a salesperson visits a customer, collects information, and passes it to the labs. After that, the lab works on matching the customer’s color and other requirements.',
        'Frequently, the process had to be repeated when the result did not match what the customer wanted or when requirements changed—often taking several weeks to complete.',
      ],
      challenges: [
        {
          title: 'Slow turnaround',
          detail: 'The current requirement-to-sample cycle was too time consuming and often took weeks.',
        },
        {
          title: 'Mismatched first samples',
          detail: 'Initial lab samples frequently did not match customer color expectations.',
        },
        {
          title: 'Over-engineered questionnaires',
          detail: 'Complex forms frustrated customers and led to incomplete or inaccurate inputs.',
        },
      ],
      diagnosticArtifactKey: 'inv-diagnostic',
      diagnosticCaption: 'Some quotes being collected from workshop participants',
    },
    research: {
      methodology: '5-day Design Sprint workshop, qualitative interviews & user surveys',
      sampleSummary: 'Business stakeholders, sales representatives, lab technicians, key customers, and developers',
      personas: [
        {
          role: 'Dexter Hawk — Sale Manager',
          archetype: 'BU Masterbatch',
          primaryGoal: 'Save time rediscussing color requirements with customers and access existing customer info easily.',
          keyFriction: 'Unclear customer color ideas, long questionnaires, mismatched first samples, and Excel-only records.',
        },
        {
          role: 'Janette Wang — Lab Technician',
          archetype: 'BU Masterbatch',
          primaryGoal: 'Receive accurate inputs and formulation choices to produce matching samples faster.',
          keyFriction: 'Missing requirement details, frequent post-sample changes, and repeated sample runs.',
        },
      ],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'Using an iterative, lean design approach, we built a User Journey Map in Miro, iterated on an abstract sitemap with stakeholders, and moved from paper wireframes into low-fidelity interactive prototypes in MarvelApp.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'Using an agile iterative approach, we delivered work in small, consumable increments with frequent usability testing across Lo-fi stakeholder reviews, unmoderated dummy-group testing, and APAC beta testing.',
      beforeAfter: {
        context: 'Replacing paper questionnaires and multi-week back-and-forth with an iPad-first app',
        beforeLabel: 'Manual Process',
        beforeSummary: 'Long questionnaires and multi-week manual handoffs between sales and regional labs.',
        beforePoints: [],
        afterLabel: 'My Match iPad App',
        afterSummary: 'Guided capture, live color adjustment, and immediate formulation transfer to regional labs.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Lo-fi prototypes tested weekly with stakeholders on functionality, content, and interactivity.',
        'Unmoderated user testing with internal dummy groups executing hypothetical tasks.',
        'Beta testing with Regional Sale Managers in APAC to collect requirements from frequent customers.',
      ],
      learnings: [
        {
          title: '1. Simplicity is the key',
          reflection:
            'As designers, we are often attracted to trendy designs. For a product to be valuable, we must always remember the "why"—functionality and usability come first and foremost.',
        },
        {
          title: '2. Journey Maps are my new best friend',
          reflection:
            'Especially for complex processes, journey mapping puts the whole process on paper, uncovers problematic and promising points, and gives all stakeholders a shared basis for cooperation.',
        },
        {
          title: '3. Test early, test often',
          reflection:
            'Involving testing from early stages—regardless of prototype fidelity—saves rework and catches defects much faster.',
        },
        {
          title: '4. Prioritization',
          reflection:
            'Creating a strategic MVP plan helps keep out-of-scope requests from derailing delivery and ensures a quality product ships on time.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Redesigning the color requirement gathering and analyzing process',
        paragraphs: [
          'My Match is one of the key projects in the Digital Transformation Strategy of Clariant BU Masterbatch.',
          'My Match is a tablet-focused app that involves a completely new approach to meeting customers’ expectations. The aim is to replace the traditional time-consuming product development process with a disruptive approach for color selection that saves 70% of the lead time and enhances the quality of customers’ requirements collection process.',
          'Under a Non-Disclosure Agreement: some of the details in this case study may be vague to protect the client’s intellectual property. User testing was conducted in Singapore (APAC).',
        ],
      },
      whyItMattered: {
        overline: 'Why It Mattered',
        heading: 'Understanding the Problem & Goals',
        paragraphs: [
          'The business is currently serving over 20,000 customers across a range of industries, with products tailored to each customer’s specific requirements. However, they traditionally struggled to be as fast as many small local competitors—especially in the requirement gathering process.',
          'Traditionally, a salesperson goes to a customer, talks to them, collects information, and passes it to the labs. After this, the lab starts working on matching the customer’s color and other requirements. Frequently the process has to be repeated when the result is not entirely what the customer wanted or requirements change—often taking a few weeks to complete.',
        ],
        keyResultsHeading: 'Main Frustrations & Goals',
        keyResults: [
          'Frustration: The current process is too time consuming.',
          'Frustration: The first samples often don’t match customer expectations.',
          'Frustration: Questionnaires are too complex and over-engineered, causing customer frustration.',
          'Goal: Save time and reduce the duration of the process (target: 70% lead-time reduction).',
          'Goal: Increase the quality of samples and reduce rework for lab technicians through accurate requirements.',
        ],
        image: {
          id: 'instacolr-workshop-quotes',
          src: '/assets/case-studies/instacolr/02-workshop-quotes.png',
          alt: 'Sticky note quotes collected from My Match workshop participants showing frustrations and goals',
          caption: 'Some quotes being collected from workshop participants',
          category: 'User Research',
          title: 'Workshop Participant Quotes',
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'User Research, Personas & Problem Statement',
        paragraphs: [
          'Taking learnings from the Design Sprint methodology, I ran a series of mini-sessions over a five-day workshop with business stakeholders, sales representatives, lab technicians, key customers, and developers. My research encompassed understanding and mapping the current experience, roles and responsibilities at each level, complexity of information requirements, and identifying users’ pain points, goals, and risks.',
          'Through direct user interviews and user surveys, I synthesized two personas—Dexter Hawk (Sale Manager) and Janette Wang (Laboratory Technician)—to represent the common user needs, goals, tasks, and pain points.',
          'With these personas in mind, we crafted the problem statement: Sales Representatives need an application that helps collect necessary information and ideally provides visual comparison of possible colors and quotes. Regional Lab Technicians require the underlying formulation and customer color choice to produce a matching sample for production. Time saving is the key as time is money.',
        ],
        image: {
          id: 'instacolr-persona-dexter',
          src: '/assets/case-studies/instacolr/03-persona-dexter.png',
          alt: 'Persona card for Dexter Hawk, 35 yrs, Sale Manager at BU Masterbatch',
          caption: 'Persona 1 — Dexter Hawk, Sale Manager (BU Masterbatch)',
          category: 'Personas',
          title: 'Persona: Dexter Hawk (Sale Manager)',
        },
        challengesHeading: 'Key Research Pillars',
        challenges: [
          {
            title: 'Current experience mapping',
            detail: 'Understood and mapped the end-to-end experience and touchpoints across teams.',
          },
          {
            title: 'Roles & complexity',
            detail: 'Clarified responsibilities at each level and the complexity of color/material requirements.',
          },
          {
            title: 'Pain points & goals',
            detail: 'Uncovered user pain points, goals, and risks through direct interviews and surveys.',
          },
        ],
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'User Journey Mapping & Information Architecture',
        image: {
          id: 'instacolr-journey-map',
          src: '/assets/case-studies/instacolr/05-journey-map.jpg',
          alt: 'Users Journey Map created in Miro showing stages, gain points, and pain points',
          caption: 'Users Journey Map (created in Miro)',
          category: 'Exploration',
          title: 'Users Journey Map',
        },
        pillars: [
          {
            title: 'User Journey Mapping',
            detail:
              'Created in Miro to understand every step of the process and user experience across touchpoints—highlighting gain points and pain points so the team knew where to focus.',
          },
          {
            title: 'Information Architecture (Sitemap)',
            detail:
              'Iterated with stakeholders to build a strong journey foundation before thinking about layout. Due to intellectual property restrictions, the sitemap is represented in an abstract way.',
          },
          {
            title: 'Wireframing & Low-Fidelity Prototype',
            detail:
              'Started with paper wireframes to explore potential solutions quickly, then moved to digital low-fidelity prototypes in MarvelApp so adjustments could be tested before costly implementation.',
          },
        ],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'Personas, IA, Wireframes & The MVP',
        blocks: [
          {
            title: 'Laboratory Technician Persona & Abstract Sitemap',
            paragraphs: [
              'Together with the stakeholders, we spent a good proportion of time iterating over the Sitemap of My Match to support developers and act as a springboard to produce the final wireframes. Due to IP restrictions, the sitemap information is represented abstractly.',
            ],
            images: [
              {
                id: 'instacolr-persona-janette',
                src: '/assets/case-studies/instacolr/04-persona-janette.png',
                alt: 'Persona card for Janette Wang, 32 yrs, Laboratory Technician at BU Masterbatch',
                caption: 'Persona 2 — Janette Wang, Laboratory Technician (BU Masterbatch)',
                category: 'Personas',
                title: 'Persona: Janette Wang (Lab Technician)',
              },
              {
                id: 'instacolr-sitemap',
                src: '/assets/case-studies/instacolr/06-sitemap.png',
                alt: 'Abstracted information architecture sitemap for My Match',
                caption: 'Information Architecture — Abstract Sitemap',
                category: 'Information Architecture',
                title: 'My Match Abstract Sitemap',
              },
            ],
          },
          {
            title: 'Wireframing & Low-Fidelity Prototype',
            paragraphs: [
              'Based on the research and exploration, I created paper wireframes to quickly explore potential solutions. After positive feedback from participants, I proceeded to create a digital low-fidelity prototype with MarvelApp.',
            ],
            images: [
              {
                id: 'instacolr-wireframes-1',
                src: '/assets/case-studies/instacolr/07-wireframes-1.png',
                alt: 'My Match low-fidelity wireframe flows overview part 1',
                caption: 'Low-Fidelity Wireframes — Flow Exploration (Part 1)',
                category: 'Wireframing',
                title: 'Wireframes Overview (Part 1)',
              },
              {
                id: 'instacolr-wireframes-2',
                src: '/assets/case-studies/instacolr/08-wireframes-2.png',
                alt: 'My Match low-fidelity wireframe flows overview part 2',
                caption: 'Low-Fidelity Wireframes — Flow Exploration (Part 2)',
                category: 'Wireframing',
                title: 'Wireframes Overview (Part 2)',
              },
            ],
          },
          {
            title: 'The MVP — iPad Application',
            paragraphs: [
              'We used an agile iterative approach to deliver value faster in small, consumable increments with frequent usability testing. With the help of our product owner, we prioritized user stories with detailed tasks for each sprint.',
              'My Match is an iPad app that makes it easier and saves time for Sales Representatives to collect customer color requirements—capturing color, making adjustments, and generating possible solutions for faster decision making.',
            ],
            images: [
              {
                id: 'instacolr-mvp-camera',
                src: '/assets/case-studies/instacolr/09-mvp-camera.png',
                alt: 'My Match iPad screen showing Capture with camera and Target Colour L*a*b* values',
                caption: 'Capture with camera — Target Colour selection with L*a*b* values',
                category: 'The MVP',
                title: 'Capture with Camera (MVP)',
              },
              {
                id: 'instacolr-mvp-customer-info',
                src: '/assets/case-studies/instacolr/10-mvp-customer-info.gif',
                alt: 'Customer Information screen in My Match',
                caption:
                  'Customer Information — Enter new customer information or select existing customer from the database effortlessly.',
                category: 'The MVP',
                title: 'Customer Information',
              },
              {
                id: 'instacolr-mvp-requirements',
                src: '/assets/case-studies/instacolr/11-mvp-requirements.gif',
                alt: 'Step by step Requirements Gathering screen in My Match',
                caption:
                  'Step by step Requirements Gathering — Guided step-by-step approach organizing questions in an easy-to-collect, relevant manner.',
                category: 'The MVP',
                title: 'Step by step Requirements Gathering',
              },
              {
                id: 'instacolr-mvp-adjust-color',
                src: '/assets/case-studies/instacolr/12-mvp-adjust-color.gif',
                alt: 'Adjust target color on the spot screen in My Match',
                caption:
                  'Adjust target color on the spot — Different options to measure color input and modify the measured color to suit customer needs.',
                category: 'The MVP',
                title: 'Adjust target color on the spot',
              },
              {
                id: 'instacolr-mvp-solutions',
                src: '/assets/case-studies/instacolr/13-mvp-solutions.gif',
                alt: 'Solutions tailor to the need screen in My Match',
                caption:
                  'Solutions tailor to the need — Suggested solutions transferred immediately to a regional lab to produce and send back samples.',
                category: 'The MVP',
                title: 'Solutions tailor to the need',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: 'Usability Testing & Project Learning',
        sharedFoundationTitle: 'Usability Testing',
        sharedFoundationParagraph:
          'I tested the product at various stages of the project—moving from weekly stakeholder reviews of lo-fi prototypes to unmoderated user testing and regional APAC beta testing before release.',
        enablementTitle: 'Testing Stages',
        enablementPoints: [
          'Lo-fi prototypes were tested with stakeholders weekly to get feedback on functionality, content, and interactivity.',
          'Unmoderated user testing: dummy groups used My Match to carry out hypothetical tasks so we could understand problems and improve usability.',
          'Beta testing: tested with Regional Sale Managers in APAC (Asia Pacific Region) to collect information from frequent customers prior to release.',
        ],
        whatILearnedTitle: 'Project Learning',
        whatILearnedParagraphs: [
          '1. Simplicity is the key — As a designer, we are often attracted by creating attractive, trendy, and out-of-the-box designs. But for a product to be valuable, we must always remember the “why.” Functionality and usability come first and foremost.',
          '2. Journey Maps are my new best friend — Especially with complex processes, journey mapping puts a comprehensive process on paper to uncover problematic and promising points and provide a basis for good cooperation among all stakeholders.',
          '3. Test early, test often — Involving testing from the early stages—regardless of prototype form (paper, lo-fi, or hi-fi)—saves ample time and rework and catches defects faster.',
          '4. Prioritization — Creating a strategic MVP plan helps handle out-of-scope requests that could derail the project and delivers a quality product on time.',
        ],
      },
    },
  },

  {
    id: 'oms-digital-formulator',
    slug: 'oms-digital-formulator',
    number: '06',
    title: 'From Spreadsheets to Seamless Formulation',
    shortTitle: 'From Spreadsheets to Seamless Formulation',
    client: 'Clariant · BU OMS',
    category: 'Enterprise UX · Research & Prototyping',
    year: '2019',
    summary:
      'Easier access to regulatory documentation and starting point for formulator generation.',
    heroImage: '/assets/case-studies/oms/01-hero.jpg',
    heroAlt: 'OMS Digital Formulator mobile and lab formulation platform overview',
    metadata: {
      role: 'UX Designer, User Research, Workshop Facilitator',
      timeline: '2019',
      team: 'Sole Designer',
      platform: 'B2B application',
      responsibilities: 'UX Design, User Research, Workshop Facilitation',
    },
    overview: {
      paragraphs: [
        'OMS Digital Formulator is the digital platform that saves time in the requirement gathering process and enhances the result of formulator generation for laboratories.',
        'On the one hand, it saves the sales representatives from collecting all the information from the customers via multiple Excel questionnaires, analyzing, and uploading them manually to the database. On the other hand, it removes the pain of scrolling through hundreds of notes and datasheets and helps to adjust ingredients directly in the laboratory with an innovative, seamless user interface.',
      ],
      objectives: [
        'Provide an MVP for Sales Representatives to collect customer requirements effectively, including offline in the field.',
        'Provide a strong starting point for formulation to Lab Technicians.',
      ],
      metricsNote: 'Qualitative discovery and remote user testing insights.',
      metrics: [
        {
          value: '2',
          label: 'Primary User Groups',
          context: 'Field Sales Representatives and Lab Technicians',
        },
        {
          value: '3 Days',
          label: 'Remote User Testing',
          context: 'Internal user validation before MVP prototype delivery',
        },
        {
          value: 'MVP',
          label: 'Interactive Prototype',
          context: 'Mid-fidelity prototype built in Sketch and MarvelApp',
        },
      ],
    },
    problem: {
      lead:
        'For decades, Business Unit Oil Mining Service (BU OMS) relied on Excel questionnaires and paper lab notebooks to collect requirements and formulate products.',
      paragraphs: [
        'Following the success of InstaColr—which set the stone for digitalization in information collection in Clariant BU Masterbatches—BU OMS requested support to enhance their current requirement collection process.',
        'Their Sales Representative team faced the same difficulties and frustrations as BU Masterbatches. After the first introduction call with key stakeholders (BU Global Head, Sales Managers, Lab Managers), it became clear that the issues carried across not only the Sales team but also Lab Technicians.',
      ],
      challenges: [
        {
          title: 'Excel & PDF sprawl',
          detail:
            'Many emails, phone calls, and visits were required to collect information, and version tracking across PDFs and spreadsheets was nearly impossible.',
        },
        {
          title: 'No offline field access',
          detail:
            'No internet connection in the field made it difficult for sales representatives to track and upload customer information.',
        },
        {
          title: 'Manual lab handoffs',
          detail:
            'Lab technicians spent significant effort transcribing documents and searching handwritten notebooks for past formulations.',
        },
      ],
      diagnosticArtifactKey: 'dp-diagnostic',
      diagnosticCaption: 'Example of Customer Questionnaire',
    },
    research: {
      methodology: 'Stakeholder mapping & 1-1 qualitative interviews',
      sampleSummary: 'Field Sales Representatives and Lab Technicians across Texas',
      personas: [
        {
          role: 'Sales Representatives',
          archetype: 'Field Requirement Collector',
          primaryGoal: 'Shorten sales cycles, search and record data offline, generate high-quality leads.',
          keyFriction:
            'Long Excel questionnaires, fragmented PDF/email revisions, and no internet connection in the field.',
        },
        {
          role: 'Lab Technicians',
          archetype: 'Formulation Specialist',
          primaryGoal: 'Speed up data collection and processing, search past formulations, generate satisfactory samples.',
          keyFriction:
            'Time spent transcribing PDF/Excel docs, repeated formulation attempts, and handwritten notebook records.',
        },
      ],
      insights: [
        {
          index: '01',
          title: 'Process & Stakeholders Map',
          finding:
            'I illustrated the Process & Stakeholders Map based on information from the BU Global Head and Regional Heads to understand collaboration from start to finish.',
          implication: 'Exposed shared bottlenecks between Sales Representatives and Lab Technicians.',
        },
        {
          index: '02',
          title: 'Sales Representatives',
          finding:
            'Long, complicated questionnaires frustrated customers while offline field conditions blocked uploads and document tracking.',
          implication: 'Prioritized offline-capable mobile data collection with structured intake steps.',
        },
        {
          index: '03',
          title: 'Lab Technicians',
          finding:
            'Handwritten notebooks prevented searching historical formulas and caused costly trial-and-error cycles.',
          implication: 'Designed a tablet-based Virtual Assistant suggesting starting formulations.',
        },
      ],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'Using the insights gathered from research, I created user flows and low-fidelity mockups for both target users using Balsamiq.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'After 3 full days of remote user testing, we debriefed on findings and whiteboarded what worked to narrow down our next iterations before finalizing the mid-fidelity prototype in Sketch and MarvelApp.',
      beforeAfter: {
        context: 'Shifting from spreadsheets and notebooks to an offline-ready digital workflow',
        beforeLabel: 'Excel & Paper',
        beforeSummary:
          'Sales relied on manual Excel questionnaires across fragmented emails and field visits, while lab technicians transcribed documents and flipped through handwritten notebooks.',
        beforePoints: [],
        afterLabel: 'Digital Formulator MVP',
        afterSummary:
          'A mid-fidelity mobile intake flow and tablet virtual assistant prototype validated through 3 days of remote user testing.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Delivered a mid-fidelity interactive prototype in Sketch and MarvelApp after 3 full days of remote user testing.',
        'Further steps were put on hold due to the BU Investment Prioritization Pipeline.',
        'Due to the non-disclosure agreement, only the design for the mobile application could be published, with customer information modified for security.',
      ],
      learnings: [
        {
          title: 'Research builds empathy across unfamiliar domains',
          reflection:
            'As I was totally new to the Oil Mining Industry, it was not easy at the beginning to picture the dynamic interrelation between stakeholders. Research helped me connect all the dots and keep every decision user-based while respecting business restrictions.',
        },
        {
          title: 'What I would do differently',
          reflection:
            'If I had to do it again, I would facilitate a card sorting activity to better categorize features and gain deeper insight into the formulation generating process, and expand the prototype to test additional edge-cases.',
        },
      ],
      nextOpportunities: [
        'Facilitate card sorting to better categorize formulation features.',
        'Expand prototype coverage for additional edge-cases and information prioritization.',
      ],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Digitalizing requirement gathering and formulation starting points',
        paragraphs: [
          'OMS Digital Formulator is the digital platform that saves time in the requirement gathering process and enhances the result of formulator generation for laboratories.',
          'On the one hand, it saves the sales representatives from collecting all the information from the customers via multiple Excel questionnaires, analyzing, and uploading them manually to the database. On the other hand, it removes the pain of scrolling through hundreds of notes and datasheets and helps to adjust ingredients directly in the laboratory with an innovative, seamless user interface.',
        ],
      },
      whyItMattered: {
        overline: 'Why It Mattered',
        heading: 'The Challenge & Background',
        paragraphs: [
          'For decades, the Business Unit Oil Mining Service (BU OMS) relied on Excel questionnaire forms to keep track of customer information, requirements, and necessary product information—then transferred it down to the laboratory, where the process mainly relied on traditional handwritten formulas, guideline handbooks, and piles of paper documents to assist with formulation.',
          'But with digital technology at our disposal, we can do better.',
          'Following the success of InstaColr—which set the stone for digitalization in information collection in Clariant BU Masterbatches—BU OMS requested my support to enhance their current requirement collection process. After the first introduction call with key stakeholders (BU Global Head, Sales Managers, Lab Managers), it became clear that the issues carried not only within the Sales team but also with the Lab Technicians. We agreed on the need for more comprehensive research to create a product that brings real value.',
        ],
        keyResultsHeading: 'Project Scope & MVP Goal',
        keyResults: [
          'Provide a Minimal Viable Product (MVP) for Sales Representatives to collect customer requirements effectively.',
          'Provide a strong starting point for formulation to Lab Technicians.',
          'My role: UX Designer, User Research, Workshop Facilitator.',
        ],
        image: {
          id: 'oms-questionnaire',
          src: '/assets/case-studies/oms/02-questionnaire.jpg',
          alt: 'Example of Customer Questionnaire used by Clariant BU OMS',
          caption: 'Example of Customer Questionnaire',
          category: 'The Challenge',
          title: 'Example of Customer Questionnaire',
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'Understanding the Current Process',
        paragraphs: [
          'I illustrated the Process & Stakeholders Map based on the information collected from the BU Global Head and Regional Heads. The aim was to understand the wide spectrum of collaboration between different stakeholders and the dynamic steps of the process from beginning to end.',
          'During the initial discovery phase, we set up 1-1 interview sessions with Field Sales Representatives and Lab Technicians in different locations around Texas. The goal was to understand their current approach and their underlying needs and frustrations with requirement gathering and data analysis.',
        ],
        image: {
          id: 'oms-end-to-end-process',
          src: '/assets/case-studies/oms/03-process-map.jpg',
          alt: 'Current OMS End-to-end process and stakeholders map',
          caption: 'Current OMS End-to-end process',
          category: 'The Research',
          title: 'Current OMS End-to-end process',
        },
        challengesHeading: 'Qualitative Interview Insights',
        challenges: [
          {
            title: '1. Sales Representatives — Main Frustrations',
            detail:
              'Many e-mails, telephone calls, and visits are needed to collect all necessary product information. Data on PDFs and Excel sheets makes it impossible to track changes and manage who has the most recent valid document. Customers complain questionnaires are too long and complicated. No internet connection in the field makes it difficult to track and upload information.',
          },
          {
            title: '1. Sales Representatives — Main Goals',
            detail:
              'Shorten the sales cycles, gain the ability to search and record data offline, and generate high-quality leads.',
          },
          {
            title: '2. Lab Technicians — Main Frustrations',
            detail:
              'A lot of time and effort go into transcribing and processing data from PDF and Excel documents. The formulation is often unsatisfactory and needs to be created multiple times. Current formulations are recorded in handwritten notebooks, making it difficult to search for existing formulas.',
          },
          {
            title: '2. Lab Technicians — Main Goals',
            detail:
              'Speed up data collection and processing, search for potential formulations recorded in the past, and generate satisfactory samples.',
          },
        ],
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'The Early Concept & User Testing',
        image: {
          id: 'oms-lofi-mobile',
          src: '/assets/case-studies/oms/04-lofi-mobile.png',
          alt: 'Low-fidelity mobile application mockup for offline data collection built in Balsamiq',
          caption:
            'Mobile Application with the ability for Offline Data Collection — low-fidelity mockup created in Balsamiq',
          category: 'The Early Concept',
          title: 'Mobile Application (Low-fidelity Mockup)',
        },
        pillars: [
          {
            title: 'Mobile Application — Offline Data Collection',
            detail:
              'Using the insights gathered from research, I began creating user flows and low-fidelity mockups for both target users using Balsamiq to support Sales Representatives in collecting customer requirements effectively—even offline.',
          },
          {
            title: 'Virtual Assistant — Tablet Application',
            detail:
              'A tablet-based application that aims to eliminate time- and cost-consuming trial-and-error work by suggesting the most suitable formulations.',
          },
          {
            title: 'User Testing',
            detail:
              'After having a go-ahead from stakeholders on the mockups, with two clear designs in mind, we conducted remote user testing with a range of internal users. Once we had confidence in the design, we began working on the MVP deliverables.',
          },
        ],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'The MVP Prototype',
        blocks: [
          {
            title: 'Low-fidelity Tablet Concept',
            paragraphs: [
              'Virtual Assistant (Tablet-based application) that aims to eliminate time- and cost-consuming trial-and-error work by suggesting the most suitable formulations.',
            ],
            images: [
              {
                id: 'oms-lofi-tablet',
                src: '/assets/case-studies/oms/05-lofi-tablet.png',
                alt: 'Low-fidelity tablet mockup for Virtual Assistant formulation suggestions',
                caption: 'Virtual Assistant (Tablet-based application) — Low-fidelity Mockup',
                category: 'The Early Concept',
                title: 'Virtual Assistant (Tablet Mockup)',
              },
            ],
          },
          {
            title: 'Mid-Fidelity Mobile Application',
            paragraphs: [
              'After 3 full days of remote user testing, we debriefed on our findings and whiteboarded what was working in order to narrow down what we needed to iterate on next before finalizing the designs.',
              'The deliverable was a Mid-Fidelity Prototype with more detailed information and enhanced interactions based on the feedback received. I used Sketch to work on the Mid-Fidelity Design, then uploaded to MarvelApp to complete the Interactive Prototype.',
              'Further steps were put on hold due to the BU Investment Prioritization Pipeline.',
              'Due to the non-disclosure agreement, only the design for the mobile application could be published, and the information in the design was modified to maintain the security of customer information.',
            ],
            images: [
              {
                id: 'oms-mvp-row1',
                src: '/assets/case-studies/oms/06-mvp-row1.jpg',
                alt: 'OMS Digital Formulator mobile screens showing sign in, role selection, and customer general information',
                caption: 'Mobile App Screens — Sign In, Role Selection & Customer Information',
                category: 'The MVP',
                title: 'Mobile App Screens (Part 1)',
              },
              {
                id: 'oms-mvp-row2',
                src: '/assets/case-studies/oms/07-mvp-row2.jpg',
                alt: 'OMS Digital Formulator mobile screens showing field info and business/technical specification input',
                caption: 'Mobile App Screens — Field Info & Technical Specifications',
                category: 'The MVP',
                title: 'Mobile App Screens (Part 2)',
              },
              {
                id: 'oms-mvp-general-info',
                src: '/assets/case-studies/oms/08-mvp-general-info.gif',
                alt: 'Animated mobile walkthrough of Customer General Information flow',
                caption: 'Customer General Information',
                category: 'The MVP',
                title: 'Customer General Information',
                compactPortrait: true,
              },
              {
                id: 'oms-mvp-tech-specs',
                src: '/assets/case-studies/oms/09-mvp-tech-specs.gif',
                alt: 'Animated mobile walkthrough of Business and Technical Specification Input flow',
                caption: 'Business & Technical Specification Input',
                category: 'The MVP',
                title: 'Business & Technical Specification Input',
                compactPortrait: true,
              },
              {
                id: 'oms-mvp-formulation',
                src: '/assets/case-studies/oms/10-mvp-formulation.gif',
                alt: 'Animated mobile walkthrough showing Suggested Formulation based on Customer needs',
                caption: 'Suggested Formulation based on Customer needs',
                category: 'The MVP',
                title: 'Suggested Formulation based on Customer needs',
                compactPortrait: true,
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: 'Project Status & Personal Reflection',
        sharedFoundationTitle: 'Project Status',
        sharedFoundationParagraph:
          'After delivering the interactive mid-fidelity prototype validated through 3 full days of remote user testing, further steps were put on hold due to the BU Investment Prioritization Pipeline.',
        enablementTitle: 'What I Delivered',
        enablementPoints: [
          'End-to-end Process & Stakeholders Map synthesized from BU Global Head and Regional Heads.',
          '1-1 qualitative interview synthesis categorized for Sales Representatives and Lab Technicians.',
          'Low-fidelity Balsamiq mockups for both the Offline Mobile App and Tablet Virtual Assistant.',
          'Mid-fidelity interactive prototype created in Sketch and MarvelApp following 3 days of remote user testing.',
        ],
        whatILearnedTitle: 'Personal Reflection',
        whatILearnedParagraphs: [
          'As I was totally new to the Oil Mining Industry, it was not easy at the beginning to picture the dynamic interrelation between different stakeholders and how their processes affect each other. This was a fantastic project that showed me once again the importance of research in order to empathize with users, their problems, and their expectations. It is important to connect all the dots for the user to help them achieve the bigger goals. I am glad that all of the decisions were user-based. I was always testing my assumptions and kept business restrictions in mind at every step of the way.',
          'If I had to do it again, I would love to facilitate a card sorting activity to better categorize features and generate deeper insight into the Formulation Generating Process. Additionally, I would like to expand the prototype more to test additional edge-cases. This would allow me to prioritize the information better.',
          'Overall, it was a great project with a big learning curve about the Oil Mining industry and the differences in working culture between Europe, Asia, and the US.',
        ],
      },
    },
  },

  {
    id: 'contentbird',
    slug: 'contentbird',
    number: '07',
    title: 'Transforming Content Marketing into a Connected Experience',
    shortTitle: 'Transforming Content Marketing into a Connected Experience',
    client: 'Contentbird',
    category: 'Enterprise SaaS · Digital Marketing',
    year: '2018',
    summary:
      'Content marketing software for more organic visitors and better teamwork—bringing strategy, creation, outreach, analytics, and scheduling together in one platform.',
    heroImage: '/assets/case-studies/contentbird/01-hero-screens.jpg',
    heroAlt:
      'Contentbird SaaS Platform showcasing analytics dashboards, content workflow, and publishing calendar',
    metadata: {
      role: 'UI/UX Designer · User Researcher',
      timeline: '2018',
      team: 'Sole Designer',
      platform: 'Enterprise SaaS · Digital Marketing',
      responsibilities: 'User Research, Information Architecture, UX & UI Design',
    },
    overview: {
      paragraphs: [
        'Contentbird is the SaaS content marketing software that improves the performance of digital content in 5 effective steps on one platform—for frictionless collaboration in teams, more traffic, and higher online visibility in content marketing.',
      ],
      objectives: [
        'Bring strategy, processes, data, and method-based workflows together in one platform.',
        'Increase organic online visibility (SEO), conversion rates, and customer experiences through digital content.',
        'Streamline collaboration across content creation, outreach, task assignment, and publishing.',
      ],
      metricsNote: 'Platform capabilities featured in the 2018 Contentbird SaaS redesign.',
      metrics: [
        {
          value: '5 Steps',
          label: 'Unified Workflow',
          context: 'End-to-end content marketing lifecycle inside a single SaaS platform',
        },
        {
          value: '2 Levels',
          label: 'In-Depth Analytics',
          context: 'Content-level and project-level performance tracking across channels',
        },
        {
          value: '1 Designer',
          label: 'Design Ownership',
          context: 'Sole UI/UX designer and user researcher across core product modules',
        },
      ],
    },
    problem: {
      lead: 'Content marketing teams needed one cohesive workspace connecting strategy, production, outreach, and measurable SEO impact.',
      paragraphs: [
        'Without a unified platform, marketing teams struggled to connect what they published to organic visibility, conversion rates, and channel ROI—while juggling separate tools for keyword research, editorial writing, email outreach, and social scheduling.',
        'Contentbird brought every component together into a structured, data-driven SaaS workflow designed for both collaborative teams and individual focus.',
      ],
      challenges: [
        {
          title: 'Disconnected marketing workflows',
          detail:
            'Teams needed to move smoothly from strategy and briefing into writing, outreach, and publishing without switching tools.',
        },
        {
          title: 'Proving content ROI',
          detail:
            'Visual facts and figures were needed to show the added value of content marketing compared to other marketing channels.',
        },
        {
          title: 'Content relevance & teamwork',
          detail:
            'Writers and managers needed smart keyword suggestions, WDF*IDF analysis, and clear scheduling to improve quality and quantity together.',
        },
      ],
      diagnosticArtifactKey: 'ds-diagnostic',
      diagnosticCaption: 'Overview of the unified Contentbird SaaS platform ecosystem.',
    },
    research: {
      methodology: 'User research & end-to-end content marketing workflow design',
      sampleSummary: 'Sole UI/UX designer and user researcher across the Contentbird platform (2018).',
      personas: [],
      insights: [],
      journeyStages: [],
    },
    ideation: {
      narrative:
        'I structured the platform around five connected stages—strategy, analysis, creation, outreach, and calendar planning—so teams can move seamlessly from insight to execution.',
      directions: [],
      wireframes: [],
    },
    designs: {
      narrative:
        'Each module pairs clear visual hierarchy with actionable data, from content- and project-level analytics to WDF*IDF keyword guidance, 4-step outreach sequences, and drag-and-drop scheduling.',
      beforeAfter: {
        context: 'Unifying content marketing operations in one SaaS platform',
        beforeLabel: 'Fragmented Tools',
        beforeSummary:
          'Separate spreadsheets, editors, email tools, and static calendars disconnected content production from SEO performance.',
        beforePoints: [],
        afterLabel: 'Contentbird Platform',
        afterSummary:
          'A single method-based SaaS platform combining analytics, smart creation, outreach, scheduling, and personalized dashboards.',
        afterPoints: [],
      },
      highlights: [],
      systemNotes: [],
    },
    lessons: {
      outcomes: [
        'Delivered unified Content-level and Project-level analytics views connecting SEO performance to broader marketing channels.',
        'Designed the Content Creation editor with smart keyword suggestions and WDF*IDF performance analysis details.',
        'Created end-to-end Outreach email sequence workflows and drag-and-drop Monthly and Quarterly Calendar views.',
        'Enabled dashboard personalization so users can tailor information depending on their needs and focus.',
      ],
      learnings: [
        {
          title: 'Unifying complex workflows around clear data',
          reflection:
            'Working as the sole designer across analytics, editorial tooling, outreach, and scheduling reinforced how consistent navigation, reusable patterns, and scannable data visualizations keep a broad enterprise SaaS platform approachable.',
        },
      ],
      nextOpportunities: [],
    },
    framerStory: {
      overview: {
        overline: 'Overview',
        heading: 'Content marketing software for more organic visitors and better teamwork',
        paragraphs: [
          'Contentbird is the SaaS content marketing software that improves the performance of digital content in 5 effective steps on one platform—for frictionless collaboration in teams, more traffic, and higher online visibility in content marketing.',
        ],
      },
      whyItMattered: {
        overline: 'Why It Mattered',
        heading: 'Connecting strategy, processes, data, and execution on one platform',
        paragraphs: [
          'Contentbird provides a strategy-, process-, data-, and method-based platform to bring together all the relevant components needed to increase organic online visibility (SEO), conversion rates, and customer experiences through digital content.',
        ],
        keyResultsHeading: 'Platform Pillars',
        keyResults: [
          'In-depth Content Analysis comparing content performance against other marketing channels.',
          'Content Creation Intelligence powered by algorithms, methods, and smart keyword suggestions.',
          'End-to-end Outreach workflow for managing leads, email sequences, and social presence.',
          'Intuitive Calendar for public posting schedules, task assignment, and events.',
          'Personalized dashboards tailored to each user’s needs and focus.',
        ],
        image: {
          id: 'cb-platform-overview',
          src: '/assets/case-studies/contentbird/02-platform-overview.jpg',
          alt: 'Collage of Contentbird SaaS screens including editor, calendar, analytics, and outreach modules',
          caption:
            'Contentbird brings together strategy, processes, data, and method-based workflows in one platform.',
          category: 'Platform Overview',
          title: 'Contentbird Platform Overview',
        },
      },
      whereWeStarted: {
        overline: 'Where we started',
        heading: 'Content Analysis: Facts & figures behind every campaign',
        paragraphs: [
          'Content Analysis functions help teams analyze exactly what content marketing campaigns are doing with visual facts and figures—making it clear what added value content marketing delivers for the business and how it compares to other marketing channels.',
          'Both content-level and project-level analytics dashboards give teams visibility across brand reach, audience engagement, traffic sources, device breakdowns, and geographic performance.',
        ],
        image: {
          id: 'cb-content-level-analysis',
          src: '/assets/case-studies/contentbird/03-content-level-analysis.jpg',
          alt: 'Contentbird Content level analysis dashboard showing social traffic, referrals, visitors correlation, devices, and engagement',
          caption: 'Content level analysis',
          category: 'Content Analysis',
          title: 'Content level analysis',
        },
        challengesHeading: 'Core Analytics Views',
        challenges: [
          {
            title: 'Content-level analysis',
            detail:
              'Track individual articles with social referrals, visitor-to-pageview correlation, device clicks, geographic distribution, average time on page, and exit rates.',
          },
          {
            title: 'Project-level analysis',
            detail:
              'Zoom out across entire campaigns with Brand Reach, Audience Engagement, Ranking, Traffic Value & Costs, and Production tabs.',
          },
          {
            title: 'Channel comparison',
            detail:
              'Measure organic search, direct, display, email, paid search, referral, and social side by side to demonstrate content marketing ROI.',
          },
        ],
      },
      ourApproach: {
        overline: 'Our Approach',
        heading: 'Project-level visibility & Content Creation Intelligence',
        image: {
          id: 'cb-project-level-analysis',
          src: '/assets/case-studies/contentbird/04-project-level-analysis.jpg',
          alt: 'Contentbird Project level analysis dashboard with Brand Reach KPIs and traffic overview scatter plot',
          caption: 'Project level analysis',
          category: 'Content Analysis',
          title: 'Project level analysis',
        },
        pillars: [
          {
            title: 'Project-level intelligence',
            detail:
              'Interactive scatter plots and breakdown cards highlight top-performing content across pageviews, visitors, and entrances.',
          },
          {
            title: 'Content Creation Intelligence',
            detail:
              'Improves teamwork and content relevance, quality, and quantity with algorithms, methods, and AI to increase the ROI of any content.',
          },
          {
            title: 'End-to-end outreach & scheduling',
            detail:
              'Connects content production directly to lead generation, email sequences, social media management, and drag-and-drop calendars.',
          },
        ],
      },
      theDesign: {
        overline: 'The Design',
        heading: 'Creation, Outreach & Calendar Workflows',
        blocks: [
          {
            title: 'Content Creation with smart keywords & performance details',
            paragraphs: [
              'Content Creation Intelligence helps improve teamwork and content relevance, quality, and quantity with algorithms, methods, and artificial intelligence to increase the ROI of any content.',
              'Writers get real-time keyword coverage suggestions directly beside the editor, plus a dedicated WDF*IDF Analysis modal comparing their draft against top-ranking URLs and average word counts.',
            ],
            images: [
              {
                id: 'cb-content-creation',
                src: '/assets/case-studies/contentbird/05-content-creation-keywords.jpg',
                alt: 'Contentbird editor with keyword coverage panel and smart keyword suggestions',
                caption: 'Content Creation with smart keywords suggestion',
                category: 'Content Creation',
                title: 'Content Creation with smart keywords suggestion',
              },
              {
                id: 'cb-performance-detail',
                src: '/assets/case-studies/contentbird/06-content-performance-detail.jpg',
                alt: 'WDF*IDF Analysis Details modal comparing editor text against top 10 URLs and average word count',
                caption: 'Content performance detail',
                category: 'Content Creation',
                title: 'Content performance detail',
              },
            ],
          },
          {
            title: 'End-to-end Outreach & Email Sequences',
            paragraphs: [
              'Contentbird provides an end-to-end solution for optimal content marketing experiences. Users can manage outreach workflows, generate leads, set up email sequences, and manage social media presence directly in the platform.',
            ],
            images: [
              {
                id: 'cb-outreach-collage',
                src: '/assets/case-studies/contentbird/07-outreach-collage.jpg',
                alt: 'Collage of Contentbird outreach, analytics, editor, and calendar modules',
                caption: 'End-to-end content marketing & outreach workflows',
                category: 'Outreach',
                title: 'End-to-end Outreach Ecosystem',
              },
              {
                id: 'cb-email-thread',
                src: '/assets/case-studies/contentbird/08-create-email-thread.jpg',
                alt: 'Contentbird Create email thread 4-step wizard with contact filtering table',
                caption: 'Create email thread — 4-step outreach setup and contact selection',
                category: 'Outreach',
                title: 'Create email thread',
              },
              {
                id: 'cb-new-email',
                src: '/assets/case-studies/contentbird/09-create-new-email.jpg',
                alt: 'Contentbird Create new email composer with prospects, templates, and dynamic placeholders',
                caption: 'Create new email — sequences, templates, and dynamic placeholders',
                category: 'Outreach',
                title: 'Create new email',
              },
            ],
          },
          {
            title: 'Intuitive Calendar & Scheduling',
            paragraphs: [
              'Users can manage public posting schedules, assign tasks, and set up events directly on the platform with the intuitive Calendar feature—dragging unscheduled content, social posts, and tasks right onto monthly or quarterly timelines.',
            ],
            images: [
              {
                id: 'cb-calendar-month',
                src: '/assets/case-studies/contentbird/10-calendar-month.jpg',
                alt: 'Contentbird monthly drag-and-drop calendar view with unscheduled content, social posts, and tasks',
                caption: 'Calendar — Monthly drag-and-drop scheduling view',
                category: 'Calendar',
                title: 'Calendar (Month View)',
              },
              {
                id: 'cb-calendar-quarter',
                src: '/assets/case-studies/contentbird/11-calendar-quarter.jpg',
                alt: 'Contentbird quarterly calendar overview displaying January through March schedules',
                caption: 'Calendar — Quarterly overview (Jan – Mar 2018)',
                category: 'Calendar',
                title: 'Calendar (Quarter View)',
              },
            ],
          },
        ],
      },
      outcomesAndTakeaway: {
        overline: 'Outcomes and Takeaway',
        heading: 'Personalized dashboards built around each user’s focus',
        sharedFoundationTitle: 'Flexible & Personalized Experience',
        sharedFoundationParagraph:
          'Contentbird provides the full ability for users to personalize their dashboard information depending on their needs and focus—uniting analytics, smart content creation, outreach automation, and editorial scheduling in a single enterprise SaaS experience.',
        enablementTitle: 'Modules Designed',
        enablementPoints: [
          'Content-level and Project-level In-Depth Analytics dashboards.',
          'Smart Content Creation editor with keyword coverage and WDF*IDF analysis details.',
          '4-step Outreach workflow for lead management, email threads, and sequences.',
          'Monthly and Quarterly Calendar with drag-and-drop content, social posts, and tasks.',
        ],
        whatILearnedTitle: 'Key Takeaway',
        whatILearnedParagraphs: [
          'Designing Contentbird as the sole UI/UX designer and researcher taught me how to balance feature density with clarity—connecting five distinct marketing disciplines under one consistent navigation structure, visual language, and customizable dashboard framework.',
        ],
      },
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
