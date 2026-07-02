import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
      },
      hero: {
        eyebrow: 'Portfolio',
        greeting: "Hi, I'm",
        title: 'Full-Stack Developer',
        tagline: 'I transform ideas into modern, high-performance, and intuitive web and desktop applications.',
        viewWork: 'View My Work',
        getInTouch: 'Get in Touch',
        scroll: 'Scroll',
      },
      about: {
        section: 'About Me',
        heading: 'Full-Stack',
        highlight: ' Developer',
        paragraph1: "I am an analyst-developer working in web and desktop development. I design modern, intuitive, and reliable applications by combining frontend interfaces, backend services, data analysis, UML modeling, and careful technical design before implementation.",
        paragraph2: "I hold a degree in Management Information Systems from ITIM (Institut des Technologies de l'Information et de Management), an institute under the direction of ONI (Office National d'Informatique). This academic path gave me a solid foundation in business-oriented computing, information systems, analysis, and management-focused digital solutions.",
        paragraph3: "My training at IKOUE Academy helped me strengthen my foundation and discover new programming languages, development tools, and technologies. Today, I feel well equipped to build robust solutions, while staying in continuous learning mode because the technology field is always evolving.",
        techHeadingStart: 'Tools and Technologies I',
        techHeadingHighlight: 'Like',
      },

      skills: {
        eyebrow: 'Expertise',
        title: 'Technical',
        highlight: 'Skills',
        description: 'A curated set of tools and technologies I use to build practical, reliable, and scalable solutions.',
      },
      projects: {
        work: 'Work',
        title: 'Selected',
        highlight: 'Projects',
        description: 'A selection of projects that reflects my commitment to quality, performance, and clean implementation.',
        projectScreenshot: 'Project Screenshot',
        liveDemo: 'Live Demo',
        github: 'GitHub',
        items: [
          {
            title: "MUNAS'PHERE Agency Website",
            category: 'Marketing Website',
            description:
              "A website created for MUNAS'PHERE, a communication and digital marketing agency based in the Central African Republic. Since 2013, MUNAS'PHERE has specialized in communication strategies and digital marketing solutions for local and international businesses.",
            color: '#6366F1',
            gradient: 'from-indigo-50 to-purple-50',
            liveUrl: 'https://munaspher.vercel.app/',
            screenshotKey: 'munasphere',
            client: { initials: 'MU', name: "MUNAS'PHERE", role: 'Communication & Digital Marketing Agency' },
          },
          {
            title: 'LYNDIRA - African Fashion',
            category: 'E-commerce Website',
            description:
              "A website for the African fashion brand LYNDIRA — founded in 2026 in Bangui, Central African Republic. The brand combines fashion, beauty, elegance, and traditional values into a range of products: clothing, handcrafted shoes, accessories, and natural cosmetics.",
            color: '#10B981',
            gradient: 'from-emerald-50 to-teal-50',
            liveUrl: 'https://lyndira-fashion.vercel.app/',
            screenshotKey: 'lyndira',
            client: { initials: 'LY', name: 'LYNDIRA', role: 'African Fashion Brand' },
          },
          {
            title: 'ELIAARA - Personal Clothing Collection',
            category: 'Showcase Website',
            description:
              "A website to showcase the Eliaara collection. This clothing collection combines timeless elegance and modern craftsmanship, featuring unique pieces designed for fashion enthusiasts seeking style and quality.",
            color: '#8B5CF6',
            gradient: 'from-violet-50 to-purple-50',
            liveUrl: 'https://eliaara.vercel.app/',
            screenshotKey: 'eliaara',
            client: { initials: 'EL', name: 'ELIAARA', role: 'Personal Clothing Collection' },
          },
        ],
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Frequently Asked',
        highlight: 'Questions',
        description: 'Answers to the most common questions about my services, process, tools, and deliverables.',
        items: [
          {
            question: 'What services do you offer?',
            answer: 'I build web and desktop applications, from responsive interfaces to backend logic, with a focus on reliable, maintainable solutions.',
          },
          {
            question: 'What technologies do you use for development projects?',
            answer: 'I use modern tools such as React, Tailwind CSS, JavaScript, Java, Spring Boot, and modeling tools like UML, depending on the project needs.',
          },
          {
            question: 'How do you ensure accessibility in your work?',
            answer: 'I use semantic HTML, keyboard-friendly controls, clear labels, and strong color contrast as part of my web interface work.',
          },
          {
            question: 'Can I request a custom interface or feature?',
            answer: 'Yes, I can adapt to an existing visual identity, design a new interface, or develop features that fit your goals.',
          },
          {
            question: 'What is your typical delivery process?',
            answer: 'I start by understanding the need, then move through analysis, modeling, design, development, testing, and final delivery.',
          },
        ],
      },
      contact: {
        eyebrow: 'Contact',
        heading: "Let's",
        highlight: 'work together.',
        paragraph: 'Have a project in mind? I’d love to hear about it. Send me a message and I’ll get back to you within 24 hours.',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        placeholderName: 'Your full name',
        placeholderEmail: 'your@email.com',
        placeholderMessage: 'Tell me about your project...',
        sendMessage: 'Send Message',
        sent: 'Message Sent!',
        findOnline: 'Find me online',
      },
      footer: {
        role: 'Full-Stack Developer',
        copyright: 'Designed & Built by {{name}}',
      },
      locale: {
        en: 'EN',
        fr: 'FR',
      },
    },
  },
  fr: {
    translation: {
      nav: {
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        contact: 'Contact',
      },
      hero: {
        eyebrow: 'Portfolio',
        greeting: 'Salut, je suis',
        title: 'Développeuse Full-Stack',
        tagline: 'Je transforme des idées en applications web et desktop modernes, performantes et intuitives.',
        viewWork: 'Voir mes projets',
        getInTouch: 'Contactez-moi',
        scroll: 'Faire défiler',
      },
      about: {
        section: 'À propos',
        heading: 'Designer & Développeuse',
        highlight: " Full-Stack",
        paragraph1: "Je suis une analyste-développeuse orientée vers le développement web et desktop. Je conçois des applications modernes, intuitives et fiables en travaillant aussi bien sur les interfaces frontend que sur la logique backend, avec une attention particulière portée à l'analyse des besoins, à la collecte des données, à la modélisation UML et à la conception technique avant l'implémentation.",
        paragraph2: "Je suis titulaire d'une licence en Informatique de Gestion obtenue à l'ITIM (Institut des Technologies de l'Information et de Management), un institut placé sous la direction de l'ONI (Office National d'Informatique). Ce parcours m'a donné une base solide en systèmes d'information, analyse, gestion et solutions numériques orientées métier.",
        paragraph3: "Au début, je ne maîtrisais pas encore certaines technologies, mais ma formation chez IKOUE Academy m'a permis d'élargir mes compétences, de découvrir d'autres langages de programmation, ainsi que de nouveaux outils et méthodes de développement. Aujourd'hui, je me sens bien équipée pour créer des solutions robustes et maintenables, tout en restant dans une dynamique d'apprentissage continu, car dans le domaine informatique, il y a toujours de nouvelles découvertes.",
        techHeadingStart: 'Outils & Technologies que',
        techHeadingHighlight: "j'aime",
      },

      skills: {
        eyebrow: 'Expertise',
        title: 'Compétences',
        highlight: '',
        description: 'Une sélection d’outils et de technologies que j’utilise pour créer des solutions pratiques, fiables et évolutives.',
      },
      projects: {
        work: 'Réalisations',
        title: 'Projets',
        highlight: 'Sélectionnés',
        description: 'Une sélection de projets qui reflète mon engagement envers la qualité, la performance et une implémentation soignée.',
        projectScreenshot: 'Capture du projet',
        liveDemo: 'Voir en ligne',
        github: 'GitHub',
        items: [
          {
            title: "Site web - MUNAS'PHERE",
            category: 'Site Marketing',
            description:
              "Site web créé pour l'agence MUNAS'PHERE, une agence de conseil en communication et marketing digital en République centrafricaine. Active depuis 2013, MUNAS'PHERE est spécialisée dans la création de stratégies de communication et de solutions de marketing digital pour les entreprises locales et internationales.",
            color: '#6366F1',
            gradient: 'from-indigo-50 to-purple-50',
            liveUrl: 'https://munaspher.vercel.app/',
            screenshotKey: 'munasphere',
            client: { initials: 'MU', name: "MUNAS'PHERE", role: 'Agence de Communication & Marketing Digital' },
          },
          {
            title: 'Site e-commerce - LYNDIRA (African Fashion)',
            category: 'E-commerce',
            description:
              "Site web pour la marque de mode africaine LYNDIRA, fondée en 2026 à Bangui, en République centrafricaine. La marque associe mode, beauté, élégance et valeurs traditionnelles à travers une gamme de produits : vêtements, chaussures artisanales, accessoires et cosmétiques naturels.",
            color: '#10B981',
            gradient: 'from-emerald-50 to-teal-50',
            liveUrl: 'https://lyndira-fashion.vercel.app/',
            screenshotKey: 'lyndira',
            client: { initials: 'LY', name: 'LYNDIRA', role: 'Marque de Mode Africaine' },
          },
          {
            title: 'ELIAARA - Collection personnelle de vêtements',
            category: 'Site vitrine',
            description:
              "Un site web pour présenter la collection Eliaara. Cette collection de vêtements allie élégance intemporelle et artisanat moderne, mettant en valeur des pièces uniques conçues pour les amateurs de mode à la recherche de style et de qualité.",
            color: '#8B5CF6',
            gradient: 'from-violet-50 to-purple-50',
            liveUrl: 'https://eliaara.vercel.app/',
            screenshotKey: 'eliaara',
            client: { initials: 'EL', name: 'ELIAARA', role: 'Collection de Vêtements' },
          },
        ],
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Questions fréquentes',
        highlight: '',
        description: 'Réponses aux questions les plus courantes sur mes services, mon processus, mes outils et mes livrables.',
        items: [
          {
            question: 'Quels services proposez-vous ?',
            answer: 'Je développe des applications web et desktop, des interfaces responsives à la logique backend, avec une attention particulière portée à la fiabilité et à la maintenabilité.',
          },
          {
            question: 'Quelles technologies utilisez-vous pour les projets de développement ?',
            answer: 'J’utilise des outils modernes comme React, Tailwind CSS, JavaScript, Java, Spring Boot et des outils de modélisation comme UML, selon les besoins du projet.',
          },
          {
            question: 'Comment garantissez-vous l’accessibilité ?',
            answer: 'J’utilise du HTML sémantique, des contrôles utilisables au clavier, des libellés clairs et un contraste de couleurs élevé dans mes interfaces web.',
          },
          {
            question: 'Puis-je demander une interface ou une fonctionnalité personnalisée ?',
            answer: 'Oui, je peux m’adapter à une identité visuelle existante, concevoir une nouvelle interface ou développer des fonctionnalités adaptées à vos objectifs.',
          },
          {
            question: 'Quel est votre processus de réalisation ?',
            answer: 'Je commence par comprendre le besoin, puis je passe par l’analyse, la modélisation, la conception, le développement, les tests et la livraison finale.',
          },
        ],
      },
      contact: {
        eyebrow: 'Contact',
        heading: 'Travaillons',
        highlight: 'ensemble.',
        paragraph: 'Un projet en tête ? J’aimerais en savoir plus. Envoyez-moi un message et je vous recontacterai sous 24 heures.',
        name: 'Nom',
        email: 'Email',
        message: 'Message',
        placeholderName: 'Votre nom complet',
        placeholderEmail: 'votre@email.com',
        placeholderMessage: 'Parlez-moi de votre projet...',
        sendMessage: 'Envoyer le message',
        sent: 'Message envoyé !',
        findOnline: 'Retrouvez-moi en ligne',
      },
      footer: {
        role: 'Développeuse Full-Stack',
        copyright: 'Conçu & réalisé par {{name}}',
      },
      locale: {
        en: 'EN',
        fr: 'FR',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
