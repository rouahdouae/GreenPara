// Catalogue produits (mettez vos prix et images réelles)
// image: nom de fichier de la photo du produit (placé à côté de index.html)
const products = [
  // LA ROCHE POSAY products



  {
    id:90,
    name: "Lipikar Surgras Pain Dermatologique",
    category: "Nettoyant Corps",
    description: "Pain dermatologique surgras anti-dessèchement, enrichi en lipides. Pour peaux sensibles et sèches (enfants & adultes).",
    price: 90.00,
    promo: "-30%",
    image: "photos/1/savon.jpg",
    },
    {
    id: 91,
    name: "Effaclar Gel Moussant Purifiant",
    category: "Nettoyant Visage",
    description: "Gel moussant purifiant sans savon et sans parabène pour peaux grasses et sensibles à tendance acnéique.",
    price: 160.00,
    promo: "-30%",
    image: "photos/1/effaclar gel 200.jpg",
    },
    {
    id: 92,
    name: "Effaclar Gel Moussant Microbiome",
    category: "Nettoyant Visage",
    description: "Gel moussant purifiant qui équilibre le pH de la peau et respecte le microbiome cutané.",
    price:230.00,
    promo: "-30%",
    image: "photos/1/effaclar M 400.jpg",
    },
    {
    id: 93,
    name: "Effaclar Gel Purifiant Micro-Peeling",
    category: "Soin Peaux à Problèmes",
    description: "Gel purifiant micro-peeling à l'acide salicylique et LHA pour imperfections sévères et persistantes.",
    price: 255.00,
    promo: "-30%",
    image: "photos/1/effaclar exf 400.jpg",
    },
    {
      id: 100,
      name: "Effaclar Duo(+) Anti-Imperfections Correcteur",
      category: "Soin Peaux à Problèmes",
      description: "Soin correcteur anti-imperfections désincrustant et anti-marques pour peaux à tendance acnéique.",
      price: 190.00,
      promo: "-30%",
      image: "photos/1/duo 30spf.jpg",
      },


      {
        id: 94,
        name: "Anthelios UVMUNE 400 Crème Hydratante Teintée SPF50+",
        category: "Soin Solaire Visage",
        description: "Crème hydratante très haute protection SPF50+ avec protection anti-oxydante et Ultra Long UVA.",
        price: 180.00,
        promo: "-30%",
        image: "photos/1/anthe peau seche teinte.jpg",
        },
        {
        id: 95,
        name: "Anthelios UVMUNE 400 Dermo-Pediatrics Fluide Invisible SPF50+",
        category: "Soin Solaire Enfant",
        description: "Fluide invisible ultra-résistant SPF50+ avec protection Ultra Long UVA, spécialement conçu pour la peau des enfants.",
        price: 210.00,
        promo: null,
        image: "photos/1/anthe pedia 40.jpg",
        },
        {
        id: 96,
        name: "Anthelios UVMUNE 400 SPF50+ Teinté",
        category: "Soin Solaire Visage",
        description: "Très haute protection SPF50+ teintée avec technologie UVMUNE 400 pour une protection large spectre contre les UVA/UVB.",
        price: 180.00,
        promo: "-30%",
        image: "photos/1/anthelio grasse teinte.jpg"
        },
        {
        id: 97,
        name: "Anthelios Anti-Brillance SPF50+ Fluide Matifiant",
        category: "Soin Solaire Visage",
        description: "Fluide SPF50+ à finition toucher sec et effet matifiant, contrôle la brillance des peaux grasses à mixtes.",
        price: 180.00,
        promo: "-30%",
        image: "photos/1/anthe peaux grasse.jpg"
        },
        {
        id: 98,
        name: "Anthelios UVMUNE 400 Fluide Teinté SPF50+",
        category: "Soin Solaire Teinté",
        description: "Fluide teinté très haute protection SPF50+ avec protection anti-oxydante et Ultra Long UVA.",
        price: 200.00,
        promo: "-25%",
        image: "photos/1/antheliose fluide teinte.jpg",
        },
        {
        id: 99,
        name: "Cicaplast Baume B5+ Ultra-Réparateur",
        category: "Soin Réparateur Apaisant",
        description: "Baume ultra-réparateur apaisant et protecteur avec Panthénol 5%, Madécassoside et Tribioma.",
        price: 170.00,
        promo: "-30%",
        image: "photos/1/b5 spf50.jpg",
        },


  {
    id: 1,
    name: "Effaclar Gel Moussant",
    category: "Effaclar",
    description: "Gel nettoyant purifiant pour peaux grasses et acnéiques.",
    price: 180.00,
    promo: "-30%",
    image: "photos/1/effaclar exf.jpg",
  },
  {
    id: 2,
    name: "Effaclar H Iso-Biome",
    category: "Effaclar",
    description: "Soin lavant apaisant pour peaux fragilisées par traitements anti-acné.",
    price: 238.00,
    promo: "-30%",
    image: "photos/1/Effaclar h 400.jpg",
  },
  {
    id: 3,
    name: "Effaclar Duo (+M)",
    category: "Effaclar",
    description: "Soin correcteur anti-imperfections et anti-marques.",
    price: 185.00,
    promo: "-30%",
    image: "photos/1/effaclar duo +.jpg",
  },
  {
    id: 4,
    name: "Effaclar Mat",
    category: "Effaclar",
    description: "Soin hydratant matifiant anti-brillance.",
    price: 165.00,
    promo: "-30%",
    image: "photos/1/effaclar mat.jpg",
  },
  {
    id: 5,
    name: "Effaclar Sérum Ultra Concentré",
    category: "Effaclar",
    description: "Sérum peeling anti-imperfections.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/Effaclar serum.jpg",
  },
  {
    id: 6,
    name: "Effaclar A.I",
    category: "Effaclar",
    description: "Traitement ciblé anti-boutons.",
    price: 147.50,
    promo: "-30%",
    image: "photos/1/effaclar a.i.jpg",
  },

 
  {
    id: 7,
    name: "Toleriane Dermo-Cleanser",
    category: "Toleriane",
    description: "Lait nettoyant haute tolérance pour peaux sensibles.",
    price: 165.00,
    promo: "-30%",
    image: "photos/1/toleriane lait.jpg",
  },
 
  {
    id: 9,
    name: "Toleriane Sensitive",
    category: "Toleriane",
    description: "Crème hydratante apaisante visage.",
    price: 150.00,
    promo: "-30%",
    image: "photos/1/tole sensitive creme.jpg",
  },
  {
    id: 10,
    name: "Toleriane Sensitive Riche",
    category: "Toleriane",
    description: "Crème nourrissante pour peaux sèches et sensibles.",
    price: 150.00,
    promo: "-30%",
    image: "photos/1/tole sensitive riche.jpg",
  },
  {
    id: 11,
    name: "Toleriane Ultra",
    category: "Toleriane",
    description: "Soin apaisant anti-irritations et rougeurs.",
    price: 228.00,
    promo: "-30%",
    image: "photos/1/tolerian ultra.jpg",
  },
  {
    id: 12,
    name: "Toleriane Dermallergo",
    category: "Toleriane",
    description: "Soin hydratant pour peaux allergiques.",
    price: 228.00,
    promo: "-30%",
    image: "photos/1/Toleriance dermallergo.jpg",
  },

  {
    id: 13,
    name: "Cicaplast Baume B5+",
    category: "Cicaplast",
    description: "Baume réparateur apaisant multi-usages.",
    price: 180.00,
    promo: "-30%",
    image: "photos/1/CICAPLAST B5.jpg",
  },
  {
    id: 14,
    name: "Cicaplast Gel B5",
    category: "Cicaplast",
    description: "Gel réparateur pour cicatrices et irritations.",
    price: 140.00,
    promo: "-30%",
    image: "photos/1/cicaplast gel B5.jpg",
  },
  {
    id: 15,
    name: "Cicaplast Lèvres",
    category: "Cicaplast",
    description: "Baume réparateur pour lèvres abîmées.",
    price: 80.00,
    promo: "-30%",
    image: "photos/1/cicaplast levres.jpg",
  },
  {
    id: 16,
    name: "Cicaplast Mains",
    category: "Cicaplast",
    description: "Crème barrière réparatrice pour mains sèches.",
    price: 105.00,
    promo: "-30%",
    image: "photos/1/cica mains.jpg",
  },

  {
    id: 17,
    name: "Anthelios UVMune 400 Fluide SPF50+",
    category: "Anthelios",
    description: "Protection solaire invisible très haute protection.",
    price: 180.00,
    promo: "-30%",
    image: "photos/1/antheliose fluide.jpg",
  },
  {
    id: 18,
    name: "Anthelios Crème Hydratante SPF50+",
    category: "Anthelios",
    description: "Crème solaire pour peaux sèches et sensibles.",
    price: 180.00,
    promo: "-30%",
    image: "photos/1/anthe peaux seche.jpg",
  },
  {
    id: 19,
    name: "Anthelios Age Correct SPF50",
    category: "Anthelios",
    description: "Soin solaire anti-âge haute protection.",
    price: 273.00,
    promo: "-30%",
    image: "photos/1/anthe anti age.jpg",
  },
  {
    id: 20,
    name: "Anthelios Pigment Correct SPF50+",
    category: "Anthelios",
    description: "Protection solaire anti-taches.",
    price: 195,
    promo: "-30%",
    image: "photos/1/anthe anti tache.jpg",
  },
  {
    id: 21,
    name: "Anthelios Dermo-Pediatrics SPF50+",
    category: "Anthelios",
    description: "Protection solaire pour enfants.",
    price: 250.00,
    promo: "-30%",
    image: "photos/1/anthe pedia 200.jpg",
  },



  {
    id: 23,
    name: "Lipikar Baume AP+M",
    category: "Lipikar",
    description: "Baume relipidant anti-démangeaisons 400ml.",
    price: 273.00,
    promo: "-30%",
    image: "photos/1/Lipikar baume ap+.jpg",
  },
  {
    id: 24,
    name: "Lipikar Lait",
    category: "Lipikar",
    description: "Lait corporel hydratant 48h 400ml.",
    price: 228.00,
    promo: "-30%",
    image: "photos/1/LIPIKAR lait.jpg",
  },
  {
    id: 25,
    name: "Lipikar Huile Lavante AP+",
    category: "Lipikar",
    description: "Huile nettoyante relipidante 400ml.",
    price: 173.00,
    promo: "-30%",
    image: "photos/1/lipikar huile lavant ap+.jpg",
  },
  {
    id: 26,
    name: "Lipikar Gel Lavant",
    category: "Lipikar",
    description: "Gel nettoyant doux corps et visage 400ml.",
    price: 123.00,
    promo: "-30%",
    image: "photos/1/LIpikar gel lavant.jpg",
  },
  {
    id: 27,
    name: "Lipikar Syndet AP+",
    category: "Lipikar",
    description: "Crème lavante pour peaux atopiques 400ml.",
    price: 230.00,
    promo: "-30%",
    image: "photos/1/lipikar sendent ap+.jpg",
  },
  {
    id: 73,
    name: "Lipikar Syndet AP+",
    category: "Lipikar",
    description: "Crème lavante pour peaux atopiques 200ml.",
    price: 150.00,
    promo: "-30%",
    image: "photos/1/lipikar sendent ap+.jpg",
  },


  {
    id: 28,
    name: "Hyalu B5 Sérum",
    category: "Actifs visage",
    description: "Sérum anti-âge repulpant à l'acide hyaluronique.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/hyalu b5 serum.jpg",
  },
  {
    id: 29,
    name: "Hyalu B5 Crème",
    category: "Actifs visage",
    description: "Crème anti-rides hydratante.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/hyalu b5 creme.jpg",
  },
  {
    id: 30,
    name: "Retinol B3 Sérum",
    category: "Actifs visage",
    description: "Sérum anti-rides régénérant.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/retinol b3.jpg",
  },
  {
    id: 31,
    name: "Pure Vitamin C10",
    category: "Actifs visage",
    description: "Sérum éclat et anti-fatigue.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/vitamin c10.jpg",
  },
  {
    id: 32,
    name: "Niacinamide 10",
    category: "Actifs visage",
    description: "Sérum correcteur anti-taches.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/niacinamide 10.jpg",
  },
  {
    id: 33,
    name: "Mela B3 Sérum",
    category: "Actifs visage",
    description: "Sérum anti-taches et unifiant.",
    price: 400.00,
    promo: "-30%",
    image: "photos/1/Mela b3.jpg",
  },

  // Eau thermale
  {
    id: 34,
    name: "Eau Thermale La Roche-Posay",
    category: "Eau thermale",
    description: "Eau apaisante anti-irritations 150ml.",
    price: 139.00,
    promo: "-30%",
    image: "photos/1/L'eau thermal.jpg",
  },

  // Kerium (capillaire)
  {
    id: 35,
    name: "Kerium DS",
    category: "Kerium",
    description: "Shampooing traitant anti-pelliculaire.",
    price: 154.00,
    promo: "-30%",
    image: "photos/1/kerium gel.jpg",
  },
  {
    id: 36,
    name: "Kerium DS Creme",
    category: "Kerium",
    description: "soin visage apaisant pro-desquamant.",
    price: 154.00,
    promo: "-30%",
    image: "photos/1/kerium ds creme.jpg",
  },
















  // avene product

  
 
  {
    id: 39,
    name: "Cleanance Gel Nettoyant 200ml",
    category: "Cleanance",
    description: "Gel nettoyant purifiant pour peaux grasses et à imperfections.",
    price: 150.00,
    promo: "30%",
    image: "photos/2/cleanance gel nett 200ml.jpg",
  },
  {
    id: 36,
    name: "Cleanance Gel Nettoyant 400ml",
    category: "Cleanance",
    description: "Gel nettoyant purifiant pour peaux grasses et à imperfections.",
    price: 227.50,
    promo: "30%",
    image: "photos/2/avene clanance 400ml.jpg",
  },
  {
    id: 40,
    name: "Cleanance Comedomed",
    category: "Cleanance",
    description: "Soin concentré anti-boutons et points noirs.",
    price: 190.00,
    promo: "-30%",
    image: "photos/2/cleanance comedomed concentre.jpg",
  },
  {
    id: 49,
    name: "Cleanance Hydra Crème Lavante Apaisante",
    category: "Nettoyant",
    description: "Crème lavante apaisante pour peaux à imperfections irritées et desséchées par les traitements. Visage et corps.",
    price: 154.00,
    promo: "-30%",
    image: "photos/2/cleanance hydra 200ml.jpg",
    },
  
  {
    id: 41,
    name: "Cleanance Mat",
    category: "Cleanance",
    description: "Soin hydratant matifiant anti-brillance.",
    price: 139.00,
    promo: "-30%",
    image: "photos/2/cleanance mat lotion.jpg",
  },
  {
    id: 78,
    name: "Hydrance Sérum Concentré Hydratant",
    category: "Hydratant / Soin Visage",
    description: "Sérum concentré hydratant à l'eau thermale d'Avène pour une hydratation intense et durable.",
    price:216.00,
    promo: "-30%",
    image: "photos/2/hydranceboost serum.jpg",
    },
  
  {
    id: 43,
    name: "Hydrance Légère",
    category: "Hydrance",
    description: "Crème hydratante pour peaux sensibles normales à mixtes.",
    price: 170.00,
    promo: "-30%",
    image: "photos/2/avene legere.jpg",
  },
  {
    id: 70,
    name: "Cleanance Solaire SPF50+ - Anti-Imperfections & Anti-Brillance",
    category: "Soin Purifiant / Peaux à Problèmes",
    description: "Solaire SPF50+ pour peaux grasses à imperfections, réduit la brillance.",
    price: 205.00,
    promo: "30%",
    image: "photos/2/cleanance ecran solaire.jpg",
    },

    {
      id: 71,
      name: "Cleanance Serum Exfoliant",
      category: "Soin Peaux à Problèmes",
      description: "Sérum exfoliant pour réduire les imperfections et affiner la texture de la peau.",
      price:250.00,
      promo: "-30%",
      image: "photos/2/cleanance exfol serum.jpg",
      },
      {
        id: 50,
        name: "Cleanance Teinte Solaire SPF50+",
        category: "Soin Purifiant",
        description: "Cleanance Teinte solaire SPF50+ pour peaux grasses à imperfections.",
        price: 205.00,
        promo: "-30%",
        image: "photos/2/cleanance teinte.jpg",
        },

  {
    id: 46,
    name: "Cicalfate+ Crème Réparatrice",
    category: "Cicalfate",
    description: "Crème réparatrice apaisante pour peaux irritées.",
    price: 165.00,
    promo: "-30%",
    image: "photos/2/cicalfate creme.jpg",
  },
  {
    id: 47,
      name: "Cicalfate+ Crème Réparatrice Multi-Protectrice SPF50",
      category: "Soin Réparateur / Solaire",
      description: "Crème réparatrice et protectrice SPF50 pour peaux irritées exposées au soleil.",
      price: 135.00,
      promo: "-30%",
      image: "photos/2/cicalfate spf50.jpg",
      
 
  },

  {
    id: 53,
    name: "PhysioLift Sérum",
    category: "Anti-âge",
    description: "Sérum lissant et raffermissant anti-rides.",
    price: 339.46,
    promo: "-30%",
    image: "photos/2/physiolift.jpg",
  },

  {
    id: 55,
    name: "Fluide Solaire SPF50+",
    category: "Solaire",
    description: "Protection solaire fluide haute tolérance.",
    price: 180.00,
    promo: "",
    image: "photos/2/avene fluide.jpg",
  },
  {
    id:37 ,
    name: "Fluide teinte Solaire SPF50+",
    category: "Solaire",
    description: "Protection solaire fluide teinte haute tolérance.",
    price: 180.00,
    promo: "",
    image: "photos/2/fluide teinte.jpg",
  },
  {
    id: 56,
    name: "Crème Solaire SPF50+",
    category: "Solaire",
    description: "Crème solaire pour peaux sensibles sèches .",
    price: 200.00,
    promo: "-30%",
    image: "photos/2/solaire seche.jpg",
  },
  {
    id: 57,
    name: "Eau Thermale Avène",
    category: "Essentiels",
    description: "Eau thermale apaisante anti-irritations.",
    price: 80.00,
    promo: "-30%",
    image: "photos/2/l'eau thermale.jpg",
  },
  {
    id: 77,
    name: "Hyaluron Activ B3 Sérum Concentré Repulpant",
    category: "Soin Anti-Âge / Hydratant",
    description: "Sérum concentré repulpant à l'acide hyaluronique et vitamine B3 pour redensifier et hydrater la peau.",
    price: 325.50,
    promo: "-30%",
    image: "photos/2/hyaluron B3.jpg",
    },
  {
    id: 58,
    name: "Cold Cream",
    category: "Nutrition",
    description: "Crème nourrissante protectrice pour peaux sèches 40ml.",
    price: 95.00,
    promo: "-30%",
    image: "photos/2/cold cream.jpg",
  },
  {
    id: 76,
    name: "Spray Enfant Très Haute Protection SPF50+",
    category: "Soin Solaire Enfant",
    description: "Spray solaire SPF50+ très résistant à l'eau, spécialement formulé pour la peau sensible des enfants.",
    price: 277.20,
    promo: "-30%",
    image: "photos/2/CREME SOLAIRE pediat.jpg",
    },
  {
    id: 74,
    name: "Cold Cream",
    category: "Nutrition",
    description: "Crème nourrissante protectrice pour peaux sèches 100ml.",
    price: 181.00,
    promo: "-30%",
    image: "photos/2/cold cream.jpg",
  }
  ,
  {
    id: 75,
    name: "Crème Minérale Très Haute Protection SPF50+",
    category: "Soin Solaire",
    description: "Crème solaire minérale SPF50+ sans filtre chimique, pour peaux intolérantes. Large spectre UVA/UVB.",
    price: 180.00,
    promo: null,
    image: "photos/2/creme solaire miniral.jpg",
    },
  {
    id: 59,
    name: "Embellisseur Très Haute Protection",
    category: "Soin Solaire / Teinté",
    description: "Crème solaire très haute protection teintée pour unifier et embellir le teint.",
    price: 170.00,
    promo: "-30%",
    image: "photos/2/B-Protect.jpg",
    }
    ,

  {
    id: 44,
    name: "Hydrance Riche",
    category: "Hydrance",
    description: "Crème hydratante pour peaux sensibles sèches.",
    price: 171.00,
    promo: "-30%",
    image: "photos/2/hydra riche creme.jpg",
  },
  {
    id: 45,
    name: "Hydrance UV SPF30",
    category: "Hydrance",
    description: "Soin hydratant protecteur quotidien.",
    price: 0,
    promo: "",
    image: "photos/1/b5 spf50.jpg",
  },
  {
    id: 48,
    name: "XeraCalm A.D Baume Relipidant",
    category: "XeraCalm",
    description: "Baume anti-démangeaisons pour peaux très sèches et atopiques.",
    price: 237.30,
    promo: "-30%",
    image: "photos/2/xeracalm ad baume.jpg",
  },
  {
    id: 49,
    name: "XeraCalm A.D Crème Relipidante",
    category: "XeraCalm",
    description: "Crème nourrissante haute tolérance.",
    price: 237.30,
    promo: "-30%",
    image: "photos/2/xeracalm ad creme.jpg",
  },
  {
    id: 50,
    name: "XeraCalm A.D Huile Lavante",
    category: "XeraCalm",
    description: "Huile nettoyante nourrissante pour peaux sèches.",
    price: 206.00,
    promo: "-30%",
    image: "photos/2/xeracalm ad huile lavante.jpg",
  },
  {
    id: 51,
    name: "Tolérance Control Crème",
    category: "Tolérance",
    description: "Soin apaisant pour peaux hypersensibles.",
    price: 216.00,
    promo: "-30%",
    image: "photos/2/tolerance control creme.jpg",
  },
  {
    id: 52,
    name: "Tolérance Control Baume",
    category: "Tolérance",
    description: "Soin apaisant pour peaux très sèches et réactives.",
    price: 216.00,
    promo: "-30%",
    image: "photos/2/tolerance control baume.jpg",
  },
  {
    id: 79,
    name: "Activ Cg Sérum Correcteur Éclat",
    category: "Soin Anti-Âge / Éclat",
    description: "Sérum correcteur à la Vitamine Cg, Niacinamide et Bakuchiol pour unifier le teint, corriger les rides et atténuer les taches.",
    price: 280.00,
    promo: "-30%",
    image: "photos/2/vitamin activ c.jpg",
    },


    {
      id: 80,
      name: "TriXera Nutrition Lait Nutri-Fluide",
      category: "Corps & Visage",
      description: "Lait nutri-fluide pour le visage et le corps, spécialement formulé pour les peaux sensibles et sèches.",
      price: 140.00,
      promo: "-30%",
      image: "photos/2/trixera lait.jpg",
      },

      {
      id: 81,
      name: "Cold Crème Concentrée Mains 24H Nutrition",
      category: "Soin Mains",
      description: "Crème mains concentrée pour mains sèches à très sèches, nutrition intense 24h.",
      price: 90.00,
      promo: "-30%",
      image: "photos/2/cold cream mains.jpg",
      },
      {
      id: 82,
      name: "TriXera Nutrition Nettoyant Nutri-Fluide",
      category: "Nettoyant",
      description: "Nettoyant nutri-fluide pour le visage et le corps, idéal pour les peaux sensibles sèches à très sèches 400ml.",
      price: 170.00,
      promo: "-30%",
      image: "photos/2/trixera nettoyant.jpg",
      },
      {
      id: 83,
      name: "Tolérance Hydra-10 Fluide Hydratant",
      category: "Soin Hydratant Visage",
      description: "Fluide hydratant stérile pour peaux sensibles normales à mixtes, formule minimaliste sans conservateurs.",
      price: 239.00,
      promo: "-30%",
      image: "photos/2/tolerance hydra10.jpg",
      },
      {
      id: 84,
      name: "Antirougeurs Jour Emulsion Apaisante",
      category: "Soin Apaisant / Jour",
      description: "Emulsion apaisante de jour antioxydante pour peaux sensibles normales à mixtes sujettes aux rougeurs.",
      price: 170.00,
      promo: "-30%",
      image: "photos/2/antiroujgeurs jour.jpg",
      },
      {
      id: 85,
      name: "Sunsimed UV Protect",
      category: "Soin Solaire Préventif",
      description: "Protection médicale pour peaux sujettes aux troubles de la pigmentation (lentigo, mélasma). Prévient le photovieillissement et les taches UV.",
      price: 273.00,
      promo: "-30%",
      image: "photos/2/sunsimed.jpg",
      },
      {
      id: 86,
      name: "Gelée Gommant Douceur",
      category: "Gommage / Exfoliant",
      description: "Gelée gommante douce pour le visage, exfolie en douceur les peaux sensibles.",
      price: 188.00,
      promo: "-30%",
      image: "photos/2/gommage.jpg",
      },
      {
      id: 87,
      name: "TriXera Nutrition Baume Nutri-Fluide",
      category: "Corps & Visage",
      description: "Baume nutri-fluide sans parfum pour le visage et le corps, pour peaux sensibles sèches à très sèches.",
      price: 195.00,
      promo: "-30%",
      image: "photos/2/trixera nutri-fluide.jpg",
      }
];

