// Demo Cases for Hackthon & Judge Evaluation

export const DEMO_CASES = [
  {
    id: 'demo-tomato-1',
    title: 'Tomato — Early Blight',
    crop: 'Tomato',
    location: 'Nashik, Maharashtra',
    image: './public/assets/tomato.png',
    symptoms: 'Dark spots on lower leaves with yellow halos, slight leaf curling',
    description: 'Noticed dark brown concentric spots on bottom leaves after recent rainfall.',
    diagnosis: {
      crop: 'Tomato',
      diagnosis: 'Early Blight (Alternaria solani)',
      confidence: 0.92,
      severity: 'Moderate',
      symptoms: [
        'Concentric dark brown circular spots ("bullseye" pattern) on older lower leaves',
        'Distinct yellowing halo around affected spots',
        'Premature defoliation starting from lower canopy'
      ],
      recommendedActions: {
        immediate: [
          'Remove heavily affected lower leaves and dispose of them far from field.',
          'Prune lower 12 inches of foliage to improve airflow and cut ground humidity.',
          'Avoid overhead spray irrigation; switch to drip or base soil watering.'
        ],
        culturalBiological: [
          'Apply compost tea or Trichoderma viride bio-fungicide to soil surface.',
          'Mulch around plant bases with clean straw to block fungal spores splashing from soil.'
        ],
        chemicalAdvisory: 'For chemical treatment, consult your local agricultural officer or use a locally approved copper-based or systemic fungicide according to its label.'
      },
      warning: 'Rainfall expected later today. Avoid foliar spray immediately before rain to prevent wash-off.'
    }
  },
  {
    id: 'demo-rice-1',
    title: 'Rice — Rice Blast',
    crop: 'Rice',
    location: 'Thanjavur, Tamil Nadu',
    image: './public/assets/rice.png',
    symptoms: 'Spindle-shaped grey lesions with brown borders on leaf blades',
    description: 'Diamond-shaped spots spreading rapidly on paddy leaves during high humidity.',
    diagnosis: {
      crop: 'Rice',
      diagnosis: 'Rice Blast (Magnaporthe oryzae)',
      confidence: 0.89,
      severity: 'High',
      symptoms: [
        'Spindle or diamond-shaped lesions with whitish-grey center and reddish-brown margin',
        'Coalescing spots causing leaf tip drying and blighting',
        'Enhanced severity under high nitrogen fertilizer levels'
      ],
      recommendedActions: {
        immediate: [
          'Avoid excessive top-dressing of nitrogenous fertilizers immediately.',
          'Maintain steady field water depth without causing prolonged field drying.',
          'Remove heavily infected tillers from field margins.'
        ],
        culturalBiological: [
          'Apply Pseudomonas fluorescens bio-agent as foliar spray during cool hours.',
          'Use resistant crop varieties for upcoming planting cycles.'
        ],
        chemicalAdvisory: 'For chemical treatment, consult your local agricultural officer or use a locally approved product according to its label.'
      },
      warning: 'High humidity (>85%) speeds up blast spore germination. Monitor field daily.'
    }
  },
  {
    id: 'demo-cotton-1',
    title: 'Cotton — Leaf Spot',
    crop: 'Cotton',
    location: 'Warangal, Telangana',
    image: './public/assets/cotton.png',
    symptoms: 'Angular brown spots with purple margins on leaves',
    description: 'Reddish-brown spots appearing on mid-season cotton crop after heavy rain.',
    diagnosis: {
      crop: 'Cotton',
      diagnosis: 'Alternaria / Cercospora Leaf Spot',
      confidence: 0.94,
      severity: 'Moderate',
      symptoms: [
        'Small circular to angular reddish-brown spots on leaf blade',
        'Centers of mature spots become pale grey and drop out (shot-hole effect)',
        'Premature leaf fall reducing photosynthetic capacity during boll formation'
      ],
      recommendedActions: {
        immediate: [
          'Destroy crop residues and infested leaves.',
          'Ensure optimal field drainage to avoid standing waterlogging.'
        ],
        culturalBiological: [
          'Maintain balanced potassium supply to bolster leaf tissue strength.',
          'Foliar spray of neem-based formulations at early disease onset.'
        ],
        chemicalAdvisory: 'For chemical treatment, consult your local agricultural officer or use a locally approved product according to its label.'
      },
      warning: 'Avoid chemical spraying when wind speeds exceed 15 km/h to prevent spray drift.'
    }
  },
  {
    id: 'demo-chilli-1',
    title: 'Chilli — Leaf Curl Disease',
    crop: 'Chilli',
    location: 'Guntur, Andhra Pradesh',
    image: './public/assets/chilli.png',
    symptoms: 'Upward puckering, severe curling, and stunted leaf size',
    description: 'Leaves curling upwards with yellowing veins and stunted plant growth.',
    diagnosis: {
      crop: 'Chilli',
      diagnosis: 'Chilli Leaf Curl Virus (Begomovirus)',
      confidence: 0.91,
      severity: 'High',
      symptoms: [
        'Upward curling, puckering, and thickening of leaf blades',
        'Shortened internodes leading to stunted bushy appearance',
        'Presence of vector insects (whiteflies/thrips) on underside of leaves'
      ],
      recommendedActions: {
        immediate: [
          'Rogue out and destroy severely virus-infected plants immediately to prevent field spread.',
          'Install yellow sticky traps (15-20 traps/acre) to catch whitefly vectors.'
        ],
        culturalBiological: [
          'Spray neem oil (5 ml/liter) mixed with soap solution on underside of leaves.',
          'Plant barrier crops like maize or sorghum around chilli plots.'
        ],
        chemicalAdvisory: 'For chemical treatment, consult your local agricultural officer or use a locally approved product according to its label.'
      },
      warning: 'Viruses cannot be cured directly; focus heavily on managing whitefly vector populations.'
    }
  }
];
