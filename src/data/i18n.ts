export type Lang = 'de' | 'en';

export interface SiteStrings {
  nav: {
    subtitle: string;
    services: string;
    science: string;
    offers: string;
    workshops: string;
    about: string;
    aiTheatre: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    skipToMain: string;
  };
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: string[];
    portraitAlt: string;
    captionLeft: string;
    captionRight: string;
  };
  pillars: {
    kicker: string;
    headline: string;
    lead: string;
    items: {
      eyebrow: string;
      title: string;
      image: string;
      alt: string;
      points: { lead?: string; text: string }[];
      note: string;
    }[];
  };
  science: {
    kicker: string;
    headline: string;
    lead: string;
    contexts: {
      tag: string;
      image: string;
      alt: string;
      title: string;
      description: string;
      examples: string[];
    }[];
  };
  formats: {
    kicker: string;
    headline: string;
    lead: string;
    countSuffix: (visible: number, total: number) => string;
    audienceLabel: string;
    filterAria: string;
  };
  workshopsTeaser: {
    kicker: string;
    headline: string;
    lead: string;
    cta: string;
    privateLabel: string;
    businessLabel: string;
    detailsLabel: string;
  };
  aiTheatre: {
    kicker: string;
    headline: string;
    leadPrefix: string;
    leadStrong: string;
    leadSuffix: string;
    stats: { label: string; value: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    url: string;
    workshopHref: string;
    logoAlt: string;
  };
  about: {
    kicker: string;
    headline: string;
    backgroundTitle: string;
    backgroundText: string;
    qualifications: string[];
    experienceTitle: string;
    experienceText: string;
    milestones: { value: string; label: string }[];
    clientsTitle: string;
    clientsSubtitle: string;
    portraitAlt: string;
    portraitCaption: string;
  };
  contact: {
    kicker: string;
    headline: string;
    lead: string;
    emailCta: string;
    copyLabel: (email: string) => string;
    copiedLabel: (email: string) => string;
    mailSubject: string;
    mailBody: string;
    directTitle: string;
    linkedInLabel: string;
    aiTheatreLabel: string;
    locationNote: string;
  };
  footer: {
    tagline: string;
    projectsTitle: string;
    legalTitle: string;
    workshopsLink: string;
    imprintLink: string;
    privacyLink: string;
    switchLabel: string;
    credits: string;
  };
}

