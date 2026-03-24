export const restaurantData: any = {
  name: "La Piscine",
  address: "48 rue du Poteau, 75018 Paris",
  phone: " 01 53 41 60 55",
  email: "contact@comptoirquartier.fr",
  socials: {
    instagram: "https://instagram.com/votrebar",
    facebook: "https://facebook.com/votrebar",
  },
  hours: [
    { day: "Lundi", open: "08:00", close: "02:00" },
    { day: "Mardi", open: "08:00", close: "02:00" },
    { day: "Mercredi", open: "08:00", close: "02:00" },
    { day: "Jeudi", open: "08:00", close: "02:00" },
    { day: "Vendredi", open: "08:00", close: "02:00" },
    { day: "Samedi", open: "08:00", close: "02:00" },
    { day: "Dimanche", open: "08:00", close: "02:00" },
  ],
  hero: {
    headline: "Bistrot de quartier, cocktails maison, produits frais.",
    sub: "Cuisine du marché, carte courte et de saison.",
    cta: "Réserver",
  },
  sections: {
    about: {
      title: "Notre esprit",
      text: "Une cuisine simple et sincère, des produits locaux, une carte qui change au fil des arrivages.",
    },
  },
  menu: [
    {
      category: "Entrées",
      items: [
        {
          name: "Camembert Rôti - Miel",
          price: 10,
          desc: "Et ses toasts",
        },
        {
          name: "Crevettes sautées façon thaï",
          price: 9.5,
          desc: "",
        },
        {
          name: "Tomates Mozzarella Basilic",
          price: 10.5,
          desc: "",
        },
        {
          name: "Assiette de saumon d'Écosse au bois d'hêtre",
          price: 10.5,
          desc: "Toasts, fromage blanc, ciboulette",
        },
        {
          name: "Tartines avocat œuf fumé Féta",
          price: 9.5,
          desc: "",
        },
        {
          name: "Escargots de Bourgogne",
          price: undefined,
          desc: "Les 6: 8€ / Les 12: 15€",
        },
      ],
    },
    {
      category: "Les Planches",
      items: [
        {
          name: "Planche de charcuterie",
          price: 15,
          desc: "Jambon Serrano, saucisse sèche, saucisson, pâté, rillettes, jambon blanc, toasts de pain de campagne",
        },
        {
          name: "Planche de fromages",
          price: 14.9,
          desc: "Fourme d'Ambert, Cantal, Saint Nectaire, chèvre, Camembert",
        },
        {
          name: "Planche mixte charcuterie et fromages",
          price: 17.5,
          desc: "",
        },
        {
          name: "Planche de tapas",
          price: 14.5,
          desc: "Oignons frits, cheese sticks Mozza, wings de poulet, calamars frits",
        },
        {
          name: "Assiette de frites fraîches maison",
          price: 7,
          desc: "",
        },
      ],
    },
    {
      category: "Salades",
      items: [
        {
          name: "Paysanne",
          price: 14,
          desc: "Salade, tomate, pommes sautées, Cantal, bacon snacké, œuf dur, Féta",
        },
        {
          name: "Thaï",
          price: 15,
          desc: "Bœuf tataki, chou chinois, chou rouge, carotte, pousses de soja, sauce thaï",
        },
        {
          name: "Caesar",
          price: 15,
          desc: "Poulet rôti et bacon, salade romaine tomate, parmesan, œuf dur, croûtons avec sa véritable sauce Caesar",
        },
        {
          name: "Veggie",
          price: 14,
          desc: "Pois gourmands, pois chiches, salade, tomate, avocat, betterave, chou rouge, carotte",
        },
      ],
    },
    {
      category: "Bagels (Pain Artisanal)",
      items: [
        {
          name: "New Yorkais",
          price: 11,
          desc: "Poulet croustillant, pickles, bacon, sauce pastrami, oignons rouges, tomate",
        },
        {
          name: "Saumon",
          price: 12,
          desc: "Fromage frais, ciboulette, saumon fumé, guacamole, tomate",
        },
        {
          name: "Végétarien",
          price: 11,
          desc: "Légumes grillés, tomate",
        },
      ],
    },
    {
      category: "Plats",
      items: [
        {
          name: "Confit de canard maison - IGP Périgord",
          price: 15.5,
          desc: "Pommes sautées",
        },
        {
          name: "Pavé de bœuf",
          price: 16.5,
          desc: "Pommes sautées, béarnaise",
        },
        {
          name: "Tartare de bœuf cru ou poêlé",
          price: 14,
          desc: "Frites fraîches, salade",
        },
        {
          name: "Carpaccio de bœuf aux copeaux de parmesan",
          price: 14,
          desc: "Roquette, huile d'olive, pesto",
        },
        {
          name: "Brochette de poulet tandoori",
          price: 15,
          desc: "Riz basmati, sauce curry",
        },
        {
          name: "Le fameux fish and chips",
          price: 16.5,
          desc: "Cabillaud, sauce tartare",
        },
        {
          name: "Pavé de saumon",
          price: 14.5,
          desc: "Petits légumes",
        },
        {
          name: "Wok crabe",
          price: 13.5,
          desc: "Légumes et nouilles sautées",
        },
        {
          name: "Wok végétarien",
          price: 14,
          desc: "Légumes et nouilles sautées",
        },
        {
          name: "Linguine au saumon fumé",
          price: 13,
          desc: "",
        },
        {
          name: "Penne aux fromages",
          price: undefined,
          desc: "",
        },
      ],
    },
    {
      category: "Burgers Maison (Pain Artisanal)",
      items: [
        {
          name: "Le Cheddar",
          price: 15.5,
          desc: "Les simples",
        },
        {
          name: "Le Fourme d'Ambert",
          price: 15.5,
          desc: "Les simples",
        },
        {
          name: "Le Chèvre Miel",
          price: 15.5,
          desc: "Les simples",
        },
        {
          name: "Le French Burger Camembert",
          price: 22.5,
          desc: "Les doubles",
        },
        {
          name: "Le Chicken",
          price: 22.5,
          desc: "Poulet croustillant, cheddar - Les doubles",
        },
        {
          name: "Le Burger Végétarien",
          price: 22.5,
          desc: "Steak végétal - Les doubles",
        },
        {
          name: "Supplément Bacon +1",
          price: 1,
          desc: "Les burgers sont accompagnés de frites et coleslaw maison",
        },
      ],
    },
    {
      category: "Plats Enfants",
      items: [
        {
          name: "Menu Enfant",
          price: 10,
          desc: "Penne au fromage / Steak haché frites / Jambon frites / Poulet pané frites + Une boule de glace (vanille, chocolat ou fraise)",
        },
      ],
    },
    {
      category: "Le Brunch du Dimanche",
      items: [
        {
          name: "Brunch",
          price: undefined,
          desc: "Voir section brunch",
        },
      ],
    },
    {
      category: "Fromages",
      items: [
        {
          name: "Plateau de fromages",
          price: undefined,
          desc: "Saint Nectaire fermier, chèvre, Camembert, Fourme d'Ambert, Cantal",
        },
        {
          name: "1 Fromage",
          price: 4,
          desc: "Toasts de pain de campagne",
        },
        {
          name: "Planche 3 fromages",
          price: 7.5,
          desc: "Toasts de pain de campagne",
        },
        {
          name: "Planche 5 fromages",
          price: 14.9,
          desc: "Toasts de pain de campagne",
        },
      ],
    },
    {
      category: "Gourmandises (Tous nos desserts sont faits maison)",
      items: [
        {
          name: "Mi cuit chocolat",
          price: 7,
          desc: "Et sa boule de glace vanille",
        },
        {
          name: "Crème brûlée",
          price: 7.5,
          desc: "",
        },
        {
          name: "Cheese cake",
          price: 8,
          desc: "Caramel, beurre salé",
        },
        {
          name: "Tarte tatin",
          price: 6.5,
          desc: "Crème fraîche ou glace vanille",
        },
        {
          name: "Pain perdu",
          price: 9.5,
          desc: "Et sa boule de glace vanille",
        },
        {
          name: "Profiteroles",
          price: 6.5,
          desc: "",
        },
        {
          name: "Tiramisu",
          price: 6.5,
          desc: "",
        },
        {
          name: "Crêpes maison",
          price: undefined,
          desc: "Demander la carte à votre serveur",
        },
      ],
    },
    {
      category: "Glaces",
      items: [
        {
          name: "Café ou chocolat liégeois",
          price: 7,
          desc: "",
        },
        {
          name: "Dame blanche",
          price: 7,
          desc: "",
        },
        {
          name: "Banana split",
          price: 8,
          desc: "",
        },
        {
          name: "Colonel",
          price: 8.5,
          desc: "Avec vodka, sorbet citron",
        },
        {
          name: "Coupe Dublin",
          price: undefined,
          desc: "Glaces chocolat, café, whisky - 2 boules: 5€ / 3 boules: 7,5€",
        },
        {
          name: "Coupe Piscine",
          price: 13,
          desc: "Vanille, chocolat, fraise, café, caramel beurre salé, citron, cassis, poire, passion, pistache, menthe-chocolat",
        },
      ],
    },
    {
      category: "Cafés",
      items: [
        {
          name: "Café gourmand",
          price: 8,
          desc: "",
        },
        {
          name: "Thé gourmand",
          price: 8.5,
          desc: "",
        },
      ],
    },
    {
      category: "Apéritifs",
      items: [
        {
          name: "Les softs",
          price: 4.1,
          desc: "Coca-Cola, jus et nectars de fruits, Fuzetea",
        },
        {
          name: "Les anisés 2cl",
          price: 3.8,
          desc: "",
        },
        {
          name: "Spritz Apérol",
          price: 7.5,
          desc: "",
        },
        {
          name: "Le Saint Germain Spritz",
          price: 9.5,
          desc: "",
        },
        {
          name: "Kir",
          price: 4,
          desc: "",
        },
        {
          name: "Martini",
          price: 3.8,
          desc: "",
        },
        {
          name: "Piscine de Rosé",
          price: 5,
          desc: "",
        },
        {
          name: "Whisky et digestifs",
          price: undefined,
          desc: "Demander la carte",
        },
      ],
    },
    {
      category: "Champagnes",
      items: [
        {
          name: "Champagne",
          price: undefined,
          desc: "La coupe: 7,5€ / La bouteille 75cl: 45€",
        },
        {
          name: "Ruinart bouteille 75cl",
          price: 80,
          desc: "",
        },
      ],
    },
    {
      category: "Eaux Minérales",
      items: [
        {
          name: "Vittel",
          price: undefined,
          desc: "50cl: 5€ / 1L: 7€",
        },
        {
          name: "San Pellegrino",
          price: undefined,
          desc: "50cl: 5€ / 1L: 7€",
        },
      ],
    },
    {
      category: "Vins - Rouges",
      items: [
        {
          name: "IGP de l'Hérault Le P'tit Roubié (R) (B)",
          price: undefined,
          desc: "14cl: 4,4€ / 20cl: 5,4€ / 48cl: 13€ / BTE: 20€",
        },
        {
          name: "Corbières AOC Petit Spécer",
          price: undefined,
          desc: "14cl: 4,5€ / 20cl: 5,5€ / 48cl: 13€ / BTE: 21€",
        },
        {
          name: "Domaine l'Aiguelière Terrasses du Larzac L'Esprit",
          price: undefined,
          desc: "14cl: 4,8€ / 20cl: 6,1€ / 48cl: 14,5€ / BTE: 24,5€",
        },
        {
          name: "Chiroubles AOC Granit Anthony Charvet (R)",
          price: undefined,
          desc: "14cl: 5,1€ / 20cl: 6,5€ / 48cl: 16€ / BTE: 25€",
        },
        {
          name: "Morgon AOC Frontriante Anthony Charvet (R)",
          price: undefined,
          desc: "14cl: 5,1€ / 20cl: 6,5€ / 48cl: 16€ / BTE: 25€",
        },
        {
          name: "Irancy AOC Domaine de Verret (R)",
          price: undefined,
          desc: "14cl: 5,9€ / 20cl: 7,4€ / 48cl: 19,1€ / BTE: 29€",
        },
        {
          name: "Côtes de Bordeaux AOC Blaye, Château Gazin-Montagu",
          price: undefined,
          desc: "14cl: 4,6€ / 20cl: 5,8€ / 48cl: 14€ / BTE: 22€",
        },
        {
          name: "Graves AOC Château Petit Mouta (R)",
          price: undefined,
          desc: "14cl: 4,9€ / 20cl: 6,1€ / 48cl: 15,5€ / BTE: 24€",
        },
        {
          name: "Chinon AOC Domaine de Bel Air Cuvée Gabriel (R)",
          price: undefined,
          desc: "14cl: 4,7€ / 20cl: 6€ / 48cl: 14,5€ / BTE: 22,5€",
        },
        {
          name: "Côtes du Rhône AOC Les 3 Garçons (R) (B)",
          price: undefined,
          desc: "14cl: 4,9€ / 20cl: 6,2€ / 48cl: 15,5€ / BTE: 23,5€",
        },
        {
          name: "Clos des Vins d'Amour AOC 1+1= ? (R) (B)",
          price: undefined,
          desc: "14cl: 5,2€ / 20cl: 6,5€ / 48cl: 15,7€ / BTE: 24,5€",
        },
      ],
    },
    {
      category: "Vins - Blancs",
      items: [
        {
          name: "IGP de l'Hérault Le P'tit Roubié (R) (B)",
          price: undefined,
          desc: "14cl: 4,4€ / 20cl: 5,4€ / 48cl: 13€ / BTE: 20€",
        },
        {
          name: "Côteaux du Languedoc AOC Château Petit Roubié, Picpoul de Pinet (R) (B)",
          price: undefined,
          desc: "14cl: 4,9€ / 20cl: 6€ / 48cl: 14€ / BTE: 21€",
        },
        {
          name: "Pouilly Fumé AOC Les Berthières",
          price: undefined,
          desc: "14cl: 5,9€ / 20cl: 7,4€ / 48cl: 19,5€ / BTE: 31,5€",
        },
        {
          name: "Domaine du Mas Rouge IGP Little Sweetness Vin d'Haute",
          price: undefined,
          desc: "14cl: 4,5€ / 20cl: 5,9€ / 48cl: 14€ / BTE: 21€",
        },
      ],
    },
    {
      category: "Vins - Rosés",
      items: [
        {
          name: "IGP de l'Hérault Le P'tit Roubié (R) (B)",
          price: undefined,
          desc: "14cl: 4,4€ / 20cl: 5,4€ / 48cl: 13€ / BTE: 20€",
        },
        {
          name: "IGP du Pays d'Oc Poisson Rosé (R)",
          price: undefined,
          desc: "14cl: 4,5€ / 20cl: 5,8€ / 48cl: 14€ / BTE: 21€",
        },
        {
          name: "Côtes de Provence AOC Minuty Prestige (R)",
          price: undefined,
          desc: "14cl: 6€ / 20cl: 7,4€ / 48cl: 19€ / BTE: 30€",
        },
      ],
    },
    {
      category: "Cuvée du Patron",
      items: [
        {
          name: "Cuvée du Patron",
          price: undefined,
          desc: "14cl: 4,5€ / 20cl: 6,5€ / 48cl: 14€ / BTE: 21€ - (R): Récoltant / (B): Biologique",
        },
      ],
    },
  ],
};
