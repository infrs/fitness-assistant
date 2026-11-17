// French for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- fr` lists any text missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': 'Il manque quelque chose ? Dis-le-nous.',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': 'Un aliment ou un exercice que tu aimerais voir, une idée ou quelque chose qui semble faux. Nous lisons chaque message.',
  'With your purchase code:': 'Avec ton code d’achat :',
  'With your purchase codes:': 'Avec tes codes d’achat :',
  'You can send it later from your profile.': 'Tu pourras l’envoyer plus tard depuis ton profil.',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': 'Trouve n’importe quel exercice par son nom, ou ouvre les filtres pour choisir un muscle et ton matériel.',
  'Last time': 'La dernière fois',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'Touche ici pour remplir tes infos : sexe, âge, taille et poids. Le corps 3D, le calculateur et les calories brûlées les utilisent tous.',
  'Fill in your details': 'Remplis tes infos',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': 'Ton sexe, ton âge, ta taille et ton poids. Le corps 3D montre alors ton sexe, et le calculateur, les calories brûlées et les graphiques utilisent tes chiffres. Tu peux les changer ici ou dans le calculateur à tout moment.',
  'Your notifications': 'Tes notifications',
  'Which reminders are on. Tap one to turn it on or off.': 'Les rappels qui sont activés. Touches-en un pour l’activer ou le désactiver.',
  'Help and contact': 'Aide et contact',
  'See the tutorial again, save your journal to a file, or write to us.': 'Revois le tutoriel, enregistre ton journal dans un fichier ou écris-nous.',
  'Filters ({n})': 'Filtres ({n})',
  'Muscle': 'Muscle',
  'mi': 'mi',
  'km': 'km',
  '{m} min {s} s': '{m} min {s} s',
  'Speed': 'Vitesse',
  'Speed in {unit}': 'Vitesse en {unit}',
  'Between {min} and {max} {unit}.': 'Entre {min} et {max} {unit}.',
  's': 's',
  '{distance} in {time}: about {kcal} kcal burned': '{distance} en {time} : environ {kcal} kcal brûlées',
  'Distance': 'Distance',
  'Notifications': 'Notifications',
  'On this phone': 'Sur ce téléphone',
  'Turned off in the phone’s settings': 'Désactivées dans les réglages du téléphone',
  'Allowed': 'Autorisées',
  'Not allowed': 'Non autorisées',
  'About': 'À propos',
  'Your journal file': 'Ton fichier de journal',
  'Save it to a file, or read one back': 'L’enregistrer dans un fichier ou en lire un',
  'Goal weight': 'Poids visé',
  'Goal {weight}': 'Objectif {weight}',
  '{drunk} from drinks · {food} from food':
    '{drunk} en boissons · {food} dans les aliments',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    'Fixé par le calculateur de besoins : toute l’eau dont tu as besoin par jour, boissons et aliments compris. Modifie-le ici pour fixer ton propre objectif.',
  'See what’s in {food}':
    'Voir ce que contient {food}',
  'See its vitamins, minerals and more':
    'Voir ses vitamines, minéraux et plus',
  'Pull-up bar, bench & other':
    'Barre de traction, banc et autres',
  'Chloride':
    'Chlorure',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    'Corps entier sur 2 jours ; au-delà, poussée, tirage et jambes, avec un seul jour jambes par semaine',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'L’USDA ne le mesure pas, donc la quantité de chaque aliment est calculée à partir de son sodium : presque tout le chlorure des aliments vient avec le sodium, sous forme de sel. Les aliments qui ont leur propre chlorure, comme la tomate, le céleri et les olives, peuvent en avoir un peu plus.',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': 'Anatomie du corps',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'Explore les muscles, les organes et les os en 3D. Choisis des muscles pour obtenir des exercices, ou des organes pour voir les nutriments dont ils ont besoin.',
  Exercises: 'Exercices',
  'Themes & badges': 'Thèmes et badges',
  '{n} of {total} themes unlocked': 'Thèmes débloqués : {n} sur {total}',
  // The main menu as plates, and the tabs along the bottom.
  Anatomy: 'Anatomie',
  Home: 'Accueil',
  'The tabs': 'Les onglets',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'Ces onglets te mènent à chaque partie de l’appli depuis n’importe où, et Accueil te ramène ici.',
  Language: 'Langue',
  'Names of exercises, muscles, bones and aches': 'Noms des exercices, muscles, os et douleurs',
  'Keep in English': 'Garder en anglais',
  'Follow the language': 'Suivre la langue',
  'Descriptions, exercise instructions and food names are translated either way.':
    'Les descriptions, les instructions des exercices et les noms des aliments sont traduits dans les deux cas.',
  Done: 'OK',

  // --- Exercises ---------------------------------------------------------------------
  'Search {things}': 'Rechercher parmi {things}',
  'Search exercises': 'Rechercher un exercice',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    'Recherche un exercice ci-dessus, ou choisis une zone pour voir ses meilleurs exercices, puis affine jusqu’à un groupe musculaire ou un seul muscle.',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    'Aucun exercice ne correspond à « {query} ». Essaie un mot plus simple, comme « curl » ou « squat ».',
  Muscles: 'Muscles',
  'Muscle group': 'Groupe musculaire',
  'Muscle groups': 'Groupes musculaires',
  All: 'Tous',
  'Muscles of the {group}': 'Muscles : {group}',
  'Unknown training area.': 'Zone d’entraînement inconnue.',
  Chest: 'Pectoraux',
  Back: 'Dos',
  Shoulders: 'Épaules',
  Arms: 'Bras',
  Abs: 'Abdos',
  'Glutes & hips': 'Fessiers et hanches',
  Legs: 'Jambes',
  Neck: 'Cou',
  Equipment: 'Matériel',
  Type: 'Type',
  Level: 'Niveau',
  'No equipment': 'Sans matériel',
  Dumbbells: 'Haltères',
  Kettlebells: 'Kettlebells',
  Other: 'Autre',
  'Cable machine': 'Poulie',
  'Resistance bands': 'Élastiques de résistance',
  'Medicine ball': 'Médecine-ball',
  'Foam roller': 'Rouleau de massage',
  Strength: 'Force',
  Stretching: 'Étirements',
  Cardio: 'Cardio',
  Calisthenics: 'Callisthénie',
  Flexibility: 'Souplesse',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    'La callisthénie, c’est de la musculation au poids du corps, au sol, à la barre de traction, aux anneaux ou aux barres parallèles. Au-delà des pompes et des tractions, elle mène à des figures comme l’équilibre sur les mains, le muscle-up, le front lever et la planche : l’onglet Progression d’un exercice en montre les étapes.',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    'Le travail de souplesse : étirements, exercices de mobilité et force en fin d’amplitude. Étire-toi quand tu es échauffé, va-y doucement et jamais jusqu’à la douleur, et tiens les étirements 30 à 60 secondes, la plupart des jours. L’onglet Progression montre les étapes vers le grand écart et le pont.',
  Powerlifting: 'Force athlétique',
  'Olympic lifting': 'Haltérophilie',
  Beginner: 'Débutant',
  Intermediate: 'Intermédiaire',
  Advanced: 'Avancé',
  '{n} best for this muscle': '{n} meilleurs pour ce muscle',
  '{n} best for your picks': '{n} meilleurs pour ta sélection',
  'Reset filters': 'Réinitialiser les filtres',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Les meilleurs choix, les exercices les plus efficaces pour ta sélection, viennent en premier. Puis les exercices qui ciblent surtout tes muscles, puis le reste du groupe, et les étirements à la fin.',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'D’abord les exercices qui ciblent surtout tes muscles, puis le reste du groupe, et les étirements à la fin.',
  'No exercises match these filters. Try removing one.': 'Aucun exercice ne correspond à ces filtres. Essaie d’en retirer un.',
  'Top pick': 'Meilleur choix',

  // --- One exercise -------------------------------------------------------------------
  'This exercise could not be found.': 'Impossible de trouver cet exercice.',
  Movement: 'Mouvement',
  'Compound (several joints)': 'Polyarticulaire (plusieurs articulations)',
  'Isolation (one joint)': 'Isolation (une articulation)',
  'How to': 'Exécution',
  Progress: 'Progression',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    'Commence léger et concentre-toi sur une bonne technique. Arrête-toi si tu ressens une douleur vive, et demande l’avis d’un médecin ou d’un kinésithérapeute si tu as une blessure ou un problème de santé.',
  'From wger.de · by {author}': 'Source : wger.de · par {author}',
  'Especially targets': 'Cible surtout',
  'Main muscles': 'Muscles principaux',
  'Also works': 'Travaille aussi',
  'How to do it': 'Comment le faire',
  Variations: 'Variantes',
  'Explosive versions': 'Versions explosives',
  'Once the regular version is easy, these build power. Land softly.':
    'Une fois la version classique devenue facile, celles-ci développent la puissance. Réceptionne-toi en douceur.',
  'Ways to make it harder': 'Pour le rendre plus difficile',
  'Progression: {name}': 'Progression : {name}',
  Easier: 'Plus facile',
  Harder: 'Plus difficile',
  'Start position': 'Position de départ',
  'End position': 'Position finale',
  'You are here': 'Tu es ici',

  // --- Foods and nutrients -------------------------------------------------------------
  'Search foods': 'Rechercher un aliment',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    'Recherche un aliment ci-dessus, ou choisis un nutriment pour voir les aliments qui en sont les plus riches.',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    'Les apports journaliers sont les valeurs quotidiennes de la FDA pour les adultes. Informations générales, pas un avis médical.',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    'Aucun aliment ne correspond à « {query} ». Essaie un mot plus simple, comme « haricot » ou « fromage ».',
  Nutrients: 'Nutriments',
  'Your needs: {kcal} kcal a day': 'Tes besoins : {kcal} kcal par jour',
  'Adjust to your body’s needs': 'Adapter aux besoins de ton corps',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g': 'Protéines {protein} g · Glucides {carbs} g · Lipides {fat} g',
  'Work out how much protein, carbs and fat you need each day.':
    'Calcule la quantité de protéines, de glucides et de lipides dont tu as besoin chaque jour.',
  'For you {amount}': 'Pour toi {amount}',
  'Limit {amount}': 'Limite {amount}',
  'Daily {amount}': 'Par jour {amount}',
  'Keep low': 'À limiter',
  'This food could not be found.': 'Impossible de trouver cet aliment.',
  'Per serving': 'Par portion',
  'Per 100 g': 'Pour 100 g',
  'per 100 g': 'pour 100 g',
  '{percent} of your {kcal} kcal a day': '{percent} de tes {kcal} kcal par jour',
  Macronutrients: 'Macronutriments',
  Vitamins: 'Vitamines',
  Minerals: 'Minéraux',
  'Protein, carbs, fat and fiber: % of your own daily needs': 'Protéines, glucides, lipides et fibres : % de tes propres besoins journaliers',
  '% of the standard Daily Value': '% de la valeur quotidienne standard',
  Adjust: 'Adapter',
  'Use your needs': 'Utiliser tes besoins',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '% = part d’une journée : de tes propres besoins selon le calculateur de besoins pour les protéines, les glucides, les lipides et les fibres, et de la valeur quotidienne pour le reste.',
  '% = share of the Daily Value.': '% = part de la valeur quotidienne.',
  'Complete protein.': 'Protéine complète.',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'Ses protéines contiennent tous les acides aminés essentiels, dans les quantités dont ton corps a besoin.',
  'Nearly complete protein.': 'Protéine presque complète.',
  'Lowest in {amino}:': 'Plus faible en {amino} :',
  '{percent} of what you need per gram of protein.': '{percent} de ce qu’il te faut par gramme de protéines.',
  'Pair it with foods rich in {amino}.': 'Associe-le à des aliments riches en {amino}.',
  'Unknown nutrient.': 'Nutriment inconnu.',
  'Your daily need: {amount}.': 'Ton besoin journalier : {amount}.',
  'From the needs calculator; percentages below are of this amount.':
    'D’après le calculateur de besoins ; les pourcentages ci-dessous se rapportent à cette quantité.',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    'Limite journalière : {amount}. Voici les aliments qui en contiennent le plus ; les pourcentages se rapportent à la limite.',
  'Keep it as low as you can. These are the foods highest in it.':
    'Limite-le autant que possible. Voici les aliments qui en contiennent le plus.',
  'Daily Value: {amount}. Percentages below are of this amount.':
    'Valeur quotidienne : {amount}. Les pourcentages ci-dessous se rapportent à cette quantité.',
  'There is no official Daily Value for this nutrient.': 'Il n’y a pas de valeur quotidienne officielle pour ce nutriment.',
  Pescatarian: 'Pescétarien',
  Vegetarian: 'Végétarien',
  Vegan: 'Végan',
  'Contains meat': 'Contient de la viande',
  '{foods}, highest first': '{foods}, les plus riches d’abord',
  '{foods}, richest first': '{foods}, les plus riches d’abord',
  Affordability: 'Prix abordable',
  'Per 100 kcal':
    'Pour 100 kcal',
  'per 100 kcal':
    'pour 100 kcal',
  'Less salt, sugar & fat':
    'Moins de sel, sucre et gras',
  'Only foods not high in salt, sugar or saturated fat':
    'Seulement les aliments qui ne sont pas riches en sel, en sucre ni en graisses saturées',
  'Complete protein':
    'Protéine complète',
  'Only foods whose protein is complete':
    'Seulement les aliments à protéine complète',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '« Moins de sel, sucre et gras » écarte les aliments que les étiquettes britanniques classent riches en l’un d’eux : plus de 1,5 g de sel, 22,5 g de sucres ou 5 g de graisses saturées pour 100 g (moitié moins pour les boissons).',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '« Pour 100 kcal » montre les aliments qui apportent le plus pour leurs calories ; ceux qui n’en ont presque pas, comme le café noir, sont écartés.',
  'Source: USDA FoodData Central. General information, not medical advice.':
    'Source : USDA FoodData Central. Informations générales, pas un avis médical.',
  'What it does': 'Son rôle',
  Tips: 'Conseils',
  'Good to know': 'Bon à savoir',
  'Show less': 'Voir moins',
  'Show more': 'Voir plus',
  'of limit': 'de la limite',
  'of your need': 'de ton besoin',
  DV: 'VQ',
  Vegetables: 'Légumes',
  Fruits: 'Fruits',
  'Beans & legumes': 'Haricots et légumineuses',
  'Nuts & seeds': 'Noix et graines',
  Grains: 'Céréales',
  'Dairy & eggs': 'Produits laitiers et œufs',
  Meat: 'Viande',
  Poultry: 'Volaille',
  'Fish & seafood': 'Poissons et fruits de mer',
  'Herbs & spices': 'Herbes et épices',
  'Fats & oils': 'Matières grasses et huiles',
  'Snacks & sweets': 'Snacks et sucreries',
  'Meals & fast food': 'Plats et fast-food',
  Drinks: 'Boissons',
  'Sauces & condiments': 'Sauces et condiments',

  // Price and trending filters, and what to avoid in the same meal
  Cheap: 'Bon marché',
  Moderate: 'Abordable',
  Pricey: 'Cher',
  Popular: 'Populaire',
  'Popular for': 'Populaire pour',
  'Popular for: {nutrients}': 'Populaire pour : {nutrients}',
  'Only foods that usually cost little': 'Seulement les aliments qui coûtent généralement peu',
  'Only the foods people most often eat for this nutrient': 'Seulement les aliments les plus consommés pour ce nutriment',
  'No foods match these filters. Try turning one off or picking another diet.':
    'Aucun aliment ne correspond à ces filtres. Essaie d’en désactiver un ou de choisir un autre régime.',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    'Les aliments abordables coûtent généralement peu par portion par rapport aux autres ; les prix varient selon le pays et la saison. Les aliments populaires sont ceux que l’on mange le plus souvent pour obtenir ce nutriment.',
  'Avoid in the same meal': 'À éviter dans le même repas',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'Pas besoin de les supprimer. Prends-les simplement à un autre moment quand ce nutriment compte pour toi.',

  // --- Nutrient sections and names ------------------------------------------------------
  'The nutrients you need in grams: your energy and building blocks.':
    'Les nutriments dont tu as besoin en grammes : ton énergie et tes matériaux de construction.',
  'Needed in small amounts. Your body can’t make most of them.':
    'Nécessaires en petites quantités. Ton corps ne peut pas fabriquer la plupart d’entre elles.',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    'Construisent les os et le sang, et maintiennent l’équilibre des nerfs, des muscles et des liquides.',
  'Essential amino acids': 'Acides aminés essentiels',
  Protein: 'Protéines',
  Carbohydrates: 'Glucides',
  Fiber: 'Fibres',
  Sugars: 'Sucres',
  'Added: under 50 g': 'Ajoutés : moins de 50 g',
  Fat: 'Lipides',
  'Total fat': 'Lipides totaux',
  'Vitamin A (All forms)': 'Vitamine A (toutes formes)',
  'Vitamin B1 (Thiamin)': 'Vitamine B1 (thiamine)',
  'Vitamin B2 (Riboflavin)': 'Vitamine B2 (riboflavine)',
  'Vitamin B3 (Niacin)': 'Vitamine B3 (niacine)',
  'Vitamin B5 (Pantothenic acid)': 'Vitamine B5 (acide pantothénique)',
  'Vitamin B6 (Pyridoxine)': 'Vitamine B6 (pyridoxine)',
  'Vitamin B9 (Folate)': 'Vitamine B9 (folates)',
  'Folic acid in supplements and fortified foods': 'Acide folique dans les compléments et les aliments enrichis',
  'Vitamin B12 (Cobalamin)': 'Vitamine B12 (cobalamine)',
  'Vitamin C (Ascorbic acid)': 'Vitamine C (acide ascorbique)',
  'Vitamin D (Calciferol)': 'Vitamine D (calciférol)',
  'Vitamin E (Tocopherol)': 'Vitamine E (tocophérol)',
  'Vitamin K (Phylloquinone)': 'Vitamine K (phylloquinone)',
  Choline: 'Choline',
  'Grouped with the B vitamins': 'Classée avec les vitamines B',
  Calcium: 'Calcium',
  Phosphorus: 'Phosphore',
  Magnesium: 'Magnésium',
  Potassium: 'Potassium',
  Sodium: 'Sodium',
  Iron: 'Fer',
  Zinc: 'Zinc',
  Copper: 'Cuivre',
  Manganese: 'Manganèse',
  Selenium: 'Sélénium',
  'Saturated fat': 'Acides gras saturés',
  'Monounsaturated fat': 'Acides gras mono-insaturés',
  'Polyunsaturated fat': 'Acides gras polyinsaturés',
  'Trans fat': 'Acides gras trans',
  Cholesterol: 'Cholestérol',
  'Omega-3 ALA (Alpha-linolenic acid)': 'Oméga-3 ALA (acide alpha-linolénique)',
  'The plant omega-3': 'L’oméga-3 végétal',
  'About 1.1–1.6 g': 'Environ 1,1–1,6 g',
  'Omega-3 EPA + DHA': 'Oméga-3 EPA + DHA',
  'The fish omega-3s': 'Les oméga-3 du poisson',
  'About 250–500 mg': 'Environ 250–500 mg',
  'Omega-6 (Linoleic acid)': 'Oméga-6 (acide linoléique)',
  'About 12–17 g': 'Environ 12–17 g',
  Histidine: 'Histidine',
  Isoleucine: 'Isoleucine',
  'Branched-chain amino acid (BCAA)': 'Acide aminé à chaîne ramifiée (BCAA)',
  Leucine: 'Leucine',
  Lysine: 'Lysine',
  Methionine: 'Méthionine',
  Phenylalanine: 'Phénylalanine',
  Threonine: 'Thréonine',
  Tryptophan: 'Tryptophane',
  Valine: 'Valine',
  Alanine: 'Alanine',
  Arginine: 'Arginine',
  'Aspartic acid': 'Acide aspartique',
  Cystine: 'Cystine',
  'Glutamic acid': 'Acide glutamique',
  Glycine: 'Glycine',
  Proline: 'Proline',
  Serine: 'Sérine',
  Tyrosine: 'Tyrosine',
  g: 'g',
  mg: 'mg',
  'µg': 'µg',
  kcal: 'kcal',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'Pour ton entraînement',
  'Nothing found here.': 'Rien trouvé ici.',
  'General information, not medical advice.': 'Informations générales, pas un avis médical.',
  'Hormones & enzymes': 'Hormones et enzymes',
  Hormones: 'Hormones',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    'Des messagers que tes glandes envoient dans le sang. L’alimentation ne peut pas pousser plus haut des taux sains, mais manquer d’un nutriment peut les faire baisser.',
  Enzymes: 'Enzymes',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    'Des protéines qui font tourner la chimie de ton corps. Beaucoup ne fonctionnent qu’avec une vitamine ou un minéral attaché.',
  'Thyroid hormones': 'Hormones thyroïdiennes',
  'T4 and T3, made by the thyroid gland': 'T4 et T3, fabriquées par la glande thyroïde',
  Insulin: 'Insuline',
  'Made by the pancreas': 'Fabriquée par le pancréas',
  'Cortisol and adrenaline': 'Cortisol et adrénaline',
  'Made by the adrenal glands': 'Fabriqués par les glandes surrénales',
  'Serotonin and melatonin': 'Sérotonine et mélatonine',
  'Made in the gut, the brain and the pineal gland': 'Fabriquées dans l’intestin, le cerveau et la glande pinéale',
  'Vitamin D hormone': 'Hormone de la vitamine D',
  'Calcitriol, made by the skin, liver and kidneys': 'Calcitriol, fabriqué par la peau, le foie et les reins',
  'Estrogen and progesterone': 'Œstrogènes et progestérone',
  'Made by the ovaries, and a little by the testes': 'Fabriqués par les ovaires, et un peu par les testicules',
  Testosterone: 'Testostérone',
  'Made by the testes, and a little by the ovaries': 'Fabriquée par les testicules, et un peu par les ovaires',
  'Digestive enzymes': 'Enzymes digestives',
  'From the mouth, stomach, pancreas and gut': 'De la bouche, de l’estomac, du pancréas et de l’intestin',
  'Energy-making enzymes': 'Enzymes de production d’énergie',
  'In every cell': 'Dans chaque cellule',
  'Antioxidant enzymes': 'Enzymes antioxydantes',
  'Collagen-making enzymes': 'Enzymes du collagène',
  'In skin, tendons, bones and blood vessels': 'Dans la peau, les tendons, les os et les vaisseaux sanguins',
  'Clotting enzymes': 'Enzymes de la coagulation',
  'Made in the liver, working in the blood': 'Fabriquées dans le foie, actives dans le sang',
  'DNA-copying enzymes': 'Enzymes qui copient l’ADN',
  'In every growing cell': 'Dans chaque cellule en croissance',

  // --- Macro calculator ------------------------------------------------------------------
  'Daily needs calculator': 'Calculateur de besoins',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'Adapte les macronutriments à ton corps. Renseigne tes informations pour estimer tes besoins de chaque jour.',
  'Your details': 'Tes informations',
  Units: 'Unités',
  'Ounces in a serving': 'Onces par portion',
  'How much?': 'Combien ?',
  '{kcal} kcal in {amount}': '{kcal} kcal dans {amount}',
  'Every amount below is for {amount}.': 'Toutes les quantités ci-dessous sont pour {amount}.',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = part d’une journée : de vos propres besoins du calculateur de besoins pour les protéines, les glucides, les lipides et les fibres, et de ce dont votre âge et votre sexe ont besoin pour le reste.',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = part d’une journée : de ce dont votre âge et votre sexe ont besoin, et de la Valeur quotidienne pour les protéines, les glucides, les lipides et les fibres.',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'Vitamines et minéraux : les apports nutritionnels de référence américains (Dietary Reference Intakes) pour votre âge et votre sexe (l’AJR, ou l’apport adéquat s’il n’y en a pas). Acides aminés essentiels : les besoins de l’OMS par kg de poids corporel.',
  'ft · in': 'ft · in',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'Ce dont vous avez besoin chaque jour pour votre âge et votre sexe. Le suivi alimentaire et les pages des aliments se mesurent à ces valeurs.',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': 'Indiquez votre sexe et votre âge pour voir ce dont vous avez besoin chaque jour. D’ici là, ce sont les Valeurs quotidiennes standard.',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': 'Indiquez votre âge pour voir exactement ce dont vous avez besoin chaque jour. D’ici là, ce sont les valeurs d’un adulte de 31 à 50 ans.',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': 'Indiquez votre sexe pour voir exactement ce dont vous avez besoin chaque jour. D’ici là, chaque valeur est le plus grand des besoins des hommes et des femmes.',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': 'Les parts sont de ce dont votre âge et votre sexe ont besoin chaque jour (les apports de référence américains). Informations générales, pas un avis médical.',
  'Settings': 'Réglages',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'Les unités de toute l’app : dans le journal, le suivi alimentaire, les pages des aliments et le calculateur.',
  'Tracker': 'Suivi',
  'Seconds': 'Secondes',
  'Seconds for {exercise}': 'Secondes pour {exercise}',
  'Weight for {exercise} in {unit}': 'Poids pour {exercise} en {unit}',
  'Tap again to remove': 'Touchez encore pour retirer',
  'Go back': 'Retour',
  '{n} s': '{n} s',
  'Set {n}, seconds': 'Série {n}, secondes',
  'All sets done': 'Toutes les séries faites',
  'Bring back 1 removed exercise': 'Remettre 1 exercice retiré',
  'Bring back {n} removed exercises': 'Remettre {n} exercices retirés',
  'Remove exercise': 'Retirer l’exercice',
  '1 day logged': '1 jour noté',
  '{n} days logged': '{n} jours notés',
  'Body weight': 'Poids corporel',
  Sex: 'Sexe',
  Female: 'Femme',
  Male: 'Homme',
  Age: 'Âge',
  years: 'ans',
  'This calculator is for ages {min} to {max}.': 'Ce calculateur est destiné aux personnes de {min} à {max} ans.',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'Tu es encore en pleine croissance : ces calories maintiennent ton poids stable. À ton âge, manger moins pour perdre du poids n’est pas conseillé sans un médecin.',
  'Worked out with the formula for teenagers, which allows for growing.': 'Calculé avec la formule pour les adolescents, qui tient compte de la croissance.',
  Height: 'Taille',
  Weight: 'Poids',
  'Between {min} and {max}.': 'Entre {min} et {max}.',
  'Between {min} and {max} cm.': 'Entre {min} et {max} cm.',
  'Between {min} and {max} lb.': 'Entre {min} et {max} lb.',
  'Between {min} and {max} kg.': 'Entre {min} et {max} kg.',
  '{feet} ft {inches} in': '{feet} pi {inches} po',
  ft: 'pi',
  in: 'po',
  cm: 'cm',
  lb: 'lb',
  kg: 'kg',
  '{label} in {unit}': '{label} en {unit}',
  'How active are you?': 'Quel est ton niveau d’activité ?',
  'Mostly sitting': 'Plutôt assis',
  'Desk job, little or no exercise': 'Travail de bureau, peu ou pas d’exercice',
  'Lightly active': 'Légèrement actif',
  'Exercise 1–3 days a week, or on your feet a lot': 'Exercice 1 à 3 jours par semaine, ou souvent debout',
  Active: 'Actif',
  'Exercise 3–5 days a week': 'Exercice 3 à 5 jours par semaine',
  'Very active': 'Très actif',
  'Hard exercise 6–7 days a week': 'Exercice intense 6 à 7 jours par semaine',
  Athlete: 'Athlète',
  'Training twice a day, or a physical job plus exercise': 'Entraînement deux fois par jour, ou travail physique plus exercice',
  'Your goal': 'Ton objectif',
  'Lose fat': 'Perdre du gras',
  Maintain: 'Maintenir',
  'Build muscle': 'Prendre du muscle',
  'How it’s worked out': 'Comment c’est calculé',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'Protéines : 1,0–1,8 g par kg de poids corporel, d’autant plus que tu es actif, et au moins 1,6 g quand tu perds du gras ou prends du muscle. Lipides : environ 30 % des calories. Glucides : le reste. Fibres : 14 g pour 1 000 kcal.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'Ce sont des estimations pour des adultes en bonne santé. Si ton poids n’évolue pas comme prévu en 2 à 3 semaines, ajuste d’environ 200 kcal. Pas un avis médical : si tu es enceinte, si tu allaites ou si tu as un problème de santé, demande à un médecin ou à un diététicien.',
  'Your daily needs': 'Tes besoins journaliers',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    'Renseigne tes informations ci-dessus pour voir les calories, protéines, glucides, lipides et fibres dont tu as besoin chaque jour.',
  'Keeps your weight steady.': 'Maintient ton poids stable.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'Ton corps a besoin de tout cela juste pour garder le même poids, donc manger moins n’est pas conseillé sans avis médical.',
  'kcal a day': 'kcal par jour',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'Ton poids est déjà sous la plage saine pour ta taille. Perdre davantage n’est pas conseillé : parles-en à un médecin.',
  'Shows the foods richest in {nutrient}': 'Affiche les aliments les plus riches en {nutrient}',
  'For digestion and feeling full': 'Pour la digestion et la satiété',
  '{perKg} g per kg · {share}% of calories': '{perKg} g par kg · {share} % des calories',
  '{share}% of calories': '{share} % des calories',

  // --- Saved ----------------------------------------------------------------------------
  Saved: 'Enregistrés',
  Foods: 'Aliments',
  'Remove {name} from saved': 'Retirer {name} des enregistrés',
  'No saved exercises yet': 'Aucun exercice enregistré pour l’instant',
  'No saved foods yet': 'Aucun aliment enregistré pour l’instant',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'Touche le marque-page en haut d’un exercice pour le garder ici. Les éléments enregistrés restent sur ce téléphone et fonctionnent hors ligne.',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    'Touche le marque-page en haut d’un aliment pour le garder ici. Les éléments enregistrés restent sur ce téléphone et fonctionnent hors ligne.',
  'Remove from saved': 'Retirer des enregistrés',
  Save: 'Enregistrer',

  // --- Themes, badges and tips --------------------------------------------------------------
  Themes: 'Thèmes',
  'Supporter badges': 'Badges de soutien',
  'Every theme, including Dark': 'Tous les thèmes, dont Sombre',
  'No pop-ups asking to share or watch an ad': 'Plus de demandes de partage ni d’offres de pub',
  'A gold badge on the home screen': 'Un badge or sur l’écran d’accueil',
  'Everything in Gold': 'Tout ce qu’offre Or',
  'Your name in the app’s credits': 'Ton nom dans les crédits de l’appli',
  'A diamond badge on the home screen': 'Un badge diamant sur l’écran d’accueil',
  'Badges and tips work in the app from Google Play.': 'Les badges et les pourboires fonctionnent dans l’appli installée depuis Google Play.',
  'Light or Dark, following your phone': 'Clair ou Sombre, selon ton téléphone',
  'Follows your phone · comes with Dark': 'Suit ton téléphone · inclus avec Sombre',
  Free: 'Gratuit',
  Unlocked: 'Débloqué',
  '{videos} more': 'Encore {videos}',
  'Unlocks after {videos}': 'Se débloque après {videos}',
  'Watch a video': 'Regarder une vidéo',
  'Loading a video…': 'Chargement d’une vidéo…',
  'No video right now · Try again': 'Pas de vidéo pour le moment · Réessayer',
  'Videos work in the app from Google Play': 'Les vidéos fonctionnent dans l’appli installée depuis Google Play',
  'Watch a video to unlock {theme}': 'Regarde une vidéo pour débloquer {theme}',
  'Watch {videos} to unlock {theme}': 'Regarde {videos} pour débloquer {theme}',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    'Chaque courte vidéo regardée jusqu’au bout compte, et tu obtiens ce thème de façon permanente.',
  '{watched} of {videos}': '{watched} sur {videos}',
  'Test: count a video as watched': 'Test : compter une vidéo comme regardée',
  'You have this badge': 'Tu as ce badge',
  'Included in Diamond': 'Inclus dans Diamant',
  'Get it for {price}': 'L’obtenir pour {price}',
  'Gold supporter': 'Soutien Or',
  'Diamond supporter': 'Soutien Diamant',
  'Tip jar': 'Pourboires',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    'Choisis le montant que tu veux. Les pourboires s’additionnent : à {gold} au total, tu obtiens tout ce qu’offre Or, et à {diamond}, tout ce qu’offre Diamant, sans les badges.',
  'Tip {price}': 'Donner {price}',
  'You’ve tipped {amount} in total. Thank you!': 'Tu as donné {amount} au total. Merci !',
  'Your name in the credits': 'Ton nom dans les crédits',
  'Thank you!': 'Merci !',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'Ton nom peut maintenant figurer dans les crédits de l’appli. Saisis le nom que tu veux voir affiché, puis envoie l’e-mail qui s’ouvre.',
  'Or email it yourself to:': 'Ou envoie-le toi-même par e-mail à :',
  Later: 'Plus tard',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    'Saisis le nom que tu veux voir affiché, puis envoie l’e-mail qui s’ouvre. Il sera ajouté à la prochaine mise à jour.',
  'Name or nickname': 'Nom ou pseudo',
  Send: 'Envoyer',
  '“{name}” is in the credits from the next update.': '« {name} » figurera dans les crédits dès la prochaine mise à jour.',
  Change: 'Modifier',
  'The purchase did not go through.': 'L’achat n’a pas abouti.',
  'Google Play is not available': 'Google Play n’est pas disponible',
  Light: 'Clair',
  Blue: 'Bleu',
  Dark: 'Sombre',
  Automatic: 'Automatique',
  Forest: 'Forêt',
  Rose: 'Rose',
  Sunset: 'Coucher de soleil',
  Ocean: 'Océan',
  Sakura: 'Sakura',
  Mocha: 'Moka',
  Aurora: 'Aurore',
  'Neon Black': 'Noir néon',
  White: 'Blanc',
  Black: 'Noir',

  // --- About and credits --------------------------------------------------------------------
  'About & credits': 'À propos et crédits',
  'Free, offline, no account': 'Gratuit, hors ligne, sans compte',
  'Not medical advice': 'Pas un avis médical',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'Cette appli donne des informations générales sur le fitness et la nutrition. Elle ne peut rien diagnostiquer ni soigner. Si tu penses avoir une carence, une blessure ou un problème de santé, parles-en à un médecin, un diététicien ou un kinésithérapeute. Consommer plus d’un nutriment que nécessaire n’apporte pas de bénéfice supplémentaire, et certains peuvent être nocifs en grande quantité.',
  'Sources & credits': 'Sources et crédits',
  'Names of Diamond supporters': 'Noms des soutiens Diamant',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'Pas encore de noms. Avec un badge Diamant, le tien apparaît ici à la prochaine mise à jour.',
  'Nutrient amounts and serving sizes.': 'Quantités de nutriments et tailles des portions.',
  'Public domain (CC0 1.0)': 'Domaine public (CC0 1.0)',
  'Exercise names, muscles, equipment and instructions.': 'Noms des exercices, muscles, matériel et instructions.',
  'Public domain (Unlicense)': 'Domaine public (Unlicense)',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'D’autres exercices et leurs instructions. Chacun indique son auteur et sa licence sur sa page ; nos versions modifiées sont partagées sous les mêmes licences.',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0, CC BY-SA 4.0 et CC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    'Le corps en 3D et les images des groupes musculaires qui en sont tirées. Nous avons sélectionné, fusionné et simplifié ses maillages ; notre modèle adapté et nos images sont partagés sous la même licence.',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'Les données anatomiques sur lesquelles repose Z-Anatomy.',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': 'Le rendu 3D et le framework de l’appli.',
  MIT: 'MIT',

  // --- Share prompt and small buttons -----------------------------------------------------
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    '{name} montre les meilleurs exercices pour chaque muscle et les aliments les plus riches en chaque nutriment. C’est gratuit et ça fonctionne hors ligne.',
  'Finding this useful?': 'Tu trouves ça utile ?',
  'Share the app with someone who’d like it too.': 'Partage l’appli avec quelqu’un à qui elle plairait aussi.',
  'Watch an ad': 'Regarder une pub',
  'Like what you’re reading?': 'Tu aimes ce que tu lis ?',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    'Regarde une courte pub et reçois une carte que tu n’as pas encore : un fait utile, un conseil ou un mythe vérifié.',
  'What’s in {food}?': 'Que contient {food} ?',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    'Découvre toutes les vitamines et tous les minéraux d’une portion, et quelle part de tes besoins du jour elle couvre, dans {name}. C’est gratuit sur Google Play :',
  'Which foods have the most {nutrient}?': 'Quels aliments contiennent le plus de {nutrient} ?',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    'Découvre le classement des aliments, et ce que ce nutriment fait dans ton corps, dans {name}. C’est gratuit sur Google Play :',
  'Try this exercise: {exercise}': 'Essaie cet exercice : {exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'Découvre comment le faire étape par étape, et comment le rendre plus difficile à mesure que tu progresses, dans {name}. C’est gratuit sur Google Play :',
  Share: 'Partager',
  Close: 'Fermer',
  'Clear search': 'Effacer la recherche',
  Clear: 'Effacer',

  // --- 3D body --------------------------------------------------------------------------------
  Organs: 'Organes',
  Bones: 'Os',
  'view::Front': 'Face',
  'view::Back': 'Dos',
  'view::Left': 'Gauche',
  'view::Right': 'Droite',
  'Reset everything': 'Tout réinitialiser',
  'Turn the body': 'Tourner le corps',
  'Show only the body': 'Afficher seulement le corps',
  'Show the buttons': 'Afficher les boutons',
  Undo: 'Annuler',
  Redo: 'Rétablir',
  Layers: 'Couches',
  'Put a muscle layer back': 'Remettre une couche de muscles',
  'Peel a muscle layer away': 'Retirer une couche de muscles',
  '{shown} of {total} muscle layers showing': 'Couches de muscles affichées : {shown} sur {total}',
  Isolate: 'Isoler',
  Hide: 'Masquer',
  'Isolate part': 'Isoler la partie',
  'Hide part': 'Masquer la partie',
  'Show all': 'Tout afficher',
  'Show hidden ({count})': 'Afficher les éléments masqués ({count})',
  'Isolate group': 'Isoler le groupe',
  'Hide group': 'Masquer le groupe',
  'Show group': 'Afficher le groupe',
  'Isolate area': 'Isoler la zone',
  'Hide area': 'Masquer la zone',
  'Show area': 'Afficher la zone',
  'Hide the list': 'Masquer la liste',
  'Show the list': 'Afficher la liste',
  '{name}: back to all muscle groups': '{name} : retour à tous les groupes musculaires',
  'Deselect all': 'Tout désélectionner',
  'Select all': 'Tout sélectionner',
  'No muscles picked yet': 'Aucun muscle choisi pour l’instant',
  'Pick a group, then its muscles': 'Choisis un groupe, puis ses muscles',
  'Show exercises': 'Voir les exercices',
  '{name}: back to the whole body': '{name} : retour au corps entier',
  'Body areas': 'Zones du corps',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    'Touche un organe sur le corps, ou choisis une zone, pour voir son rôle et les nutriments dont il dépend.',
  'What it needs': 'Ses besoins',
  'Bones & teeth': 'Os et dents',
  'Brain & nerves': 'Cerveau et nerfs',
  Eyes: 'Yeux',
  'Heart & blood vessels': 'Cœur et vaisseaux sanguins',
  Lungs: 'Poumons',
  Liver: 'Foie',
  'Stomach & gut': 'Estomac et intestins',
  'Hormone glands': 'Glandes hormonales',
  'Kidneys & bladder': 'Reins et vessie',
  'Reproductive organs': 'Organes reproducteurs',
  'Immune system': 'Système immunitaire',
  Skin: 'Peau',
  Blood: 'Sang',
  'Energy & tiredness': 'Énergie et fatigue',
  'Aches & pains': 'Douleurs',
  'Bones & joints': 'Os et articulations',
  Joints: 'Articulations',
  'Aches and pains: {area}': 'Douleurs : {area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    'Touche un os du squelette, ou choisis un os ou une articulation ci-dessus, pour voir ce que c’est.',
  '{name}: back to all areas': '{name} : retour à toutes les zones',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    'Choisis où ça fait mal, ou touche le squelette à proximité. Une même articulation peut faire mal pour différentes raisons selon l’endroit exact : chaque zone montre ses points sensibles, et ce que signifie généralement une douleur à chacun d’eux.',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    'Touche un point sur le corps, ou choisis un endroit ci-dessus, pour voir ce que signifie généralement une douleur à cet endroit.',
  'Also known as {names}': 'Aussi appelé {names}',
  'How it feels:': 'Ce qu’on ressent :',
  'What it means:': 'Ce que ça signifie :',
  'When to see a doctor': 'Quand consulter un médecin',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    'Des causes fréquentes à évoquer avec un médecin ou un kinésithérapeute, pas un diagnostic. Consulte si la douleur est forte, dure plus de quelques semaines ou t’empêche de faire les choses du quotidien.',

  // Aches and pains: areas, then their spots.
  Jaw: 'Mâchoire',
  'In front of the ear': 'Devant l’oreille',
  'Cheek and temples': 'Joue et tempes',
  'One spot, throbbing': 'Un point, lancinant',
  'Back of the neck': 'Nuque',
  'One side, can’t turn': 'Un côté, impossible de tourner',
  'Down the arm': 'Le long du bras',
  'Base of the skull': 'Base du crâne',
  Shoulder: 'Épaule',
  'Outer shoulder': 'Extérieur de l’épaule',
  'Top of the shoulder': 'Haut de l’épaule',
  'Front of the shoulder': 'Avant de l’épaule',
  'Deep and stiff': 'Profonde et raide',
  'Slips out': 'Se déboîte',
  Collarbone: 'Clavicule',
  'Shoulder blade': 'Omoplate',
  Elbow: 'Coude',
  'Outer elbow': 'Extérieur du coude',
  'Inner elbow': 'Intérieur du coude',
  'Point of the elbow': 'Pointe du coude',
  'Front of the elbow': 'Pli du coude',
  'Wrist & hand': 'Poignet et main',
  'Thumb side': 'Côté du pouce',
  'Palm side, tingling': 'Côté paume, fourmillements',
  'Little-finger side': 'Côté de l’auriculaire',
  'Back of the wrist': 'Dos du poignet',
  Fingers: 'Doigts',
  'Upper back & chest': 'Haut du dos et poitrine',
  'Between the shoulder blades': 'Entre les omoplates',
  'Along a rib': 'Le long d’une côte',
  'Beside the breastbone': 'À côté du sternum',
  'Sudden, older adults': 'Soudaine, personnes âgées',
  'Lower back': 'Bas du dos',
  'Across the low back': 'En travers du bas du dos',
  'Down the leg': 'Le long de la jambe',
  'One side, at the dimple': 'Un côté, au niveau de la fossette',
  'Legs, when walking': 'Jambes, à la marche',
  'Stiff in the morning': 'Raideur le matin',
  'Arching back hurts': 'Cambrer fait mal',
  Tailbone: 'Coccyx',
  'Hip & groin': 'Hanche et aine',
  'Outer hip': 'Extérieur de la hanche',
  'Groin, deep': 'Aine, en profondeur',
  'Inner groin, sport': 'Intérieur de l’aine, sport',
  'Front, snapping': 'Devant, avec ressaut',
  'Deep in the buttock': 'Au fond de la fesse',
  Thigh: 'Cuisse',
  'Back of the thigh': 'Arrière de la cuisse',
  'Front of the thigh': 'Avant de la cuisse',
  'Outer thigh, burning': 'Extérieur de la cuisse, brûlure',
  'Deep in the bone': 'Au fond de l’os',
  Knee: 'Genou',
  'Around the kneecap': 'Autour de la rotule',
  'Below the kneecap': 'Sous la rotule',
  'Inner side': 'Côté intérieur',
  'Inner, below the joint': 'Intérieur, sous l’articulation',
  'Outer side': 'Côté extérieur',
  'Back of the knee': 'Arrière du genou',
  'Gives way': 'Se dérobe',
  'The whole knee': 'Tout le genou',
  'Shin & calf': 'Tibia et mollet',
  'Inner edge of the shin': 'Bord interne du tibia',
  'One spot on the bone': 'Un point sur l’os',
  'Tight during exercise': 'Tension pendant l’effort',
  Calf: 'Mollet',
  'Outer lower leg': 'Extérieur de la jambe',
  Ankle: 'Cheville',
  'Outer ankle': 'Extérieur de la cheville',
  'Behind the outer bone': 'Derrière la malléole externe',
  'Inner ankle': 'Intérieur de la cheville',
  'Achilles tendon': 'Tendon d’Achille',
  'Front of the ankle': 'Avant de la cheville',
  'Deep, after a sprain': 'En profondeur, après une entorse',
  'Foot & heel': 'Pied et talon',
  'Under the heel': 'Sous le talon',
  'Back of the heel': 'Arrière du talon',
  'Ball of the foot': 'Avant-pied',
  'Top of the foot': 'Dessus du pied',
  'Big toe joint': 'Articulation du gros orteil',
  // Collectible cards
  Collection: 'Collection',
  '{found} of {cards} found': '{found} sur {cards} trouvées',
  '{found} of {total}': '{found} sur {total}',
  'How cards work': 'Comment marchent les cartes',
  'Today’s free card': 'Carte gratuite du jour',
  '{category}, card {n}, {kind}, not found yet': '{category}, carte {n}, {kind}, pas encore trouvée',
  'Not found yet': 'Pas encore trouvée',
  '{category}, card {n}, {kind}': '{category}, carte {n}, {kind}',
  New: 'Nouvelle',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    'Débloque des thèmes de couleur, dont le thème Sombre, et collectionne des cartes en regardant de courtes vidéos. Ou prends un badge de soutien.',
  'Free card ready': 'Carte gratuite prête',
  'New card': 'Nouvelle carte',
  'Theme unlocked: {theme}': 'Thème débloqué : {theme}',
  '+1 toward {theme}': '+1 vers {theme}',
  'Watch a video for a new card': 'Regarde une vidéo pour une nouvelle carte',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    'Chaque vidéo regardée jusqu’au bout te donne 1 carte que tu n’as pas encore, tirée au hasard.',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    'Chaque vidéo regardée jusqu’au bout compte pour {theme} et te donne 1 carte que tu n’as pas encore, tirée au hasard.',
  'Source: {source}': 'Source : {source}',
  'Collect more cards like this in {name}. It’s free on Google Play:':
    'Collectionne d’autres cartes comme celle-ci dans {name}. C’est gratuit sur Google Play :',
  'No. {n}': 'N° {n}',
  'Read more: {page}': 'En savoir plus : {page}',
  'View collection': 'Voir la collection',
  'You’ve found every card. New cards arrive with updates.':
    'Tu as trouvé toutes les cartes. De nouvelles arrivent avec les mises à jour.',
  'Open the collection': 'Ouvrir la collection',
  'Ready to open, no video needed.': 'Prête à ouvrir, sans vidéo.',
  'Next free card': 'Prochaine carte gratuite',
  'You’ve opened today’s card. A new one is ready every day at midnight.':
    'Tu as ouvert la carte du jour. Une nouvelle t’attend chaque jour à minuit.',
  'Next free card in {time}': 'Prochaine carte gratuite dans {time}',
  'Open today’s free card': 'Ouvrir la carte gratuite du jour',
  Open: 'Ouvrir',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    'Chaque vidéo regardée jusqu’au bout te donne 1 carte que tu n’as pas encore. Chacune de ces cartes a la même chance de sortir.',
  'A card is given only once the whole video has played. You never get a card twice.':
    'Une carte n’est donnée qu’une fois la vidéo entièrement lue. Tu n’obtiens jamais deux fois la même carte.',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    'Une fois par jour, tu peux ouvrir une carte gratuite sans vidéo. Une nouvelle t’attend chaque jour à minuit.',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    'Les cartes pas encore trouvées montrent leur numéro, leur type et leur titre ; leur texte apparaît quand tu les trouves.',
  'Cards you haven’t found show only their number and kind until you find them.':
    'Les cartes pas encore trouvées ne montrent que leur numéro et leur type jusqu’à ce que tu les trouves.',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'Tes cartes sont gardées sur ce téléphone uniquement. Effacer les données de l’appli ou la désinstaller les supprime.',
  'All {cards}, by category': 'Les {cards}, par catégorie',
  'By kind': 'Par type',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    'Un fait est une chose surprenante, un conseil est une chose à essayer, et un mythe vérifié examine une idée reçue.',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'Tout dans cette appli fonctionne sans connexion Internet ni inscription, et ce que tu enregistres reste sur ce téléphone. Les thèmes de couleur se débloquent en regardant de courtes vidéos, ou tous d’un coup avec un badge de soutien. Chaque vidéo te donne aussi une carte de faits et de conseils en plus, et une carte est gratuite chaque jour. Rien d’autre n’est verrouillé.',
  'Training & recovery': 'Entraînement et récupération',
  Fact: 'Fait',
  Tip: 'Conseil',
  'Myth check': 'Mythe vérifié',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} sur {total}',
  Skip: 'Passer',
  Next: 'Suivant',
  'Choose your language': 'Choisis ta langue',
  'Tap here to pick the language of the app.': 'Touche ici pour choisir la langue de l’appli.',
  'Pick the language for the whole app. You can change it here any time.':
    'Choisis la langue de toute l’appli. Tu peux la changer ici à tout moment.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'Choisis une autre langue et tu pourras aussi décider si les noms des muscles, des os et des exercices la suivent ou restent en anglais.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'Garde ces noms en anglais, comme la plupart des coachs et des médecins les connaissent, ou fais-leur suivre la langue. Les exemples sous chaque choix montrent la différence.',
  'Show the tutorial again': 'Revoir le tutoriel',
  'Ad privacy settings': 'Paramètres de confidentialité des annonces',
  'Turn it, zoom in': 'Tourne-le, zoome',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.':
    'Un vrai corps en 3D. Essaie maintenant : fais-le tourner, zoome sur une partie et déplace-le.',
  'Drag to turn': 'Glisse pour tourner',
  'Pinch to zoom': 'Pince pour zoomer',
  'Two fingers to move': 'Deux doigts pour déplacer',
  'Turn, undo, reset': 'Tourner, annuler, réinitialiser',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    'Tourne le corps vers l’avant, l’arrière ou un côté. Annule et rétablis chaque étape, ou réinitialise tout pour recommencer.',
  'Muscles, organs, bones': 'Muscles, organes, os',
  'Switch between the three layers of the body here.': 'Passe ici d’une des trois couches du corps à l’autre.',
  'Pick muscles': 'Choisir des muscles',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    'Choisis un groupe musculaire, puis les muscles précis que tu veux travailler : touche-les sur le corps, ou choisis-les avec ces boutons.',
  'Get the best exercises': 'Obtenir les meilleurs exercices',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    'Touche ensuite Voir les exercices. Ceux qui travaillent le mieux tes choix viennent en premier : les meilleurs choix, marqués d’une étoile, sont les plus efficaces. Tu peux les filtrer par matériel, type et niveau.',
  'Organs and their nutrients': 'Les organes et leurs nutriments',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    'Touche un organe, ou choisis ici une zone du corps, pour voir à quoi il sert et les nutriments dont il dépend. Chaque nutriment mène aux aliments qui en sont les plus riches.',
  'Bones and joints': 'Os et articulations',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'Apprends le nom de chaque os et de chaque articulation : touches-en un sur le squelette, ou choisis-le avec ces boutons, pour voir ce que c’est.',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'Passe ici pour trouver où ça fait mal. Choisis une zone, puis le point douloureux, pour voir les noms de ses causes probables, ce que chacune fait ressentir et quand consulter un médecin.',
  Search: 'Rechercher',
  'Start from an area': 'Pars d’une zone',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'Ou choisis une zone du corps. Ses meilleurs exercices viennent en premier ; affine jusqu’à un groupe musculaire ou un seul muscle, et filtre-les par matériel, type et niveau.',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    'Trouve n’importe quel aliment par son nom pour voir ses nutriments, ou un nutriment pour voir ses aliments.',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    'Indique une fois ton corps et ton objectif, et l’appli calcule les calories, les protéines, les glucides et les lipides dont tu as besoin chaque jour.',
  'Pick a nutrient': 'Choisis un nutriment',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    'Chaque nutriment montre à quoi il sert, combien il t’en faut par jour et les aliments qui en sont les plus riches, classés selon une portion réaliste.',
  'Color themes': 'Thèmes de couleur',
  'Tap a locked theme to try its colors here.': 'Touche un thème verrouillé pour essayer ses couleurs ici.',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': 'Tu essaies {theme}. L’appli revient à {current} quand tu quittes cet écran.',
  Stop: 'Arrêter',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'Touche un thème pour utiliser ses couleurs et son fond, ou mélange les thèmes avec les boutons à côté : couleurs, fond ou icône de l’app. L’icône de l’app ne change que si tu en choisis une.',
  'Colors: {theme}': 'Couleurs : {theme}',
  'Background: {theme}': 'Fond : {theme}',
  'Icon: {theme}': 'Icône : {theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': 'Tu essaies le fond de {theme}. Il revient au précédent quand tu quittes cet écran.',
  'Contact us': 'Nous contacter',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': 'Des questions, des idées, ou quelque chose qui semble faux dans l’appli ? Écris-nous : nous lisons chaque e-mail.',
  'Email us': 'Nous écrire',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'Clair est gratuit, et chaque autre thème se débloque pour de bon après quelques courtes vidéos. Touche un thème débloqué pour l’utiliser.',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    'Regardes-en une quand tu veux. Chaque vidéo compte pour le prochain thème et te donne une carte que tu n’as pas encore.',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    'Tes cartes de faits, de conseils et de mythes vérifiés. Ouvres-en une gratuite chaque jour, et relis celles que tu as trouvées dans ta collection.',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'Ou obtiens un badge pour débloquer tous les thèmes d’un coup et ne plus voir les demandes de partage ni les offres de pub.',
  'Mix muscle groups': 'Combine les groupes',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'Choisis des muscles dans autant de groupes que tu veux, comme les pectoraux et les triceps ici : le bouton de chaque groupe compte tes choix. Les exercices qui en travaillent le plus ensemble remontent dans la liste.',
  'How to and Progress': 'Exécution et Progression',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    'Exécution montre les muscles travaillés et comment faire l’exercice, étape par étape. Progression montre comment continuer à devenir plus fort.',
  'Your progress': 'Ta progression',
  'Done once so far. Log it again to see it change.': 'Noté une seule fois. Note-le à nouveau pour voir l’évolution.',
  'Heaviest up {amount} since {date}': 'Charge max en hausse de {amount} depuis le {date}',
  'Heaviest down {amount} since {date}': 'Charge max en baisse de {amount} depuis le {date}',
  'The same as on {date}': 'Pareil que le {date}',
  'Longest hold up {n} s since {date}': 'Maintien le plus long en hausse de {n} s depuis le {date}',
  'Longest hold down {n} s since {date}': 'Maintien le plus long en baisse de {n} s depuis le {date}',
  'Most reps up {n} since {date}': 'Répétitions max en hausse de {n} depuis le {date}',
  'Most reps down {n} since {date}': 'Répétitions max en baisse de {n} depuis le {date}',
  'Heaviest set, {unit}': 'Série la plus lourde, {unit}',
  'Longest hold, seconds': 'Maintien le plus long, secondes',
  'Most reps in a set': 'Le plus de répétitions en une série',
  'Progress chart: {exercise}': 'Graphique de progression : {exercise}',
  'Earlier times': 'Fois précédentes',
  'Later times': 'Fois suivantes',
  'All {n} times': 'Les {n} fois',
  'Tick a set to start its chart.': 'Coche une série pour commencer son graphique.',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    'Quand l’exercice devient facile, regarde ici : les versions plus difficiles vers lesquelles avancer, une étape à la fois quand il y en a, et d’autres façons de le rendre plus dur.',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'Ce que fait ce nutriment dans ton corps. Touche Voir plus pour des conseils afin d’en avoir assez et des faits bons à savoir.',
  'Your diet': 'Ton régime',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    'Végétarien, végan ou pescétarien ? Choisis ton régime, et seuls les aliments qui y correspondent sont listés.',
  'How foods are compared': 'Comment les aliments sont comparés',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    'Classe les aliments par portion habituelle, pour 100 g, ou pour 100 kcal pour trouver ceux qui en apportent le plus pour leurs calories.',
  Filters: 'Filtres',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'Affine la liste : les aliments qui coûtent généralement peu, ceux que l’on mange le plus pour ce nutriment, ou ceux qui ne sont pas riches en sel, en sucre ou en graisses saturées. Touche un filtre à nouveau pour le désactiver.',
  'The richest foods first': 'Les plus riches d’abord',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    'Les aliments sont classés, les plus riches d’abord, avec la part des besoins d’une journée que chacun apporte. Touches-en un pour voir tout ce qu’il contient.',
  'Your equipment': 'Ton matériel',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'Choisis le matériel que tu as, comme des haltères ici, et seuls les exercices faisables avec restent. Tu peux en choisir plusieurs.',
  'The kind of training': 'Le type d’entraînement',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    'Puis le type d’entraînement que tu veux : force, callisthénie, étirements, souplesse ou cardio.',
  'Your level': 'Ton niveau',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    'Et ton niveau. Ici, il reste les exercices de force pour débutants avec haltères, toujours les meilleurs d’abord. Touche un bouton à nouveau pour le désactiver.',
  'Open an exercise': 'Ouvrir un exercice',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'Touches-en un pour voir comment le faire, étape par étape. Son onglet Progression montre comment le rendre plus dur à mesure que tu deviens plus fort.',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': 'Aujourd’hui',
  'Nutrients & foods': 'Nutriments et aliments',
  'Train': 'Entraînement',
  'Eat': 'Manger',
  'Journal': 'Journal',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'Ta semaine de séances, faite pour toi, et les meilleurs exercices pour chaque muscle.',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': 'Note tes repas et vois ce que chaque aliment a fait pour ton corps, nutriment par nutriment.',
  'Each day’s workout, weights and progress, and its food, in a calendar.': 'La séance, les charges et les progrès de chaque jour, et ses repas, dans un calendrier.',
  'Month': 'Mois',
  'List': 'Liste',
  'Your plan': 'Ton plan',
  'All exercises': 'Tous les exercices',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': 'Aucun aliment ne correspond à « {query} ». Essaie un mot plus simple, comme « œuf » ou « riz ».',
  'Your meals': 'Tes repas',
  'Saved foods': 'Aliments enregistrés',
  'Eaten before': 'Déjà mangés',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': 'Cherche un aliment ci-dessus. Ce que tu manges, ce que tu enregistres et tes repas enregistrés s’affichent ici, prêts à ajouter.',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'Astuce : note un repas que tu manges souvent, puis touche « Enregistrer comme repas » dessous pour tout ajouter d’un coup la prochaine fois.',
  '{kcal} kcal': '{kcal} kcal',
  'Add {amount}': 'Ajouter {amount}',
  'Tap again to delete this meal': 'Touche encore pour supprimer ce repas',
  'Delete this meal': 'Supprimer ce repas',
  'Saved exercises': 'Exercices enregistrés',
  'Search for an exercise above. Exercises you save show here.': 'Cherche un exercice ci-dessus. Les exercices que tu enregistres s’affichent ici.',
  'Add {exercise}': 'Ajouter {exercise}',
  'Name': 'Nom',
  'Session name': 'Nom de la séance',
  'Day': 'Jour',
  'No day': 'Aucun jour',
  'A day another session has moves that one off it.': 'Si tu choisis un jour pris par une autre séance, celle-ci le libère.',
  'Move up': 'Monter',
  'Move down': 'Descendre',
  'Remove': 'Retirer',
  'Sets': 'Séries',
  'Fewer sets': 'Moins de séries',
  'More sets': 'Plus de séries',
  'Reps': 'Rép.',
  'Reps for {exercise}': 'Répétitions pour {exercise}',
  'Add an exercise': 'Ajouter un exercice',
  'Tap again to delete this session': 'Touche encore pour supprimer cette séance',
  'Delete this session': 'Supprimer cette séance',
  'How do you like to train?': 'Comment aimes-tu t’entraîner ?',
  'What’s your goal?': 'Quel est ton objectif ?',
  'Your experience': 'Ton expérience',
  'Days and time': 'Jours et durée',
  'Days a week': 'Jours par semaine',
  'Minutes a session': 'Minutes par séance',
  'Muscles to focus on': 'Muscles à privilégier',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': 'Facultatif. Ils reçoivent plus de séries dans la semaine, au moins deux jours par semaine, et leurs exercices passent en premier.',
  'Areas to go easy on': 'Zones à ménager',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': 'Facultatif. Les exercices qui les sollicitent le plus sont retirés. Si tu as mal, consulte d’abord un médecin ou un kiné.',
  'Update my plan': 'Mettre à jour mon plan',
  'Make my plan': 'Créer mon plan',
  'Pick a goal and your experience first.': 'Choisis d’abord un objectif et ton expérience.',
  'This makes your sessions again from these answers, replacing your changes.': 'Cela refait tes séances à partir de ces réponses et remplace tes modifications.',
  'Tailor your plan': 'Adapte ton plan',
  'Add food': 'Ajouter un aliment',
  'Edit session': 'Modifier la séance',
  'oz': 'oz',
  'Servings': 'Portions',
  'Grams': 'Grammes',
  'Ounces': 'Onces',
  'Less': 'Moins',
  'Amount': 'Quantité',
  'servings': 'portions',
  'More': 'Plus',
  'A serving is {serving}.': 'Une portion, c’est {serving}.',
  'About {n} servings.': 'Environ {n} portions.',
  'Yesterday': 'Hier',
  'Day before': 'Jour précédent',
  'Day after': 'Jour suivant',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': 'Les parts sont celles des valeurs quotidiennes de la FDA pour adultes. Information générale, pas un avis médical.',
  'Saved as a meal': 'Enregistré comme repas',
  'Save as a meal': 'Enregistrer comme repas',
  'Name this meal': 'Nommer ce repas',
  'Cancel': 'Annuler',
  'Calories': 'Calories',
  'Carbs': 'Glucides',
  'Set your daily needs to see how far along you are': 'Indique tes besoins du jour pour voir où tu en es',
  '{n} of {total} met': '{n} sur {total} atteints',
  'Everything in it': 'Tout ce qu’il contient',
  'What it fed': 'Ce que ça a nourri',
  'From {foods}.': 'Venant de {foods}.',
  'Show fewer': 'Voir moins',
  'Show all {n}': 'Voir les {n}',
  'Save your journal': 'Enregistrer ton journal',
  'Saved {n} days to {file}.': '{n} jours enregistrés dans {file}.',
  'This phone can’t share files.': 'Ce téléphone ne peut pas partager de fichiers.',
  'The file couldn’t be saved. Try again.': 'Le fichier n’a pas pu être enregistré. Réessaie.',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'Ce fichier vient d’une version plus récente de Body Atlas. Mets l’app à jour, puis rouvre-le.',
  'That file isn’t a Body Atlas journal.': 'Ce fichier n’est pas un journal Body Atlas.',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': '{added} jours ajoutés et {replaced} mis à jour. {kept} étaient déjà à jour.',
  'Added {n} saved meals.': '{n} repas enregistrés ajoutés.',
  'Your training plan came over too.': 'Ton plan d’entraînement a suivi aussi.',
  'The file couldn’t be read. Try again.': 'Le fichier n’a pas pu être lu. Réessaie.',
  'Your journal stays on this phone': 'Ton journal reste sur ce téléphone',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': '1 jour est gardé ici, sans compte. La sauvegarde de ton téléphone le transfère sur un nouveau ; ou enregistre-le dans un fichier et ouvre-le sur n’importe quel téléphone.',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': '{n} jours sont gardés ici, sans compte. La sauvegarde de ton téléphone les transfère sur un nouveau ; ou enregistre-les dans un fichier et ouvre-le sur n’importe quel téléphone.',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'Rien de noté pour l’instant. Ce que tu notes est gardé ici, sans compte, et peut être enregistré dans un fichier pour un autre téléphone.',
  'Save to a file': 'Enregistrer dans un fichier',
  'Read a file': 'Ouvrir un fichier',
  'Test: fill with sample days': 'Test : remplir avec des jours d’exemple',
  'This week': 'Cette semaine',
  'Last week': 'La semaine dernière',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'Rien de noté pour l’instant. Note une séance dans Entraînement, ou ce que tu manges dans Manger, et chaque jour s’affiche ici.',
  '1 exercise': '1 exercice',
  '{n} exercises': '{n} exercices',
  'Rest day': 'Jour de repos',
  '{g} g protein': '{g} g de protéines',
  'No food logged': 'Aucun repas noté',
  'Body weight in {unit}': 'Poids corporel en {unit}',
  'Planned: {list}': 'Prévu : {list}',
  'Rest day. Nothing planned.': 'Jour de repos. Rien de prévu.',
  'Skipped. The plan moved on a day.': 'Sauté. Le plan a avancé d’un jour.',
  'This session and the rest of your plan moved one day later.': 'Cette séance et le reste de ton plan ont été décalés d’un jour.',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': 'Manqué ? Saute le jour : cette séance et le reste de ton plan sont décalés d’un jour.',
  'Undo skip': 'Annuler',
  'Skip this day': 'Sauter ce jour',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps} rép.',
  'First time': 'Première fois',
  '{n} reps': '{n} rép.',
  'Same': 'Pareil',
  'Food': 'Repas',
  '{g} g carbs': '{g} g de glucides',
  '{g} g fat': '{g} g de lipides',
  'Nothing logged': 'Rien de noté',
  'Nothing logged this day.': 'Rien de noté ce jour-là.',
  'Previous month': 'Mois précédent',
  'Next month': 'Mois suivant',
  'Food logged': 'Repas noté',
  'Notes': 'Notes',
  'Note': 'Note',
  'No notes for this day.': 'Aucune note pour ce jour.',
  'How did the day go? How you slept, how you felt, anything to remember.': 'Comment s’est passée la journée ? Ton sommeil, ton ressenti, tout ce que tu veux retenir.',
  'Note for the day': 'Note du jour',
  'The day’s notes': 'Les notes du jour',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': 'Ouvre Notes pour écrire ce que tu veux sur la journée : ton sommeil, ton ressenti, ce que tu changeras la prochaine fois. Un jour avec une note affiche une petite feuille dans le calendrier.',
  'Workout': 'Séance',
  '1 workout': '1 séance',
  '{n} workouts': '{n} séances',
  '{kcal} kcal a day on average': '{kcal} kcal par jour en moyenne',
  'Last time: {sets}': 'La dernière fois : {sets}',
  'First time: pick a weight you can lift with good form.': 'Première fois : choisis une charge que tu peux soulever avec une bonne technique.',
  'Set': 'Série',
  'Set {n}, weight in {unit}': 'Série {n}, charge en {unit}',
  'Set {n}, reps': 'Série {n}, répétitions',
  'Set {n} done': 'Série {n} faite',
  'Add a set': 'Ajouter une série',
  'Remove a set': 'Retirer une série',
  'Add an exercise to this day': 'Ajouter un exercice à ce jour',
  'Plan check': 'Bilan du plan',
  '{n} of {total} look good': '{n} sur {total} au vert',
  'Each muscle, in a week': 'Chaque muscle, sur une semaine',
  '{n} sets a week on {days} days': '{n} séries par semaine sur {days} jours',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': 'Séries par semaine, un muscle qui aide compte pour moitié, et les jours où il travaille (×). La partie grisée correspond à 10 à 20 séries, là où les muscles progressent le mieux.',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': 'Basé sur : les séries hebdomadaires par muscle (Schoenfeld et coll., 2017), travailler chaque muscle deux fois par semaine (Schoenfeld et coll., 2016), environ 48 heures de récupération (American College of Sports Medicine) et l’équilibre entre pousser et tirer, quadriceps et ischio-jambiers. Repères pour adultes en bonne santé, pas un avis médical.',
  'Your goal and experience': 'Ton objectif et ton expérience',
  'Build muscle, get stronger, lose fat or stay fit.': 'Prendre du muscle, gagner en force, perdre du gras ou rester en forme.',
  'How many days a week you can train, and for how long.': 'Combien de jours par semaine tu peux t’entraîner, et combien de temps.',
  'The ones you want to grow first.': 'Ceux que tu veux développer en premier.',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': 'Genoux douloureux, bas du dos raide… leurs exercices les plus lourds sont retirés.',
  'A plan made for you': 'Un plan fait pour toi',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'Réponds à quelques questions et reçois une semaine de séances, chacune avec ses exercices, séries et répétitions. Puis change ce que tu veux : chaque séance, exercice, série et jour t’appartient.',
  'Tailor my plan': 'Adapter mon plan',
  'Build my own from scratch': 'Construire le mien de zéro',
  '1 session a week': '1 séance par semaine',
  '{n} sessions a week': '{n} séances par semaine',
  'Answer the questions again': 'Répondre de nouveau aux questions',
  'Change {session}': 'Modifier {session}',
  'Edit': 'Modifier',
  '{sets} rounds of {reps}': '{sets} tours de {reps}',
  '{sets} sets × {reps} reps': '{sets} séries × {reps} rép.',
  'No exercises yet. Tap Edit to add some.': 'Pas encore d’exercice. Touche Modifier pour en ajouter.',
  'It shows in your Journal on its day, ready for your weights.': 'Elle apparaît dans ton Journal le jour venu, prête pour tes charges.',
  'See it in your Journal': 'Voir dans ton Journal',
  'Log today’s workout': 'Noter la séance du jour',
  'Log it in your Journal': 'La noter dans ton Journal',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': 'Le muscle se reconstruit entre les séances, pas pendant. Une marche ou des étirements suffisent aujourd’hui.',
  'Add a session on {day}': 'Ajouter une séance le {day}',
  'Your sessions': 'Tes séances',
  'Not on a day': 'Aucun jour',
  'New session': 'Nouvelle séance',
  'Sample days': 'Jours d’exemple',
  'Weights': 'Musculation',
  'Barbells, dumbbells, cables and machines': 'Barres, haltères, poulies et machines',
  'Your own body weight: floor, bar and dips': 'Ton propre poids : sol, barre et dips',
  'Squat, bench press and deadlift, heavy': 'Squat, développé couché et soulevé de terre, lourd',
  'Conditioning': 'Cardio-training',
  'Jumps, sprints and circuits for fitness': 'Sauts, sprints et circuits pour la forme',
  'Mobility & stretching': 'Mobilité et étirements',
  'Flexibility, joints and recovery': 'Souplesse, articulations et récupération',
  'Moderate weights, 8 to 12 reps': 'Charges modérées, 8 à 12 répétitions',
  'Get stronger': 'Gagner en force',
  'Heavy weights, 4 to 6 reps': 'Charges lourdes, 4 à 6 répétitions',
  'Lighter weights, 12 to 15 reps, short rests': 'Charges légères, 12 à 15 répétitions, repos courts',
  'Stay fit': 'Rester en forme',
  'A bit of everything, 10 reps': 'Un peu de tout, 10 répétitions',
  'Full gym': 'Salle complète',
  'Pull-up bar': 'Barre de traction',
  'Dip bars': 'Barres parallèles',
  'Gymnastic rings': 'Anneaux de gymnastique',
  'Core': 'Gainage',
  'Glutes': 'Fessiers',
  'Elbows': 'Coudes',
  'Wrists': 'Poignets',
  'Knees': 'Genoux',
  'Push': 'Poussée',
  'Chest, shoulders, triceps': 'Pectoraux, épaules, triceps',
  'Pull': 'Tirage',
  'Back, biceps, rear shoulders': 'Dos, biceps, arrière des épaules',
  'Thighs, glutes, calves': 'Cuisses, fessiers, mollets',
  'Upper body': 'Haut du corps',
  'Chest, back, shoulders, arms': 'Pectoraux, dos, épaules, bras',
  'Lower body': 'Bas du corps',
  'Thighs, glutes, core': 'Cuisses, fessiers, gainage',
  'Full body A': 'Corps entier A',
  'Every major muscle': 'Tous les grands muscles',
  'Full body B': 'Corps entier B',
  'Back, biceps, core': 'Dos, biceps, gainage',
  'Squat day': 'Jour de squat',
  'Squat, legs, core': 'Squat, jambes, gainage',
  'Bench day': 'Jour de développé couché',
  'Bench press, chest, triceps': 'Développé couché, pectoraux, triceps',
  'Deadlift day': 'Jour de soulevé de terre',
  'Deadlift, back, hamstrings': 'Soulevé de terre, dos, ischio-jambiers',
  'Bench & squat volume': 'Volume développé et squat',
  'Bench press and squat, lighter': 'Développé couché et squat, plus légers',
  'Circuit A': 'Circuit A',
  'Whole body, heart and lungs': 'Tout le corps, cœur et poumons',
  'Circuit B': 'Circuit B',
  'Legs, power, heart and lungs': 'Jambes, explosivité, cœur et poumons',
  'Steady cardio': 'Cardio tranquille',
  'Heart and lungs, easy pace': 'Cœur et poumons, rythme facile',
  'Hips & legs': 'Hanches et jambes',
  'Hips, hamstrings, quads, calves': 'Hanches, ischio-jambiers, quadriceps, mollets',
  'Back & spine': 'Dos et colonne',
  'Spine, lower and middle back': 'Colonne, bas et milieu du dos',
  'Shoulders & chest': 'Épaules et poitrine',
  'Shoulders, chest, arms': 'Épaules, poitrine, bras',
  'Full flow': 'Enchaînement complet',
  'Every joint, gently': 'Toutes les articulations, en douceur',
  'Upper body B': 'Haut du corps B',
  'Push B': 'Poussée B',
  'Pull B': 'Tirage B',
  'Traps': 'Trapèzes',
  'Biceps': 'Biceps',
  'Triceps': 'Triceps',
  'Forearms': 'Avant-bras',
  'Quads': 'Quadriceps',
  'Hamstrings': 'Ischio-jambiers',
  'Calves': 'Mollets',
  'No sessions on a day': 'Aucune séance sur un jour',
  'Put at least one session on a day of the week to start.': 'Place au moins une séance sur un jour de la semaine pour commencer.',
  'No rest day': 'Aucun jour de repos',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': 'Chaque jour a une séance. Le muscle se reconstruit les jours de repos ; garde-en au moins un.',
  'Rest days': 'Jours de repos',
  '{n} rest days a week give your muscles time to rebuild.': '{n} jours de repos par semaine laissent à tes muscles le temps de se reconstruire.',
  'Sessions run long': 'Séances trop longues',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions} durent environ {min} minutes, plus que tes {max}. Retire une série ou un exercice.',
  'Fits your time': 'Tient dans ton temps',
  'Each session takes about {max} minutes or less, warm-up included.': 'Chaque séance dure environ {max} minutes ou moins, échauffement compris.',
  'Some muscles get little work': 'Certains muscles travaillent peu',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles} reçoivent moins de {n} séries par semaine. Environ 10 à 20 séries difficiles par semaine font le mieux progresser un muscle.',
  'Enough sets': 'Assez de séries',
  'Every big muscle gets at least {n} hard sets a week.': 'Chaque grand muscle reçoit au moins {n} séries difficiles par semaine.',
  'A lot for some muscles': 'Beaucoup pour certains muscles',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles} reçoivent plus de 25 séries par semaine, plus que la plupart des gens ne récupèrent.',
  'Once a week': 'Une fois par semaine',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles} ne travaillent qu’un jour. Répartir leurs séries sur deux jours par semaine marche en général mieux.',
  'Twice a week': 'Deux fois par semaine',
  'Every big muscle is trained on at least two days.': 'Chaque grand muscle travaille au moins deux jours.',
  'More pushing than pulling': 'Plus de poussée que de tirage',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'Ajoute des rowings ou des tractions : un dos à la hauteur des pectoraux ménage les épaules.',
  'More pulling than pushing': 'Plus de tirage que de poussée',
  'Add a press or push-ups to keep chest and back in balance.': 'Ajoute un développé ou des pompes pour équilibrer pectoraux et dos.',
  'Push and pull balanced': 'Poussée et tirage équilibrés',
  'Chest and back work are close, which is easy on the shoulders.': 'Le travail des pectoraux et du dos est proche, ce qui ménage les épaules.',
  'Quads outwork hamstrings': 'Les quadriceps travaillent plus que les ischios',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'Ajoute une flexion de hanche ou un curl (soulevé de terre roumain, leg curl) : des ischio-jambiers forts protègent les genoux.',
  'Legs balanced': 'Jambes équilibrées',
  'Front and back of the thighs get comparable work.': 'L’avant et l’arrière des cuisses travaillent autant.',
  'Little recovery': 'Peu de récupération',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs} : les mêmes muscles travaillent dur deux jours de suite. Laisse-leur environ 48 heures.',
  'Time to recover': 'Le temps de récupérer',
  'No muscle is trained hard two days in a row.': 'Aucun muscle ne travaille dur deux jours de suite.',
  'Breakfast': 'Petit-déjeuner',
  'Lunch': 'Déjeuner',
  'Dinner': 'Dîner',
  'Snacks': 'Collations',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': 'Tes aliments',
  'Make “{name}” a food of your own': 'Créer « {name} » comme aliment à toi',
  'Make a food of your own': 'Créer un aliment à toi',
  'For example, Grandma’s lentil soup': 'Par exemple, la soupe de lentilles de mamie',
  'A serving': 'Une portion',
  'What a serving is': 'Ce qu’est une portion',
  'Grams in a serving': 'Grammes par portion',
  'Values, as on the label': 'Valeurs, comme sur l’étiquette',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'Laisse une case vide si tu ne sais pas ; elle compte comme inconnue, pas comme zéro.',
  '{n} filled in': '{n} remplis',
  'Tap again to delete this food': 'Touche encore pour supprimer cet aliment',
  'Delete this food': 'Supprimer cet aliment',
  'Save changes': 'Enregistrer les modifications',
  'Save this food': 'Enregistrer cet aliment',
  'Your own food': 'Ton propre aliment',
  'No pop-ups, no nagging': 'Pas de pop-ups, pas d’insistance',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': 'Pas de notifications surprises, pas de permissions non voulues, pas de pop-ups agaçants. L’app ne demande jamais ton appareil photo, ta position, tes contacts ou tes fichiers. Les rappels sont là si tu les veux : elle ne demande à envoyer des notifications que quand tu en actives un, et n’envoie alors que les rappels que tu as réglés.',
  'Missing something? Tell us': 'Il te manque quelque chose ? Dis-le-nous',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': 'Un aliment ou un exercice que tu aimerais voir, ou une idée pour améliorer l’app. Nous lisons chaque message.',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'Passe ici aux hormones et enzymes que fabriquent tes organes. Choisis-en une, comme l’insuline, et le corps montre l’organe qui la fabrique, avec les nutriments dont elle a besoin.',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': 'Choisis-en une pour voir où elle est fabriquée dans le corps, ce qu’elle fait et les nutriments dont elle a besoin. Tu peux aussi toucher un organe, comme le pancréas ou la thyroïde.',
  'Pick a hormone or enzyme to share it': 'Choisis une hormone ou une enzyme pour la partager',
  'Lit up on the body: {parts}': 'Éclairé sur le corps : {parts}',
  'Lit up on the body: the skin': 'Éclairé sur le corps : la peau',
  'Made in every cell, so there’s no one place on the body to point at.': 'Fabriquée dans chaque cellule, il n’y a donc pas un seul endroit du corps à montrer.',
  'The glands that make it aren’t part of this 3D body.': 'Les glandes qui la fabriquent ne font pas partie de ce corps en 3D.',
  'about {kcal} kcal burned': 'environ {kcal} kcal brûlées',
  'Supporter': 'Soutien',
  'Diamond': 'Diamant',
  'Gold': 'Or',
  'You’re a Diamond supporter!': 'Tu es soutien Diamant !',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'Merci de garder Body Atlas gratuit. Tous les thèmes sont à toi, et ton nom ira dans les crédits.',
  'You’re a Gold supporter!': 'Tu es soutien Or !',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'Merci de garder Body Atlas gratuit. Tous les thèmes sont à toi.',
  'Men': 'Pour les hommes',
  'No data': 'Pas de données',
  'Other amino acids': 'Autres acides aminés',
  'Per 3.5 oz': 'Pour 3,5 oz',
  'per 3.5 oz': 'pour 3,5 oz',
  'Who’s the plan for?': 'Pour qui est le programme ?',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': 'Un programme pour les femmes consacre plus de la semaine aux fessiers, aux hanches et aux jambes, avec un peu moins de repos entre les séries, et travaille toujours le dos, les épaules et les bras.',
  'Women': 'Pour les femmes',
  'Glutes & hamstrings': 'Fessiers et ischios',
  'Glutes & hamstrings B': 'Fessiers et ischios B',
  'Glutes, hamstrings, hips': 'Fessiers, ischios, hanches',
  'Legs & glutes': 'Jambes et fessiers',
  'Legs & glutes B': 'Jambes et fessiers B',
  'Back, shoulders, arms, chest': 'Dos, épaules, bras, pectoraux',
  'Glutes, legs, back, shoulders': 'Fessiers, jambes, dos, épaules',
  'Glutes, legs, chest, back': 'Fessiers, jambes, pectoraux, dos',
  'Pick where it hurts to share it': 'Choisis où ça fait mal pour le partager',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': 'Vois où ça fait mal sur un corps en 3D, ce que chaque point douloureux veut souvent dire et quand voir un médecin, dans {name}. Gratuit sur Google Play :',
  '{n} over the limit': '{n} au-dessus de la limite',
  'All under the limit': 'Tout sous la limite',
  'of at most': 'sur un maximum de',
  'as little as you can': 'le moins possible',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': 'Les besoins sont par kg de poids (OMS), pour ton poids du calculateur de besoins ou 70 kg.',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': 'Les sucres sont tous les sucres de l’aliment ; la limite de 50 g concerne les sucres ajoutés, c’est donc un simple repère.',
  'Edit this food': 'Modifier cet aliment',
  '{session}, not logged yet': '{session}, pas encore notée',
  'Training': 'Entraînement',
  'Nothing planned. Pick a session from your plan, or add an exercise.': 'Rien de prévu. Choisis une séance de ton plan ou ajoute un exercice.',
  'Use another session from your plan': 'Prendre une autre séance de ton plan',
  'Use a session from your plan': 'Prendre une séance de ton plan',
  'Workout reminders': 'Rappels d’entraînement',
  'On your training days at {time}.': 'Tes jours d’entraînement à {time}.',
  'Want a reminder on the days you train?': 'Tu veux un rappel les jours où tu t’entraînes ?',
  'Remind me at': 'Me rappeler à',
  'Earlier': 'Plus tôt',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': 'Ensuite, ton téléphone demande si Body Atlas peut envoyer des notifications. Elles restent sur ce téléphone et disent seulement qu’il est l’heure de t’entraîner.',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'Les notifications de Body Atlas sont désactivées. Active-les dans les réglages de ton téléphone.',
  'Save the time': 'Enregistrer l’heure',
  'Turn on reminders': 'Activer les rappels',
  'Change the time': 'Changer l’heure',
  'Remind me': 'Me le rappeler',
  'Turn off': 'Désactiver',
  'Time to train: {session}': 'C’est l’heure : {session}',
  '{n} exercises today. Your sets are ready in your Journal.': '{n} exercices aujourd’hui. Tes séries t’attendent dans ton Journal.',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': 'Mangé aujourd’hui',
  'Eaten yesterday': 'Mangé hier',
  'Eaten that day': 'Mangé ce jour-là',
  'Water you drank': 'Eau bue',
  'Nothing logged with it that day.': 'Rien de noté ce jour-là n’en contient.',
  'Keep under, a day': 'À ne pas dépasser par jour',
  'The most to have, a day': 'Le maximum par jour',
  'Enough for you, a day': 'Assez pour toi par jour',
  'enough': 'assez',
  'keep under': 'ne pas dépasser',
  'the most': 'le maximum',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': 'Les recommandations de santé conseillent de rester en dessous chaque jour. Au-delà, la barre devient rouge.',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'C’est le maximum sûr par jour venant des compléments et des aliments enrichis. La nourriture ordinaire est sûre, donc seuls tes propres aliments, comme une multivitamine, comptent.',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': 'Seul le rétinol compte pour le maximum par jour : la vitamine A toute prête des aliments d’origine animale et des compléments. Le bêta-carotène des plantes ne compte pas.',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'C’est le maximum par jour sûr pour presque tout le monde, nourriture et compléments ensemble. Entre assez et ce maximum, tout va bien.',
  'No safe maximum a day has been set for it.': 'Aucun maximum sûr par jour n’a été fixé.',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': 'Vois-le sur un corps en 3D, avec les exercices qui le travaillent le mieux, dans {name}. C’est gratuit sur Google Play :',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': 'Vois-le sur un corps en 3D, avec les nutriments dont il dépend, dans {name}. C’est gratuit sur Google Play :',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': 'Vois-le sur un corps en 3D, avec chaque os et articulation nommés, dans {name}. C’est gratuit sur Google Play :',
  'Pick an organ or an area to share it': 'Choisis un organe ou une zone pour le partager',
  'Pick a bone or joint to share it': 'Choisis un os ou une articulation pour le partager',
  'Tips and facts': 'Conseils et faits',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    'Suivi, ou tous les aliments',
  'Month, or list':
    'Mois, ou liste',
  'Your plan, or every exercise':
    'Ton plan, ou tous les exercices',
  'Your week':
    'Ta semaine',
  'Nothing in {meal} yet.':
    'Rien dans {meal} pour l’instant.',
  'Already in {meal}:':
    'Déjà dans {meal} :',
  'Take {food} off {meal}':
    'Retirer {food} de {meal}',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    'Tu prends un multivitamine ? Ajoute-le ici une fois, avec les quantités de son étiquette, et note-le chaque jour pour que ses vitamines et minéraux comptent.',
  'Multivitamin':
    'Multivitamine',
  '1 tablet':
    '1 comprimé',
  'Set up a multivitamin':
    'Configurer un multivitamine',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    'Découvre ce dont il a besoin et les aliments qui en sont les plus riches dans {name}. C’est gratuit sur Google Play :',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    'Les pourcentages gris sont ceux d’une limite quotidienne, pour les nutriments à limiter ; un repère rouge marque le maximum sans danger par jour, et la barre devient rouge en l’atteignant. Source : USDA FoodData Central (aliment n° {id}) ; les quantités marquées estimation viennent de tables publiées.',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    'Les pourcentages gris sont ceux d’une limite quotidienne, pour les nutriments à limiter ; un repère rouge marque le maximum sans danger par jour, et la barre devient rouge en l’atteignant. Source : calculé à partir d’une recette type d’aliments de l’USDA FoodData Central ; les versions maison et de restaurant varient.',
  'estimate':
    'estimation',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'L’USDA ne le mesure pas : les quantités sont des estimations de {source}, pour les aliments couverts.',
  'Secs':
    'Sec',
  'Body':
    'Corps',
  'How to split the week':
    'Comment répartir la semaine',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    'Choisis tout ce que tu as. Les exercices impossibles sont remplacés par d’autres qui travaillent les mêmes muscles.',
  'What your organs make to run the body, and the nutrients each one needs.':
    'Ce que tes organes fabriquent pour faire fonctionner le corps, et les nutriments dont chacun a besoin.',
  '{n} past the upper limit':
    '{n} au-delà de la limite maximale',
  'est.':
    'est.',
  'supplement limit {amount}':
    'limite des compléments {amount}',
  'limit {amount}':
    'limite {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'Un repère rouge sur une barre marque le maximum sans danger par jour ; la barre devient rouge quand tu l’atteins.',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    'Les quantités marquées est. sont des estimations tirées de tables publiées, pour les aliments couverts.',
  'Water':
    'Eau',
  'Add {amount} of water':
    'Ajouter {amount} d’eau',
  'Add your amount, {amount} of water':
    'Ajouter ta quantité, {amount} d’eau',
  'Long press to change it':
    'Appui long pour la changer',
  'Take off {amount}':
    'Retirer {amount}',
  'Water goal and reminders':
    'Objectif d’eau et rappels',
  'Remind me to drink through the day':
    'Me rappeler de boire au fil de la journée',
  'Next reminder at {time}':
    'Prochain rappel à {time}',
  'Next reminder tomorrow at {time}':
    'Prochain rappel demain à {time}',
  'Daily goal':
    'Objectif du jour',
  'Your amount':
    'Ta quantité',
  'Reminders':
    'Rappels',
  'On':
    'Activés',
  'Turn on':
    'Activer',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '{n} par jour, de {from} à {to}, environ {amount} chacun. Touche « Ajouter » sur l’un d’eux pour le compter.',
  'First':
    'Premier',
  'Last':
    'Dernier',
  'How many':
    'Combien',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    'Les quantités quotidiennes sont celles dont ton âge et ton sexe ont besoin (les apports nutritionnels de référence américains), et les tiennes d’après le calculateur de besoins. Informations générales, pas un avis médical.',
  '{amount} water':
    '{amount} d’eau',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'Tout ce que tu as, d’une salle complète à rien du tout, et comment répartir la semaine.',
  'Water reminders':
    'Rappels d’eau',
  'Time for some water':
    'C’est l’heure de boire de l’eau',
  'About {amount} now keeps you on track for {goal} today.':
    'Environ {amount} maintenant te garde sur la voie des {goal} d’aujourd’hui.',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    'Ce qui compose les glucides : l’amidon et les sucres pour l’énergie, et les fibres, dont ton intestin se nourrit.',
  'Fats':
    'Lipides',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    'Les types de graisses des aliments. Ton corps ne peut pas fabriquer l’ALA ni l’acide linoléique, et ne fabrique que peu d’EPA et de DHA : ils viennent donc de l’alimentation ; mieux vaut limiter les graisses saturées et trans.',
  'Water, caffeine & more':
    'Eau, caféine et plus',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    'L’eau, et ce que les boissons et les plantes apportent en plus des nutriments : la caféine, et l’oxalate et le phytate, qui retiennent les minéraux.',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'La plupart des gens en ont largement assez, et certains bloquent d’autres nutriments ou nuisent en grande quantité. Les listes montrent les plus grandes sources.',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    'Environ 2,7 L par jour pour les femmes et 3,7 L pour les hommes, boissons et aliments compris',
  'Starch':
    'Amidon',
  'Long chains of glucose':
    'De longues chaînes de glucose',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    'Pas de quantité fixée : c’est l’essentiel des glucides des céréales, pommes de terre et légumineuses',
  'Soluble fiber':
    'Fibres solubles',
  'The kind that forms a gel':
    'Celles qui forment un gel',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    'Pas de quantité fixée. Environ 5–10 g par jour aident à baisser le cholestérol LDL',
  'Insoluble fiber':
    'Fibres insolubles',
  'The kind that adds bulk':
    'Celles qui donnent du volume',
  'No set amount: most fiber is this kind':
    'Pas de quantité fixée : la plupart des fibres sont de ce type',
  'Retinol (Preformed vitamin A)':
    'Rétinol (vitamine A préformée)',
  'The ready-made vitamin A in animal foods':
    'La vitamine A toute prête des aliments d’origine animale',
  'Stay under 3,000 µg a day (the adult upper limit)':
    'Rester sous 3 000 µg par jour (la limite maximale adulte)',
  'Vitamin B7 (Biotin)':
    'Vitamine B7 (biotine)',
  'Iodine':
    'Iode',
  'Fluoride':
    'Fluor',
  'About 3 mg a day for women and 4 mg for men':
    'Environ 3 mg par jour pour les femmes et 4 mg pour les hommes',
  'Chromium':
    'Chrome',
  'Lycopene':
    'Lycopène',
  'The red in tomatoes':
    'Le rouge des tomates',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    'Pas de quantité fixée. Des études associent environ 10 mg par jour ou plus à des bienfaits pour la santé',
  'Caffeine':
    'Caféine',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    'Jusqu’à 400 mg par jour est sans danger pour la plupart des adultes en bonne santé (FDA) ; 200 mg pendant la grossesse',
  'Oxalate':
    'Oxalate',
  'Oxalic acid':
    'Acide oxalique',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    'Rester sous environ 200 mg par jour, et 100 mg si tu as eu des calculs rénaux (un repère, pas une limite officielle)',
  'Phytate':
    'Phytate',
  'Phytic acid':
    'Acide phytique',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    'Rester sous environ 1 500 mg par jour si tu comptes sur les plantes pour le fer et le zinc (un repère, pas une limite officielle)',
  'Made from methionine':
    'Fabriquée à partir de la méthionine',
  'Made from phenylalanine':
    'Fabriquée à partir de la phénylalanine',
  'Barbell & plates':
    'Barre et disques',
  'Weight machines':
    'Machines de musculation',
  'Best for my days':
    'Le mieux pour mes jours',
  'Full body':
    'Corps entier',
  'Every muscle each session':
    'Tous les muscles à chaque séance',
  'Upper / lower':
    'Haut / bas',
  'Upper body one day, legs the next':
    'Le haut du corps un jour, les jambes le suivant',
  'Push / pull / legs':
    'Push / pull / jambes',
  'Pushing muscles, pulling muscles, then legs':
    'Muscles qui poussent, muscles qui tirent, puis les jambes',
  'Arnold split':
    'Split Arnold',
  'Chest & back, shoulders & arms, legs':
    'Pectoraux et dos, épaules et bras, jambes',
  'Body-part split':
    'Split par muscle',
  'Chest, back, shoulders, arms and legs, a day each':
    'Pectoraux, dos, épaules, bras et jambes, un jour chacun',
  'Chest, front shoulders, triceps':
    'Pectoraux, avant des épaules, triceps',
  'Lats, middle back, rear shoulders':
    'Grands dorsaux, milieu du dos, arrière des épaules',
  'Front, side and rear shoulders, traps':
    'Avant, côté et arrière des épaules, trapèzes',
  'Biceps, triceps, forearms':
    'Biceps, triceps, avant-bras',
  'Chest & back':
    'Pectoraux et dos',
  'Chest, back':
    'Pectoraux, dos',
  'Shoulders & arms':
    'Épaules et bras',
  'Shoulders, biceps, triceps':
    'Épaules, biceps, triceps',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'Vitamines, minéraux et plus',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'Chaque nutriment que t’ont apporté les aliments du jour, comparé à tes besoins, par onglets : glucides, vitamines, minéraux, lipides, acides aminés, eau et ce qu’il vaut mieux limiter. Un repère rouge marque le maximum sans danger par jour. Touche un nutriment pour voir les aliments qui en sont les plus riches.',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'Les parties de ton corps que les aliments du jour ont le plus aidées, et les nutriments qui l’ont fait.',
  'Then, what it did for you':
    'Ensuite, ce que ça t’a apporté',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    'Dès que tu notes des aliments, deux panneaux apparaissent sous les repas : chaque vitamine et minéral qu’ils t’ont apporté face à tes besoins, et les parties de ton corps qu’ils ont nourries.',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'Change ici, ou balaie sur le côté, entre ce que tu as mangé et tous les nutriments et aliments de l’app, classés selon ce qu’ils apportent.',
  'Today, or a day before':
    'Aujourd’hui, ou un jour passé',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    'Recule avec les flèches pour noter un jour oublié ; tout ce qui suit concerne le jour affiché.',
  'The day’s tally':
    'Le bilan du jour',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'Les calories, protéines, glucides, fibres et lipides mangés jusqu’ici. Indique tes besoins du jour et chacun aura une barre qui montre où tu en es.',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    'Indique ton sexe, ton âge, ta taille, ton poids, ton niveau d’activité et ton objectif, puis touche OK. L’app calcule tes calories, protéines, glucides et lipides.',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'Touche une taille de verre pour compter ce que tu bois. Appuie longuement sur ta propre quantité pour la changer, et touche la roue dentée pour un objectif du jour et des rappels pour boire.',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    'Touche Ajouter un aliment à côté du nom d’un repas, puis cherche n’importe quel aliment ou l’un des tiens, et choisis la quantité en portions, grammes ou onces. Touche un aliment noté pour voir ce qu’il t’a apporté ; à partir de deux, Enregistrer comme repas les note à nouveau d’un seul geste.',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    'Vois tes jours en calendrier, un mois à la fois, ou en liste des jours que tu as notés. Touche ici ou balaie sur le côté.',
  'Your month':
    'Ton mois',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'Un jour d’entraînement est teinté de rouge et montre son premier exercice ; une ligne verte sous un jour indique des repas notés ; aujourd’hui est entouré. Touche un jour pour ouvrir sa page en dessous. Les flèches mènent aux autres mois.',
  'Your body weight':
    'Ton poids',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'Tape ici ton poids du jour, en kg ou en lb selon le réglage de l’app. Laisse vide les jours où tu ne te pèses pas.',
  'The day’s training':
    'L’entraînement du jour',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    'Touche Entraînement pour ouvrir la séance du jour. La séance que ton plan prévoit ce jour-là est déjà remplie : change un poids ou des répétitions, puis coche chaque série au fur et à mesure, ou touche Toutes les séries faites. Les chiffres de la dernière fois s’affichent avec chaque exercice, pour que tu les battes.',
  'The day’s food':
    'Les repas du jour',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'Sa ligne montre les calories, les protéines et l’eau du jour. Ouvre-le pour voir ce que tu as mangé et ce que ça a nourri, ou pour ajouter un aliment à ce jour.',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'Change ici, ou balaie sur le côté, entre ta semaine de séances et tous les exercices de l’app, par zone du corps ou par nom.',
  'Five questions':
    'Cinq questions',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    'Ton objectif et ton expérience, tes jours et ton temps, ton matériel, les muscles à privilégier et les zones à ménager. À partir de là, l’app choisit la répartition, les exercices, les séries et les répétitions.',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'Touche ici pour y répondre. Une semaine de séances est prête tout de suite, et tout reste modifiable ensuite.',
  'Or build your own':
    'Ou crée le tien',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    'Tu préfères choisir chaque exercice toi-même ? Commence par une séance vide et ajoute des exercices de la bibliothèque, avec tes propres séries, répétitions et charges.',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'Chaque jour d’entraînement montre le numéro de sa séance, et aujourd’hui est entouré. Touche un jour pour voir sa séance en dessous, ou un jour de repos pour en ajouter une.',
  'The day’s session':
    'La séance du jour',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    'Ses exercices dans l’ordre, chacun avec ses séries, ses répétitions et sa charge de départ. Touche un exercice pour voir comment le faire, en images ; touche Modifier pour changer, ajouter, retirer ou réordonner les exercices.',
  'Log it':
    'Note-la',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'Quand tu t’entraînes, touche ici. La séance s’ouvre dans ton Journal avec ses charges déjà remplies : coche chaque série au fur et à mesure.',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'Toutes les séances du plan, sur un jour ou non. Ouvre-en une pour la renommer, la déplacer sur un autre jour ou changer ses exercices ; Nouvelle séance en ajoute une.',
  'Turn these on for a notification on your training days, at the time you pick.':
    'Active-les pour recevoir une notification les jours d’entraînement, à l’heure que tu choisis.',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    'Il compte tes séries par semaine pour chaque muscle et vérifie que chacun est travaillé deux fois, avec 48 heures de repos, et en équilibre entre pousser et tirer. Il liste tout ce qui mérite d’être changé.',
  'Start again':
    'Recommencer',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    'Ton objectif ou ton matériel a changé ? Réponds de nouveau aux questions pour un nouveau plan.',
  // --- The tour of the plan questions
  'How you train':
    'Ta façon de t’entraîner',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'Musculation, poids du corps, force athlétique, cardio ou mobilité : les exercices et les répétitions du plan suivent le type d’entraînement que tu choisis.',
  'Goal and experience':
    'Objectif et expérience',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'Les deux réponses dont le plan ne peut pas se passer. Tout le reste est rempli pour toi et peut être changé.',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    'Combien de jours par semaine tu peux t’entraîner, et combien de temps. Le nombre de séances et leurs exercices s’adaptent à ton choix.',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    'Touche Salle complète ou Sans matériel pour aller vite, ou choisis chaque chose que tu as.',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    'Tes réponses sont gardées au fur et à mesure. Dès que tu as choisi un objectif et ton expérience, touche ici et ta semaine est prête.',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    'Choisir moi-même',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'Change les calories, ou leur répartition entre protéines, glucides et lipides. Laisse une case vide pour garder la valeur du calculateur.',
  'Between {min} and {max} kcal.':
    'Entre {min} et {max} kcal.',
  'Share of your calories':
    'Part de tes calories',
  'These add up to {total}%. Make them add up to 100% to use them.':
    'Le total fait {total} %. Il doit faire 100 % pour être utilisé.',
  'These add up to 100%.':
    'Le total fait 100 %.',
  'Use the calculator’s numbers':
    'Reprendre les chiffres du calculateur',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'Saisis ta propre quantité pour n’importe quel nutriment. Le suivi alimentaire et les fiches des aliments s’y mesurent. Laisse une case vide pour garder le besoin calculé pour toi.',
  'Use the worked-out needs for all':
    'Reprendre partout les besoins calculés',
  'Your own':
    'Ta valeur',
  'At most {amount}':
    'Au plus {amount}',
  'Or set your own calories below.':
    'Ou choisis tes propres calories plus bas.',
  'Your own calories. The calculator worked out {kcal}.':
    'Tes propres calories. Le calculateur avait trouvé {kcal}.',
  'Your own calories.':
    'Tes propres calories.',
  "1 day trained": "1 jour d’entraînement",
  "1 set by you": "1 fixée par vous",
  "About {kcal} kcal burned": "Environ {kcal} kcal brûlées",
  "Add cardio": "Ajouter du cardio",
  "Add": "Ajouter",
  "Basketball": "Basket-ball",
  "Between {min} and {max} minutes.": "Entre {min} et {max} minutes.",
  "Boxing": "Boxe",
  "Calories burned": "Calories brûlées",
  "Calories eaten": "Calories consommées",
  "Change or remove it": "Le modifier ou le retirer",
  "Charts": "Graphiques",
  "Circuit or HIIT": "Circuit ou HIIT",
  "Cycling": "Vélo",
  "Dance workout": "Danse fitness",
  "Days logged": "Jours notés",
  "Days trained": "Jours d’entraînement",
  "Easy": "Facile",
  "Elliptical": "Vélo elliptique",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "Tout ce que vous avez indiqué à l’appli, au même endroit. Tout reste sur ce téléphone, sans compte.",
  "Exercise bike": "Vélo d’appartement",
  "Fill in your details above": "Remplissez vos informations ci-dessus",
  "Football (soccer)": "Football",
  "Goal": "Objectif",
  "Hard": "Soutenu",
  "Hiking": "Randonnée",
  "How hard": "Intensité",
  "How long": "Durée",
  "Jump rope": "Corde à sauter",
  "Last weighed": "Dernière pesée",
  "Minutes": "Minutes",
  "Next week": "Semaine suivante",
  "No food logged in this time.": "Aucun repas noté sur cette période.",
  "No training logged in this time.": "Aucun entraînement noté sur cette période.",
  "No weight logged in this time.": "Aucun poids noté sur cette période.",
  "Not made yet": "Pas encore créé",
  "Not yet": "Pas encore",
  "Off": "Désactivés",
  "Previous week": "Semaine précédente",
  "Rowing machine": "Rameur",
  "Running": "Course à pied",
  "Same as average": "Comme la moyenne",
  "Saved meals": "Repas enregistrés",
  "Ski machine": "Ski-erg",
  "Stair climber": "Simulateur d’escalier",
  "Swimming": "Natation",
  "Tap a day to see its numbers.": "Touchez un jour pour voir ses chiffres.",
  "Tennis": "Tennis",
  "This week: {n} of {goal} active minutes": "Cette semaine : {n} sur {goal} minutes actives",
  "Training days": "Jours d’entraînement",
  "Training style": "Type d’entraînement",
  "Use the calculator’s goal, {amount}": "Utiliser l’objectif du calculateur, {amount}",
  "Very hard": "Très soutenu",
  "Walking": "Marche",
  "Week of {date}": "Semaine du {date}",
  "Week": "Semaine",
  "What did you do?": "Qu’avez-vous fait ?",
  "Worked out for you": "Calculés pour vous",
  "Your journal": "Votre journal",
  "Your own foods": "Vos aliments",
  "Your profile": "Votre profil",
  "above": "au-dessus de la",
  "avg {amount}": "moy. {amount}",
  "below": "en dessous de la",
  "min": "min",
  "target {kcal}": "objectif {kcal}",
  "{change} since {date}": "{change} depuis le {date}",
  "{from}–{to} skips a minute": "{from}–{to} sauts par minute",
  "{h} h {m} min": "{h} h {m} min",
  "{h} h": "{h} h",
  "{kcal} burned": "{kcal} brûlées",
  "{kcal} eaten": "{kcal} consommées",
  "{n} a day, {from} to {to}": "{n} par jour, de {from} à {to}",
  "{n} a week": "{n} par semaine",
  "{n} days trained": "{n} jours d’entraînement",
  "{n} min": "{n} min",
  "{n} set by you": "{n} fixées par vous",
  "{percent}% {direction} average": "{percent} % {direction} moyenne",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'kcal en trop',
  'kcal left':
    'kcal restantes',
  '{eaten} eaten of {target} kcal':
    '{eaten} mangées sur {target} kcal',
  'kcal eaten':
    'kcal mangées',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    'Remplis le calculateur de besoins pour voir ce que ton corps brûle et combien manger.',
  'Work out your calories':
    'Calculer tes calories',
  'What your body burns':
    'Ce que ton corps brûle',
  'About {kcal} kcal today, in three parts.':
    'Environ {kcal} kcal aujourd’hui, en trois parties.',
  'Resting burn':
    'Dépense au repos',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    'Ton métabolisme : respiration, battements du cœur, cerveau et chaleur du corps. Ce que tu brûlerais en restant allongé toute la journée.',
  'Daily activity':
    'Activité quotidienne',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    'Te déplacer, travailler, et l’exercice que compte ton niveau d’activité : {level}.',
  'Exercise logged today':
    'Exercice noté aujourd’hui',
  'Workout {kcal} kcal':
    'Séance {kcal} kcal',
  'Cardio {kcal} kcal':
    'Cardio {kcal} kcal',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'Rien de noté pour l’instant. Note une séance ou du cardio dans Entraînement et ça s’affiche ici.',
  'How your calories are set':
    'Comment tes calories sont fixées',
  'Keeps your weight steady':
    'Garde ton poids stable',
  'Resting burn plus daily activity':
    'Dépense au repos plus activité quotidienne',
  'Your own calories':
    'Tes propres calories',
  'Lose {pace} a week':
    'Perdre {pace} par semaine',
  'Gain {pace} a week':
    'Prendre {pace} par semaine',
  'Eating less than you burn':
    'Manger moins que ce que tu brûles',
  'Eating more than you burn':
    'Manger plus que ce que tu brûles',
  'Added, since your activity level counts no exercise':
    'Ajouté, car ton niveau d’activité ne compte aucun exercice',
  'To eat today':
    'À manger aujourd’hui',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    'Tu es réglé sur « plutôt assis », donc l’exercice que tu notes s’ajoute aux calories du jour : tu peux manger autant en plus et rester sur la bonne voie.',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    'Ton niveau d’activité compte déjà l’exercice que tu fais d’habitude, donc ce que tu notes ne s’y ajoute pas. Si tu t’entraînes plus que ça, choisis un niveau plus élevé dans le calculateur.',
  'Eaten so far':
    'Mangé jusqu’ici',
  'Eaten':
    'Mangé',
  'Over':
    'En trop',
  'Left':
    'Restant',
  'Change your details':
    'Modifier tes infos',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'Estimations à partir de l’équation de Mifflin–St Jeor et du Compendium des activités physiques. Information générale, pas un avis médical.',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    'Le besoin en fibres d’une journée pour ton âge et ton sexe. Remplis le calculateur de besoins pour le fixer d’après tes calories.',
  'Fill in the needs calculator to get your own target.':
    'Remplis le calculateur de besoins pour avoir ton propre objectif.',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '14 g pour 1 000 kcal mangées, comme le conseillent les recommandations alimentaires américaines.',
  '{share}% of your calories, as you set it.':
    '{share} % de tes calories, comme tu l’as fixé.',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '{perKg} g par kg de ton poids ({weight}), {share} % de tes calories. Plus en perdant du gras ou en prenant du muscle, pour garder et construire du muscle.',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    '{share} % de tes calories. Les graisses transportent les vitamines A, D, E et K et servent à fabriquer des hormones.',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'Le reste de tes calories après les protéines et les graisses : {share} %. Ton carburant principal pour le cerveau et l’entraînement.',
  'of {target} g':
    'sur {target} g',
  'Target reached':
    'Objectif atteint',
  '{amount} g to go, {percent} of the way':
    'Encore {amount} g, {percent} du chemin fait',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    'Soit {kcal} kcal, {percent} des calories que tu as mangées.',
  'How your target is set':
    'Comment ton objectif est fixé',
  'Work out your needs':
    'Calculer tes besoins',
  'Where it came from':
    'D’où ça vient',
  'Nothing logged yet.':
    'Rien de noté pour l’instant.',
  'See the foods richest in it':
    'Voir les aliments qui en sont les plus riches',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'Calories, protéines, glucides, fibres et graisses mangées jusqu’ici, chacune face à ce dont tu as besoin pour ton objectif. Touche-en une pour voir comment ça s’additionne.',
  'Shows where your calories go':
    'Montre où vont tes calories',
  'Shows where it came from':
    'Montre d’où ça vient',
  'Your body makes these itself, so you don’t strictly need them from food.':
    'Ton corps les fabrique lui-même, donc tu n’en as pas strictement besoin dans l’alimentation.',
  'How fast to lose':
    'Perdre à quelle vitesse',
  'How fast to gain':
    'Prendre à quelle vitesse',
  'About {kcal} kcal a day less than your body uses.':
    'Environ {kcal} kcal par jour de moins que ce que ton corps utilise.',
  'About {kcal} kcal a day more than your body uses.':
    'Environ {kcal} kcal par jour de plus que ce que ton corps utilise.',
  '{amount} a week':
    '{amount} par semaine',
  'Target weight':
    'Poids visé',
  'That’s not under your weight now. To gain, pick Build muscle.':
    'Ce n’est pas sous ton poids actuel. Pour prendre du poids, choisis Prendre du muscle.',
  'That’s not over your weight now. To lose, pick Lose fat.':
    'Ce n’est pas au-dessus de ton poids actuel. Pour en perdre, choisis Perdre du gras.',
  'Optional':
    'Facultatif',
  '{target} in about {weeks} weeks, around {date}.':
    '{target} dans environ {weeks} semaines, vers le {date}.',
  'That target is under the healthy weight range for your height.':
    'Ce poids visé est sous la plage de poids saine pour ta taille.',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'Calories : l’énergie que ton corps utilise au repos (l’équation de Mifflin–St Jeor), multipliée par ton niveau d’activité. Un kilo de graisse contient environ 7 700 kcal (une livre, environ 3 500), donc perdre 0,5 kg par semaine demande environ 550 kcal de moins par jour, et en prendre demande plus.',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    'Maintenu à {kcal} kcal, le minimum conseillé sans médecin, donc environ {pace} par semaine au lieu de {wanted}.',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '{difference} kcal sous les {maintenance} qui gardent ton poids stable : environ {pace} par semaine.',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '{difference} kcal au-dessus des {maintenance} qui gardent ton poids stable : environ {pace} par semaine. Associe-le à de la musculation.',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    'C’est plus de 1 % de ton poids par semaine. Perdre plus vite fait souvent perdre du muscle et est plus dur à tenir.',
  'Time to update':
    'Il est temps de mettre à jour',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'Cette version de l’appli n’est plus à jour. Mets-la à jour depuis Google Play pour continuer : ton journal, ton plan et tes réglages restent comme ils sont.',
  'Update now':
    'Mettre à jour',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    'Les 9 briques des protéines que ton corps ne peut pas fabriquer, puis les autres, qu’il fabrique lui-même. Assez de protéines d’aliments variés les couvre.',
  '1 serving': '1 portion',
  '{n} servings': '{n} portions',
  'Day {n}': 'Jour {n}',
  'Share this day': 'Partager cette journée',
  '1 session every {d} days': '1 séance tous les {d} jours',
  '{n} sessions every {d} days': '{n} séances tous les {d} jours',
  'Share {session}': 'Partager {session}',
  'Repeats': 'Se répète',
  'Every week': 'Chaque semaine',
  'Every few days': 'Tous les quelques jours',
  'Fewer days': 'Moins de jours',
  'Every {d} days': 'Tous les {d} jours',
  'More days': 'Plus de jours',
  'rest {n} s': 'repos {n} s',
  'No exercises yet.': 'Pas encore d’exercices.',
  '1 set': '1 série',
  '{n} sets': '{n} séries',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{n} jours de repos tous les {d} jours laissent à tes muscles le temps de se reconstruire.',
  'Add a session on day {n}': 'Ajouter une séance le jour {n}',
};

