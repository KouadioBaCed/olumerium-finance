import type { FinancialSolution } from "@/types";

export const SOLUTIONS: FinancialSolution[] = [
  {
    slug: "investment-banking",
    number: "01",
    title: "Banque d’affaires",
    shortDescription:
      "Conseil en fusions-acquisitions, structuration et ingénierie financière.",
    description:
      "OLUMERIUM FINANCE accompagne les entreprises et les institutions dans leurs opérations de fusions-acquisitions, de restructuration et d’ingénierie financière, avec une exigence de rigueur et de confidentialité propre aux opérations de banque d’affaires.",
    expertise: [
      "Conseil en fusions et acquisitions",
      "Structuration d’opérations financières complexes",
      "Ingénierie financière et évaluation d’entreprises",
      "Accompagnement des opérations de restructuration",
    ],
    approach: [
      "Analyse approfondie de la situation financière et stratégique",
      "Structuration d’une solution adaptée aux objectifs du client",
      "Coordination des parties prenantes et des conseils juridiques",
      "Exécution rigoureuse et confidentielle de l’opération",
    ],
    needs: [
      "Cession ou acquisition d’entreprise",
      "Rapprochement stratégique entre entités",
      "Restructuration financière",
      "Évaluation et due diligence",
    ],
    sectors: ["Infrastructures", "Industrie", "Énergie", "Télécoms"],
    icon: "landmark",
  },
  {
    slug: "project-finance",
    number: "02",
    title: "Financement de projets",
    shortDescription:
      "Financement structuré de projets d’infrastructures, d’énergie, d’agro-industrie et d’industries.",
    description:
      "Nous structurons des solutions de financement adaptées aux projets d’envergure — infrastructures, énergie, agro-industrie et industries — en mobilisant les instruments et partenaires financiers appropriés à chaque projet.",
    expertise: [
      "Structuration de financements de projets d’infrastructures",
      "Montages financiers pour projets énergétiques",
      "Financement de projets agro-industriels et industriels",
      "Coordination avec les institutions financières de développement",
    ],
    approach: [
      "Étude de faisabilité financière du projet",
      "Structuration du montage financier optimal",
      "Mobilisation des partenaires financiers appropriés",
      "Suivi de la mise en œuvre jusqu’au bouclage financier",
    ],
    needs: [
      "Financement d’infrastructures structurantes",
      "Développement de projets énergétiques",
      "Financement de projets agro-industriels",
      "Financement de projets industriels",
    ],
    sectors: ["Infrastructures", "Énergie", "Agro-industrie", "Industrie"],
    icon: "hard-hat",
  },
  {
    slug: "private-equity",
    number: "03",
    title: "Capital-investissement",
    shortDescription:
      "Investissements en fonds propres pour stimuler la croissance et l’innovation.",
    description:
      "OLUMERIUM FINANCE mobilise des investissements en fonds propres et quasi-fonds propres pour accompagner la croissance, la transformation et l’innovation des entreprises à fort potentiel.",
    expertise: [
      "Investissements en fonds propres et quasi-fonds propres",
      "Accompagnement de la croissance des entreprises",
      "Structuration de tours de financement",
      "Création de valeur actionnariale à long terme",
    ],
    approach: [
      "Analyse du potentiel de croissance et du positionnement",
      "Structuration de l’opération d’investissement",
      "Accompagnement stratégique post-investissement",
      "Pilotage de la création de valeur et de la sortie",
    ],
    needs: [
      "Renforcement des fonds propres",
      "Financement de la croissance",
      "Accompagnement d’une transformation stratégique",
      "Préparation d’une levée de fonds ultérieure",
    ],
    sectors: ["Technologies", "Industrie", "Commerce", "Santé"],
    icon: "trending-up",
  },
  {
    slug: "financial-advisory",
    number: "04",
    title: "Conseil financier",
    shortDescription:
      "Accompagnement stratégique et optimisation de la performance financière.",
    description:
      "Nous accompagnons les dirigeants et les institutions dans leurs décisions financières stratégiques, avec un conseil indépendant orienté vers l’optimisation de la performance et la maîtrise des risques.",
    expertise: [
      "Conseil en stratégie financière",
      "Optimisation de la structure financière",
      "Analyse et gestion des risques financiers",
      "Accompagnement à la prise de décision stratégique",
    ],
    approach: [
      "Diagnostic financier et stratégique approfondi",
      "Recommandations adaptées aux objectifs de l’organisation",
      "Accompagnement à la mise en œuvre des recommandations",
      "Suivi de la performance financière",
    ],
    needs: [
      "Optimisation de la performance financière",
      "Structuration financière stratégique",
      "Gestion des risques financiers",
      "Accompagnement des décisions d’investissement",
    ],
    sectors: ["Infrastructures", "Immobilier", "Commerce", "Éducation"],
    icon: "compass",
  },
  {
    slug: "asset-management",
    number: "05",
    title: "Gestion d’actifs",
    shortDescription:
      "Gestion professionnelle et sécurisée de portefeuilles diversifiés.",
    description:
      "OLUMERIUM FINANCE propose une gestion professionnelle de portefeuilles diversifiés, fondée sur une approche disciplinée et une gestion rigoureuse des risques.",
    expertise: [
      "Gestion de portefeuilles diversifiés",
      "Allocation d’actifs adaptée aux objectifs des clients",
      "Suivi et gestion des risques de portefeuille",
      "Reporting financier régulier et transparent",
    ],
    approach: [
      "Compréhension des objectifs et de la tolérance au risque",
      "Construction d’une stratégie d’allocation adaptée",
      "Gestion active et discipline de suivi",
      "Reporting transparent et régulier",
    ],
    needs: [
      "Gestion de trésorerie et de portefeuille",
      "Diversification d’actifs financiers",
      "Structuration d’une stratégie de placement",
      "Suivi et reporting de portefeuille",
    ],
    sectors: ["Immobilier", "Industrie", "Technologies", "Commerce"],
    icon: "pie-chart",
  },
  {
    slug: "fundraising",
    number: "06",
    title: "Levée de fonds",
    shortDescription:
      "Accès aux marchés financiers et mobilisation de capitaux internationaux.",
    description:
      "Nous accompagnons les entreprises et les institutions dans l’accès aux marchés financiers et la mobilisation de capitaux auprès de partenaires financiers internationaux.",
    expertise: [
      "Structuration d’opérations de levée de fonds",
      "Accès aux marchés financiers internationaux",
      "Mobilisation de capitaux auprès d’investisseurs institutionnels",
      "Préparation de la documentation financière et stratégique",
    ],
    approach: [
      "Élaboration de la stratégie de levée de fonds",
      "Préparation du dossier et du positionnement financier",
      "Mise en relation avec les partenaires financiers pertinents",
      "Accompagnement jusqu’au closing de l’opération",
    ],
    needs: [
      "Mobilisation de capitaux pour la croissance",
      "Financement de projets structurants",
      "Accès à de nouveaux partenaires financiers",
      "Structuration d’une opération de levée de fonds",
    ],
    sectors: ["Infrastructures", "Énergie", "Technologies", "Agro-industrie"],
    icon: "line-chart",
  },
  {
    slug: "sustainable-finance",
    number: "07",
    title: "Finance durable",
    shortDescription:
      "Solutions d’investissement responsable et financement à impact.",
    description:
      "OLUMERIUM FINANCE développe des solutions de finance durable, conciliant performance financière et impact positif sur les économies, les communautés et l’environnement.",
    expertise: [
      "Structuration de financements à impact",
      "Investissement responsable et durable",
      "Intégration de critères environnementaux et sociaux",
      "Accompagnement de projets à forte utilité durable",
    ],
    approach: [
      "Évaluation de l’impact environnemental et social",
      "Structuration d’un financement responsable adapté",
      "Mobilisation de partenaires engagés en finance durable",
      "Suivi de l’impact généré dans la durée",
    ],
    needs: [
      "Financement de projets à impact",
      "Structuration d’investissements responsables",
      "Accompagnement de projets de transition énergétique",
      "Financement d’initiatives à utilité sociale ou environnementale",
    ],
    sectors: ["Énergie", "Agro-industrie", "Santé", "Éducation"],
    icon: "leaf",
  },
];

export function getSolutionBySlug(slug: string): FinancialSolution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
