import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const translations = {
  fr: {
    academySite: {


  contactFloatingButton: {
    whatsapp: "WhatsApp",
    sendEmail: "Envoyer un email",
    whatsappMessage:
      "Bonjour, je voudrais obtenir plus d’informations sur iDual Academy.",
    emailSubject: "Demande d'information sur iDual Academy",
  },



      nav: {
        home: "Accueil",
        bachelor: "Licence",
        master: "Master",
        mba: "MBA",
        about: "À propos",
      },

      language: {
        english: "Anglais",
        french: "Français",
        shortEn: "EN",
        shortFr: "FR",
        selectLanguage: "Choisir la langue",
      },

      hero: {
        applyNow: "Postuler",
        apply: "Postuler",
        requestInformation: "Demander des informations",
        requestFreeInformation: "Demander des informations gratuites",
        aboutUs: "À propos de nous",
        whatsappMessage:
          "Bonjour, je voudrais obtenir plus d’informations sur iDual Academy.",
        titleLine1: "Étudiez depuis le Cameroun et",
        titleLine2: "obtenez un diplôme allemand reconnu",
        titleLine3: "avec une bourse à l'université",
        titleLine4: "allemande IU",
        subtitle: "IU International University of Applied Sciences.",
      },

      aboutSection: {
        title: "À propos de l’International iDual Academy, Cameroun",
        paragraph1: {
          part1: "International iDual Academy",
          part2:
            ", Cameroun accompagne les étudiants de l’admission jusqu’à l’obtention du diplôme à ",
          part3: "IU International University of Applied Sciences, Allemagne.",
        },
        paragraph2: {
          part1: "Notre modèle repose sur l’approche des ",
          part2: "études en alternance",
          part3:
            " : dès le premier jour, les étudiants commencent leur parcours à la fois avec leurs études académiques et une immersion en entreprise. Cela leur permet de progresser simultanément en salle de classe et dans le monde professionnel.",
        },
        paragraph3: {
          part1:
            "Au lieu d’obtenir uniquement un diplôme, les étudiants terminent leur parcours avec un ",
          part2: "diplôme allemand reconnu",
          part3: ", ",
          part4: "une expérience pratique en entreprise",
          part5:
            ", ainsi que la confiance nécessaire pour démontrer leurs compétences. C’est toute la force du parcours iDual.",
        },
        paragraph4: {
          part1:
            "Nous aidons également les étudiants à identifier et à solliciter des ",
          part2: "opportunités de bourses",
          part3: " offertes par ",
          part4: "IU International University of Applied Sciences.",
        },
      },

      whyChooseUs: {
        heading: "Pourquoi nous choisir ?",
        cards: [
          {
            id: "01",
            title: "Préparez-vous pour l’Allemagne",
            description:
              "Utilisez vos études pour vous préparer à des opportunités académiques et professionnelles en Allemagne.",
          },
          {
            id: "02",
            title: "Opportunité de bourse",
            description: "Possibilité d’étudier avec une bourse à partir de 0 €.",
          },
          {
            id: "03",
            title: "50 % études, 50 % expérience pratique",
            description:
              "Combinez l’apprentissage académique avec une expérience concrète en entreprise qui vous prépare au monde réel.",
          },
        ],
      },


    


      studyPrograms: {
        heading: "Nos programmes d’études",
        tabs: {
          bachelor: "Licence",
          master: "Master",
          mba: "MBA",
        },
        exploreProgrammes: "Découvrir les programmes",
      },

      leadershipTeam: {
        heading: "Rencontrez notre équipe dirigeante",
        members: [
          {
            id: "andre",
            prefix: "Dipl. Ing",
            name: "André Noubissi",
            role: "Coordinateur & cofondateur",
            description:
              "Dirige la vision, les partenariats et la croissance internationale de iDual Academy.",
          },
          {
            id: "stanley",
            prefix: "Prof. Dr.-Ing.",
            name: "Stanley Mungwe",
            role: "Doyen des études & cofondateur",
            description:
              "Supervise la qualité académique, l’accompagnement des étudiants et l’excellence des programmes.",
          },
          {
            id: "christian",
            prefix: "",
            name: "OSSONO ONDOUA Christian Charles, MBA",
            role: "Secrétaire général",
            description:
              "Soutient la coordination institutionnelle et l’excellence administrative à iDual Academy.",
          },
        ],
      },

      accreditations: {
        heading: "Accréditations",
        description: {
          cameroonLabel: "Cameroun : ",
          cameroonPart1: "International iDual Academy fonctionne sous le ",
          cameroonPart2: "Ministère de l’Enseignement Supérieur du Cameroun",
          cameroonPart3: " sous l’autorisation ",
          cameroonPart4: "N° : 23-07753/L/MINESUP/SG/DDES/ESUP/SDA/NS",
          cameroonPart5: ".",
          germanyLabel: "Allemagne : ",
          germanyPart1:
            "Les programmes de Licence, Master et MBA de International iDual Academy sont proposés exclusivement sous ",
          germanyPart2:
            "IU International University of Applied Sciences, Allemagne.",
        },
        cards: [
          {
            id: "wr",
            title: "WR (Wissenschaftsrat)",
            subtitle: "Conseil allemand des sciences et des humanités",
            description:
              "Accréditation institutionnelle pour les établissements privés d’enseignement supérieur en Allemagne.",
          },
          {
            id: "german-accreditation-council",
            title: "Conseil allemand d’accréditation",
            subtitle: "Accréditation du système",
            description:
              "Confirme que le système d’assurance qualité de l’université respecte les normes allemandes de l’enseignement supérieur.",
          },
          {
            id: "fibaa-premium",
            title: "FIBAA Premium",
            subtitle: "Excellence en éducation numérique",
            description:
              "Reconnaissance d’une qualité remarquable dans l’enseignement numérique et l’accompagnement des étudiants.",
          },
          {
            id: "qs-stars",
            title: "QS Stars",
            subtitle: "Évaluation de l’apprentissage en ligne",
            description:
              "Cadre international de notation des universités mettant en avant les points forts institutionnels.",
          },
          {
            id: "wes",
            title: "WES",
            subtitle: "World Education Services",
            description:
              "Favorise la reconnaissance internationale des programmes IU, notamment au Canada et aux États-Unis.",
          },
          {
            id: "eqar",
            title: "EQAR",
            subtitle: "Registre européen de l’assurance qualité",
            description:
              "Marqueur européen de confiance lié aux cadres reconnus d’assurance qualité dans l’enseignement supérieur.",
          },
          {
            id: "bga",
            title: "BGA",
            subtitle: "Business Graduates Association",
            description:
              "Reconnaissance liée à la qualité, à l’innovation et à l’amélioration continue dans l’enseignement du management.",
          },
          {
            id: "che",
            title: "CHE",
            subtitle: "Meilleure évaluation d’études",
            description:
              "Reconnaissance associée à de très bonnes performances dans les classements allemands centrés sur l’étudiant.",
          },
        ],
      },

      footer: {
        brandTitle: "International iDual Academy",
        brandSubtitle:
          "Étudiez depuis le Cameroun et obtenez un diplôme allemand reconnu grâce à un fort accompagnement académique, un soutien aux bourses et des opportunités internationales.",
        contact: "Contact",
        address: "Adresse",
        directions: "Itinéraire",
        openInGoogleMaps: "Ouvrir dans Google Maps",
        call: "Appeler",
        whatsapp: "WhatsApp",
        email: "Email",
        copyright:
          "© 2026 International iDual Academy. Tous droits réservés.",
        whatsappMessage:
          "Bonjour International iDual Academy, je voudrais plus d’informations.",
      },

      bachelorPrograms: {
        leftGroup: [
          {
            title: "BSc Computer Science with AI - 180 crédits ECTS",
            description:
              "Des diplômes technologiques tournés vers l’avenir, enrichis par l’intelligence artificielle.",
            bullets: [
              "Combinez l’informatique avec l’intelligence artificielle.",
              "Un enseignement orienté carrière assuré par des professeurs issus du monde professionnel.",
              "Trois parcours disponibles",
            ],
          },
          {
            title: "B.Sc. Computer Science - 180 crédits ECTS",
            description:
              "Construisez de solides bases en logiciel, systèmes et informatique moderne.",
            bullets: [
              "Programme large en informatique.",
              "180 crédits ECTS.",
              "Conçu pour des carrières technologiques polyvalentes.",
            ],
          },
          {
            title: "B.Sc. Computer Science with Data Science - 180 crédits ECTS",
            description:
              "Associez l’informatique fondamentale à l’analyse des données et à la prise de décision.",
            bullets: [
              "Apprenez l’informatique avec une spécialisation en data science.",
              "180 crédits ECTS.",
              "Idéal pour les parcours en analytique et en IA.",
            ],
          },
        ],
        rightGroup: [
          {
            title: "B.A. Business Administration - 180 crédits ECTS",
            description:
              "Une base solide en gestion pour le management, la stratégie et le leadership.",
            bullets: [
              "Parcours général en administration des affaires.",
              "180 crédits ECTS.",
              "Conçu pour les leaders économiques de demain.",
            ],
          },
          {
            title: "B.A. Business Administration with AI - 180 crédits ECTS",
            description:
              "Associez les connaissances en gestion à l’impact croissant de l’intelligence artificielle.",
            bullets: [
              "Administration des affaires avec spécialisation en IA.",
              "180 crédits ECTS.",
              "Conçu pour l’avenir du business numérique.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Business Analytics - 180 crédits ECTS",
            description:
              "Apprenez à utiliser les données d’entreprise pour la planification, la stratégie et de meilleures décisions.",
            bullets: [
              "Administration des affaires avec spécialisation en analytique.",
              "180 crédits ECTS.",
              "Parfait pour les métiers orientés données.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Entrepreneurship - 180 crédits ECTS",
            description:
              "Développez l’état d’esprit et les compétences nécessaires pour créer, lancer et faire grandir des projets.",
            bullets: [
              "Diplôme de gestion orienté entrepreneuriat.",
              "180 crédits ECTS.",
              "Idéal pour les fondateurs et les innovateurs.",
            ],
          },
          {
            title:
              "B.A. Business Administration with International Management - 180 crédits ECTS",
            description:
              "Préparez-vous au leadership et au management dans des contextes internationaux et transfrontaliers.",
            bullets: [
              "Spécialisation en management international.",
              "180 crédits ECTS.",
              "Conçu pour des carrières globales.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Logistics - 180 crédits ECTS",
            description:
              "Concentrez-vous sur les opérations, les chaînes d’approvisionnement, les systèmes de transport et l’efficacité des entreprises.",
            bullets: [
              "Parcours de gestion orienté logistique.",
              "180 crédits ECTS.",
              "Très adapté aux carrières en supply chain.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Organisational Development and Change - 180 crédits ECTS",
            description:
              "Apprenez à conduire la transformation, l’amélioration organisationnelle et les processus de changement.",
            bullets: [
              "Spécialisation en changement organisationnel.",
              "180 crédits ECTS.",
              "Conçu pour les rôles modernes de leadership.",
            ],
          },
        ],
      },



      masterPrograms: {
        leftGroup: [
          {
            title: "M.Sc. Computer Science - 120 crédits ECTS",
            description:
              "Des études avancées en informatique conçues pour une expertise technique plus poussée et l’innovation.",
            bullets: [
              "Parcours principal de master en informatique.",
              "120 crédits ECTS.",
              "Conçu pour des carrières techniques avancées.",
            ],
          },
          {
            title: "M.Sc. Cyber Security - 120 crédits ECTS",
            description:
              "Une formation spécialisée en sécurité numérique, protection contre les menaces et cyberdéfense moderne.",
            bullets: [
              "Parcours de master spécialisé en cybersécurité.",
              "120 crédits ECTS.",
              "Conçu pour les métiers de la sécurité et du risque.",
            ],
          },
          {
            title: "M.A. International Management - 120 crédits ECTS",
            description:
              "Développez un leadership global, une vision du business international et des compétences stratégiques.",
            bullets: [
              "Parcours en management international.",
              "120 crédits ECTS.",
              "Conçu pour les carrières de leadership global.",
            ],
          },
          {
            title: "M.A. International Management - 60 crédits ECTS",
            description:
              "Une voie plus courte en management international pour un développement professionnel avancé.",
            bullets: [
              "Parcours accéléré en management international.",
              "60 crédits ECTS.",
              "Idéal pour une progression postuniversitaire ciblée.",
            ],
          },
        ],
        rightGroup: [
          {
            title: "M.Sc. Computer Science - 120 crédits ECTS",
            description:
              "Une voie postuniversitaire solide pour approfondir les logiciels, les systèmes et l’expertise informatique.",
            bullets: [
              "Master avancé en informatique.",
              "120 crédits ECTS.",
              "Conçu pour des carrières technologiques spécialisées.",
            ],
          },
          {
            title: "M.Sc. Computer Science with AI - 120 crédits ECTS",
            description:
              "Associez l’informatique avancée aux méthodes et applications de l’intelligence artificielle.",
            bullets: [
              "Informatique avec spécialisation en IA.",
              "120 crédits ECTS.",
              "Très adapté aux carrières en systèmes intelligents.",
            ],
          },
          {
            title:
              "M.Sc. Computer Science with Business Analytics - 120 crédits ECTS",
            description:
              "Associez les connaissances informatiques à l’analytique pour la stratégie et la prise de décision en entreprise.",
            bullets: [
              "Informatique avec spécialisation en analytique.",
              "120 crédits ECTS.",
              "Excellent pour les rôles technologiques orientés données.",
            ],
          },
          {
            title:
              "M.Sc. Computer Science with Data Science - 120 crédits ECTS",
            description:
              "Développez des compétences avancées en informatique, en analyse de données et en innovation guidée par les données.",
            bullets: [
              "Informatique avec parcours en data science.",
              "120 crédits ECTS.",
              "Idéal pour les carrières avancées en données et en IA.",
            ],
          },
        ],
      },

      mbaPrograms: {
        leftGroup: [
          {
            title: "MBA - Master of Business Administration - 90 crédits ECTS",
            description:
              "Un MBA complet conçu pour renforcer le leadership, la stratégie et la prise de décision en entreprise.",
            bullets: [
              "Parcours MBA complet.",
              "90 crédits ECTS.",
              "Conçu pour les futurs leaders du business.",
            ],
          },
          {
            title: "MBA - MBA en un an - 60 crédits ECTS",
            description:
              "Une option MBA accélérée pour un développement postuniversitaire ciblé en gestion.",
            bullets: [
              "Parcours MBA accéléré sur un an.",
              "60 crédits ECTS.",
              "Idéal pour une progression professionnelle rapide.",
            ],
          },
        ],
        rightGroup: [
          {
            title:
              "MBA - Master of Business Administration with Artificial Intelligence - 90 crédits ECTS",
            description:
              "Associez le leadership business de niveau MBA à l’impact croissant de l’intelligence artificielle.",
            bullets: [
              "MBA avec spécialisation en IA.",
              "90 crédits ECTS.",
              "Conçu pour le leadership dans le business numérique.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Business Analytics - 90 crédits ECTS",
            description:
              "Développez des compétences en management avec une forte capacité analytique pour les décisions modernes.",
            bullets: [
              "MBA avec spécialisation en business analytics.",
              "90 crédits ECTS.",
              "Conçu pour les rôles de leadership orientés données.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Engineering Management - 90 crédits ECTS",
            description:
              "Associez l’administration des affaires au leadership en ingénierie, aux opérations et à la supervision de projets.",
            bullets: [
              "MBA avec parcours en management de l’ingénierie.",
              "90 crédits ECTS.",
              "Très adapté aux carrières de leadership technique.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Finance & Accounting - 90 crédits ECTS",
            description:
              "Renforcez vos compétences en finance, comptabilité et management stratégique au niveau MBA.",
            bullets: [
              "MBA avec spécialisation en finance et comptabilité.",
              "90 crédits ECTS.",
              "Conçu pour les rôles de leadership financier.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Healthcare Management - 90 crédits ECTS",
            description:
              "Préparez-vous au leadership dans les systèmes de santé, les opérations et la gestion des services.",
            bullets: [
              "MBA avec parcours en management de la santé.",
              "90 crédits ECTS.",
              "Idéal pour le leadership dans le secteur sanitaire.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Human Resource Management - 90 crédits ECTS",
            description:
              "Développez des compétences de leadership en gestion des personnes, développement organisationnel et stratégie RH.",
            bullets: [
              "MBA avec spécialisation en gestion des ressources humaines.",
              "90 crédits ECTS.",
              "Conçu pour le leadership humain et culturel.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with International Management - 90 crédits ECTS",
            description:
              "Développez des compétences de leadership pour les marchés internationaux, la stratégie et les opérations globales.",
            bullets: [
              "MBA avec spécialisation en management international.",
              "90 crédits ECTS.",
              "Conçu pour des carrières internationales.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with IT Management - 90 crédits ECTS",
            description:
              "Associez une formation business de haut niveau au management technologique et à la stratégie IT.",
            bullets: [
              "MBA avec parcours en management des technologies de l’information.",
              "90 crédits ECTS.",
              "Très adapté aux rôles de transformation digitale.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Organisational Psychology - 90 crédits ECTS",
            description:
              "Apprenez à diriger les organisations grâce à la compréhension des personnes, des comportements et de la stratégie au travail.",
            bullets: [
              "MBA avec spécialisation en psychologie organisationnelle.",
              "90 crédits ECTS.",
              "Conçu pour les rôles en leadership et stratégie humaine.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Supply Chain Management - 90 crédits ECTS",
            description:
              "Concentrez-vous sur le leadership en chaîne d’approvisionnement, opérations, logistique et efficacité.",
            bullets: [
              "MBA avec parcours en supply chain management.",
              "90 crédits ECTS.",
              "Idéal pour le leadership en opérations et logistique.",
            ],
          },
        ],
      },
    },

   
  },






















  en: {
    academySite: {


     contactFloatingButton: {
    whatsapp: "WhatsApp",
    sendEmail: "Send Email",
    whatsappMessage:
      "Hello, I would like to get more information about iDual Academy.",
    emailSubject: "Inquiry about iDual Academy",
  },


      nav: {
        home: "Home",
        bachelor: "Bachelor",
        master: "Master",
        mba: "MBA",
        about: "About",
      },

      language: {
        english: "English",
        french: "French",
        shortEn: "EN",
        shortFr: "FR",
        selectLanguage: "Select language",
      },

      hero: {
        applyNow: "Apply Now",
        apply: "Apply",
        requestInformation: "Request Information",
        requestFreeInformation: "Request Free Information",
        aboutUs: "About Us",
        whatsappMessage:
          "Hello, I would like to get more information about iDual Academy.",
        titleLine1: "Study from Cameroon and",
        titleLine2: "earn a recognized German degree",
        titleLine3: "with a scholarship at Germany's",
        titleLine4: "IU",
        subtitle: "IU International University of Applied Sciences.",
      },

      aboutSection: {
        title: "About International iDual Academy, Cameroon",
        paragraph1: {
          part1: "International iDual Academy",
          part2:
            ", Cameroon supports students from admission to graduation at ",
          part3: "IU International University of Applied Sciences, Germany.",
        },
        paragraph2: {
          part1: "Our model is built on the ",
          part2: "dual-study approach",
          part3:
            ": from day one, students begin their journey with both their academic studies and a company placement. This allows them to grow in the classroom and in the professional world at the same time.",
        },
        paragraph3: {
          part1:
            "Rather than graduating with only a qualification, students graduate with a ",
          part2: "recognized German degree",
          part3: ", ",
          part4: "practical company experience",
          part5:
            ", and the confidence to demonstrate what they can do. That is the strength of the iDual pathway.",
        },
        paragraph4: {
          part1:
            "We also assist students in identifying and applying for ",
          part2: "scholarship opportunities",
          part3: " offered by ",
          part4: "IU International University of Applied Sciences.",
        },
      },

      whyChooseUs: {
        heading: "Why Choose Us?",
        cards: [
          {
            id: "01",
            title: "Prepare for Germany",
            description:
              "Use your studies to prepare for academic and professional opportunities in Germany.",
          },
          {
            id: "02",
            title: "Scholarship Opportunity",
            description:
              "Opportunity to study on scholarship from €0.",
          },
          {
            id: "03",
            title: "50% Study, 50% Hands-On Experience",
            description:
              "Combine academic learning with practical company experience that prepares you for the real world.",
          },
        ],
      },


      


      studyPrograms: {
        heading: "Our Study Programmes",
        tabs: {
          bachelor: "Bachelor",
          master: "Master",
          mba: "MBA",
        },
        exploreProgrammes: "Explore Programmes",
      },

      leadershipTeam: {
        heading: "Meet Our Leadership Team",
        members: [
          {
            id: "andre",
            prefix: "Dipl. Ing",
            name: "André Noubissi",
            role: "Coordinator & Co-founder",
            description:
              "Leading the vision, partnerships, and international growth of iDual Academy.",
          },
          {
            id: "stanley",
            prefix: "Prof. Dr.-Ing.",
            name: "Stanley Mungwe",
            role: "Dean of Studies & Co-Founder",
            description:
              "Overseeing academic quality, student guidance, and program excellence.",
          },
          {
            id: "christian",
            prefix: "",
            name: "OSSONO ONDOUA Christian Charles, MBA",
            role: "Secretary General",
            description:
              "Supporting institutional coordination and administrative excellence at iDual Academy.",
          },
        ],
      },

      accreditations: {
        heading: "Accreditations",
        description: {
          cameroonLabel: "Cameroon: ",
          cameroonPart1:
            "International iDual Academy operates under the ",
          cameroonPart2:
            "Ministry of Higher Education in Cameroon",
          cameroonPart3: " under Authorization ",
          cameroonPart4:
            "No°: 23-07753/L/MINESUP/SG/DDES/ESUP/SDA/NS",
          cameroonPart5: ".",
          germanyLabel: "Germany: ",
          germanyPart1:
            "International iDual Academy Bachelor's, Master's, and MBA programmes are offered exclusively under ",
          germanyPart2:
            "IU International University of Applied Sciences, Germany.",
        },
        cards: [
          {
            id: "wr",
            title: "WR (Wissenschaftsrat)",
            subtitle:
              "German Council of Sciences and Humanities",
            description:
              "Institutional accreditation for non-state higher education institutions in Germany.",
          },
          {
            id: "german-accreditation-council",
            title: "German Accreditation Council",
            subtitle: "System Accreditation",
            description:
              "Confirms the university's quality assurance system meets German higher-education standards.",
          },
          {
            id: "fibaa-premium",
            title: "FIBAA Premium",
            subtitle: "Excellence in Digital Education",
            description:
              "Recognition for outstanding quality in digital teaching and student support.",
          },
          {
            id: "qs-stars",
            title: "QS Stars",
            subtitle: "Online Learning Rating",
            description:
              "A globally recognised university rating framework highlighting institutional strengths.",
          },
          {
            id: "wes",
            title: "WES",
            subtitle: "World Education Services",
            description:
              "Supports international recognition of IU programmes, especially for Canada and the United States.",
          },
          {
            id: "eqar",
            title: "EQAR",
            subtitle:
              "European Quality Assurance Register",
            description:
              "European trust marker connected to recognised higher-education quality assurance frameworks.",
          },
          {
            id: "bga",
            title: "BGA",
            subtitle:
              "Business Graduates Association",
            description:
              "Membership recognition linked to quality, innovation, and continuous improvement in business education.",
          },
          {
            id: "che",
            title: "CHE",
            subtitle: "Top Study Rating",
            description:
              "Recognition associated with strong student-focused ranking performance in Germany.",
          },
        ],
      },

      footer: {
        brandTitle: "International iDual Academy",
        brandSubtitle:
          "Study from Cameroon and earn a recognized German degree with strong academic guidance, scholarship support, and international opportunities.",
        contact: "Contact",
        address: "Address",
        directions: "Directions",
        openInGoogleMaps: "Open in Google Maps",
        call: "Call",
        whatsapp: "WhatsApp",
        email: "Email",
        copyright:
          "© 2026 International iDual Academy. All rights reserved.",
        whatsappMessage:
          "Hello International iDual Academy, I would like more information.",
      },

      bachelorPrograms: {
        leftGroup: [
          {
            title: "BSc Computer Science with AI - 180 ECTS credits",
            description:
              "Future-ready tech degrees enhanced with Artificial Intelligence.",
            bullets: [
              "Combine Computer Science with Artificial Intelligence.",
              "Career-focused teaching by industry-experienced professors.",
              "Three pathways available",
            ],
          },
          {
            title: "B.Sc. Computer Science - 180 ECTS credits",
            description:
              "Build strong foundations in software, systems, and modern computing.",
            bullets: [
              "Broad computer science curriculum.",
              "180 ECTS credits.",
              "Designed for versatile tech careers.",
            ],
          },
          {
            title:
              "B.Sc. Computer Science with Data Science - 180 ECTS credits",
            description:
              "Blend core computer science with data-driven analysis and decision-making.",
            bullets: [
              "Learn computing with data science focus.",
              "180 ECTS credits.",
              "Ideal for analytics and AI pathways.",
            ],
          },
        ],
        rightGroup: [
          {
            title: "B.A. Business Administration - 180 ECTS credits",
            description:
              "A strong business foundation for management, strategy, and leadership.",
            bullets: [
              "General business administration pathway.",
              "180 ECTS credits.",
              "Built for tomorrow’s business leaders.",
            ],
          },
          {
            title:
              "B.A. Business Administration with AI - 180 ECTS credits",
            description:
              "Combine business knowledge with the growing impact of artificial intelligence.",
            bullets: [
              "Business administration with AI focus.",
              "180 ECTS credits.",
              "Designed for digital business futures.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Business Analytics - 180 ECTS credits",
            description:
              "Learn how to use business data for planning, strategy, and smarter decisions.",
            bullets: [
              "Business administration with analytics focus.",
              "180 ECTS credits.",
              "Great for data-driven business roles.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Entrepreneurship - 180 ECTS credits",
            description:
              "Develop the mindset and skills needed to build, launch, and grow ventures.",
            bullets: [
              "Entrepreneurship-focused business degree.",
              "180 ECTS credits.",
              "Ideal for founders and innovators.",
            ],
          },
          {
            title:
              "B.A. Business Administration with International Management - 180 ECTS credits",
            description:
              "Prepare for leadership and management in global and cross-border business contexts.",
            bullets: [
              "International management specialisation.",
              "180 ECTS credits.",
              "Built for global business careers.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Logistics - 180 ECTS credits",
            description:
              "Focus on operations, supply chains, transport systems, and business efficiency.",
            bullets: [
              "Logistics-focused business pathway.",
              "180 ECTS credits.",
              "Strong fit for supply chain careers.",
            ],
          },
          {
            title:
              "B.A. Business Administration with Organisational Development and Change - 180 ECTS credits",
            description:
              "Learn how to lead transformation, organisational improvement, and change processes.",
            bullets: [
              "Organisational change specialisation.",
              "180 ECTS credits.",
              "Designed for modern leadership roles.",
            ],
          },
        ],
      },

      masterPrograms: {
        leftGroup: [
          {
            title: "M.Sc. Computer Science - 120 ECTS credits",
            description:
              "Advanced computing studies designed for deeper technical expertise and innovation.",
            bullets: [
              "Core master’s pathway in computer science.",
              "120 ECTS credits.",
              "Built for advanced technical careers.",
            ],
          },
          {
            title: "M.Sc. Cyber Security - 120 ECTS credits",
            description:
              "Specialised learning in digital security, threat protection, and modern cyber defence.",
            bullets: [
              "Cyber security-focused master’s pathway.",
              "120 ECTS credits.",
              "Designed for security and risk roles.",
            ],
          },
          {
            title:
              "M.A. International Management - 120 ECTS credits",
            description:
              "Develop global leadership, cross-border business thinking, and strategic management skills.",
            bullets: [
              "International management pathway.",
              "120 ECTS credits.",
              "Built for global leadership careers.",
            ],
          },
          {
            title:
              "M.A. International Management - 60 ECTS credits",
            description:
              "A shorter international management route for advanced professional development.",
            bullets: [
              "Accelerated international management pathway.",
              "60 ECTS credits.",
              "Ideal for focused postgraduate growth.",
            ],
          },
        ],
        rightGroup: [
          {
            title: "M.Sc. Computer Science - 120 ECTS credits",
            description:
              "A strong postgraduate route for advanced software, systems, and computing expertise.",
            bullets: [
              "Advanced computer science master’s degree.",
              "120 ECTS credits.",
              "Designed for specialist tech careers.",
            ],
          },
          {
            title:
              "M.Sc. Computer Science with AI - 120 ECTS credits",
            description:
              "Combine advanced computing with artificial intelligence methods and applications.",
            bullets: [
              "Computer science with AI specialisation.",
              "120 ECTS credits.",
              "Strong fit for intelligent systems careers.",
            ],
          },
          {
            title:
              "M.Sc. Computer Science with Business Analytics - 120 ECTS credits",
            description:
              "Blend computing knowledge with analytics for business strategy and decision-making.",
            bullets: [
              "Computer science with analytics focus.",
              "120 ECTS credits.",
              "Great for data-driven business technology roles.",
            ],
          },
          {
            title:
              "M.Sc. Computer Science with Data Science - 120 ECTS credits",
            description:
              "Develop advanced skills in computing, data analysis, and data-driven innovation.",
            bullets: [
              "Computer science with data science pathway.",
              "120 ECTS credits.",
              "Ideal for advanced data and AI careers.",
            ],
          },
        ],
      },

      mbaPrograms: {
        leftGroup: [
          {
            title:
              "MBA - Master of Business Administration - 90 ECTS credits",
            description:
              "A comprehensive MBA designed to strengthen leadership, strategy, and business decision-making.",
            bullets: [
              "Comprehensive MBA pathway.",
              "90 ECTS credits.",
              "Built for future business leaders.",
            ],
          },
          {
            title: "MBA - One-year MBA - 60 ECTS credits",
            description:
              "An accelerated MBA option for focused postgraduate business development.",
            bullets: [
              "Accelerated one-year MBA route.",
              "60 ECTS credits.",
              "Ideal for fast-track professional growth.",
            ],
          },
        ],
        rightGroup: [
          {
            title:
              "MBA - Masters of Business Administration with Artificial Intelligence - 90 ECTS credits",
            description:
              "Combine MBA-level business leadership with the growing impact of artificial intelligence.",
            bullets: [
              "MBA with AI specialisation.",
              "90 ECTS credits.",
              "Designed for digital business leadership.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Business Analytics - 90 ECTS credits",
            description:
              "Develop management skills with strong analytical thinking for modern business decisions.",
            bullets: [
              "MBA with Business Analytics focus.",
              "90 ECTS credits.",
              "Built for data-driven leadership roles.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Engineering Management - 90 ECTS credits",
            description:
              "Blend business administration with engineering leadership, operations, and project oversight.",
            bullets: [
              "MBA with Engineering Management pathway.",
              "90 ECTS credits.",
              "Strong fit for technical leadership careers.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Finance & Accounting - 90 ECTS credits",
            description:
              "Strengthen financial, accounting, and strategic management skills at MBA level.",
            bullets: [
              "MBA with Finance & Accounting focus.",
              "90 ECTS credits.",
              "Designed for finance leadership roles.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Healthcare Management - 90 ECTS credits",
            description:
              "Prepare for leadership in healthcare systems, operations, and service management.",
            bullets: [
              "MBA with Healthcare Management pathway.",
              "90 ECTS credits.",
              "Ideal for health sector leadership.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Human Resource Management - 90 ECTS credits",
            description:
              "Develop leadership skills in people management, organisational development, and HR strategy.",
            bullets: [
              "MBA with HR Management specialisation.",
              "90 ECTS credits.",
              "Built for people and culture leadership.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with International Management - 90 ECTS credits",
            description:
              "Build business leadership skills for international markets, strategy, and global operations.",
            bullets: [
              "MBA with International Management focus.",
              "90 ECTS credits.",
              "Designed for global business careers.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with IT Management - 90 ECTS credits",
            description:
              "Combine executive business education with technology management and IT strategy.",
            bullets: [
              "MBA with IT Management pathway.",
              "90 ECTS credits.",
              "Strong fit for digital transformation roles.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Organisational Psychology - 90 ECTS credits",
            description:
              "Learn to lead organisations through people insight, behaviour, and workplace strategy.",
            bullets: [
              "MBA with Organisational Psychology focus.",
              "90 ECTS credits.",
              "Built for leadership and people strategy roles.",
            ],
          },
          {
            title:
              "MBA - Master of Business Administration with Supply Chain Management - 90 ECTS credits",
            description:
              "Focus on business leadership in supply chains, operations, logistics, and efficiency.",
            bullets: [
              "MBA with Supply Chain Management pathway.",
              "90 ECTS credits.",
              "Ideal for operations and logistics leadership.",
            ],
          },
        ],
      },
    },

    
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLang] = useState("fr");

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLang = await AsyncStorage.getItem("appLanguage");
        if (savedLang && translations[savedLang]) {
          setCurrentLang(savedLang);
        }
      } catch (error) {
        console.error("Error loading language:", error);
      }
    };

    loadLanguage();
  }, []);

  const setLanguage = async (lang) => {
    if (translations[lang]) {
      setCurrentLang(lang);
      try {
        await AsyncStorage.setItem("appLanguage", lang);
      } catch (error) {
        console.error("Error saving language:", error);
      }
    }
  };

  const t = (key, params = {}) => {
    const parts = key.split(".");
    let value = translations[currentLang];

    for (const p of parts) {
      value = value?.[p];
    }

    if (typeof value === "string") {
      return value.replace(/\{\{(\w+)\}\}/g, (match, paramName) => {
        return params[paramName] !== undefined ? params[paramName] : match;
      });
    }

    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within LanguageProvider");
  }
  return context;
}