/** Counted nouns, as in "12 exercises": the form for each plural category, with {n} for the number. */
export const NOUNS = {
  exercise: { one: '{n} exercice', other: '{n} exercices' },
  muscle: { one: '{n} muscle', other: '{n} muscles' },
  'muscle group': { one: '{n} groupe musculaire', other: '{n} groupes musculaires' },
  'body area': { one: '{n} zone du corps', other: '{n} zones du corps' },
  nutrient: { one: '{n} nutriment', other: '{n} nutriments' },
  food: { one: '{n} aliment', other: '{n} aliments' },
  video: { one: '{n} vidéo', other: '{n} vidéos' },
  card: { one: '{n} carte', other: '{n} cartes' },
};

/** Everyday French words for the muscle groups, by group id, so searching in French finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: 'poitrine pectoraux pecs torse',
  shoulders: 'épaules épaule deltoïdes deltos',
  biceps: 'biceps bras',
  triceps: 'triceps bras',
  forearms: 'avant-bras poignets poigne grip',
  abdominals: 'abdos abdominaux ventre sangle abdominale gainage tablettes',
  neck: 'cou nuque',
  traps: 'trapèzes trapèze haut du dos',
  middle_back: 'milieu du dos dos rhomboïdes',
  lats: 'dorsaux grand dorsal dos',
  lower_back: 'bas du dos lombaires lombes',
  glutes: 'fessiers fesses',
  abductors: 'abducteurs hanches extérieur des cuisses',
  adductors: 'adducteurs intérieur des cuisses',
  quadriceps: 'quadriceps quadris cuisses avant des cuisses',
  hamstrings: 'ischio-jambiers ischios arrière des cuisses',
  calves: 'mollets',
};