// Gestion des favoris avec localStorage
const FAVORITES_KEY = "green_para_favorites";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

let favoritesIds = loadFavorites();

// Rendu des produits (les éléments peuvent ne pas exister sur toutes les pages)
const productGrid = document.getElementById("productGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const emptyState = document.getElementById("emptyState");
const favoritesEmptyState = document.getElementById("favoritesEmptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const showFavoritesToggle = document.getElementById("showFavoritesToggle");
const whatsappButton = document.getElementById("whatsappButton");
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function isFavorite(id) {
  return favoritesIds.includes(id);
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favoritesIds = favoritesIds.filter((favId) => favId !== id);
  } else {
    favoritesIds = [...favoritesIds, id];
  }
  saveFavorites(favoritesIds);
  renderProducts();
  renderFavoritesSection();
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const media = document.createElement("div");
  media.className = "product-media";

  const img = document.createElement("img");
  img.className = "product-image";
  img.src = product.image || "photos/logo.png";
  img.alt = product.name;
  img.onerror = function() {
    this.src = "photos/logo.png";
  };
  media.appendChild(img);

  const tag = document.createElement("div");
  tag.className = "product-tag";
  tag.textContent = product.category;

  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "product-description";
  desc.textContent = product.description;

  const footer = document.createElement("div");
  footer.className = "product-footer";

  const priceGroup = document.createElement("div");
  priceGroup.className = "price-group";

  const price = document.createElement("span");
  price.className = "price";
  if (product.price > 0) {
    price.textContent = product.price.toFixed(1) + " DH";
  } else {
    price.textContent = "Prix sur demande";
    price.style.color = "#6a7f76";
    price.style.fontSize = "0.85rem";
  }
  priceGroup.appendChild(price);

  if (product.promo) {
    const promo = document.createElement("span");
    promo.className = "promo-badge";
    promo.textContent = product.promo;
    priceGroup.appendChild(promo);
  }

  const favBtn = document.createElement("button");
  favBtn.className = "favorite-btn";
  if (isFavorite(product.id)) {
    favBtn.classList.add("active");
  }
  favBtn.setAttribute("aria-label", "Ajouter aux favoris");

  const heart = document.createElement("span");
  heart.textContent = isFavorite(product.id) ? "❤️" : "🤍";
  favBtn.appendChild(heart);

  favBtn.addEventListener("click", () => toggleFavorite(product.id));

  footer.appendChild(priceGroup);
  footer.appendChild(favBtn);

  card.appendChild(media);
  card.appendChild(tag);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(footer);

  return card;
}

function getFilteredProducts() {
  if (!searchInput || !categoryFilter || !showFavoritesToggle) {
    // Si on est sur une page sans barre de recherche, on retourne tous les produits
    return products;
  }
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const onlyFavorites = showFavoritesToggle.classList.contains("active");

  return products.filter((product) => {
    if (category && product.category !== category) {
      return false;
    }

    if (onlyFavorites && !isFavorite(product.id)) {
      return false;
    }

    if (!searchTerm) return true;

    const text =
      (product.name + " " + product.category + " " + product.description).toLowerCase();
    return text.includes(searchTerm);
  });
}

function renderProducts() {
  if (!productGrid || !emptyState) return;
  const filtered = getFilteredProducts();
  productGrid.innerHTML = "";

  if (!filtered.length) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((product) => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });
}

function renderFavoritesSection() {
  if (!favoritesGrid || !favoritesEmptyState) return;

  favoritesGrid.innerHTML = "";
  const favorites = products.filter((p) => isFavorite(p.id));

  if (!favorites.length) {
    favoritesEmptyState.style.display = "block";
    return;
  }

  favoritesEmptyState.style.display = "none";
  favorites.forEach((product) => {
    const card = createProductCard(product);
    favoritesGrid.appendChild(card);
  });
}

// Écouteurs d'évènements
if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderProducts();
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    renderProducts();
  });
}

if (showFavoritesToggle) {
  showFavoritesToggle.addEventListener("click", () => {
    showFavoritesToggle.classList.toggle("active");
    renderProducts();
  });
}

if (whatsappButton) {
  whatsappButton.addEventListener("click", () => {
    const phone = "212641381910"; // Numéro sans espaces ni tirets pour WhatsApp
    const message =
      "Bonjour, je viens de l'application Green Para Santé-Beauté et j'aimerais avoir des renseignements sur vos produits.";
    const url =
      "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
  });
}

// Initialisation (uniquement si les éléments sont présents sur la page)
renderProducts();
renderFavoritesSection();