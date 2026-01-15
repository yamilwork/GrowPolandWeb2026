import { CorporateData, Language } from './types.ts';

export const translations: Record<Language, CorporateData> = {
  es: {
    hero: {
      title: "Conectando Mercados Globales desde el Corazón de Europa",
      subtitle: "GrowPoland Investment es un holding líder que gestiona ecosistemas de E-commerce internacionales y facilita el comercio global con eficiencia logística y visión estratégica.",
      cta: "Explorar Oportunidades",
      ctaSecondary: "Conoce Nuestra Red"
    },
    about: {
      badge: "Nuestra Trayectoria",
      title: "Excelencia en Gestión de Activos Digitales",
      description: "Con sede en Polonia, GrowPoland Investment opera como la empresa matriz de una red diversa de negocios de comercio electrónico. Importamos innovación de los principales centros manufactureros del mundo para servir a mercados globales.",
      mission: "Nuestra misión es optimizar la cadena de suministro global a través de tecnología y gestión experta de marcas.",
      vision: "Convertirnos en el puente definitivo entre la calidad polaca y la demanda internacional.",
      missionLabel: "Misión",
      visionLabel: "Visión"
    },
    stats: [
      { label: "Mercados Activos", value: "12+", icon: "Globe" },
      { label: "Marcas Gestionadas", value: "3", icon: "Briefcase" },
      { label: "Proveedores Activos", value: "17", icon: "Truck" },
      { label: "Productos Seleccionados", value: "600+", icon: "Package" }
    ],
    brandsSection: {
      badge: "Unidad de Negocio",
      title: "Portfolio de E-commerce",
      description: "Gestionamos marcas globales con un enfoque en la optimización operativa y la satisfacción del cliente final.",
      viewDetails: "Ver Detalles"
    },
    brands: [
      {
        id: "morleyn-pet",
        name: "Morleyn",
        description: "Líderes en accesorios premium para mascotas. Gestionamos proveedores internacionales para el mercado de retail en el Reino Unido, con expansión a EE.UU., Australia, Alemania y Polonia.",
        market: "Reino Unido (UK)",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "aurelius-apparel",
        name: "Aurelius & Co.",
        description: "Próxima marca de indumentaria masculina y femenina. Actualmente en fase de validación de mercado y construcción de identidad visual para el segmento premium.",
        market: "En Validación / Construcción",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "lumina-artis",
        name: "Lumina Artis",
        description: "Exclusiva línea de joyería artesanal en piedras semipreciosas, Oro y Plata de alta pureza. Uniendo artesanía tradicional con eficiencia operativa.",
        market: "Próximamente",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"
      }
    ],
    exportDivision: {
      badge: "En Desarrollo",
      title: "División de Exportación: Excelencia Polaca",
      description: "Impulsando la manufactura local hacia el escenario global, estamos consolidando una unidad de negocio estratégica dedicada a la futura exportación de productos premium 100 % de origen polaco. Actualmente nos encontramos en una fase rigurosa de auditoría de proveedores y análisis de productos, orientada a garantizar los más altos estándares de calidad. Nuestra hoja de ruta contempla la apertura de operaciones para conectar el talento polaco con mercados de alta demanda como el Reino Unido, Estados Unidos y Australia.",
      status: "Análisis y Auditoría",
      statusLabel: "Fase Actual",
      cta: "Contactar como Proveedor",
      socialText: "Consolidando una red de productores polacos de alta calidad."
    },
    blogSection: {
      badge: "Sala de Prensa",
      title: "Últimas Actualizaciones",
      viewAll: "Ver Todas las Noticias",
      readMore: "Leer más"
    },
    blog: [
      {
        id: "1",
        title: "Tendencias de E-commerce en Europa del Este 2026",
        excerpt: "Un análisis profundo sobre el crecimiento del mercado polaco como hub logístico continental en la era post-digital.",
        date: "15 May, 2026",
        category: "Insights",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "2",
        title: "El impacto de la IA en la logística de última milla",
        excerpt: "Cómo la automatización y los algoritmos predictivos están redefiniendo los tiempos de entrega globales para 2026.",
        date: "02 May, 2026",
        category: "Logística",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
      }
    ],
    contact: {
      title: "Construyamos el futuro del trade.",
      description: "¿Interesado en nuestras capacidades de gestión o en nuestra nueva red de exportación? Nuestro equipo directivo está listo para conversar.",
      emailLabel: "Email Corporativo",
      phoneLabel: "Teléfono",
      address: "Hoża 29, 00-521 Warsaw, Poland",
      email: "corporate@growpoland.pl",
      phone: "+48 22 123 45 67",
      officeHours: "Lunes - Viernes: 09:00 - 18:00 CET",
      form: {
        name: "Nombre",
        company: "Empresa",
        email: "Email",
        message: "Mensaje",
        submit: "Enviar Consulta"
      }
    },
    footer: {
      description: "Líderes en gestión estratégica de comercio electrónico y facilitadores de expansión comercial internacional desde Varsovia.",
      company: "Compañía",
      support: "Soporte",
      contact: "Contacto",
      links: {
        about: "Sobre Nosotros",
        brands: "Nuestras Marcas",
        export: "División Exportación",
        careers: "Carreras",
        news: "Sala de Prensa",
        investors: "Relación con Inversores",
        privacy: "Privacidad",
        terms: "Términos Legales"
      },
      madeIn: "Hecho con excelencia en Polonia",
      rights: "Todos los derechos reservados."
    },
    navigation: {
      start: "Inicio",
      about: "Nosotros",
      portfolio: "Portfolio",
      export: "Exportación",
      news: "Noticias",
      admin: "Portal Socio"
    }
  },
  en: {
    hero: {
      title: "Connecting Global Markets from the Heart of Europe",
      subtitle: "GrowPoland Investment is a leading holding company managing international E-commerce ecosystems and facilitating global trade with logistical efficiency and strategic vision.",
      cta: "Explore Opportunities",
      ctaSecondary: "Our Network"
    },
    about: {
      badge: "Our Track Record",
      title: "Excellence in Digital Asset Management",
      description: "Based in Poland, GrowPoland Investment operates as the parent company for a diverse network of e-commerce businesses. We import innovation from the world's leading manufacturing hubs to serve global markets.",
      mission: "Our mission is to optimize the global supply chain through technology and expert brand management.",
      vision: "To become the ultimate bridge between Polish quality and international demand.",
      missionLabel: "Mission",
      visionLabel: "Vision"
    },
    stats: [
      { label: "Active Markets", value: "12+", icon: "Globe" },
      { label: "Managed Brands", value: "3", icon: "Briefcase" },
      { label: "Active Suppliers", value: "17", icon: "Truck" },
      { label: "Selected Products", value: "600+", icon: "Package" }
    ],
    brandsSection: {
      badge: "Business Unit",
      title: "E-commerce Portfolio",
      description: "We manage global brands with a focus on operational optimization and end-customer satisfaction.",
      viewDetails: "View Details"
    },
    brands: [
      {
        id: "morleyn-pet",
        name: "Morleyn",
        description: "Leaders in premium pet accessories. We manage international suppliers for the UK retail market, with expansion planned for US, Australia, Germany, and Poland.",
        market: "United Kingdom (UK)",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "aurelius-apparel",
        name: "Aurelius & Co.",
        description: "Upcoming men's and women's apparel brand. Currently in market validation and visual identity construction phase for the premium segment.",
        market: "In Validation / Construction",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "lumina-artis",
        name: "Lumina Artis",
        description: "Exclusive line of artisanal jewelry featuring semi-precious stones, High-purity Gold and Silver. Merging traditional craft with operational efficiency.",
        market: "Coming Soon",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"
      }
    ],
    exportDivision: {
      badge: "In Development",
      title: "Export Division: Polish Excellence",
      description: "Propelling local manufacturing onto the global stage, we are consolidating a strategic business unit dedicated to the future export of 100% Polish-origin premium products. We are currently in a rigorous phase of supplier auditing and product analysis, aimed at ensuring the highest quality standards. Our roadmap envisions launching operations to connect Polish talent with high-demand markets such as the UK, USA, and Australia.",
      status: "Audit & Analysis",
      statusLabel: "Current Phase",
      cta: "Inquire as Supplier",
      socialText: "Consolidating a network of high-performance local producers."
    },
    blogSection: {
      badge: "Press Room",
      title: "Latest Updates",
      viewAll: "See All News",
      readMore: "Read more"
    },
    blog: [
      {
        id: "1",
        title: "E-commerce Trends in Eastern Europe 2026",
        excerpt: "An in-depth analysis of the Polish market's growth as a continental logistics hub in the post-digital era.",
        date: "May 15, 2026",
        category: "Insights",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "2",
        title: "The impact of AI on last-mile logistics",
        excerpt: "How automation and predictive algorithms are redefining global delivery times for 2026.",
        date: "May 02, 2026",
        category: "Logistics",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
      }
    ],
    contact: {
      title: "Let's build the future of trade.",
      description: "Interested in our management capabilities or our new export network? Our management team is ready to talk.",
      emailLabel: "Corporate Email",
      phoneLabel: "Phone",
      address: "Hoża 29, 00-521 Warsaw, Poland",
      email: "corporate@growpoland.pl",
      phone: "+48 22 123 45 67",
      officeHours: "Mon - Fri: 09:00 - 18:00 CET",
      form: {
        name: "Name",
        company: "Company",
        email: "Email",
        message: "Message",
        submit: "Send Inquiry"
      }
    },
    footer: {
      description: "Leaders in strategic e-commerce management and facilitators of international trade expansion from Warsaw.",
      company: "Company",
      support: "Support",
      contact: "Contact",
      links: {
        about: "About Us",
        brands: "Our Brands",
        export: "Export Division",
        careers: "Careers",
        news: "Press Room",
        investors: "Investor Relations",
        privacy: "Privacy",
        terms: "Legal Terms"
      },
      madeIn: "Made with excellence in Poland",
      rights: "All rights reserved."
    },
    navigation: {
      start: "Home",
      about: "About",
      portfolio: "Portfolio",
      export: "Export",
      news: "News",
      admin: "Partner Portal"
    }
  },
  pl: {
    hero: {
      title: "Łączenie Globalnych Rynków z Serca Europy",
      subtitle: "GrowPoland Investment to wiodący holding zarządzający międzynarodowymi ekosystemami E-commerce i ułatwiający globalny handel dzięki wydajności logistycznej i wizji strategicznej.",
      cta: "Poznaj Możliwości",
      ctaSecondary: "Nasza Sieć"
    },
    about: {
      badge: "Nasza Historia",
      title: "Doskonałość w Zarządzaniu Aktywami Cyfrowymi",
      description: "Z siedzibą en Polsce, GrowPoland Investment działa jako spółka matka dla zróżnicowanej sieci firm e-commerce. Importujemy innowacje z wiodących światowych centrów produkcyjnych, aby służyć rynkom globalnym.",
      mission: "Naszą misją jest optymalizacja globalnego łańcucha dostaw poprzez technologię i eksperckie zarządzanie marką.",
      vision: "Stać się pomostem między polską jakością a międzynarodowym popytem.",
      missionLabel: "Misja",
      visionLabel: "Wizja"
    },
    stats: [
      { label: "Aktywne Rynki", value: "12+", icon: "Globe" },
      { label: "Zarządzane Marki", value: "3", icon: "Briefcase" },
      { label: "Aktywni Dostawcy", value: "17", icon: "Truck" },
      { label: "Wybrane Produkty", value: "600+", icon: "Package" }
    ],
    brandsSection: {
      badge: "Jednostka Biznesowa",
      title: "Portfolio E-commerce",
      description: "Zarządzamy globalnymi markami, koncentrując się na optymalizacji operacyjnej i satysfakcji klienta końcowego.",
      viewDetails: "Zobacz Szczegóły"
    },
    brands: [
      {
        id: "morleyn-pet",
        name: "Morleyn",
        description: "Liderzy w akcesoriach premium dla zwierząt. Zarządzamy międzynarodowymi dostawcami dla rynku detalicznego w Wielkiej Brytanii, z ekspansją na USA, Australię, Niemcy i Polskę.",
        market: "Wielka Brytania (UK)",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "aurelius-apparel",
        name: "Aurelius & Co.",
        description: "Nadchodząca marka odzieży męskiej i damskiej. Obecnie w fazie walidacji rynkowej i budowy tożsamości wizualnej dla segmentu premium.",
        market: "W trakcie walidacji",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "lumina-artis",
        name: "Lumina Artis",
        description: "Ekskluzywna linia biżuterii rzemieślniczej z kamieni półszlachetnych, wysokiej próby złota i srebra. Łączenie tradycyjnego rzemiosła z efektywnością operacyjną.",
        market: "Wkrótce",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"
      }
    ],
    exportDivision: {
      badge: "W Rozwoju",
      title: "Dział Eksportu: Polska Doskonałość",
      description: "Wprowadzając lokalną producción na scenę globalną, tworzymy strategiczną jednostkę biznesową dedykowaną przyszłemu eksportowi produktów premium o 100% polskim pochodzeniu. Obecnie znajdujemy się w rygorystycznej fazie audytu dostawców i analizy produktów, mającej na celu zagwarantowanie najwyższych standardów jakości. Nasza mapa drogowa przewiduje uruchomienie operacji łączących polskie rzemiosło z rynkami o wysokim popycie, takimi jak Wielka Brytania, USA i Australia.",
      status: "Audyt i Analiza",
      statusLabel: "Obecna Faza",
      cta: "Kontakt dla Dostawców",
      socialText: "Budowanie sieci wysokowydajnych producentów lokalnych."
    },
    blogSection: {
      badge: "Biuro Prasowe",
      title: "Ostatnie Aktualizacje",
      viewAll: "Zobacz wszystkie wiadomości",
      readMore: "Czytaj więcej"
    },
    blog: [
      {
        id: "1",
        title: "Trendy E-commerce w Europie Wschodniej 2026",
        excerpt: "Głęboka analiza wzrostu polskiego rynku jako kontynentalnego hubu logistycznego en erze post-cyfrowej.",
        date: "15 maja 2026",
        category: "Wnioski",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: "2",
        title: "Wpływ AI na logistykę ostatniej mili",
        excerpt: "Jak automatyzacja i algorytmy predykcyjne redefiniują globalne czasy dostaw w 2026 roku.",
        date: "02 maja 2026",
        category: "Logistyka",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
      }
    ],
    contact: {
      title: "Budujmy razem przyszłość handlu.",
      description: "Zainteresowany naszymi możliwościami zarządzania lub nową siecią eksportową? Nasz zespół zarządzający jest gotowy do rozmowy.",
      emailLabel: "Email Korporacyjny",
      phoneLabel: "Telefon",
      address: "Hoża 29, 00-521 Warsaw, Poland",
      email: "corporate@growpoland.pl",
      phone: "+48 22 123 45 67",
      officeHours: "Pon - Pt: 09:00 - 18:00 CET",
      form: {
        name: "Imię i Nazwisko",
        company: "Firma",
        email: "Email",
        message: "Wiadomość",
        submit: "Wyślij zapytanie"
      }
    },
    footer: {
      description: "Liderzy estratégico zarządzaniu e-commerce i ułatwianiu ekspansji międzynarodowej z Warszawy.",
      company: "Firma",
      support: "Wsparcie",
      contact: "Kontakt",
      links: {
        about: "O nas",
        brands: "Nasze marki",
        export: "Dział eksportu",
        careers: "Kariera",
        news: "Biuro prasowe",
        investors: "Relacje inwestorskie",
        privacy: "Prywatność",
        terms: "Warunki prawne"
      },
      madeIn: "Wykonano z doskonałością en Polsce",
      rights: "Wszelkie prawa zastrzeżone."
    },
    navigation: {
      start: "Start",
      about: "O nas",
      portfolio: "Portfolio",
      export: "Eksport",
      news: "Aktualności",
      admin: "Portal Partnera"
    }
  }
};