export function getSiteStrings(lang: Lang): SiteStrings {
  if (lang === 'en') {
    return {
      nav: {
        subtitle: 'Leadership · AI Change · Improv · Science',
        services: 'Services',
        science: 'Science & Tech',
        offers: 'Offers',
        workshops: 'Workshops 2027',
        about: 'About',
        aiTheatre: 'AI Theatre',
        cta: 'Get in touch',
        menuOpen: 'Open menu',
        menuClose: 'Close menu',
        skipToMain: 'Skip to main content',
      },
      hero: {
        kicker: 'Organizational change, enterprise AI & applied improvisation',
        headline: 'Making complexity tangible. Turning change into practice.',
        lead: 'As a leader myself, I have guided several real organizational transformations and help companies adopt AI effectively. I combine grounded corporate experience with systemic clarity, applied improvisation, and engaging formats for science and technology.',
        ctaPrimary: 'Start a conversation',
        ctaSecondary: 'Explore services',
        facts: [
          'Corporate leader & transformation practitioner',
          'Hands-on enterprise AI adoption',
          '15+ years of applied improvisation',
          '10+ years of science communication',
        ],
        portraitAlt:
          'Portrait of Stefan Kollmeier — leader, systemic organizational developer, applied improvisation practitioner, and science communicator',
        captionLeft: 'Stefan Kollmeier',
        captionRight: 'Photo: Christian Berlin',
      },
      pillars: {
        kicker: 'Three strengths, one connected approach',
        headline: 'Between leadership, live experience, and science.',
        lead: 'Whether inside an executive team, across an AI transformation, or on a research conference stage: complex topics become workable when analytical rigor meets human experience.',
        items: [
          {
            eyebrow: 'Leadership, Change & AI',
            title: 'Guiding real transformations & enterprise AI',
            image: '/images/live/corporate-live-experiment.webp',
            alt: 'Interactive AI and leadership session in a corporate room',
            points: [
              {
                lead: 'Real leadership perspective:',
                text: 'A leader myself, comfortable speaking eye-to-eye with executives, HR, IT, R&D, and frontline teams.',
              },
              {
                lead: 'Organizational change & AI adoption:',
                text: 'Proven accompaniment of reorganizations and the practical integration of AI into product development, decisions, and daily collaboration.',
              },
              {
                text: 'Team & leadership development, coaching with live conversation simulations, and large-group offsites (50–300 people).',
              },
            ],
            note: 'Grounded in corporate reality — approachable, clear, and effective.',
          },
          {
            eyebrow: 'Applied Improvisation & Serious Games',
            title: 'Building capability through shared experience',
            image: '/images/live/applied-improv-live.webp',
            alt: 'Applied improvisation and forum theatre scene in a workshop',
            points: [
              {
                text: 'Experiential workshops on leadership, agility, change, complexity, and cross-functional collaboration.',
              },
              {
                text: 'Forum theatre for navigating real change resistance and workplace conflicts in a safe space.',
              },
              {
                text: 'Cooperative serious games (e.g. Space Ship Challenge), interactive mystery events, and subtle conference walking acts.',
              },
            ],
            note: 'Playful in form, sharp and practical in impact.',
          },
          {
            eyebrow: 'Science & Tech Communication',
            title: 'Making research and technology tangible',
            image: '/images/live/konferenz-moderation.webp',
            alt: 'Panel and conference hosting on stage',
            points: [
              {
                lead: 'Science Stories:',
                text: 'Translating complex research and R&D roadmaps into engaging live performances (including work with Merck).',
              },
              {
                lead: 'AI Immersion (“Let’s build an AI”):',
                text: 'Participants become a neural network themselves and intuitively feel how language and diffusion models work — and why they hallucinate.',
              },
              {
                lead: 'B2B, Business-to-Science & Culture:',
                text: 'Complex content framing, interviews with researchers, conference hosting, and science theatre.',
              },
            ],
            note: 'For R&D teams, tech leaders, universities, and festivals.',
          },
        ],
      },
      science: {
        kicker: 'Focus: Science & technology communication',
        headline: 'Telling science with precision — without dumbing it down.',
        lead: 'Trained as an industrial engineer and active as an improviser, I bridge technical depth and human storytelling across corporate R&D, academia, and public stages.',
        contexts: [
          {
            tag: 'B2B & Corporate Tech',
            image: '/images/live/ai-immersion.webp',
            alt: 'AI Immersion — people forming a neural network from input to output',
            title: 'Making technology understandable internally and for clients',
            description:
              'We turn AI, data platforms, automation, and complex product strategies into shared experiences that business units, executives, and customers can genuinely discuss and apply.',
            examples: [
              'AI Immersion for leadership teams',
              'Product & technology storytelling',
              'Change accompaniment for tech rollouts',
            ],
          },
          {
            tag: 'Business-to-Science',
            image: '/images/live/podium-moller-haus.webp',
            alt: 'Live panel discussion between researchers and audience',
            title: 'Building bridges between research, industry, and practice',
            description:
              'Academia and industry rarely speak the same language. I design transfer formats, conduct sharp yet warm interviews with researchers, and host symposia at eye level.',
            examples: [
              'Transfer workshops bridging R&D and business',
              'Conference & panel moderation',
              'Science interviews & interactive keynotes',
            ],
          },
          {
            tag: 'Culture & Public',
            image: '/images/live/wissenschaftstheater-buehne.webp',
            alt: 'Ensemble under stage lights performing science and improvisational theatre',
            title: 'Science theatre and lively spaces for public dialogue',
            description:
              'On theatre, festival, and museum stages, interactive performances open up current questions about science, society, and AI in a thoughtful, approachable, and memorable way.',
            examples: [
              'Science Stories live on stage',
              'Theatrical Turing tests with guest experts',
              'Festivals & cultural collaborations',
            ],
          },
        ],
      },
      formats: {
        kicker: 'Selected offers & formats',
        headline: 'Tailored formats for teams, stages, and organizations.',
        lead: 'Every format is adapted to your real context, culture, and group size — grounded in lived leadership and transformation practice.',
        countSuffix: (visible, total) => `Showing ${visible} of ${total} formats`,
        audienceLabel: 'For:',
        filterAria: 'Filter offers by category',
      },
      workshopsTeaser: {
        kicker: 'Open workshops 2027 · Darmstadt',
        headline: 'A studio for presence, facilitation & AI.',
        lead: 'Dedicated Saturday workshops and compact after-work sessions in small groups — held among other venues at the Kultur einer Digitalstadt studio in Darmstadt (in German; in-house sessions available in English).',
        cta: 'View all 2027 dates & details',
        privateLabel: 'Private',
        businessLabel: 'Company',
        detailsLabel: 'Details',
      },
      aiTheatre: {
        kicker: 'Sister project · AI Theatre',
        headline: 'Theatrical Turing tests for the age of artificial intelligence.',
        leadPrefix: 'Since 2023, the ensemble ',
        leadStrong: 'AI Theatre',
        leadSuffix:
          ' has been putting AI to the live test with “theatrical Turing tests” — exploring collaboration, creativity, leadership, and facilitation to spark honest conversations in boardrooms and theatres alike.',
        stats: [
          { label: 'Active since', value: '2023' },
          { label: 'Formats', value: 'Stage & Lab' },
          { label: 'Languages', value: 'German & English' },
        ],
        ctaPrimary: 'Visit ai-theatre.com',
        ctaSecondary: 'AI Theatre Lab 2027',
        url: 'https://ai-theatre.com/en/',
        workshopHref: '/en/workshops#ai-theatre-lab-afterwork-2027-05',
        logoAlt: 'AI Theatre logo',
      },
      about: {
        kicker: 'About Stefan',
        headline: 'A leader who connects analysis, people, and change.',
        backgroundTitle: 'Background & qualifications',
        backgroundText:
          'I am not only advising from the sidelines: I hold leadership responsibility myself, have accompanied several organizational transformations up close, and work practically on making AI effective inside enterprises. That makes my work easy to connect with — for executives, teams, researchers, and creative partners alike.',
        qualifications: [
          'Dipl.-Wirtschaftsingenieur (Industrial Engineering, TU Darmstadt)',
          'Certified Systemic Organizational Developer',
          'Agile Coach & UX / Design Thinking Practitioner',
          'Certified Applied Improvisation Practitioner',
        ],
        experienceTitle: 'Experience & network',
        experienceText:
          'More than 15 years of corporate experience in operations, controlling, strategy, and leadership anchor every workshop in reality. For larger simulations, forum theatre, or international productions, I draw on a trusted global network of theatre artists, facilitators, and musicians.',
        milestones: [
          {
            value: '15+ years',
            label: 'Corporate leadership, operations, controlling & strategy',
          },
          {
            value: 'Multiple',
            label: 'Organizational changes & enterprise AI rollouts led and supported',
          },
          {
            value: '2 festivals & 3 conferences',
            label: 'International improv festivals & Applied Improvisation conferences organized',
          },
          {
            value: 'Global network',
            label: 'Experienced theatre artists, trainers & live musicians',
          },
        ],
        clientsTitle: 'Selected clients & partners',
        clientsSubtitle: 'Business · Science · Culture',
        portraitAlt: 'Smiling portrait of Stefan Kollmeier in a white shirt',
        portraitCaption: 'Stefan Kollmeier · Darmstadt & Rhine-Main',
      },
      contact: {
        kicker: 'Contact',
        headline: 'Let’s have a conversation.',
        lead: 'Whether you are planning an organizational change, an enterprise AI initiative, a leadership offsite, a science story, or just want to explore ideas — send a brief email and I will get back to you personally.',
        emailCta: 'Write an email',
        copyLabel: (email) => `Copy ${email}`,
        copiedLabel: (email) => `Copied ${email}`,
        mailSubject: 'Introductory conversation — stefankollmeier.de',
        mailBody:
          'Hello Stefan,\n\nI would love to schedule a brief, no-obligation conversation regarding:\n\nBest regards,',
        directTitle: 'Direct links',
        linkedInLabel: 'LinkedIn Profile',
        aiTheatreLabel: 'ai-theatre.com',
        locationNote:
          'Based in Darmstadt / Frankfurt area — working across DACH in German and across Europe in English.',
      },
      footer: {
        tagline:
          'Leadership, enterprise AI, systemic organizational change, applied improvisation & science communication — Darmstadt & Europe.',
        projectsTitle: 'Links & Profiles',
        legalTitle: 'Pages & Legal',
        workshopsLink: 'Workshops 2027',
        imprintLink: 'Legal Notice (DE)',
        privacyLink: 'Privacy Policy (DE)',
        switchLabel: 'Deutsch',
        credits:
          'Photo credits: Christian Berlin (Impro bewegt) · Roland Lentz · Jens Walther · Klaus Mai · Markus Scholz (marsfoto.de)',
      },
    };
  }

  return {
    nav: {
      subtitle: 'Führung · KI-Wandel · Improv · Science',
      services: 'Leistungen',
      science: 'Science & Tech',
      offers: 'Angebote',
      workshops: 'Workshops 2027',
      about: 'Über mich',
      aiTheatre: 'AI Theatre',
      cta: 'Gespräch anfragen',
      menuOpen: 'Menü öffnen',
      menuClose: 'Menü schließen',
      skipToMain: 'Zum Hauptinhalt springen',
    },
    hero: {
      kicker: 'Organisationswandel, KI im Unternehmen & Applied Improvisation',
      headline: 'Komplexität begreifbar machen. Veränderung spielbar.',
      lead: 'Ich bin selbst Führungskraft, habe mehrere Organisationsveränderungen begleitet und arbeite praktisch daran, KI im Unternehmen wirksam einzusetzen. Auf dieser Basis verbinde ich systemische Klarheit mit angewandtem Improvisationstheater und erlebnisbasierten Formaten für Technik und Forschung.',
      ctaPrimary: 'Kennenlernen & Anfragen',
      ctaSecondary: 'Leistungen entdecken',
      facts: [
        'Selbst Führungskraft & anschlussfähig auf allen Ebenen',
        'Praxiserfahrung mit KI & Organisationswandel',
        '15+ Jahre Applied Improvisation',
        '10+ Jahre Wissenschaftskommunikation',
      ],
      portraitAlt:
        'Portrait von Stefan Kollmeier — Führungskraft, systemischer Organisationsentwickler, Applied Improvisation Practitioner und Science-Kommunikator',
      captionLeft: 'Stefan Kollmeier',
      captionRight: 'Foto: Christian Berlin',
    },
    pillars: {
      kicker: 'Drei Feldstärken, ein verbundener Ansatz',
      headline: 'Zwischen Führungspraxis, Live-Erfahrung und Wissenschaft.',
      lead: 'Ob im Führungskreis, in der KI-Transformation oder auf einer Forschungskonferenz: Komplexe Themen werden tragfähig, wenn analytische Schärfe und menschliche Erfahrung zusammenspielen.',
      items: [
        {
          eyebrow: 'Führung, Wandel & KI',
          title: 'Organisationsveränderungen & KI wirksam begleiten',
          image: '/images/live/corporate-live-experiment.webp',
          alt: 'Interaktive KI- und Führungssession in einem Unternehmensraum',
          points: [
            {
              lead: 'Anschlussfähig aus eigener Praxis:',
              text: 'Als Führungskraft spreche ich auf Augenhöhe mit Geschäftsführung, Fachbereichen, HR, IT/F&E und Teams.',
            },
            {
              lead: 'KI & Organisationswandel:',
              text: 'Erfahrung aus mehreren realen Organisationsveränderungen sowie der wirksamen Einführung von KI in Produktentwicklung, Entscheidungen und Zusammenarbeit.',
            },
            {
              text: 'Team- & Führungsteamentwicklung, Coaching inkl. Live-Gesprächssimulationen sowie Großgruppen & Offsites (50–300 Personen).',
            },
          ],
          note: 'Geerdet in Konzernrealität — klar, menschlich und wirksam.',
        },
        {
          eyebrow: 'Applied Improvisation & Serious Games',
          title: 'Kompetenzen im gemeinsamen Tun erfahrbar machen',
          image: '/images/live/applied-improv-live.webp',
          alt: 'Applied Improvisation und Forumtheater live im Workshop',
          points: [
            {
              text: 'Erlebnisbasierte Workshops zu Führung, Agilität, Change, Komplexität und Zusammenarbeit.',
            },
            {
              text: 'Forumtheater für Change Management und konstruktiven Umgang mit Konflikten im sicheren Raum.',
            },
            {
              text: 'Kooperative Spiele (z. B. Space Ship Challenge), interaktive Krimis und fein dosierte Walking Acts.',
            },
          ],
          note: 'Lebendig in der Form, präzise und nachhaltig in der Wirkung.',
        },
        {
          eyebrow: 'Science- & Technik-Kommunikation',
          title: 'Forschung, KI & Technologie greifbar machen',
          image: '/images/live/konferenz-moderation.webp',
          alt: 'Podiums- und Konferenzmoderation auf der Bühne',
          points: [
            {
              lead: 'Science Stories:',
              text: 'Komplexe Forschung und Technologie erlebbar machen (z. B. interaktive Performances mit Merck).',
            },
            {
              lead: 'AI Immersion („Wir bauen eine KI“):',
              text: 'Teilnehmende werden selbst zum neuronalen Netz und erleben intuitiv, wie Sprach- und Diffusionsmodelle funktionieren — und warum sie halluzinieren.',
            },
            {
              lead: 'B2B, Business-to-Science & Kultur:',
              text: 'Aufbereitung komplexer Inhalte, Interviews mit Forschenden, Konferenz- & Podiumsmoderation sowie Wissenschaftstheater.',
            },
          ],
          note: 'Für F&E, Tech-Verantwortliche, Hochschulen und Festivals.',
        },
      ],
    },
    science: {
      kicker: 'Fokus: Science- & Technik-Kommunikation',
      headline: 'Wissenschaft präzise erzählen — ohne sie zu vereinfachen.',
      lead: 'Als Wirtschaftsingenieur und Impro-Performer verbinde ich technisches Verständnis mit szenischer Dramaturgie — von F&E-Abteilungen bis zum Kulturfestival.',
      contexts: [
        {
          tag: 'B2B & Corporate Tech',
          image: '/images/live/ai-immersion.webp',
          alt: 'AI Immersion — Menschen bilden ein neuronales Netz von Input zu Output',
          title: 'Technologien intern & bei Kunden greifbar machen',
          description:
            'Künstliche Intelligenz, Datenplattformen, Automatisierung und komplexe Produktstrategien übersetzen wir in Formate, die Fachbereiche, Management und Kunden unmittelbar verstehen und diskutieren können.',
          examples: [
            'AI Immersion für Führungsteams',
            'Produkt- & Technologie-Storytelling',
            'Change-Begleitung bei Tech-Rollouts',
          ],
        },
        {
          tag: 'Business-to-Science',
          image: '/images/live/podium-moller-haus.webp',
          alt: 'Podiumsdiskussion zwischen Forschenden und Publikum im Dialog',
          title: 'Brücken bauen zwischen Forschung, Industrie & Anwendung',
          description:
            'Forschungsergebnisse und industrielle Fragestellungen sprechen oft unterschiedliche Sprachen. Ich entwickle Transfer-Formate, führe präzise Interviews mit Forschenden und moderiere Symposien auf Augenhöhe.',
          examples: [
            'Transfer-Workshops F&E ↔ Business',
            'Konferenz- & Podiumsmoderation',
            'Wissenschafts-Interviews & Keynotes',
          ],
        },
        {
          tag: 'Kultur & Öffentlichkeit',
          image: '/images/live/wissenschaftstheater-buehne.webp',
          alt: 'Ensemble im Scheinwerferlicht beim Wissenschafts- und Improvisationstheater',
          title: 'Wissenschaftstheater & lebendige Wissensräume',
          description:
            'Auf Festival-, Theater- und Museumsbühnen entstehen interaktive Performances, die aktuelle Fragen zu Forschung, Gesellschaft und KI für ein breites Publikum sinnlich, klug und nahbar eröffnen.',
          examples: [
            'Science Stories live auf der Bühne',
            'Theatrale Turing Tests mit Gästen',
            'Festivals & Kulturkooperationen',
          ],
        },
      ],
    },
    formats: {
      kicker: 'Ausgewählte Angebote & Formate',
      headline: 'Maßgeschneiderte Formate für Teams, Bühnen & Großgruppen.',
      lead: 'Jedes Format wird auf Ihre konkrete Situation, Kultur und Gruppengröße zugeschnitten — fundiert in eigener Führungs- und Veränderungspraxis.',
      countSuffix: (visible, total) => `${visible} von ${total} Angeboten`,
      audienceLabel: 'Für:',
      filterAria: 'Angebote nach Kategorie filtern',
    },
    workshopsTeaser: {
      kicker: 'Offene Workshops 2027 · Darmstadt',
      headline: 'Werkstatt für Präsenz, Moderation & KI.',
      lead: 'Feste Samstags-Workshops und kompakte After-Work-Formate in kleiner Gruppe — u. a. im Atelier von Kultur einer Digitalstadt in Darmstadt.',
      cta: 'Alle Termine & Infos 2027',
      privateLabel: 'Privat',
      businessLabel: 'Unternehmen',
      detailsLabel: 'Details',
    },
    aiTheatre: {
      kicker: 'Schwesterprojekt · AI Theatre',
      headline: 'Theatrale Turing Tests für die Ära der Künstlichen Intelligenz.',
      leadPrefix: 'Seit 2023 testet das Ensemble ',
      leadStrong: 'AI Theatre',
      leadSuffix:
        ' mit „theatralen Turing Tests“ die Grenzen von KI in Kollaboration, Kreativität, Führung und Facilitation — um Künstliche Intelligenz und konkrete Use Cases in Unternehmen und auf Theaterbühnen offen und differenziert besprechbar zu machen.',
      stats: [
        { label: 'Aktiv seit', value: '2023' },
        { label: 'Setup', value: 'Bühne & Lab' },
        { label: 'Sprachen', value: 'Deutsch & Englisch' },
      ],
      ctaPrimary: 'Zu ai-theatre.com',
      ctaSecondary: 'AI Theatre Lab 2027',
      url: 'https://ai-theatre.com/',
      workshopHref: '/workshops#ai-theatre-lab-afterwork-2027-05',
      logoAlt: 'Logo von AI Theatre',
    },
    about: {
      kicker: 'Über mich & Profil',
      headline: 'Anschlussfähig zwischen Analyse, Führung und Veränderung.',
      backgroundTitle: 'Hintergrund & Qualifikationen',
      backgroundText:
        'Ich schaue nicht nur von außen auf Organisationen: Ich trage selbst Führungsverantwortung, habe mehrere Organisationsveränderungen unmittelbar begleitet und arbeite praktisch daran, KI in Unternehmen wirksam zu verankern. Deshalb finden meine Formate auf Augenhöhe Zugang — bei Geschäftsführung, Fachbereichen, Forschenden und Teams.',
      qualifications: [
        'Dipl.-Wirtschaftsingenieur (TU Darmstadt)',
        'Zertifizierter Systemischer Organisationsentwickler',
        'Agile Coach & UX / Design Thinking Practitioner',
        'Certified Applied Improvisation Practitioner',
      ],
      experienceTitle: 'Erfahrung & Netzwerk',
      experienceText:
        'Über 15 Jahre Konzern-, Operations-, Controlling- und Strategieerfahrung bilden das Fundament für realistische, anschlussfähige Konzepte. Für größere Simulationen, Forumtheater oder internationale Produktionen arbeite ich mit einem gewachsenen weltweiten Netzwerk aus Theaterkünstler:innen, Trainer:innen und Musiker:innen.',
      milestones: [
        {
          value: '15+ Jahre',
          label: 'Konzern-, Führungs-, Operations-, Controlling- & Strategieerfahrung',
        },
        {
          value: 'Mehrfach',
          label: 'Organisationsveränderungen & KI-Einführungen praktisch begleitet',
        },
        {
          value: '2 Festivals & 3 Konferenzen',
          label: 'Internationale Impro-Festivals & Applied-Improv-Konferenzen mitorganisiert',
        },
        {
          value: 'Weltweit',
          label: 'Netzwerk an professionellen Theaterkünstler:innen & Musiker:innen',
        },
      ],
      clientsTitle: 'Ausgewählte Kunden & Partner',
      clientsSubtitle: 'Wirtschaft · Wissenschaft · Kultur',
      portraitAlt: 'Freundliches Portrait von Stefan Kollmeier im weißen Hemd',
      portraitCaption: 'Stefan Kollmeier · Darmstadt & Rhein-Main',
    },
    contact: {
      kicker: 'Kontakt',
      headline: 'Lassen Sie uns ins Gespräch kommen.',
      lead: 'Ob konkrete Organisationsveränderung, KI-Vorhaben im Unternehmen, Führungskräfte-Offsite, Science-Story oder ein erstes unverbindliches Kennenlernen: Eine kurze E-Mail genügt, ich melde mich zeitnah persönlich zurück.',
      emailCta: 'E-Mail schreiben',
      copyLabel: (email) => `${email} kopieren`,
      copiedLabel: (email) => `${email} kopiert`,
      mailSubject: 'Unverbindliches Erstgespräch — stefankollmeier.de',
      mailBody:
        'Hallo Stefan,\n\nich interessiere mich für ein unverbindliches Kennenlernen / ein Format zum Thema:\n\nViele Grüße',
      directTitle: 'Direktlinks',
      linkedInLabel: 'LinkedIn Profil',
      aiTheatreLabel: 'ai-theatre.com',
      locationNote:
        'Standort: Darmstadt / Rhein-Main · tätig im gesamten DACH-Raum sowie auf Englisch in Europa.',
    },
    footer: {
      tagline:
        'Führung, KI im Unternehmen, systemische Organisationsentwicklung, Applied Improvisation & Science-Kommunikation — Darmstadt & Europa.',
      projectsTitle: 'Links & Profile',
      legalTitle: 'Seiten & Rechtliches',
      workshopsLink: 'Workshops 2027',
      imprintLink: 'Impressum',
      privacyLink: 'Datenschutz',
      switchLabel: 'English',
      credits:
        'Bildnachweise: Christian Berlin (Impro bewegt) · Roland Lentz · Jens Walther · Klaus Mai · Markus Scholz (marsfoto.de)',
    },
  };
}
