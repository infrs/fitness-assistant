// German for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- de` lists any text missing.
//
// The user is addressed as "du", as German fitness apps usually do. Labels on buttons, chips and
// tabs are kept short: German words run long and the buttons are narrow.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': 'Fehlt dir etwas? Sag es uns.',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': 'Ein Lebensmittel oder eine Übung, die du dir wünschst, eine Idee oder etwas, das falsch aussieht. Wir lesen jede Nachricht.',
  'With your purchase code:': 'Mit deinem Kaufcode:',
  'With your purchase codes:': 'Mit deinen Kaufcodes:',
  'You can send it later from your profile.': 'Du kannst ihn später in deinem Profil senden.',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': 'Finde jede Übung über ihren Namen, oder öffne die Filter, um einen Muskel und deine Ausrüstung zu wählen.',
  'Last time': 'Letztes Mal',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'Tippe hier, um deine Angaben einzutragen: Geschlecht, Alter, Größe und Gewicht. Der 3D-Körper, der Rechner und die verbrannten Kalorien nutzen sie alle.',
  'Fill in your details': 'Trag deine Angaben ein',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': 'Dein Geschlecht, Alter, deine Größe und dein Gewicht. Der 3D-Körper zeigt dann dein Geschlecht, und der Rechner, die verbrannten Kalorien und die Diagramme nutzen deine Werte. Du kannst sie jederzeit hier oder im Rechner ändern.',
  'Your notifications': 'Deine Benachrichtigungen',
  'Which reminders are on. Tap one to turn it on or off.': 'Welche Erinnerungen an sind. Tippe auf eine, um sie ein- oder auszuschalten.',
  'Help and contact': 'Hilfe und Kontakt',
  'See the tutorial again, save your journal to a file, or write to us.': 'Sieh dir die Einführung noch einmal an, sichere dein Tagebuch in einer Datei oder schreib uns.',
  'Filters ({n})': 'Filter ({n})',
  'Muscle': 'Muskel',
  'mi': 'mi',
  'km': 'km',
  '{m} min {s} s': '{m} min {s} s',
  'Speed': 'Tempo',
  'Speed in {unit}': 'Tempo in {unit}',
  'Between {min} and {max} {unit}.': 'Zwischen {min} und {max} {unit}.',
  's': 's',
  '{distance} in {time}: about {kcal} kcal burned': '{distance} in {time}: etwa {kcal} kcal verbrannt',
  'Distance': 'Strecke',
  'Notifications': 'Benachrichtigungen',
  'On this phone': 'Auf diesem Handy',
  'Turned off in the phone’s settings': 'In den Handy-Einstellungen ausgeschaltet',
  'Allowed': 'Erlaubt',
  'Not allowed': 'Nicht erlaubt',
  'About': 'Info',
  'Your journal file': 'Deine Tagebuch-Datei',
  'Save it to a file, or read one back': 'In einer Datei sichern oder eine einlesen',
  'Goal weight': 'Zielgewicht',
  'Goal {weight}': 'Ziel {weight}',
  '{drunk} from drinks · {food} from food':
    '{drunk} aus Getränken · {food} aus Essen',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    'Aus dem Makro-Rechner: das ganze Wasser, das du am Tag brauchst, aus Getränken und Essen zusammen. Ändere es hier, um dein eigenes Ziel festzulegen.',
  'See what’s in {food}':
    'Sieh dir an, was in {food} steckt',
  'See its vitamins, minerals and more':
    'Vitamine, Mineralstoffe und mehr ansehen',
  'Pull-up bar, bench & other':
    'Klimmzugstange, Bank & Sonstiges',
  'Chloride':
    'Chlorid',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    'Ganzkörper an 2 Tagen; bei mehr Drücken, Ziehen und Beine, mit einem Beintag pro Woche',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'Die USDA misst es nicht, darum wird die Menge jedes Lebensmittels aus seinem Natrium berechnet: Fast alles Chlorid im Essen kommt zusammen mit Natrium, als Salz. Lebensmittel mit eigenem Chlorid, etwa Tomaten, Sellerie und Oliven, können etwas mehr haben.',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': 'Anatomie',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'Entdecke Muskeln, Organe und Knochen in 3D. Wähle Muskeln, um Übungen zu finden, oder Organe, um zu sehen, welche Nährstoffe sie brauchen.',
  Exercises: 'Übungen',
  'Themes & badges': 'Designs & Abzeichen',
  '{n} of {total} themes unlocked': '{n} von {total} Designs freigeschaltet',
  // The main menu as plates, and the tabs along the bottom.
  Anatomy: 'Anatomie',
  Home: 'Start',
  'The tabs': 'Die Tabs',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'Diese Tabs bringen dich von überall zu jedem Teil der App, und Start bringt dich hierher zurück.',
  Language: 'Sprache',
  'Names of exercises, muscles, bones and aches': 'Namen von Übungen, Muskeln, Knochen und Schmerzen',
  'Keep in English': 'Auf Englisch lassen',
  'Follow the language': 'Wie die Sprache',
  'Descriptions, exercise instructions and food names are translated either way.':
    'Beschreibungen, Übungsanleitungen und Lebensmittelnamen sind in jedem Fall übersetzt.',
  Done: 'Fertig',

  // --- Exercises ---------------------------------------------------------------------
  'Search {things}': '{things} durchsuchen',
  'Search exercises': 'Übungen suchen',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    'Suche oben nach einer Übung oder wähle einen Bereich, um seine besten Übungen zu sehen. Dann grenze auf eine Muskelgruppe oder einen einzelnen Muskel ein.',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    'Keine Übungen passen zu „{query}“. Versuch ein einfacheres Wort, etwa „Curl“ oder „Kniebeuge“.',
  Muscles: 'Muskeln',
  'Muscle group': 'Muskelgruppe',
  'Muscle groups': 'Muskelgruppen',
  All: 'Alle',
  'Muscles of the {group}': 'Muskeln: {group}',
  'Unknown training area.': 'Unbekannter Trainingsbereich.',
  Chest: 'Brust',
  Back: 'Rücken',
  Shoulders: 'Schultern',
  Arms: 'Arme',
  Abs: 'Bauch',
  'Glutes & hips': 'Po & Hüfte',
  Legs: 'Beine',
  Neck: 'Nacken',
  Equipment: 'Geräte',
  Type: 'Art',
  Level: 'Stufe',
  'No equipment': 'Ohne Geräte',
  Dumbbells: 'Kurzhanteln',
  Kettlebells: 'Kettlebells',
  Other: 'Andere',
  'Cable machine': 'Kabelzug',
  'Resistance bands': 'Widerstandsbänder',
  'Medicine ball': 'Medizinball',
  'Foam roller': 'Faszienrolle',
  Strength: 'Kraft',
  Stretching: 'Dehnen',
  Cardio: 'Cardio',
  Powerlifting: 'Kraftdreikampf',
  'Olympic lifting': 'Gewichtheben',
  Calisthenics: 'Calisthenics',
  Flexibility: 'Beweglichkeit',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    'Calisthenics ist Krafttraining mit dem eigenen Körpergewicht, am Boden, an der Klimmzugstange, an Ringen oder am Barren. Über Liegestütze und Klimmzüge hinaus führt es zu Skills wie Handstand, Muscle-up, Front Lever und Planche: Der Tab Steigern einer Übung zeigt die Schritte.',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    'Beweglichkeitstraining: Dehnungen, Mobilitätsübungen und Kraft am Ende deines Bewegungsumfangs. Dehne dich im aufgewärmten Zustand, geh langsam hinein und nie in den Schmerz, und halte Dehnungen an den meisten Tagen 30–60 Sekunden. Der Tab Steigern zeigt die Schritte zum Spagat und zur Brücke.',
  Beginner: 'Anfänger',
  Intermediate: 'Fortgeschritten',
  Advanced: 'Profi',
  '{n} best for this muscle': '{n} am besten für diesen Muskel',
  '{n} best for your picks': '{n} am besten für deine Auswahl',
  'Reset filters': 'Filter zurücksetzen',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Zuerst kommen die Top-Tipps, die wirksamsten Übungen für deine Auswahl. Dann Übungen, die gezielt deine Muskeln trainieren, dann der Rest der Gruppe und zum Schluss Dehnübungen.',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Zuerst kommen Übungen, die gezielt deine Muskeln trainieren, dann der Rest der Gruppe und zum Schluss Dehnübungen.',
  'No exercises match these filters. Try removing one.': 'Keine Übungen passen zu diesen Filtern. Entferne am besten einen.',
  'Top pick': 'Top-Tipp',

  // --- One exercise -------------------------------------------------------------------
  'This exercise could not be found.': 'Diese Übung wurde nicht gefunden.',
  Movement: 'Bewegung',
  'Compound (several joints)': 'Mehrgelenkig',
  'Isolation (one joint)': 'Isolation (ein Gelenk)',
  'How to': 'Anleitung',
  Progress: 'Steigern',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    'Fang leicht an und achte auf eine saubere Ausführung. Hör auf, wenn du einen stechenden Schmerz spürst, und lass dich ärztlich oder physiotherapeutisch beraten, wenn du eine Verletzung oder Erkrankung hast.',
  'From wger.de · by {author}': 'Von wger.de · von {author}',
  'Especially targets': 'Trainiert gezielt',
  'Main muscles': 'Hauptmuskeln',
  'Also works': 'Trainiert auch',
  'How to do it': 'So geht’s',
  Variations: 'Varianten',
  'Explosive versions': 'Explosive Varianten',
  'Once the regular version is easy, these build power. Land softly.':
    'Wenn dir die normale Version leichtfällt, bauen diese Schnellkraft auf. Lande weich.',
  'Ways to make it harder': 'So wird es schwerer',
  'Progression: {name}': 'Steigerung: {name}',
  Easier: 'Leichter',
  Harder: 'Schwerer',
  'Start position': 'Ausgangsposition',
  'End position': 'Endposition',
  'You are here': 'Du bist hier',

  // --- Foods and nutrients -------------------------------------------------------------
  'Search foods': 'Lebensmittel suchen',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    'Suche oben nach einem Lebensmittel oder wähle einen Nährstoff, um zu sehen, welche Lebensmittel am meisten davon enthalten.',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    'Die Tagesmengen sind die Tageswerte (Daily Values) der US-Behörde FDA für Erwachsene. Allgemeine Informationen, keine medizinische Beratung.',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    'Keine Lebensmittel passen zu „{query}“. Versuch ein einfacheres Wort, etwa „Bohne“ oder „Käse“.',
  Nutrients: 'Nährstoffe',
  'Your needs: {kcal} kcal a day': 'Dein Bedarf: {kcal} kcal am Tag',
  'Adjust to your body’s needs': 'An deinen Bedarf anpassen',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g': 'Eiweiß {protein} g · Kohlenhydrate {carbs} g · Fett {fat} g',
  'Work out how much protein, carbs and fat you need each day.':
    'Berechne, wie viel Eiweiß, Kohlenhydrate und Fett du täglich brauchst.',
  'For you {amount}': 'Für dich {amount}',
  'Limit {amount}': 'Grenze {amount}',
  'Daily {amount}': 'Täglich {amount}',
  'Keep low': 'Wenig',
  'This food could not be found.': 'Dieses Lebensmittel wurde nicht gefunden.',
  'Per serving': 'Pro Portion',
  'Per 100 g': 'Pro 100 g',
  'per 100 g': 'pro 100 g',
  '{percent} of your {kcal} kcal a day': '{percent} deiner {kcal} kcal am Tag',
  Macronutrients: 'Makronährstoffe',
  Vitamins: 'Vitamine',
  Minerals: 'Mineralstoffe',
  'Protein, carbs, fat and fiber: % of your own daily needs':
    'Eiweiß, Kohlenhydrate, Fett und Ballaststoffe: % deines eigenen Tagesbedarfs',
  '% of the standard Daily Value': '% des üblichen Tageswerts',
  Adjust: 'Anpassen',
  'Use your needs': 'Dein Bedarf',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '% = Anteil an einem Tag: bei Eiweiß, Kohlenhydraten, Fett und Ballaststoffen an deinem eigenen Bedarf aus dem Bedarfsrechner, bei allem anderen am Tageswert.',
  '% = share of the Daily Value.': '% = Anteil am Tageswert.',
  'Complete protein.': 'Vollständiges Eiweiß.',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'Sein Eiweiß enthält jede essenzielle Aminosäure in der Menge, die dein Körper braucht.',
  'Nearly complete protein.': 'Fast vollständiges Eiweiß.',
  'Lowest in {amino}:': 'Am wenigsten {amino}:',
  '{percent} of what you need per gram of protein.': '{percent} deines Bedarfs pro Gramm Eiweiß.',
  'Pair it with foods rich in {amino}.': 'Kombiniere es mit Lebensmitteln, die reich an {amino} sind.',
  'Unknown nutrient.': 'Unbekannter Nährstoff.',
  'Your daily need: {amount}.': 'Dein Tagesbedarf: {amount}.',
  'From the needs calculator; percentages below are of this amount.':
    'Aus dem Bedarfsrechner; die Prozentwerte unten beziehen sich auf diese Menge.',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    'Tagesgrenze: {amount}. Diese Lebensmittel enthalten am meisten davon; die Prozentwerte beziehen sich auf die Grenze.',
  'Keep it as low as you can. These are the foods highest in it.':
    'Halte es so niedrig wie möglich. Diese Lebensmittel enthalten am meisten davon.',
  'Daily Value: {amount}. Percentages below are of this amount.':
    'Tageswert: {amount}. Die Prozentwerte unten beziehen sich auf diese Menge.',
  'There is no official Daily Value for this nutrient.': 'Für diesen Nährstoff gibt es keinen offiziellen Tageswert.',
  Pescatarian: 'Pescetarisch',
  Vegetarian: 'Vegetarisch',
  Vegan: 'Vegan',
  'Contains meat': 'Mit Fleisch',
  '{foods}, highest first': '{foods}, die höchsten zuerst',
  '{foods}, richest first': '{foods}, die reichsten zuerst',
  Affordability: 'Günstiger Preis',
  'Per 100 kcal':
    'Pro 100 kcal',
  'per 100 kcal':
    'pro 100 kcal',
  'Less salt, sugar & fat':
    'Weniger Salz, Zucker & Fett',
  'Only foods not high in salt, sugar or saturated fat':
    'Nur Lebensmittel, die nicht reich an Salz, Zucker oder gesättigten Fetten sind',
  'Complete protein':
    'Vollständiges Eiweiß',
  'Only foods whose protein is complete':
    'Nur Lebensmittel mit vollständigem Eiweiß',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '„Weniger Salz, Zucker & Fett“ lässt Lebensmittel weg, die britische Lebensmittelkennzeichnungen bei einem davon als hoch einstufen: über 1,5 g Salz, 22,5 g Zucker oder 5 g gesättigte Fette pro 100 g (bei Getränken die Hälfte).',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '„Pro 100 kcal“ zeigt, welche Lebensmittel für ihre Kalorien am meisten liefern; Lebensmittel fast ohne Kalorien, wie schwarzer Kaffee, fallen weg.',
  'Source: USDA FoodData Central. General information, not medical advice.':
    'Quelle: USDA FoodData Central. Allgemeine Informationen, keine medizinische Beratung.',
  'What it does': 'Wofür es gut ist',
  Tips: 'Tipps',
  'Good to know': 'Gut zu wissen',
  'Show less': 'Weniger',
  'Show more': 'Mehr',
  'of limit': 'der Grenze',
  'of your need': 'deines Bedarfs',
  DV: 'TW',
  Vegetables: 'Gemüse',
  Fruits: 'Obst',
  'Beans & legumes': 'Hülsenfrüchte',
  'Nuts & seeds': 'Nüsse & Samen',
  Grains: 'Getreide',
  'Dairy & eggs': 'Milch & Eier',
  Meat: 'Fleisch',
  Poultry: 'Geflügel',
  'Fish & seafood': 'Fisch & Meeresfrüchte',
  'Herbs & spices': 'Kräuter & Gewürze',
  'Fats & oils': 'Fette & Öle',
  'Snacks & sweets': 'Snacks & Süßes',
  'Meals & fast food': 'Gerichte & Fast Food',
  Drinks: 'Getränke',
  'Sauces & condiments': 'Soßen & Würzmittel',

  Cheap: 'Günstig',
  Moderate: 'Mittel',
  Pricey: 'Teuer',
  'Popular for': 'Beliebt für',
  'Popular for: {nutrients}': 'Beliebt für: {nutrients}',
  Popular: 'Beliebt',
  'Only foods that usually cost little': 'Nur Lebensmittel, die meist wenig kosten',
  'Only the foods people most often eat for this nutrient':
    'Nur die Lebensmittel, die für diesen Nährstoff am häufigsten gegessen werden',
  'No foods match these filters. Try turning one off or picking another diet.':
    'Keine Lebensmittel passen zu diesen Filtern. Schalte einen aus oder wähle eine andere Ernährungsweise.',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    'Günstige Lebensmittel kosten pro Portion meist wenig im Vergleich zu anderen; die Preise schwanken je nach Land und Jahreszeit. Beliebte Lebensmittel sind die, die am häufigsten gegessen werden, um diesen Nährstoff zu bekommen.',
  'Avoid in the same meal': 'Nicht in derselben Mahlzeit',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'Du musst sie nicht weglassen. Iss sie einfach zu einer anderen Zeit, wenn dir dieser Nährstoff wichtig ist.',

  // --- Nutrient sections and names ------------------------------------------------------
  'The nutrients you need in grams: your energy and building blocks.':
    'Die Nährstoffe, die du in Gramm brauchst: deine Energie und Bausteine.',
  'Needed in small amounts. Your body can’t make most of them.':
    'In kleinen Mengen nötig. Die meisten kann dein Körper nicht selbst herstellen.',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    'Bauen Knochen und Blut auf und halten Nerven, Muskeln und Flüssigkeiten im Gleichgewicht.',
  'Essential amino acids': 'Essenzielle Aminosäuren',
  Protein: 'Eiweiß',
  Carbohydrates: 'Kohlenhydrate',
  Fiber: 'Ballaststoffe',
  Sugars: 'Zucker',
  'Added: under 50 g': 'Zugesetzt: unter 50 g',
  Fat: 'Fett',
  'Total fat': 'Fett gesamt',
  'Vitamin A (All forms)': 'Vitamin A (alle Formen)',
  'Vitamin B1 (Thiamin)': 'Vitamin B1 (Thiamin)',
  'Vitamin B2 (Riboflavin)': 'Vitamin B2 (Riboflavin)',
  'Vitamin B3 (Niacin)': 'Vitamin B3 (Niacin)',
  'Vitamin B5 (Pantothenic acid)': 'Vitamin B5 (Pantothensäure)',
  'Vitamin B6 (Pyridoxine)': 'Vitamin B6 (Pyridoxin)',
  'Vitamin B9 (Folate)': 'Vitamin B9 (Folat)',
  'Folic acid in supplements and fortified foods': 'Folsäure in Nahrungsergänzungsmitteln und angereicherten Lebensmitteln',
  'Vitamin B12 (Cobalamin)': 'Vitamin B12 (Cobalamin)',
  'Vitamin C (Ascorbic acid)': 'Vitamin C (Ascorbinsäure)',
  'Vitamin D (Calciferol)': 'Vitamin D (Calciferol)',
  'Vitamin E (Tocopherol)': 'Vitamin E (Tocopherol)',
  'Vitamin K (Phylloquinone)': 'Vitamin K (Phyllochinon)',
  Choline: 'Cholin',
  'Grouped with the B vitamins': 'Zählt zu den B-Vitaminen',
  Calcium: 'Calcium',
  Phosphorus: 'Phosphor',
  Magnesium: 'Magnesium',
  Potassium: 'Kalium',
  Sodium: 'Natrium',
  Iron: 'Eisen',
  Zinc: 'Zink',
  Copper: 'Kupfer',
  Manganese: 'Mangan',
  Selenium: 'Selen',
  'Saturated fat': 'Gesättigte Fettsäuren',
  'Monounsaturated fat': 'Einfach ungesättigte Fettsäuren',
  'Polyunsaturated fat': 'Mehrfach ungesättigte Fettsäuren',
  'Trans fat': 'Transfette',
  Cholesterol: 'Cholesterin',
  'Omega-3 ALA (Alpha-linolenic acid)': 'Omega-3 ALA (Alpha-Linolensäure)',
  'The plant omega-3': 'Das pflanzliche Omega-3',
  'About 1.1–1.6 g': 'Etwa 1,1–1,6 g',
  'Omega-3 EPA + DHA': 'Omega-3 EPA + DHA',
  'The fish omega-3s': 'Die Omega-3-Fettsäuren aus Fisch',
  'About 250–500 mg': 'Etwa 250–500 mg',
  'Omega-6 (Linoleic acid)': 'Omega-6 (Linolsäure)',
  'About 12–17 g': 'Etwa 12–17 g',
  Histidine: 'Histidin',
  Isoleucine: 'Isoleucin',
  'Branched-chain amino acid (BCAA)': 'Verzweigtkettige Aminosäure (BCAA)',
  Leucine: 'Leucin',
  Lysine: 'Lysin',
  Methionine: 'Methionin',
  Phenylalanine: 'Phenylalanin',
  Threonine: 'Threonin',
  Tryptophan: 'Tryptophan',
  Valine: 'Valin',
  Alanine: 'Alanin',
  Arginine: 'Arginin',
  'Aspartic acid': 'Asparaginsäure',
  Cystine: 'Cystin',
  'Glutamic acid': 'Glutaminsäure',
  Glycine: 'Glycin',
  Proline: 'Prolin',
  Serine: 'Serin',
  Tyrosine: 'Tyrosin',
  g: 'g',
  mg: 'mg',
  'µg': 'µg',
  kcal: 'kcal',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'Für dein Training',
  'Nothing found here.': 'Hier wurde nichts gefunden.',
  'General information, not medical advice.': 'Allgemeine Informationen, keine medizinische Beratung.',
  'Hormones & enzymes': 'Hormone & Enzyme',
  Hormones: 'Hormone',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    'Botenstoffe, die deine Drüsen über das Blut schicken. Essen kann gesunde Werte nicht weiter steigern, aber fehlt ein Nährstoff, können sie sinken.',
  Enzymes: 'Enzyme',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    'Eiweiße, die die Chemie deines Körpers antreiben. Viele arbeiten nur mit einem Vitamin oder Mineralstoff als Helfer.',
  'Thyroid hormones': 'Schilddrüsenhormone',
  'T4 and T3, made by the thyroid gland': 'T4 und T3, gebildet von der Schilddrüse',
  Insulin: 'Insulin',
  'Made by the pancreas': 'Gebildet von der Bauchspeicheldrüse',
  'Cortisol and adrenaline': 'Cortisol und Adrenalin',
  'Made by the adrenal glands': 'Gebildet von den Nebennieren',
  'Serotonin and melatonin': 'Serotonin und Melatonin',
  'Made in the gut, the brain and the pineal gland': 'Gebildet im Darm, im Gehirn und in der Zirbeldrüse',
  'Vitamin D hormone': 'Vitamin-D-Hormon',
  'Calcitriol, made by the skin, liver and kidneys': 'Calcitriol, gebildet von Haut, Leber und Nieren',
  'Estrogen and progesterone': 'Östrogen und Progesteron',
  'Made by the ovaries, and a little by the testes': 'Gebildet von den Eierstöcken, und etwas von den Hoden',
  Testosterone: 'Testosteron',
  'Made by the testes, and a little by the ovaries': 'Gebildet von den Hoden, etwas auch von den Eierstöcken',
  'Digestive enzymes': 'Verdauungsenzyme',
  'From the mouth, stomach, pancreas and gut': 'Aus Mund, Magen, Bauchspeicheldrüse und Darm',
  'Energy-making enzymes': 'Enzyme der Energiegewinnung',
  'In every cell': 'In jeder Zelle',
  'Antioxidant enzymes': 'Antioxidative Enzyme',
  'Collagen-making enzymes': 'Kollagenbildende Enzyme',
  'In skin, tendons, bones and blood vessels': 'In Haut, Sehnen, Knochen und Blutgefäßen',
  'Clotting enzymes': 'Gerinnungsenzyme',
  'Made in the liver, working in the blood': 'Gebildet in der Leber, aktiv im Blut',
  'DNA-copying enzymes': 'DNA-kopierende Enzyme',
  'In every growing cell': 'In jeder wachsenden Zelle',

  // --- Macro calculator ------------------------------------------------------------------
  'Daily needs calculator': 'Bedarfsrechner',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'Passe die Makronährstoffe an deinen Körper an. Gib deine Daten ein, um zu schätzen, was du täglich brauchst.',
  'Your details': 'Deine Daten',
  Units: 'Einheiten',
  'Ounces in a serving': 'Unzen pro Portion',
  'How much?': 'Wie viel?',
  '{kcal} kcal in {amount}': '{kcal} kcal in {amount}',
  'Every amount below is for {amount}.': 'Alle Mengen unten gelten für {amount}.',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = Anteil an einem Tag: an deinem eigenen Bedarf aus dem Bedarfsrechner für Eiweiß, Kohlenhydrate, Fett und Ballaststoffe, und an dem, was dein Alter und Geschlecht brauchen, für den Rest.',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = Anteil an einem Tag: an dem, was dein Alter und Geschlecht brauchen, und am Tageswert für Eiweiß, Kohlenhydrate, Fett und Ballaststoffe.',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'Vitamine und Mineralstoffe: die US-Referenzwerte (Dietary Reference Intakes) für dein Alter und Geschlecht (die RDA, oder der Schätzwert, wo es keine gibt). Essenzielle Aminosäuren: der Bedarf der WHO pro kg Körpergewicht.',
  'ft · in': 'ft · in',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'Was du für dein Alter und Geschlecht jeden Tag brauchst. Der Ernährungstracker und die Lebensmittelseiten messen daran.',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': 'Gib Geschlecht und Alter an, um zu sehen, was du jeden Tag brauchst. Bis dahin sind das die üblichen Tageswerte.',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': 'Gib dein Alter an, um genau zu sehen, was du jeden Tag brauchst. Bis dahin gelten diese Werte für Erwachsene von 31 bis 50.',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': 'Gib dein Geschlecht an, um genau zu sehen, was du jeden Tag brauchst. Bis dahin ist jeder Wert der höhere Bedarf von Männern und Frauen.',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': 'Anteile beziehen sich auf den Tagesbedarf für dein Alter und Geschlecht (die US-Referenzwerte). Allgemeine Informationen, keine medizinische Beratung.',
  'Settings': 'Einstellungen',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'Die Einheiten der ganzen App: im Tagebuch, im Ernährungstracker, auf den Lebensmittelseiten und im Rechner.',
  'Tracker': 'Tracker',
  'Seconds': 'Sekunden',
  'Seconds for {exercise}': 'Sekunden für {exercise}',
  'Weight for {exercise} in {unit}': 'Gewicht für {exercise} in {unit}',
  'Tap again to remove': 'Zum Entfernen erneut tippen',
  'Go back': 'Zurück',
  '{n} s': '{n} s',
  'Set {n}, seconds': 'Satz {n}, Sekunden',
  'All sets done': 'Alle Sätze erledigt',
  'Bring back 1 removed exercise': '1 entfernte Übung zurückholen',
  'Bring back {n} removed exercises': '{n} entfernte Übungen zurückholen',
  'Remove exercise': 'Übung entfernen',
  '1 day logged': '1 Tag eingetragen',
  '{n} days logged': '{n} Tage eingetragen',
  'Body weight': 'Körpergewicht',
  Sex: 'Geschlecht',
  Female: 'Weiblich',
  Male: 'Männlich',
  Age: 'Alter',
  years: 'Jahre',
  'This calculator is for ages {min} to {max}.': 'Dieser Rechner ist für das Alter von {min} bis {max}.',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'Du bist noch im Wachstum, deshalb halten diese Kalorien dein Gewicht stabil: In deinem Alter ist weniger essen zum Abnehmen ohne Arzt nicht ratsam.',
  'Worked out with the formula for teenagers, which allows for growing.': 'Berechnet mit der Formel für Jugendliche, die das Wachstum berücksichtigt.',
  Height: 'Größe',
  Weight: 'Gewicht',
  'Between {min} and {max}.': 'Zwischen {min} und {max}.',
  'Between {min} and {max} cm.': 'Zwischen {min} und {max} cm.',
  'Between {min} and {max} lb.': 'Zwischen {min} und {max} lb.',
  'Between {min} and {max} kg.': 'Zwischen {min} und {max} kg.',
  '{feet} ft {inches} in': '{feet} ft {inches} in',
  ft: 'ft',
  in: 'in',
  cm: 'cm',
  lb: 'lb',
  kg: 'kg',
  '{label} in {unit}': '{label} in {unit}',
  'How active are you?': 'Wie aktiv bist du?',
  'Mostly sitting': 'Meist sitzend',
  'Desk job, little or no exercise': 'Bürojob, wenig oder kein Sport',
  'Lightly active': 'Leicht aktiv',
  'Exercise 1–3 days a week, or on your feet a lot': 'Sport an 1–3 Tagen pro Woche oder viel auf den Beinen',
  Active: 'Aktiv',
  'Exercise 3–5 days a week': 'Sport an 3–5 Tagen pro Woche',
  'Very active': 'Sehr aktiv',
  'Hard exercise 6–7 days a week': 'Hartes Training an 6–7 Tagen pro Woche',
  Athlete: 'Sportler',
  'Training twice a day, or a physical job plus exercise': 'Training zweimal am Tag oder körperliche Arbeit plus Sport',
  'Your goal': 'Dein Ziel',
  'Lose fat': 'Fett verlieren',
  Maintain: 'Halten',
  'Build muscle': 'Muskeln aufbauen',
  'How it’s worked out': 'So wird gerechnet',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'Eiweiß: 1,0–1,8 g pro kg Körpergewicht, umso mehr, je aktiver du bist, und mindestens 1,6 g beim Fettverlieren oder Muskelaufbau. Fett: etwa 30 % der Kalorien. Kohlenhydrate: der Rest. Ballaststoffe: 14 g pro 1.000 kcal.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'Das sind Schätzungen für gesunde Erwachsene. Wenn sich dein Gewicht in 2–3 Wochen nicht wie erwartet verändert, passe um etwa 200 kcal an. Keine medizinische Beratung: Wenn du schwanger bist, stillst oder eine Erkrankung hast, lass dich ärztlich oder von einer Ernährungsfachkraft beraten.',
  'Your daily needs': 'Dein Tagesbedarf',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    'Gib oben deine Daten ein, um zu sehen, wie viele Kalorien, wie viel Eiweiß, Kohlenhydrate, Fett und Ballaststoffe du täglich brauchst.',
  'Keeps your weight steady.': 'Hält dein Gewicht stabil.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'So viel braucht dein Körper schon, um sein Gewicht zu halten. Weniger zu essen ist ohne ärztliche Begleitung nicht ratsam.',
  'kcal a day': 'kcal am Tag',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'Dein Gewicht liegt schon unter dem gesunden Bereich für deine Größe. Weiter abzunehmen ist nicht ratsam: Sprich mit einem Arzt.',
  'Shows the foods richest in {nutrient}': 'Zeigt die Lebensmittel mit dem meisten {nutrient}',
  'For digestion and feeling full': 'Für die Verdauung und das Sättigungsgefühl',
  '{perKg} g per kg · {share}% of calories': '{perKg} g pro kg · {share} % der Kalorien',
  '{share}% of calories': '{share} % der Kalorien',

  // --- Saved ----------------------------------------------------------------------------
  Saved: 'Gespeichert',
  Foods: 'Lebensmittel',
  'Remove {name} from saved': '{name} aus Gespeichert entfernen',
  'No saved exercises yet': 'Noch keine gespeicherten Übungen',
  'No saved foods yet': 'Noch keine gespeicherten Lebensmittel',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'Tippe oben bei einer Übung auf das Lesezeichen, um sie hier zu behalten. Gespeichertes bleibt auf diesem Handy und funktioniert offline.',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    'Tippe oben bei einem Lebensmittel auf das Lesezeichen, um es hier zu behalten. Gespeichertes bleibt auf diesem Handy und funktioniert offline.',
  'Remove from saved': 'Aus Gespeichert entfernen',
  Save: 'Speichern',

  // --- Themes, badges and tips --------------------------------------------------------------
  Themes: 'Designs',
  'Supporter badges': 'Unterstützer-Abzeichen',
  'Every theme, including Dark': 'Alle Designs, auch Dunkel',
  'No pop-ups asking to share or watch an ad': 'Keine Hinweise zum Teilen oder für Werbung mehr',
  'A gold badge on the home screen': 'Ein Gold-Abzeichen auf dem Startbildschirm',
  'Everything in Gold': 'Alles aus Gold',
  'Your name in the app’s credits': 'Dein Name in den Danksagungen der App',
  'A diamond badge on the home screen': 'Ein Diamant-Abzeichen auf dem Startbildschirm',
  'Badges and tips work in the app from Google Play.': 'Abzeichen und Trinkgeld funktionieren in der App aus Google Play.',
  'Light or Dark, following your phone': 'Hell oder Dunkel, wie dein Handy',
  'Follows your phone · comes with Dark': 'Wie dein Handy · kommt mit Dunkel',
  Free: 'Kostenlos',
  Unlocked: 'Freigeschaltet',
  '{videos} more': 'Noch {videos}',
  'Unlocks after {videos}': 'Frei nach {videos}',
  'Watch a video': 'Video ansehen',
  'Loading a video…': 'Video wird geladen…',
  'No video right now · Try again': 'Gerade kein Video · Nochmal versuchen',
  'Videos work in the app from Google Play': 'Videos funktionieren in der App aus Google Play',
  'Watch a video to unlock {theme}': 'Sieh ein Video an, um {theme} freizuschalten',
  'Watch {videos} to unlock {theme}': 'Sieh {videos} an, um {theme} freizuschalten',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    'Jedes kurze Video, das du bis zum Ende ansiehst, zählt, und du bekommst dieses Design dauerhaft.',
  '{watched} of {videos}': '{watched} von {videos}',
  'Test: count a video as watched': 'Test: Video als angesehen zählen',
  'You have this badge': 'Du hast dieses Abzeichen',
  'Included in Diamond': 'In Diamant enthalten',
  'Get it for {price}': 'Für {price} holen',
  'Gold supporter': 'Gold-Unterstützer',
  'Diamond supporter': 'Diamant-Unterstützer',
  'Tip jar': 'Trinkgeld',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    'Wähle einen beliebigen Betrag. Trinkgelder werden zusammengezählt: Ab insgesamt {gold} bekommst du alles aus Gold und ab {diamond} alles aus Diamant, nur ohne die Abzeichen.',
  'Tip {price}': '{price} geben',
  'You’ve tipped {amount} in total. Thank you!': 'Du hast insgesamt {amount} Trinkgeld gegeben. Danke!',
  'Your name in the credits': 'Dein Name in den Danksagungen',
  'Thank you!': 'Danke!',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'Dein Name kann jetzt in die Danksagungen der App. Gib den Namen ein, der angezeigt werden soll, und sende dann die E-Mail, die sich öffnet.',
  'Or email it yourself to:': 'Oder schick ihn selbst per E-Mail an:',
  Later: 'Später',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    'Gib den Namen ein, der angezeigt werden soll, und sende dann die E-Mail, die sich öffnet. Er kommt mit dem nächsten Update dazu.',
  'Name or nickname': 'Name oder Spitzname',
  Send: 'Senden',
  '“{name}” is in the credits from the next update.': '„{name}“ steht ab dem nächsten Update in den Danksagungen.',
  Change: 'Ändern',
  'The purchase did not go through.': 'Der Kauf hat nicht geklappt.',
  'Google Play is not available': 'Google Play ist nicht verfügbar',
  Light: 'Hell',
  Blue: 'Blau',
  Dark: 'Dunkel',
  Automatic: 'Automatisch',
  Forest: 'Wald',
  Rose: 'Rosé',
  Sunset: 'Abendrot',
  Ocean: 'Ozean',
  Sakura: 'Sakura',
  Mocha: 'Mokka',
  Aurora: 'Polarlicht',
  'Neon Black': 'Neon-Schwarz',
  White: 'Weiß',
  Black: 'Schwarz',

  // --- About and credits --------------------------------------------------------------------
  'About & credits': 'Info & Danksagungen',
  'Free, offline, no account': 'Kostenlos, offline, ohne Konto',
  'Not medical advice': 'Keine medizinische Beratung',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'Diese App bietet allgemeine Informationen zu Fitness und Ernährung. Sie kann nichts diagnostizieren oder behandeln. Wenn du glaubst, dass du einen Mangel, eine Verletzung oder eine Erkrankung hast, lass dich ärztlich, von einer Ernährungsfachkraft oder physiotherapeutisch beraten. Mehr von einem Nährstoff, als du brauchst, bringt keinen zusätzlichen Nutzen, und manche können in großen Mengen schaden.',
  'Sources & credits': 'Quellen & Danksagungen',
  'Names of Diamond supporters': 'Namen der Diamant-Unterstützer',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'Noch keine Namen. Mit einem Diamant-Abzeichen steht deiner ab dem nächsten Update hier.',
  'Nutrient amounts and serving sizes.': 'Nährstoffmengen und Portionsgrößen.',
  'Public domain (CC0 1.0)': 'Gemeinfrei (CC0 1.0)',
  'Exercise names, muscles, equipment and instructions.': 'Übungsnamen, Muskeln, Geräte und Anleitungen.',
  'Public domain (Unlicense)': 'Gemeinfrei (Unlicense)',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'Weitere Übungen und ihre Anleitungen. Jede zeigt auf ihrer Seite Autor und Lizenz; unsere bearbeiteten Fassungen stehen unter denselben Lizenzen.',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0, CC BY-SA 4.0 und CC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    'Der 3D-Körper und die daraus gerenderten Bilder der Muskelgruppen. Wir haben seine Meshes ausgewählt, zusammengeführt und vereinfacht; unser angepasstes Modell und die Bilder stehen unter derselben Lizenz.',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'Die Anatomiedaten, auf denen Z-Anatomy aufbaut.',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': '3D-Darstellung und das App-Framework.',
  MIT: 'MIT',

  // --- Share prompt and small buttons -----------------------------------------------------
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    '{name} zeigt dir die besten Übungen für jeden Muskel und die Lebensmittel mit dem meisten von jedem Nährstoff. Kostenlos und offline.',
  'Finding this useful?': 'Findest du das nützlich?',
  'Share the app with someone who’d like it too.': 'Teile die App mit jemandem, dem sie auch gefallen könnte.',
  'Watch an ad': 'Werbung ansehen',
  'Like what you’re reading?': 'Gefällt dir, was du liest?',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    'Sieh dir eine kurze Werbung an und bekomm eine Karte, die du noch nicht hast, mit einem nützlichen Fakt, Tipp oder Mythos-Check.',
  'What’s in {food}?': 'Was steckt in {food}?',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    'In {name} siehst du alle Vitamine und Mineralstoffe einer Portion und wie viel deines Tagesbedarfs sie deckt. Kostenlos bei Google Play:',
  'Which foods have the most {nutrient}?': 'Welche Lebensmittel haben am meisten {nutrient}?',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    'In {name} siehst du die Lebensmittel als Rangliste und was der Nährstoff in deinem Körper bewirkt. Kostenlos bei Google Play:',
  'Try this exercise: {exercise}': 'Probier diese Übung aus: {exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'In {name} siehst du Schritt für Schritt, wie sie geht und wie du sie schwerer machst, wenn du stärker wirst. Kostenlos bei Google Play:',
  Share: 'Teilen',
  Close: 'Schließen',
  'Clear search': 'Suche löschen',
  Clear: 'Löschen',

  // --- 3D body --------------------------------------------------------------------------------
  Organs: 'Organe',
  Bones: 'Knochen',
  'view::Front': 'Vorne',
  'view::Back': 'Hinten',
  'view::Left': 'Links',
  'view::Right': 'Rechts',
  'Reset everything': 'Alles zurücksetzen',
  'Turn the body': 'Körper drehen',
  'Show only the body': 'Nur den Körper zeigen',
  'Show the buttons': 'Knöpfe zeigen',
  Undo: 'Rückgängig',
  Redo: 'Wiederholen',
  Layers: 'Schichten',
  'Put a muscle layer back': 'Muskelschicht zurücklegen',
  'Peel a muscle layer away': 'Muskelschicht abnehmen',
  '{shown} of {total} muscle layers showing': '{shown} von {total} Muskelschichten sichtbar',
  Isolate: 'Isolieren',
  Hide: 'Ausblenden',
  'Isolate part': 'Teil isolieren',
  'Hide part': 'Teil ausblenden',
  'Show all': 'Alle zeigen',
  'Show hidden ({count})': 'Ausgeblendete zeigen ({count})',
  'Isolate group': 'Gruppe isolieren',
  'Hide group': 'Gruppe ausblenden',
  'Show group': 'Gruppe zeigen',
  'Isolate area': 'Bereich isolieren',
  'Hide area': 'Bereich ausblenden',
  'Show area': 'Bereich zeigen',
  'Hide the list': 'Liste ausblenden',
  'Show the list': 'Liste zeigen',
  '{name}: back to all muscle groups': '{name}: zurück zu allen Muskelgruppen',
  'Deselect all': 'Alle abwählen',
  'Select all': 'Alle wählen',
  'No muscles picked yet': 'Noch keine Muskeln gewählt',
  'Pick a group, then its muscles': 'Wähle eine Gruppe, dann ihre Muskeln',
  'Show exercises': 'Übungen zeigen',
  '{name}: back to the whole body': '{name}: zurück zum ganzen Körper',
  'Body areas': 'Körperbereiche',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    'Tippe auf ein Organ am Körper oder wähle einen Bereich, um zu sehen, was er tut und welche Nährstoffe er braucht.',
  'What it needs': 'Was er braucht',
  'Bones & teeth': 'Knochen & Zähne',
  'Brain & nerves': 'Gehirn & Nerven',
  Eyes: 'Augen',
  'Heart & blood vessels': 'Herz & Gefäße',
  Lungs: 'Lunge',
  Liver: 'Leber',
  'Stomach & gut': 'Magen & Darm',
  'Hormone glands': 'Hormondrüsen',
  'Kidneys & bladder': 'Nieren & Blase',
  'Reproductive organs': 'Fortpflanzungsorgane',
  'Immune system': 'Immunsystem',
  Skin: 'Haut',
  Blood: 'Blut',
  'Energy & tiredness': 'Energie & Müdigkeit',
  'Aches & pains': 'Schmerzen',
  'Bones & joints': 'Knochen & Gelenke',
  Joints: 'Gelenke',
  'Aches and pains: {area}': 'Schmerzen: {area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    'Tippe auf einen Knochen am Skelett oder wähle oben einen Knochen oder ein Gelenk, um zu sehen, was es ist.',
  '{name}: back to all areas': '{name}: zurück zu allen Bereichen',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    'Wähle, wo es wehtut, oder tippe in der Nähe auf das Skelett. Dasselbe Gelenk kann aus verschiedenen Gründen wehtun, je nachdem, wo genau: Jeder Bereich zeigt seine Schmerzpunkte und was Schmerz an jedem davon meist bedeutet.',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    'Tippe auf einen Punkt am Körper oder wähle oben eine Stelle, um zu sehen, was Schmerz dort meist bedeutet.',
  'Also known as {names}': 'Auch bekannt als {names}',
  'How it feels:': 'Wie es sich anfühlt:',
  'What it means:': 'Was es bedeutet:',
  'When to see a doctor': 'Wann zum Arzt',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    'Häufige Ursachen, die du ärztlich oder physiotherapeutisch abklären lassen kannst, keine Diagnose. Lass dich untersuchen, wenn der Schmerz stark ist, länger als ein paar Wochen anhält oder dich im Alltag einschränkt.',

  Jaw: 'Kiefer',
  'In front of the ear': 'Vor dem Ohr',
  'Cheek and temples': 'Wange und Schläfen',
  'One spot, throbbing': 'Eine Stelle, pochend',
  'Back of the neck': 'Nacken',
  'One side, can’t turn': 'Eine Seite, steif',
  'Down the arm': 'In den Arm',
  'Base of the skull': 'Schädelbasis',
  Shoulder: 'Schulter',
  'Outer shoulder': 'Schulter außen',
  'Top of the shoulder': 'Schulter oben',
  'Front of the shoulder': 'Schulter vorne',
  'Deep and stiff': 'Tief und steif',
  'Slips out': 'Springt heraus',
  Collarbone: 'Schlüsselbein',
  'Shoulder blade': 'Schulterblatt',
  Elbow: 'Ellbogen',
  'Outer elbow': 'Ellbogen außen',
  'Inner elbow': 'Ellbogen innen',
  'Point of the elbow': 'Ellbogenspitze',
  'Front of the elbow': 'Ellenbeuge',
  'Wrist & hand': 'Handgelenk & Hand',
  'Thumb side': 'Daumenseite',
  'Palm side, tingling': 'Handfläche, kribbelnd',
  'Little-finger side': 'Kleinfingerseite',
  'Back of the wrist': 'Handrücken',
  Fingers: 'Finger',
  'Upper back & chest': 'Oberer Rücken & Brust',
  'Between the shoulder blades': 'Zwischen den Schulterblättern',
  'Along a rib': 'Entlang einer Rippe',
  'Beside the breastbone': 'Neben dem Brustbein',
  'Sudden, older adults': 'Plötzlich, im Alter',
  'Lower back': 'Unterer Rücken',
  'Across the low back': 'Quer im Kreuz',
  'Down the leg': 'Ins Bein',
  'One side, at the dimple': 'Eine Seite, am Grübchen',
  'Legs, when walking': 'Beine, beim Gehen',
  'Stiff in the morning': 'Morgens steif',
  'Arching back hurts': 'Hohlkreuz tut weh',
  Tailbone: 'Steißbein',
  'Hip & groin': 'Hüfte & Leiste',
  'Outer hip': 'Hüfte außen',
  'Groin, deep': 'Leiste, tief',
  'Inner groin, sport': 'Leiste innen, Sport',
  'Front, snapping': 'Vorne, schnappend',
  'Deep in the buttock': 'Tief im Gesäß',
  Thigh: 'Oberschenkel',
  'Back of the thigh': 'Oberschenkel hinten',
  'Front of the thigh': 'Oberschenkel vorne',
  'Outer thigh, burning': 'Außen, brennend',
  'Deep in the bone': 'Tief im Knochen',
  Knee: 'Knie',
  'Around the kneecap': 'Um die Kniescheibe',
  'Below the kneecap': 'Unter der Kniescheibe',
  'Inner side': 'Innenseite',
  'Inner, below the joint': 'Innen, unter dem Gelenk',
  'Outer side': 'Außenseite',
  'Back of the knee': 'Kniekehle',
  'Gives way': 'Knickt weg',
  'The whole knee': 'Das ganze Knie',
  'Shin & calf': 'Schienbein & Wade',
  'Inner edge of the shin': 'Schienbein-Innenkante',
  'One spot on the bone': 'Eine Stelle am Knochen',
  'Tight during exercise': 'Eng beim Sport',
  Calf: 'Wade',
  'Outer lower leg': 'Unterschenkel außen',
  Ankle: 'Sprunggelenk',
  'Outer ankle': 'Knöchel außen',
  'Behind the outer bone': 'Hinter dem Außenknöchel',
  'Inner ankle': 'Knöchel innen',
  'Achilles tendon': 'Achillessehne',
  'Front of the ankle': 'Sprunggelenk vorne',
  'Deep, after a sprain': 'Tief, nach Umknicken',
  'Foot & heel': 'Fuß & Ferse',
  'Under the heel': 'Unter der Ferse',
  'Back of the heel': 'Ferse hinten',
  'Ball of the foot': 'Fußballen',
  'Top of the foot': 'Fußrücken',
  'Big toe joint': 'Großzehengelenk',
  // Collectible cards
  Collection: 'Sammlung',
  '{found} of {cards} found': '{found} von {cards} gefunden',
  '{found} of {total}': '{found} von {total}',
  'How cards work': 'So funktionieren Karten',
  'Today’s free card': 'Heutige Gratiskarte',
  '{category}, card {n}, {kind}, not found yet': '{category}, Karte {n}, {kind}, noch nicht gefunden',
  'Not found yet': 'Noch nicht gefunden',
  '{category}, card {n}, {kind}': '{category}, Karte {n}, {kind}',
  New: 'Neu',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    'Schalte Farbdesigns frei, auch das dunkle, und sammle Karten, indem du kurze Videos ansiehst. Oder hol dir ein Unterstützer-Abzeichen.',
  'Free card ready': 'Gratiskarte bereit',
  'New card': 'Neue Karte',
  'Theme unlocked: {theme}': 'Design freigeschaltet: {theme}',
  '+1 toward {theme}': '+1 für {theme}',
  'Watch a video for a new card': 'Sieh ein Video an für eine neue Karte',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    'Jedes Video, das du bis zum Ende ansiehst, gibt dir 1 Karte, die du noch nicht hast, zufällig ausgewählt.',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    'Jedes Video, das du bis zum Ende ansiehst, zählt für {theme} und gibt dir 1 Karte, die du noch nicht hast, zufällig ausgewählt.',
  'Source: {source}': 'Quelle: {source}',
  'Collect more cards like this in {name}. It’s free on Google Play:':
    'Sammle mehr Karten wie diese in {name}. Kostenlos bei Google Play:',
  'No. {n}': 'Nr. {n}',
  'Read more: {page}': 'Mehr dazu: {page}',
  'View collection': 'Zur Sammlung',
  'You’ve found every card. New cards arrive with updates.':
    'Du hast alle Karten gefunden. Neue Karten kommen mit Updates.',
  'Open the collection': 'Sammlung öffnen',
  'Ready to open, no video needed.': 'Bereit zum Öffnen, ganz ohne Video.',
  'Next free card': 'Nächste Gratiskarte',
  'You’ve opened today’s card. A new one is ready every day at midnight.':
    'Du hast die heutige Karte geöffnet. Jeden Tag um Mitternacht wartet eine neue.',
  'Next free card in {time}': 'Nächste Gratiskarte in {time}',
  'Open today’s free card': 'Heutige Gratiskarte öffnen',
  Open: 'Öffnen',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    'Jedes Video, das du bis zum Ende ansiehst, gibt dir 1 Karte, die du noch nicht hast. Jede dieser Karten ist gleich wahrscheinlich.',
  'A card is given only once the whole video has played. You never get a card twice.':
    'Eine Karte gibt es erst, wenn das ganze Video gelaufen ist. Du bekommst nie eine Karte doppelt.',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    'Einmal am Tag kannst du eine Gratiskarte ohne Video öffnen. Jeden Tag um Mitternacht wartet eine neue.',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    'Noch nicht gefundene Karten zeigen ihre Nummer, Art und ihren Titel; den Text siehst du, sobald du sie findest.',
  'Cards you haven’t found show only their number and kind until you find them.':
    'Noch nicht gefundene Karten zeigen nur ihre Nummer und Art, bis du sie findest.',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'Deine Karten werden nur auf diesem Handy gespeichert. Wenn du die App-Daten löschst oder die App deinstallierst, sind sie weg.',
  'All {cards}, by category': 'Alle {cards}, nach Kategorie',
  'By kind': 'Nach Art',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    'Ein Fakt ist etwas Überraschendes, ein Tipp etwas zum Ausprobieren, und ein Mythos-Check prüft einen verbreiteten Glauben.',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'Alles in dieser App funktioniert ohne Internetverbindung und ohne Anmeldung, und was du speicherst, bleibt auf diesem Handy. Farbdesigns werden freigeschaltet, wenn du kurze Videos ansiehst, oder alle auf einmal mit einem Unterstützer-Abzeichen. Jedes Video bringt dir außerdem eine Karte mit zusätzlichen Fakten und Tipps, und jeden Tag ist eine Karte gratis. Sonst ist nichts gesperrt.',
  'Training & recovery': 'Training & Erholung',
  Fact: 'Fakt',
  Tip: 'Tipp',
  'Myth check': 'Mythos-Check',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} von {total}',
  Skip: 'Überspringen',
  Next: 'Weiter',
  'Choose your language': 'Wähle deine Sprache',
  'Tap here to pick the language of the app.': 'Tippe hier, um die Sprache der App zu wählen.',
  'Pick the language for the whole app. You can change it here any time.':
    'Wähle die Sprache für die ganze App. Du kannst sie hier jederzeit ändern.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'Wähle eine andere Sprache, dann kannst du auch entscheiden, ob die Namen von Muskeln, Knochen und Übungen ihr folgen oder auf Englisch bleiben.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'Lass diese Namen auf Englisch, wie die meisten Trainer und Ärzte sie kennen, oder lass sie der Sprache folgen. Die Beispiele unter jeder Auswahl zeigen den Unterschied.',
  'Show the tutorial again': 'Tutorial noch einmal zeigen',
  'Ad privacy settings': 'Datenschutzeinstellungen für Werbung',
  'Turn it, zoom in': 'Drehen, heranzoomen',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.':
    'Ein echter 3D-Körper. Probier es jetzt aus: Dreh ihn, zoom an einen Teil heran und verschieb ihn.',
  'Drag to turn': 'Ziehen zum Drehen',
  'Pinch to zoom': 'Finger spreizen zum Zoomen',
  'Two fingers to move': 'Zwei Finger zum Verschieben',
  'Turn, undo, reset': 'Drehen, rückgängig, zurücksetzen',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    'Dreh den Körper nach vorne, nach hinten oder zur Seite. Mach jeden Schritt rückgängig oder wiederhole ihn, oder setz alles zurück, um neu anzufangen.',
  'Muscles, organs, bones': 'Muskeln, Organe, Knochen',
  'Switch between the three layers of the body here.': 'Wechsle hier zwischen den drei Schichten des Körpers.',
  'Pick muscles': 'Muskeln wählen',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    'Wähle eine Muskelgruppe, dann genau die Muskeln, die du trainieren willst: Tippe sie am Körper an oder wähle sie mit diesen Schaltflächen.',
  'Get the best exercises': 'Die besten Übungen finden',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    'Tippe dann auf Übungen zeigen. Die Übungen, die deine Auswahl am besten trainieren, stehen oben: Top-Tipps, mit einem Stern markiert, sind die wirksamsten. Du kannst sie nach Geräten, Art und Stufe filtern.',
  'Organs and their nutrients': 'Organe und ihre Nährstoffe',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    'Tippe auf ein Organ oder wähle hier einen Körperbereich, um zu sehen, was es tut und welche Nährstoffe es braucht. Jeder Nährstoff führt zu den Lebensmitteln, die am meisten davon enthalten.',
  'Bones and joints': 'Knochen und Gelenke',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'Lerne die Namen aller Knochen und Gelenke: Tippe am Skelett darauf oder wähle sie mit diesen Schaltflächen, um zu sehen, was sie sind.',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'Wechsle hier, um zu finden, wo es wehtut. Wähle einen Bereich, dann die schmerzende Stelle, um die Namen der wahrscheinlichen Ursachen zu sehen, wie sich jede anfühlt und wann du zum Arzt gehen solltest.',
  Search: 'Suchen',
  'Start from an area': 'Bei einem Bereich anfangen',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'Oder wähle einen Körperbereich. Seine besten Übungen stehen oben; grenze sie auf eine Muskelgruppe oder einen einzelnen Muskel ein und filtere sie nach Geräten, Art und Stufe.',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    'Finde jedes Lebensmittel über seinen Namen, um seine Nährstoffe zu sehen, oder einen Nährstoff, um seine Lebensmittel zu sehen.',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    'Gib einmal deinen Körper und dein Ziel an, und die App berechnet, wie viele Kalorien und wie viel Eiweiß, Kohlenhydrate und Fett du täglich brauchst.',
  'Pick a nutrient': 'Wähle einen Nährstoff',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    'Jeder Nährstoff zeigt, was er tut, wie viel du täglich brauchst und die Lebensmittel, die am meisten davon enthalten, sortiert nach einer realistischen Portion.',
  'Color themes': 'Farbdesigns',
  'Tap a locked theme to try its colors here.': 'Tippe auf ein gesperrtes Design, um seine Farben hier auszuprobieren.',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': 'Du probierst {theme} aus. Wenn du diesen Bildschirm verlässt, kehrt die App zu {current} zurück.',
  Stop: 'Beenden',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'Tippe auf ein Design, um seine Farben und seinen Hintergrund zu verwenden, oder mische Designs mit den Schaltflächen daneben: Farben, Hintergrund oder App-Symbol. Das App-Symbol ändert sich nur, wenn du eines auswählst.',
  'Colors: {theme}': 'Farben: {theme}',
  'Background: {theme}': 'Hintergrund: {theme}',
  'Icon: {theme}': 'Symbol: {theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': 'Du probierst den Hintergrund von {theme} aus. Wenn du diesen Bildschirm verlässt, wird er zurückgesetzt.',
  'Contact us': 'Kontakt',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': 'Fragen, Ideen oder etwas, das in der App falsch aussieht? Schreib uns: Wir lesen jede E-Mail.',
  'Email us': 'E-Mail schreiben',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'Hell ist gratis, und jedes andere Design wird nach ein paar kurzen Videos dauerhaft freigeschaltet. Tippe auf ein freigeschaltetes Design, um es zu verwenden.',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    'Sieh dir eins an, wann du willst. Jedes Video zählt für das nächste Design und gibt dir eine Karte, die du noch nicht hast.',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    'Deine Karten mit Fakten, Tipps und Mythos-Checks. Öffne jeden Tag eine gratis und lies die gefundenen in deiner Sammlung.',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'Oder hol dir ein Abzeichen, um alle Designs auf einmal freizuschalten und keine Hinweise zum Teilen oder für Werbung mehr zu sehen.',
  'Mix muscle groups': 'Gruppen kombinieren',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'Wähle Muskeln aus beliebig vielen Gruppen, wie hier Brust und Trizeps: Die Schaltfläche jeder Gruppe zählt deine Auswahl. Übungen, die mehr davon zusammen trainieren, stehen weiter oben.',
  'How to and Progress': 'Anleitung und Steigern',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    'Anleitung zeigt die trainierten Muskeln und die Ausführung Schritt für Schritt. Steigern zeigt, wie du darin immer stärker wirst.',
  'Your progress': 'Dein Fortschritt',
  'Done once so far. Log it again to see it change.': 'Erst einmal eingetragen. Trag es wieder ein, um die Entwicklung zu sehen.',
  'Heaviest up {amount} since {date}': 'Schwerstes {amount} mehr seit {date}',
  'Heaviest down {amount} since {date}': 'Schwerstes {amount} weniger seit {date}',
  'The same as on {date}': 'Gleich wie am {date}',
  'Longest hold up {n} s since {date}': 'Längstes Halten {n} s mehr seit {date}',
  'Longest hold down {n} s since {date}': 'Längstes Halten {n} s weniger seit {date}',
  'Most reps up {n} since {date}': 'Meiste Wiederholungen {n} mehr seit {date}',
  'Most reps down {n} since {date}': 'Meiste Wiederholungen {n} weniger seit {date}',
  'Heaviest set, {unit}': 'Schwerster Satz, {unit}',
  'Longest hold, seconds': 'Längstes Halten, Sekunden',
  'Most reps in a set': 'Meiste Wiederholungen in einem Satz',
  'Progress chart: {exercise}': 'Fortschrittsdiagramm: {exercise}',
  'Earlier times': 'Frühere Male',
  'Later times': 'Spätere Male',
  'All {n} times': 'Alle {n} Male',
  'Tick a set to start its chart.': 'Hak einen Satz ab, um das Diagramm zu beginnen.',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    'Wenn sie leicht wird, schau hier: schwerere Varianten für den nächsten Schritt, wo es welche gibt, und weitere Wege, sie schwerer zu machen.',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'Was dieser Nährstoff in deinem Körper tut. Tippe auf Mehr für Tipps, wie du genug davon bekommst, und Wissenswertes.',
  'Your diet': 'Deine Ernährung',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    'Vegetarisch, vegan oder pescetarisch? Wähle deine Ernährung, und nur passende Lebensmittel werden gezeigt.',
  'How foods are compared': 'Wie Lebensmittel verglichen werden',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    'Sortiere die Lebensmittel nach einer üblichen Portion, pro 100 g oder pro 100 kcal, um die zu finden, die am meisten für ihre Kalorien liefern.',
  Filters: 'Filter',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'Grenze die Liste ein: auf Lebensmittel, die meist wenig kosten, die für diesen Nährstoff am häufigsten gegessenen oder solche ohne viel Salz, Zucker oder gesättigte Fette. Tippe einen Filter erneut an, um ihn auszuschalten.',
  'The richest foods first': 'Die reichsten zuerst',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    'Die Lebensmittel sind sortiert, die reichsten zuerst, mit dem Anteil am Tagesbedarf, den jedes liefert. Tippe eines an, um alles zu sehen, was darin steckt.',
  'Your equipment': 'Deine Geräte',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'Wähle die Geräte, die du hast, wie hier Kurzhanteln, und es bleiben nur die Übungen, die du damit machen kannst. Du kannst mehrere wählen.',
  'The kind of training': 'Die Trainingsart',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    'Dann die Art von Training, die du willst: Kraft, Calisthenics, Dehnen, Beweglichkeit oder Cardio.',
  'Your level': 'Deine Stufe',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    'Und deine Stufe. Hier bleiben Kraftübungen für Anfänger mit Kurzhanteln, weiter die besten zuerst. Tippe eine Auswahl erneut an, um sie auszuschalten.',
  'Open an exercise': 'Eine Übung öffnen',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'Tippe eine an, um Schritt für Schritt zu sehen, wie sie geht. Ihr Tab Steigern zeigt, wie du sie schwerer machst, wenn du stärker wirst.',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': 'Heute',
  'Nutrients & foods': 'Nährstoffe & Lebensmittel',
  'Train': 'Training',
  'Eat': 'Essen',
  'Journal': 'Tagebuch',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'Deine Trainingswoche, auf dich zugeschnitten, und die besten Übungen für jeden Muskel.',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': 'Trag deine Mahlzeiten ein und sieh, was jedes Lebensmittel für deinen Körper getan hat, Nährstoff für Nährstoff.',
  'Each day’s workout, weights and progress, and its food, in a calendar.': 'Workout, Gewichte und Fortschritt jedes Tages und sein Essen, in einem Kalender.',
  'Month': 'Monat',
  'List': 'Liste',
  'Your plan': 'Dein Plan',
  'All exercises': 'Alle Übungen',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': 'Kein Lebensmittel passt zu „{query}“. Versuch ein einfacheres Wort, wie „Ei“ oder „Reis“.',
  'Your meals': 'Deine Mahlzeiten',
  'Saved foods': 'Gespeicherte Lebensmittel',
  'Eaten before': 'Schon gegessen',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': 'Such oben nach einem Lebensmittel. Was du isst, was du speicherst und deine gespeicherten Mahlzeiten erscheinen hier, bereit zum Hinzufügen.',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'Tipp: Trag eine Mahlzeit ein, die du oft isst, und tippe darunter auf „Als Mahlzeit speichern“, um sie nächstes Mal auf einmal hinzuzufügen.',
  '{kcal} kcal': '{kcal} kcal',
  'Add {amount}': '{amount} hinzufügen',
  'Tap again to delete this meal': 'Zum Löschen dieser Mahlzeit noch einmal tippen',
  'Delete this meal': 'Mahlzeit löschen',
  'Saved exercises': 'Gespeicherte Übungen',
  'Search for an exercise above. Exercises you save show here.': 'Such oben nach einer Übung. Übungen, die du speicherst, erscheinen hier.',
  'Add {exercise}': '{exercise} hinzufügen',
  'Name': 'Name',
  'Session name': 'Name der Einheit',
  'Day': 'Tag',
  'No day': 'Kein Tag',
  'A day another session has moves that one off it.': 'Wählst du einen Tag, den eine andere Einheit hat, wird diese davon genommen.',
  'Move up': 'Nach oben',
  'Move down': 'Nach unten',
  'Remove': 'Entfernen',
  'Sets': 'Sätze',
  'Fewer sets': 'Weniger Sätze',
  'More sets': 'Mehr Sätze',
  'Reps': 'Wdh.',
  'Reps for {exercise}': 'Wiederholungen für {exercise}',
  'Add an exercise': 'Übung hinzufügen',
  'Tap again to delete this session': 'Zum Löschen dieser Einheit noch einmal tippen',
  'Delete this session': 'Einheit löschen',
  'How do you like to train?': 'Wie trainierst du am liebsten?',
  'What’s your goal?': 'Was ist dein Ziel?',
  'Your experience': 'Deine Erfahrung',
  'Days and time': 'Tage und Zeit',
  'Days a week': 'Tage pro Woche',
  'Minutes a session': 'Minuten pro Einheit',
  'Muscles to focus on': 'Muskeln im Fokus',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': 'Optional. Sie bekommen mehr Sätze pro Woche, an mindestens zwei Tagen, und ihre Übungen kommen zuerst.',
  'Areas to go easy on': 'Bereiche schonen',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': 'Optional. Die Übungen, die sie am stärksten belasten, fallen weg. Wenn etwas schmerzt, geh zuerst zu Ärztin, Arzt oder Physio.',
  'Update my plan': 'Plan aktualisieren',
  'Make my plan': 'Plan erstellen',
  'Pick a goal and your experience first.': 'Wähl zuerst ein Ziel und deine Erfahrung.',
  'This makes your sessions again from these answers, replacing your changes.': 'Damit werden deine Einheiten aus diesen Antworten neu erstellt und deine Änderungen ersetzt.',
  'Tailor your plan': 'Plan anpassen',
  'Add food': 'Essen hinzufügen',
  'Edit session': 'Einheit bearbeiten',
  'oz': 'oz',
  'Servings': 'Portionen',
  'Grams': 'Gramm',
  'Ounces': 'Unzen',
  'Less': 'Weniger',
  'Amount': 'Menge',
  'servings': 'Portionen',
  'More': 'Mehr',
  'A serving is {serving}.': 'Eine Portion ist {serving}.',
  'About {n} servings.': 'Etwa {n} Portionen.',
  'Yesterday': 'Gestern',
  'Day before': 'Tag davor',
  'Day after': 'Tag danach',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': 'Anteile beziehen sich auf die FDA-Tageswerte für Erwachsene. Allgemeine Informationen, keine medizinische Beratung.',
  'Saved as a meal': 'Als Mahlzeit gespeichert',
  'Save as a meal': 'Als Mahlzeit speichern',
  'Name this meal': 'Mahlzeit benennen',
  'Cancel': 'Abbrechen',
  'Calories': 'Kalorien',
  'Carbs': 'Kohlenhydrate',
  'Set your daily needs to see how far along you are': 'Gib deinen Tagesbedarf an, um zu sehen, wie weit du bist',
  '{n} of {total} met': '{n} von {total} erreicht',
  'Everything in it': 'Alles, was drin ist',
  'What it fed': 'Was es versorgt hat',
  'From {foods}.': 'Aus {foods}.',
  'Show fewer': 'Weniger zeigen',
  'Show all {n}': 'Alle {n} zeigen',
  'Save your journal': 'Tagebuch speichern',
  'Saved {n} days to {file}.': '{n} Tage in {file} gespeichert.',
  'This phone can’t share files.': 'Dieses Handy kann keine Dateien teilen.',
  'The file couldn’t be saved. Try again.': 'Die Datei konnte nicht gespeichert werden. Versuch es noch einmal.',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'Diese Datei stammt aus einer neueren Version von Body Atlas. Aktualisiere die App und lies sie dann noch einmal ein.',
  'That file isn’t a Body Atlas journal.': 'Diese Datei ist kein Body-Atlas-Tagebuch.',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': '{added} Tage hinzugefügt und {replaced} aktualisiert. {kept} waren schon aktuell.',
  'Added {n} saved meals.': '{n} gespeicherte Mahlzeiten hinzugefügt.',
  'Your training plan came over too.': 'Dein Trainingsplan ist auch mitgekommen.',
  'The file couldn’t be read. Try again.': 'Die Datei konnte nicht gelesen werden. Versuch es noch einmal.',
  'Your journal stays on this phone': 'Dein Tagebuch bleibt auf diesem Handy',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': '1 Tag ist hier gespeichert, ohne Konto. Die Sicherung deines Handys nimmt ihn auf ein neues Handy mit; oder speichere ihn in einer Datei und lies sie auf jedem Handy ein.',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': '{n} Tage sind hier gespeichert, ohne Konto. Die Sicherung deines Handys nimmt sie auf ein neues Handy mit; oder speichere sie in einer Datei und lies sie auf jedem Handy ein.',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'Noch nichts eingetragen. Was du einträgst, bleibt hier gespeichert, ohne Konto, und lässt sich für ein anderes Handy in eine Datei speichern.',
  'Save to a file': 'In Datei speichern',
  'Read a file': 'Datei einlesen',
  'Test: fill with sample days': 'Test: mit Beispieltagen füllen',
  'This week': 'Diese Woche',
  'Last week': 'Letzte Woche',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'Noch nichts eingetragen. Trag ein Workout unter Training oder dein Essen unter Essen ein, dann erscheint hier jeder Tag.',
  '1 exercise': '1 Übung',
  '{n} exercises': '{n} Übungen',
  'Rest day': 'Ruhetag',
  '{g} g protein': '{g} g Eiweiß',
  'No food logged': 'Kein Essen eingetragen',
  'Body weight in {unit}': 'Körpergewicht in {unit}',
  'Planned: {list}': 'Geplant: {list}',
  'Rest day. Nothing planned.': 'Ruhetag. Nichts geplant.',
  'Skipped. The plan moved on a day.': 'Übersprungen. Der Plan ist einen Tag weitergerückt.',
  'This session and the rest of your plan moved one day later.': 'Diese Einheit und der Rest deines Plans sind einen Tag nach hinten gerückt.',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': 'Verpasst? Überspring den Tag, dann rücken diese Einheit und der Rest deines Plans einen Tag nach hinten.',
  'Undo skip': 'Überspringen rückgängig',
  'Skip this day': 'Diesen Tag überspringen',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps} Wdh.',
  'First time': 'Zum ersten Mal',
  '{n} reps': '{n} Wdh.',
  'Same': 'Gleich',
  'Food': 'Essen',
  '{g} g carbs': '{g} g Kohlenhydrate',
  '{g} g fat': '{g} g Fett',
  'Nothing logged': 'Nichts eingetragen',
  'Nothing logged this day.': 'An diesem Tag nichts eingetragen.',
  'Previous month': 'Vorheriger Monat',
  'Next month': 'Nächster Monat',
  'Food logged': 'Essen eingetragen',
  'Notes': 'Notizen',
  'Note': 'Notiz',
  'No notes for this day.': 'Keine Notizen für diesen Tag.',
  'How did the day go? How you slept, how you felt, anything to remember.': 'Wie war der Tag? Wie du geschlafen hast, wie du dich gefühlt hast, alles, was du dir merken willst.',
  'Note for the day': 'Notiz für den Tag',
  'The day’s notes': 'Deine Notizen zum Tag',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': 'Öffne Notizen, um alles zum Tag aufzuschreiben: wie du geschlafen hast, wie du dich gefühlt hast, was du nächstes Mal anders machst. Ein Tag mit Notiz zeigt im Kalender ein kleines Blatt.',
  'Workout': 'Workout',
  '1 workout': '1 Workout',
  '{n} workouts': '{n} Workouts',
  '{kcal} kcal a day on average': '{kcal} kcal pro Tag im Schnitt',
  'Last time: {sets}': 'Letztes Mal: {sets}',
  'First time: pick a weight you can lift with good form.': 'Zum ersten Mal: Nimm ein Gewicht, das du sauber bewegen kannst.',
  'Set': 'Satz',
  'Set {n}, weight in {unit}': 'Satz {n}, Gewicht in {unit}',
  'Set {n}, reps': 'Satz {n}, Wiederholungen',
  'Set {n} done': 'Satz {n} erledigt',
  'Add a set': 'Satz hinzufügen',
  'Remove a set': 'Satz entfernen',
  'Add an exercise to this day': 'Übung zu diesem Tag hinzufügen',
  'Plan check': 'Plancheck',
  '{n} of {total} look good': '{n} von {total} passen',
  'Each muscle, in a week': 'Jeder Muskel, pro Woche',
  '{n} sets a week on {days} days': '{n} Sätze pro Woche an {days} Tagen',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': 'Sätze pro Woche, ein mithelfender Muskel zählt halb, und die Tage, an denen er trainiert wird (×). Der schattierte Teil sind 10 bis 20 Sätze, mit denen Muskeln am besten wachsen.',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': 'Grundlage: Sätze pro Muskel und Woche (Schoenfeld und andere, 2017), jeden Muskel zweimal pro Woche trainieren (Schoenfeld und andere, 2016), etwa 48 Stunden Erholung (American College of Sports Medicine) und Gleichgewicht zwischen Drücken und Ziehen, Quadrizeps und Beinbeugern. Hinweise für gesunde Erwachsene, keine medizinische Beratung.',
  'Your goal and experience': 'Dein Ziel und deine Erfahrung',
  'Build muscle, get stronger, lose fat or stay fit.': 'Muskeln aufbauen, stärker werden, Fett verlieren oder fit bleiben.',
  'How many days a week you can train, and for how long.': 'Wie viele Tage pro Woche du trainieren kannst und wie lange.',
  'The ones you want to grow first.': 'Die, die du zuerst wachsen lassen willst.',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': 'Schmerzende Knie, ein steifer unterer Rücken … ihre schwersten Übungen fallen weg.',
  'A plan made for you': 'Ein Plan für dich',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'Beantworte ein paar Fragen und bekomm eine Woche Einheiten, jede mit ihren Übungen, Sätzen und Wiederholungen. Dann änderst du, was du willst: Jede Einheit, Übung, jeder Satz und Tag gehört dir.',
  'Tailor my plan': 'Plan zuschneiden',
  'Build my own from scratch': 'Selbst von null aufbauen',
  '1 session a week': '1 Einheit pro Woche',
  '{n} sessions a week': '{n} Einheiten pro Woche',
  'Answer the questions again': 'Fragen noch einmal beantworten',
  'Change {session}': '{session} ändern',
  'Edit': 'Bearbeiten',
  '{sets} rounds of {reps}': '{sets} Runden à {reps}',
  '{sets} sets × {reps} reps': '{sets} Sätze × {reps} Wdh.',
  'No exercises yet. Tap Edit to add some.': 'Noch keine Übungen. Tipp auf Bearbeiten, um welche hinzuzufügen.',
  'It shows in your Journal on its day, ready for your weights.': 'An seinem Tag erscheint es in deinem Tagebuch, bereit für deine Gewichte.',
  'See it in your Journal': 'Im Tagebuch ansehen',
  'Log today’s workout': 'Heutiges Workout eintragen',
  'Log it in your Journal': 'Im Tagebuch eintragen',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': 'Muskeln werden zwischen den Einheiten aufgebaut, nicht währenddessen. Ein Spaziergang oder etwas Dehnen reicht heute.',
  'Add a session on {day}': 'Einheit am {day} hinzufügen',
  'Your sessions': 'Deine Einheiten',
  'Not on a day': 'An keinem Tag',
  'New session': 'Neue Einheit',
  'Sample days': 'Beispieltage',
  'Weights': 'Gewichte',
  'Barbells, dumbbells, cables and machines': 'Langhanteln, Kurzhanteln, Kabelzüge und Maschinen',
  'Your own body weight: floor, bar and dips': 'Dein eigenes Körpergewicht: Boden, Stange und Dips',
  'Squat, bench press and deadlift, heavy': 'Kniebeuge, Bankdrücken und Kreuzheben, schwer',
  'Conditioning': 'Kondition',
  'Jumps, sprints and circuits for fitness': 'Sprünge, Sprints und Zirkel für die Fitness',
  'Mobility & stretching': 'Mobilität & Dehnen',
  'Flexibility, joints and recovery': 'Beweglichkeit, Gelenke und Erholung',
  'Moderate weights, 8 to 12 reps': 'Mittlere Gewichte, 8 bis 12 Wiederholungen',
  'Get stronger': 'Stärker werden',
  'Heavy weights, 4 to 6 reps': 'Schwere Gewichte, 4 bis 6 Wiederholungen',
  'Lighter weights, 12 to 15 reps, short rests': 'Leichtere Gewichte, 12 bis 15 Wiederholungen, kurze Pausen',
  'Stay fit': 'Fit bleiben',
  'A bit of everything, 10 reps': 'Von allem etwas, 10 Wiederholungen',
  'Full gym': 'Ganzes Studio',
  'Pull-up bar': 'Klimmzugstange',
  'Dip bars': 'Dip-Barren',
  'Gymnastic rings': 'Turnringe',
  'Core': 'Rumpf',
  'Glutes': 'Gesäß',
  'Elbows': 'Ellbogen',
  'Wrists': 'Handgelenke',
  'Knees': 'Knie',
  'Push': 'Drücken',
  'Chest, shoulders, triceps': 'Brust, Schultern, Trizeps',
  'Pull': 'Ziehen',
  'Back, biceps, rear shoulders': 'Rücken, Bizeps, hintere Schultern',
  'Thighs, glutes, calves': 'Oberschenkel, Gesäß, Waden',
  'Upper body': 'Oberkörper',
  'Chest, back, shoulders, arms': 'Brust, Rücken, Schultern, Arme',
  'Lower body': 'Unterkörper',
  'Thighs, glutes, core': 'Oberschenkel, Gesäß, Rumpf',
  'Full body A': 'Ganzkörper A',
  'Every major muscle': 'Jeder große Muskel',
  'Full body B': 'Ganzkörper B',
  'Back, biceps, core': 'Rücken, Bizeps, Rumpf',
  'Squat day': 'Kniebeugetag',
  'Squat, legs, core': 'Kniebeuge, Beine, Rumpf',
  'Bench day': 'Banktag',
  'Bench press, chest, triceps': 'Bankdrücken, Brust, Trizeps',
  'Deadlift day': 'Kreuzhebetag',
  'Deadlift, back, hamstrings': 'Kreuzheben, Rücken, Beinbeuger',
  'Bench & squat volume': 'Bank & Kniebeuge Volumen',
  'Bench press and squat, lighter': 'Bankdrücken und Kniebeuge, leichter',
  'Circuit A': 'Zirkel A',
  'Whole body, heart and lungs': 'Ganzer Körper, Herz und Lunge',
  'Circuit B': 'Zirkel B',
  'Legs, power, heart and lungs': 'Beine, Schnellkraft, Herz und Lunge',
  'Steady cardio': 'Ruhiges Ausdauertraining',
  'Heart and lungs, easy pace': 'Herz und Lunge, lockeres Tempo',
  'Hips & legs': 'Hüfte & Beine',
  'Hips, hamstrings, quads, calves': 'Hüfte, Beinbeuger, Quadrizeps, Waden',
  'Back & spine': 'Rücken & Wirbelsäule',
  'Spine, lower and middle back': 'Wirbelsäule, unterer und mittlerer Rücken',
  'Shoulders & chest': 'Schultern & Brust',
  'Shoulders, chest, arms': 'Schultern, Brust, Arme',
  'Full flow': 'Ganzer Flow',
  'Every joint, gently': 'Jedes Gelenk, sanft',
  'Upper body B': 'Oberkörper B',
  'Push B': 'Drücken B',
  'Pull B': 'Ziehen B',
  'Traps': 'Trapez',
  'Biceps': 'Bizeps',
  'Triceps': 'Trizeps',
  'Forearms': 'Unterarme',
  'Quads': 'Quadrizeps',
  'Hamstrings': 'Beinbeuger',
  'Calves': 'Waden',
  'No sessions on a day': 'Keine Einheit an einem Tag',
  'Put at least one session on a day of the week to start.': 'Leg zum Start mindestens eine Einheit auf einen Wochentag.',
  'No rest day': 'Kein Ruhetag',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': 'Jeder Tag hat eine Einheit. Muskeln werden an Ruhetagen aufgebaut; behalte mindestens einen.',
  'Rest days': 'Ruhetage',
  '{n} rest days a week give your muscles time to rebuild.': '{n} Ruhetage pro Woche geben deinen Muskeln Zeit zum Aufbau.',
  'Sessions run long': 'Einheiten dauern zu lang',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions} dauern etwa {min} Minuten, länger als deine {max}. Lass einen Satz oder eine Übung weg.',
  'Fits your time': 'Passt in deine Zeit',
  'Each session takes about {max} minutes or less, warm-up included.': 'Jede Einheit dauert etwa {max} Minuten oder weniger, mit Aufwärmen.',
  'Some muscles get little work': 'Manche Muskeln bekommen wenig Arbeit',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles} bekommen unter {n} Sätze pro Woche. Etwa 10 bis 20 harte Sätze pro Woche lassen einen Muskel am besten wachsen.',
  'Enough sets': 'Genug Sätze',
  'Every big muscle gets at least {n} hard sets a week.': 'Jeder große Muskel bekommt mindestens {n} harte Sätze pro Woche.',
  'A lot for some muscles': 'Viel für manche Muskeln',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles} bekommen über 25 Sätze pro Woche, mehr, als die meisten verkraften.',
  'Once a week': 'Einmal pro Woche',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles} werden nur an einem Tag trainiert. Ihre Sätze auf zwei Tage pro Woche zu verteilen, wirkt meist besser.',
  'Twice a week': 'Zweimal pro Woche',
  'Every big muscle is trained on at least two days.': 'Jeder große Muskel wird an mindestens zwei Tagen trainiert.',
  'More pushing than pulling': 'Mehr Drücken als Ziehen',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'Ergänze Rudern oder Klimmzüge: Ein Rücken, der mit der Brust mithält, schont die Schultern.',
  'More pulling than pushing': 'Mehr Ziehen als Drücken',
  'Add a press or push-ups to keep chest and back in balance.': 'Ergänze Drücken oder Liegestütze, damit Brust und Rücken im Gleichgewicht bleiben.',
  'Push and pull balanced': 'Drücken und Ziehen ausgeglichen',
  'Chest and back work are close, which is easy on the shoulders.': 'Brust- und Rückenarbeit liegen nah beieinander, das schont die Schultern.',
  'Quads outwork hamstrings': 'Quadrizeps arbeitet mehr als Beinbeuger',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'Ergänze eine Hüftbeuge oder ein Curl (rumänisches Kreuzheben, Beincurls): Starke Beinbeuger schützen die Knie.',
  'Legs balanced': 'Beine ausgeglichen',
  'Front and back of the thighs get comparable work.': 'Vorder- und Rückseite der Oberschenkel bekommen ähnlich viel Arbeit.',
  'Little recovery': 'Wenig Erholung',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs}: dieselben Muskeln werden zwei Tage hintereinander hart trainiert. Gib ihnen etwa 48 Stunden.',
  'Time to recover': 'Zeit zur Erholung',
  'No muscle is trained hard two days in a row.': 'Kein Muskel wird zwei Tage hintereinander hart trainiert.',
  'Breakfast': 'Frühstück',
  'Lunch': 'Mittagessen',
  'Dinner': 'Abendessen',
  'Snacks': 'Snacks',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': 'Deine Lebensmittel',
  'Make “{name}” a food of your own': '„{name}“ als eigenes Lebensmittel anlegen',
  'Make a food of your own': 'Eigenes Lebensmittel anlegen',
  'For example, Grandma’s lentil soup': 'Zum Beispiel Omas Linsensuppe',
  'A serving': 'Eine Portion',
  'What a serving is': 'Was eine Portion ist',
  'Grams in a serving': 'Gramm pro Portion',
  'Values, as on the label': 'Werte, wie auf dem Etikett',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'Lass ein Feld leer, wenn du den Wert nicht kennst; es zählt als unbekannt, nicht als null.',
  '{n} filled in': '{n} ausgefüllt',
  'Tap again to delete this food': 'Zum Löschen dieses Lebensmittels noch einmal tippen',
  'Delete this food': 'Lebensmittel löschen',
  'Save changes': 'Änderungen speichern',
  'Save this food': 'Lebensmittel speichern',
  'Your own food': 'Eigenes Lebensmittel',
  'No pop-ups, no nagging': 'Keine Pop-ups, kein Drängeln',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': 'Keine überraschenden Benachrichtigungen, keine unerwünschten Berechtigungen, keine nervigen Pop-ups. Die App fragt nie nach Kamera, Standort, Kontakten oder Dateien. Erinnerungen gibt es, wenn du sie willst: Nach Benachrichtigungen fragt sie nur, wenn du eine einschaltest, und schickt dann nur die Erinnerungen, die du eingestellt hast.',
  'Missing something? Tell us': 'Fehlt dir etwas? Sag es uns',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': 'Ein Lebensmittel oder eine Übung, die du gern sehen würdest, oder eine Idee, die die App besser macht. Wir lesen jede Nachricht.',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'Wechsle hier zu den Hormonen und Enzymen, die deine Organe bilden. Wähle eines, etwa Insulin, und der Körper zeigt auf das Organ, das es bildet, mit den Nährstoffen, die es braucht.',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': 'Wähle eines, um zu sehen, wo im Körper es gebildet wird, was es tut und welche Nährstoffe es braucht. Du kannst auch auf ein Organ tippen, etwa die Bauchspeicheldrüse oder die Schilddrüse.',
  'Pick a hormone or enzyme to share it': 'Wähle ein Hormon oder Enzym, um es zu teilen',
  'Lit up on the body: {parts}': 'Am Körper hervorgehoben: {parts}',
  'Lit up on the body: the skin': 'Am Körper hervorgehoben: die Haut',
  'Made in every cell, so there’s no one place on the body to point at.': 'Wird in jeder Zelle gebildet, daher gibt es keine einzelne Stelle am Körper, auf die man zeigen kann.',
  'The glands that make it aren’t part of this 3D body.': 'Die Drüsen, die es bilden, sind nicht Teil dieses 3D-Körpers.',
  'about {kcal} kcal burned': 'etwa {kcal} kcal verbrannt',
  'Supporter': 'Unterstützer',
  'Diamond': 'Diamant',
  'Gold': 'Gold',
  'You’re a Diamond supporter!': 'Du bist Diamant-Unterstützer!',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'Danke, dass du Body Atlas kostenlos hältst. Alle Themes gehören dir, und dein Name kommt in die Danksagung.',
  'You’re a Gold supporter!': 'Du bist Gold-Unterstützer!',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'Danke, dass du Body Atlas kostenlos hältst. Alle Themes gehören dir.',
  'Men': 'Für Männer',
  'No data': 'Keine Daten',
  'Other amino acids': 'Weitere Aminosäuren',
  'Per 3.5 oz': 'Pro 3,5 oz',
  'per 3.5 oz': 'pro 3,5 oz',
  'Who’s the plan for?': 'Für wen ist der Plan?',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': 'Ein Plan für Frauen legt mehr von der Woche auf Po, Hüften und Beine, mit etwas weniger Pause zwischen den Sätzen, und trainiert trotzdem Rücken, Schultern und Arme.',
  'Women': 'Für Frauen',
  'Glutes & hamstrings': 'Po & Beinbeuger',
  'Glutes & hamstrings B': 'Po & Beinbeuger B',
  'Glutes, hamstrings, hips': 'Po, Beinbeuger, Hüften',
  'Legs & glutes': 'Beine & Po',
  'Legs & glutes B': 'Beine & Po B',
  'Back, shoulders, arms, chest': 'Rücken, Schultern, Arme, Brust',
  'Glutes, legs, back, shoulders': 'Po, Beine, Rücken, Schultern',
  'Glutes, legs, chest, back': 'Po, Beine, Brust, Rücken',
  'Pick where it hurts to share it': 'Wähle, wo es wehtut, um es zu teilen',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': 'Sieh an einem 3D-Körper, wo es wehtut, was jede schmerzende Stelle meist bedeutet und wann du zum Arzt solltest, in {name}. Kostenlos bei Google Play:',
  '{n} over the limit': '{n} über dem Limit',
  'All under the limit': 'Alles unter dem Limit',
  'of at most': 'von höchstens',
  'as little as you can': 'so wenig wie möglich',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': 'Der Bedarf gilt pro kg Körpergewicht (WHO), für dein Gewicht aus dem Bedarfsrechner oder 70 kg.',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': 'Zucker ist der gesamte Zucker im Lebensmittel; das Limit von 50 g gilt für zugesetzten Zucker, ist also nur ein Richtwert.',
  'Edit this food': 'Lebensmittel bearbeiten',
  '{session}, not logged yet': '{session}, noch nicht eingetragen',
  'Training': 'Training',
  'Nothing planned. Pick a session from your plan, or add an exercise.': 'Nichts geplant. Wähl eine Einheit aus deinem Plan oder füg eine Übung hinzu.',
  'Use another session from your plan': 'Andere Einheit aus deinem Plan nehmen',
  'Use a session from your plan': 'Einheit aus deinem Plan nehmen',
  'Workout reminders': 'Trainingserinnerungen',
  'On your training days at {time}.': 'An deinen Trainingstagen um {time}.',
  'Want a reminder on the days you train?': 'Möchtest du an deinen Trainingstagen erinnert werden?',
  'Remind me at': 'Erinnere mich um',
  'Earlier': 'Früher',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': 'Gleich fragt dein Handy, ob Body Atlas Benachrichtigungen senden darf. Sie bleiben auf diesem Handy und sagen nur, dass Trainingszeit ist.',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'Benachrichtigungen für Body Atlas sind aus. Schalte sie in den Einstellungen deines Handys ein.',
  'Save the time': 'Zeit speichern',
  'Turn on reminders': 'Erinnerungen einschalten',
  'Change the time': 'Zeit ändern',
  'Remind me': 'Erinnere mich',
  'Turn off': 'Ausschalten',
  'Time to train: {session}': 'Zeit fürs Training: {session}',
  '{n} exercises today. Your sets are ready in your Journal.': 'Heute {n} Übungen. Deine Sätze warten in deinem Tagebuch.',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': 'Heute gegessen',
  'Eaten yesterday': 'Gestern gegessen',
  'Eaten that day': 'An dem Tag gegessen',
  'Water you drank': 'Getrunkenes Wasser',
  'Nothing logged with it that day.': 'An dem Tag wurde nichts damit eingetragen.',
  'Keep under, a day': 'Bleib darunter, pro Tag',
  'The most to have, a day': 'Höchstens, pro Tag',
  'Enough for you, a day': 'Genug für dich, pro Tag',
  'enough': 'genug',
  'keep under': 'darunter bleiben',
  'the most': 'höchstens',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': 'Gesundheitsempfehlungen raten, jeden Tag darunter zu bleiben. Darüber wird der Balken rot.',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'Das ist das Meiste, was pro Tag aus Nahrungsergänzungsmitteln und angereicherten Lebensmitteln sicher ist. Normales Essen ist sicher, deshalb zählen nur deine eigenen Lebensmittel, etwa ein Multivitamin.',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': 'Zum Höchstwert pro Tag zählt nur Retinol: das fertige Vitamin A in tierischen Lebensmitteln und Nahrungsergänzungsmitteln. Betacarotin aus Pflanzen zählt nicht.',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'Das ist das Meiste pro Tag, das für fast alle sicher ist, aus Essen und Nahrungsergänzungsmitteln zusammen. Alles von genug bis dahin ist in Ordnung.',
  'No safe maximum a day has been set for it.': 'Dafür ist kein sicherer Höchstwert pro Tag festgelegt.',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': 'Sieh ihn an einem 3D-Körper, mit den Übungen, die ihn am besten trainieren, in {name}. Kostenlos bei Google Play:',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': 'Sieh es an einem 3D-Körper, mit den Nährstoffen, die es braucht, in {name}. Kostenlos bei Google Play:',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': 'Sieh es an einem 3D-Körper, mit jedem Knochen und Gelenk benannt, in {name}. Kostenlos bei Google Play:',
  'Pick an organ or an area to share it': 'Wähle ein Organ oder einen Bereich, um es zu teilen',
  'Pick a bone or joint to share it': 'Wähle einen Knochen oder ein Gelenk, um es zu teilen',
  'Tips and facts': 'Tipps und Fakten',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    'Tracker, oder alle Lebensmittel',
  'Month, or list':
    'Monat, oder Liste',
  'Your plan, or every exercise':
    'Dein Plan, oder alle Übungen',
  'Your week':
    'Deine Woche',
  'Nothing in {meal} yet.':
    'Noch nichts bei {meal}.',
  'Already in {meal}:':
    'Schon bei {meal}:',
  'Take {food} off {meal}':
    '{food} aus {meal} entfernen',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    'Nimmst du ein Multivitamin? Leg es hier einmal an, mit den Mengen von seinem Etikett, und trag es jeden Tag ein, damit seine Vitamine und Mineralstoffe zählen.',
  'Multivitamin':
    'Multivitamin',
  '1 tablet':
    '1 Tablette',
  'Set up a multivitamin':
    'Ein Multivitamin anlegen',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    'Sieh in {name}, was es braucht und welche Lebensmittel am meisten davon haben. Kostenlos bei Google Play:',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    'Graue Prozente beziehen sich auf eine Tagesgrenze, für Nährstoffe, die du niedrig halten solltest; eine rote Markierung ist das Höchste, was am Tag sicher ist, und der Balken wird dort rot. Quelle: USDA FoodData Central (Lebensmittel Nr. {id}); als Schätzung markierte Mengen stammen aus veröffentlichten Tabellen.',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    'Graue Prozente beziehen sich auf eine Tagesgrenze, für Nährstoffe, die du niedrig halten solltest; eine rote Markierung ist das Höchste, was am Tag sicher ist, und der Balken wird dort rot. Quelle: berechnet aus einem typischen Rezept mit Lebensmitteln aus USDA FoodData Central, selbst gekochte und Restaurant-Versionen weichen also ab.',
  'estimate':
    'Schätzung',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'Das USDA misst es nicht, deshalb sind die Mengen Schätzungen aus {source}, für die dort erfassten Lebensmittel.',
  'Secs':
    'Sek',
  'Body':
    'Körper',
  'How to split the week':
    'Wie die Woche aufteilen',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    'Wähle alles, was du hast. Übungen, die du nicht machen kannst, werden durch andere für dieselben Muskeln ersetzt.',
  'What your organs make to run the body, and the nutrients each one needs.':
    'Was deine Organe herstellen, damit der Körper läuft, und die Nährstoffe, die jedes braucht.',
  '{n} past the upper limit':
    '{n} über der Höchstmenge',
  'est.':
    'geschätzt',
  'supplement limit {amount}':
    'Grenze für Ergänzungsmittel {amount}',
  'limit {amount}':
    'Grenze {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'Eine rote Markierung auf einem Balken ist das Höchste, was am Tag sicher ist; der Balken wird rot, wenn du sie erreichst.',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    'Als geschätzt markierte Mengen sind Schätzungen aus veröffentlichten Tabellen, für die dort erfassten Lebensmittel.',
  'Water':
    'Wasser',
  'Add {amount} of water':
    '{amount} Wasser hinzufügen',
  'Add your amount, {amount} of water':
    'Deine Menge hinzufügen, {amount} Wasser',
  'Long press to change it':
    'Lange drücken zum Ändern',
  'Take off {amount}':
    '{amount} abziehen',
  'Water goal and reminders':
    'Wasserziel und Erinnerungen',
  'Remind me to drink through the day':
    'Erinnere mich über den Tag ans Trinken',
  'Next reminder at {time}':
    'Nächste Erinnerung um {time}',
  'Next reminder tomorrow at {time}':
    'Nächste Erinnerung morgen um {time}',
  'Daily goal':
    'Tagesziel',
  'Your amount':
    'Deine Menge',
  'Reminders':
    'Erinnerungen',
  'On':
    'An',
  'Turn on':
    'Einschalten',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '{n} am Tag, von {from} bis {to}, je etwa {amount}. Tippe bei einer auf „Hinzufügen“, um sie zu zählen.',
  'First':
    'Erste',
  'Last':
    'Letzte',
  'How many':
    'Wie viele',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    'Die Tagesmengen sind, was dein Alter und Geschlecht brauchen (die US-Referenzwerte für die Nährstoffzufuhr), und deine eigenen aus dem Makro-Rechner. Allgemeine Informationen, kein ärztlicher Rat.',
  '{amount} water':
    '{amount} Wasser',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'Alles, was du hast, vom kompletten Studio bis zu gar nichts, und wie du die Woche aufteilst.',
  'Water reminders':
    'Wasser-Erinnerungen',
  'Time for some water':
    'Zeit für etwas Wasser',
  'About {amount} now keeps you on track for {goal} today.':
    'Etwa {amount} jetzt hält dich auf Kurs für {goal} heute.',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    'Woraus Kohlenhydrate bestehen: Stärke und Zucker für Energie, und Ballaststoffe, von denen dein Darm lebt.',
  'Fats':
    'Fette',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    'Die Fettarten im Essen. Dein Körper kann ALA und Linolsäure nicht herstellen und EPA und DHA nur wenig, also kommen sie aus dem Essen; gesättigte und Transfette hältst du am besten niedrig.',
  'Water, caffeine & more':
    'Wasser, Koffein & mehr',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    'Wasser, und was Getränke und Pflanzen neben Nährstoffen mitbringen: Koffein, und Oxalat und Phytat, die Mineralstoffe binden.',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'Die meisten Menschen bekommen mehr als genug davon, und manche blockieren andere Nährstoffe oder schaden in großen Mengen. Die Listen zeigen die größten Quellen.',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    'Etwa 2,7 L am Tag für Frauen und 3,7 L für Männer, aus Getränken und Essen zusammen',
  'Starch':
    'Stärke',
  'Long chains of glucose':
    'Lange Glukoseketten',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    'Keine feste Menge: Sie ist der Großteil der Kohlenhydrate in Getreide, Kartoffeln und Bohnen',
  'Soluble fiber':
    'Lösliche Ballaststoffe',
  'The kind that forms a gel':
    'Die Art, die ein Gel bildet',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    'Keine feste Menge. Etwa 5–10 g am Tag helfen, das LDL-Cholesterin zu senken',
  'Insoluble fiber':
    'Unlösliche Ballaststoffe',
  'The kind that adds bulk':
    'Die Art, die Volumen gibt',
  'No set amount: most fiber is this kind':
    'Keine feste Menge: Die meisten Ballaststoffe sind von dieser Art',
  'Retinol (Preformed vitamin A)':
    'Retinol (vorgeformtes Vitamin A)',
  'The ready-made vitamin A in animal foods':
    'Das fertige Vitamin A in tierischen Lebensmitteln',
  'Stay under 3,000 µg a day (the adult upper limit)':
    'Unter 3.000 µg am Tag bleiben (die Höchstmenge für Erwachsene)',
  'Vitamin B7 (Biotin)':
    'Vitamin B7 (Biotin)',
  'Iodine':
    'Jod',
  'Fluoride':
    'Fluorid',
  'About 3 mg a day for women and 4 mg for men':
    'Etwa 3 mg am Tag für Frauen und 4 mg für Männer',
  'Chromium':
    'Chrom',
  'Lycopene':
    'Lycopin',
  'The red in tomatoes':
    'Das Rot in Tomaten',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    'Keine feste Menge. Studien verbinden etwa 10 mg am Tag oder mehr mit Vorteilen für die Gesundheit',
  'Caffeine':
    'Koffein',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    'Bis zu 400 mg am Tag sind für die meisten gesunden Erwachsenen sicher (FDA); 200 mg in der Schwangerschaft',
  'Oxalate':
    'Oxalat',
  'Oxalic acid':
    'Oxalsäure',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    'Unter etwa 200 mg am Tag bleiben, und 100 mg, wenn du Nierensteine hattest (ein Richtwert, keine offizielle Grenze)',
  'Phytate':
    'Phytat',
  'Phytic acid':
    'Phytinsäure',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    'Unter etwa 1.500 mg am Tag bleiben, wenn du Eisen und Zink vor allem aus Pflanzen bekommst (ein Richtwert, keine offizielle Grenze)',
  'Made from methionine':
    'Aus Methionin gebildet',
  'Made from phenylalanine':
    'Aus Phenylalanin gebildet',
  'Barbell & plates':
    'Langhantel & Scheiben',
  'Weight machines':
    'Kraftmaschinen',
  'Best for my days':
    'Am besten für meine Tage',
  'Full body':
    'Ganzkörper',
  'Every muscle each session':
    'Jeder Muskel in jeder Einheit',
  'Upper / lower':
    'Ober- / Unterkörper',
  'Upper body one day, legs the next':
    'Oberkörper an einem Tag, Beine am nächsten',
  'Push / pull / legs':
    'Push / Pull / Beine',
  'Pushing muscles, pulling muscles, then legs':
    'Drückende Muskeln, ziehende Muskeln, dann Beine',
  'Arnold split':
    'Arnold-Split',
  'Chest & back, shoulders & arms, legs':
    'Brust & Rücken, Schultern & Arme, Beine',
  'Body-part split':
    'Muskelgruppen-Split',
  'Chest, back, shoulders, arms and legs, a day each':
    'Brust, Rücken, Schultern, Arme und Beine, je ein Tag',
  'Chest, front shoulders, triceps':
    'Brust, vordere Schultern, Trizeps',
  'Lats, middle back, rear shoulders':
    'Latissimus, mittlerer Rücken, hintere Schultern',
  'Front, side and rear shoulders, traps':
    'Vordere, seitliche und hintere Schultern, Trapez',
  'Biceps, triceps, forearms':
    'Bizeps, Trizeps, Unterarme',
  'Chest & back':
    'Brust & Rücken',
  'Chest, back':
    'Brust, Rücken',
  'Shoulders & arms':
    'Schultern & Arme',
  'Shoulders, biceps, triceps':
    'Schultern, Bizeps, Trizeps',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'Vitamine, Mineralstoffe und mehr',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'Jeder Nährstoff, den dir das Essen des Tages gebracht hat, gemessen an deinem Bedarf, in Reitern: Kohlenhydrate, Vitamine, Mineralstoffe, Fette, Aminosäuren, Wasser und was du niedrig halten solltest. Eine rote Markierung ist das Höchste, was am Tag sicher ist. Tippe auf einen Nährstoff, um die Lebensmittel zu sehen, die am meisten davon haben.',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'Die Teile deines Körpers, denen das Essen des Tages am meisten geholfen hat, und die Nährstoffe, die es bewirkt haben.',
  'Then, what it did for you':
    'Dann, was es dir gebracht hat',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    'Sobald du Essen einträgst, erscheinen unter den Mahlzeiten zwei Felder: jedes Vitamin und jeder Mineralstoff, den es dir gebracht hat, gemessen an deinem Bedarf, und die Teile deines Körpers, die es versorgt hat.',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'Wechsle hier, oder wische zur Seite, zwischen dem, was du gegessen hast, und allen Nährstoffen und Lebensmitteln der App, geordnet danach, wie viel sie liefern.',
  'Today, or a day before':
    'Heute, oder ein Tag davor',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    'Geh mit den Pfeilen zurück, um einen verpassten Tag einzutragen; alles darunter gehört zum angezeigten Tag.',
  'The day’s tally':
    'Die Bilanz des Tages',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'Kalorien, Eiweiß, Kohlenhydrate, Ballaststoffe und Fett, die du bisher gegessen hast. Leg deinen Tagesbedarf fest, dann zeigt ein Balken bei jedem, wie weit du bist.',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    'Gib Geschlecht, Alter, Größe, Gewicht, wie aktiv du bist und dein Ziel an, dann tippe auf Fertig. Es berechnet deine Kalorien, dein Eiweiß, deine Kohlenhydrate und dein Fett.',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'Tippe auf eine Glasgröße, um zu zählen, was du trinkst. Drück lange auf deine eigene Menge, um sie zu ändern, und tippe auf das Zahnrad für ein Tagesziel und Trink-Erinnerungen.',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    'Tippe neben dem Namen einer Mahlzeit auf Essen hinzufügen, such dann ein beliebiges Lebensmittel oder ein eigenes und wähle die Menge in Portionen, Gramm oder Unzen. Tippe auf ein eingetragenes Lebensmittel, um zu sehen, was es dir gebracht hat; ab zwei trägt Als Mahlzeit speichern sie mit einem Tippen wieder ein.',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    'Sieh deine Tage als Kalender, einen Monat nach dem anderen, oder als Liste der Tage, die du eingetragen hast. Tippe hier oder wische zur Seite.',
  'Your month':
    'Dein Monat',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'Ein Trainingstag ist rot hinterlegt und zeigt seine erste Übung; eine grüne Linie unter einem Tag heißt, dass Essen eingetragen wurde; heute ist umkreist. Tippe auf einen Tag, um seine Seite darunter zu öffnen. Die Pfeile führen zu anderen Monaten.',
  'Your body weight':
    'Dein Körpergewicht',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'Trag hier dein Körpergewicht des Tages ein, in kg oder lb, wie in der App eingestellt. Lass es leer an Tagen, an denen du dich nicht wiegst.',
  'The day’s training':
    'Das Training des Tages',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    'Tippe auf Training, um das Workout des Tages zu öffnen. Die Einheit, die dein Plan für diesen Tag hat, ist schon ausgefüllt: Ändere Gewicht oder Wiederholungen, dann hake jeden Satz ab, wenn du ihn machst, oder tippe auf Alle Sätze erledigt. Die Zahlen vom letzten Mal stehen bei jeder Übung, damit du sie schlagen kannst.',
  'The day’s food':
    'Das Essen des Tages',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'Seine Zeile zeigt Kalorien, Eiweiß und Wasser des Tages. Öffne es, um zu sehen, was du gegessen und was es versorgt hat, oder um diesem Tag Essen hinzuzufügen.',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'Wechsle hier, oder wische zur Seite, zwischen deiner Trainingswoche und allen Übungen der App, nach Körperbereich oder Name.',
  'Five questions':
    'Fünf Fragen',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    'Dein Ziel und deine Erfahrung, deine Tage und deine Zeit, deine Ausrüstung, die Muskeln, auf die du dich konzentrieren willst, und Bereiche, die du schonen willst. Daraus wählt die App die Aufteilung, die Übungen, die Sätze und die Wiederholungen.',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'Tippe hier, um sie zu beantworten. Eine Trainingswoche ist sofort fertig, und alles daran lässt sich später ändern.',
  'Or build your own':
    'Oder bau deinen eigenen',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    'Willst du jede Übung lieber selbst wählen? Fang mit einer leeren Einheit an und füg Übungen aus der Bibliothek hinzu, mit deinen eigenen Sätzen, Wiederholungen und Gewichten.',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'Jeder Trainingstag zeigt die Nummer seiner Einheit, und heute ist umkreist. Tippe auf einen Tag, um seine Einheit darunter zu sehen, oder auf einen Ruhetag, um eine hinzuzufügen.',
  'The day’s session':
    'Die Einheit des Tages',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    'Ihre Übungen der Reihe nach, jede mit Sätzen, Wiederholungen und Startgewicht. Tippe auf eine Übung, um zu sehen, wie sie geht, mit Bildern; tippe auf Bearbeiten, um Übungen zu ändern, hinzuzufügen, zu entfernen oder umzusortieren.',
  'Log it':
    'Eintragen',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'Wenn du trainierst, tippe hier. Die Einheit öffnet sich in deinem Tagebuch mit den Gewichten schon eingetragen: Hake jeden Satz ab, wenn du ihn machst.',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'Jede Einheit im Plan, mit Tag oder ohne. Öffne eine, um sie umzubenennen, auf einen anderen Tag zu legen oder ihre Übungen zu ändern; Neue Einheit fügt eine weitere hinzu.',
  'Turn these on for a notification on your training days, at the time you pick.':
    'Schalte sie ein, um an deinen Trainingstagen zur gewählten Uhrzeit eine Benachrichtigung zu bekommen.',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    'Er zählt deine Sätze pro Woche für jeden Muskel und prüft, ob jeder zweimal trainiert wird, 48 Stunden Erholung bekommt und Drücken und Ziehen im Gleichgewicht sind. Er listet alles auf, was sich zu ändern lohnt.',
  'Start again':
    'Neu anfangen',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    'Hat sich dein Ziel oder deine Ausrüstung geändert? Beantworte die Fragen noch einmal für einen neuen Plan.',
  // --- The tour of the plan questions
  'How you train':
    'Wie du trainierst',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'Krafttraining, Calisthenics, Powerlifting, Kondition oder Mobilität: Die Übungen und Wiederholungen des Plans richten sich nach der Trainingsart, die du wählst.',
  'Goal and experience':
    'Ziel und Erfahrung',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'Die zwei Antworten, ohne die der Plan nicht auskommt. Alles andere ist für dich ausgefüllt und lässt sich ändern.',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    'Wie viele Tage pro Woche du trainieren kannst und wie lange. Die Zahl der Einheiten und ihre Übungen passen sich deiner Wahl an.',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    'Tippe auf Ganzes Studio oder Ohne Geräte für einen schnellen Start, oder wähle alles einzeln aus, was du hast.',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    'Deine Antworten werden laufend gespeichert. Sobald du ein Ziel und deine Erfahrung gewählt hast, tippe hier, und deine Woche ist fertig.',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    'Selbst festlegen',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'Ändere die Kalorien oder wie sie sich auf Eiweiß, Kohlenhydrate und Fett verteilen. Lass ein Feld leer, um den Wert des Rechners zu nehmen.',
  'Between {min} and {max} kcal.':
    'Zwischen {min} und {max} kcal.',
  'Share of your calories':
    'Anteil an deinen Kalorien',
  'These add up to {total}%. Make them add up to 100% to use them.':
    'Das ergibt zusammen {total} %. Für 100 % werden sie übernommen.',
  'These add up to 100%.':
    'Das ergibt zusammen 100 %.',
  'Use the calculator’s numbers':
    'Werte des Rechners nehmen',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'Gib für jeden Nährstoff deine eigene Menge ein. Der Ernährungstracker und die Lebensmittelseiten messen daran. Lass ein Feld leer, um den für dich berechneten Bedarf zu nehmen.',
  'Use the worked-out needs for all':
    'Überall den berechneten Bedarf nehmen',
  'Your own':
    'Eigener Wert',
  'At most {amount}':
    'Höchstens {amount}',
  'Or set your own calories below.':
    'Oder lege unten deine eigenen Kalorien fest.',
  'Your own calories. The calculator worked out {kcal}.':
    'Deine eigenen Kalorien. Der Rechner kam auf {kcal}.',
  'Your own calories.':
    'Deine eigenen Kalorien.',
  "1 day trained": "1 Trainingstag",
  "1 set by you": "1 selbst festgelegt",
  "About {kcal} kcal burned": "Etwa {kcal} kcal verbrannt",
  "Add cardio": "Cardio hinzufügen",
  "Add": "Hinzufügen",
  "Basketball": "Basketball",
  "Between {min} and {max} minutes.": "Zwischen {min} und {max} Minuten.",
  "Boxing": "Boxen",
  "Calories burned": "Verbrannte Kalorien",
  "Calories eaten": "Gegessene Kalorien",
  "Change or remove it": "Ändern oder entfernen",
  "Charts": "Diagramme",
  "Circuit or HIIT": "Zirkeltraining oder HIIT",
  "Cycling": "Radfahren",
  "Dance workout": "Tanz-Workout",
  "Days logged": "Eingetragene Tage",
  "Days trained": "Trainingstage",
  "Easy": "Leicht",
  "Elliptical": "Crosstrainer",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "Alles, was du der App gesagt hast, an einem Ort. Es bleibt auf diesem Handy, ohne Konto.",
  "Exercise bike": "Heimtrainer",
  "Fill in your details above": "Trag oben deine Angaben ein",
  "Football (soccer)": "Fußball",
  "Goal": "Ziel",
  "Hard": "Anstrengend",
  "Hiking": "Wandern",
  "How hard": "Wie anstrengend",
  "How long": "Wie lange",
  "Jump rope": "Seilspringen",
  "Last weighed": "Zuletzt gewogen",
  "Minutes": "Minuten",
  "Next week": "Nächste Woche",
  "No food logged in this time.": "In diesem Zeitraum kein Essen eingetragen.",
  "No training logged in this time.": "In diesem Zeitraum kein Training eingetragen.",
  "No weight logged in this time.": "In diesem Zeitraum kein Gewicht eingetragen.",
  "Not made yet": "Noch nicht erstellt",
  "Not yet": "Noch nicht",
  "Off": "Aus",
  "Previous week": "Vorige Woche",
  "Rowing machine": "Rudergerät",
  "Running": "Laufen",
  "Same as average": "Wie der Durchschnitt",
  "Saved meals": "Gespeicherte Mahlzeiten",
  "Ski machine": "Ski-Ergometer",
  "Stair climber": "Stepper",
  "Swimming": "Schwimmen",
  "Tap a day to see its numbers.": "Tippe auf einen Tag, um seine Zahlen zu sehen.",
  "Tennis": "Tennis",
  "This week: {n} of {goal} active minutes": "Diese Woche: {n} von {goal} aktiven Minuten",
  "Training days": "Trainingstage",
  "Training style": "Trainingsart",
  "Use the calculator’s goal, {amount}": "Ziel des Rechners verwenden, {amount}",
  "Very hard": "Sehr anstrengend",
  "Walking": "Gehen",
  "Week of {date}": "Woche ab {date}",
  "Week": "Woche",
  "What did you do?": "Was hast du gemacht?",
  "Worked out for you": "Für dich berechnet",
  "Your journal": "Dein Tagebuch",
  "Your own foods": "Deine eigenen Lebensmittel",
  "Your profile": "Dein Profil",
  "above": "über dem",
  "avg {amount}": "Ø {amount}",
  "below": "unter dem",
  "min": "Min.",
  "target {kcal}": "Ziel {kcal}",
  "{change} since {date}": "{change} seit {date}",
  "{from}–{to} skips a minute": "{from}–{to} Sprünge pro Minute",
  "{h} h {m} min": "{h} Std. {m} Min.",
  "{h} h": "{h} Std.",
  "{kcal} burned": "{kcal} verbrannt",
  "{kcal} eaten": "{kcal} gegessen",
  "{n} a day, {from} to {to}": "{n} am Tag, {from} bis {to}",
  "{n} a week": "{n} pro Woche",
  "{n} days trained": "{n} Trainingstage",
  "{n} min": "{n} Min.",
  "{n} set by you": "{n} selbst festgelegt",
  "{percent}% {direction} average": "{percent} % {direction} Durchschnitt",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'kcal zu viel',
  'kcal left':
    'kcal übrig',
  '{eaten} eaten of {target} kcal':
    '{eaten} von {target} kcal gegessen',
  'kcal eaten':
    'kcal gegessen',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    'Füll den Bedarfsrechner aus, um zu sehen, was dein Körper verbrennt und wie viel du essen solltest.',
  'Work out your calories':
    'Kalorien berechnen',
  'What your body burns':
    'Was dein Körper verbrennt',
  'About {kcal} kcal today, in three parts.':
    'Heute etwa {kcal} kcal, in drei Teilen.',
  'Resting burn':
    'Ruheumsatz',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    'Dein Stoffwechsel: Atmung, Herzschlag, Gehirn und Körperwärme. Was du verbrennen würdest, wenn du den ganzen Tag still liegst.',
  'Daily activity':
    'Alltagsaktivität',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    'Bewegung, Arbeit und der Sport, den dein Aktivitätslevel mitzählt: {level}.',
  'Exercise logged today':
    'Heute eingetragener Sport',
  'Workout {kcal} kcal':
    'Workout {kcal} kcal',
  'Cardio {kcal} kcal':
    'Cardio {kcal} kcal',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'Noch nichts eingetragen. Trag unter Training ein Workout oder Cardio ein, dann erscheint es hier.',
  'How your calories are set':
    'So werden deine Kalorien festgelegt',
  'Keeps your weight steady':
    'Hält dein Gewicht',
  'Resting burn plus daily activity':
    'Ruheumsatz plus Alltagsaktivität',
  'Your own calories':
    'Deine eigenen Kalorien',
  'Lose {pace} a week':
    '{pace} pro Woche abnehmen',
  'Gain {pace} a week':
    '{pace} pro Woche zunehmen',
  'Eating less than you burn':
    'Weniger essen, als du verbrennst',
  'Eating more than you burn':
    'Mehr essen, als du verbrennst',
  'Added, since your activity level counts no exercise':
    'Dazugerechnet, da dein Aktivitätslevel keinen Sport zählt',
  'To eat today':
    'Heute zu essen',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    'Du bist auf „meist sitzend“ eingestellt, daher wird der Sport, den du einträgst, zu den Kalorien des Tages addiert: Du kannst so viel mehr essen und bleibst im Plan.',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    'Dein Aktivitätslevel zählt den Sport, den du üblicherweise machst, schon mit, daher wird Eingetragenes nicht obendrauf gerechnet. Trainierst du mehr, als es angibt, wähl im Rechner ein höheres Level.',
  'Eaten so far':
    'Bisher gegessen',
  'Eaten':
    'Gegessen',
  'Over':
    'Zu viel',
  'Left':
    'Übrig',
  'Change your details':
    'Deine Daten ändern',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'Schätzungen nach der Mifflin–St-Jeor-Formel und dem Compendium of Physical Activities. Allgemeine Information, keine ärztliche Beratung.',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    'Der tägliche Ballaststoffbedarf für dein Alter und Geschlecht. Füll den Bedarfsrechner aus, um ihn nach deinen Kalorien festzulegen.',
  'Fill in the needs calculator to get your own target.':
    'Füll den Bedarfsrechner aus, um dein eigenes Ziel zu bekommen.',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '14 g je 1.000 kcal, die du isst, wie die US-Ernährungsrichtlinien empfehlen.',
  '{share}% of your calories, as you set it.':
    '{share} % deiner Kalorien, so wie du es festgelegt hast.',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '{perKg} g pro kg Körpergewicht ({weight}), {share} % deiner Kalorien. Mehr beim Fettabbau oder Muskelaufbau, um Muskeln zu erhalten und aufzubauen.',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    '{share} % deiner Kalorien. Fett transportiert die Vitamine A, D, E und K und wird für Hormone gebraucht.',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'Der Rest deiner Kalorien nach Eiweiß und Fett: {share} %. Dein Hauptbrennstoff für Gehirn und Training.',
  'of {target} g':
    'von {target} g',
  'Target reached':
    'Ziel erreicht',
  '{amount} g to go, {percent} of the way':
    'Noch {amount} g, {percent} geschafft',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    'Das sind {kcal} kcal, {percent} der Kalorien, die du gegessen hast.',
  'How your target is set':
    'So wird dein Ziel festgelegt',
  'Work out your needs':
    'Bedarf berechnen',
  'Where it came from':
    'Woher es kam',
  'Nothing logged yet.':
    'Noch nichts eingetragen.',
  'See the foods richest in it':
    'Lebensmittel mit dem meisten davon',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'Kalorien, Eiweiß, Kohlenhydrate, Ballaststoffe und Fett, die du bisher gegessen hast, jeweils verglichen mit deinem Bedarf für dein Ziel. Tippe auf eins, um zu sehen, wie es sich zusammensetzt.',
  'Shows where your calories go':
    'Zeigt, wohin deine Kalorien gehen',
  'Shows where it came from':
    'Zeigt, woher es kam',
  'Your body makes these itself, so you don’t strictly need them from food.':
    'Dein Körper bildet sie selbst, daher brauchst du sie nicht unbedingt aus der Nahrung.',
  'How fast to lose':
    'Wie schnell abnehmen',
  'How fast to gain':
    'Wie schnell zunehmen',
  'About {kcal} kcal a day less than your body uses.':
    'Etwa {kcal} kcal am Tag weniger, als dein Körper verbraucht.',
  'About {kcal} kcal a day more than your body uses.':
    'Etwa {kcal} kcal am Tag mehr, als dein Körper verbraucht.',
  '{amount} a week':
    '{amount} pro Woche',
  'Target weight':
    'Zielgewicht',
  'That’s not under your weight now. To gain, pick Build muscle.':
    'Das liegt nicht unter deinem jetzigen Gewicht. Zum Zunehmen wähl Muskeln aufbauen.',
  'That’s not over your weight now. To lose, pick Lose fat.':
    'Das liegt nicht über deinem jetzigen Gewicht. Zum Abnehmen wähl Fett verlieren.',
  'Optional':
    'Optional',
  '{target} in about {weeks} weeks, around {date}.':
    '{target} in etwa {weeks} Wochen, um den {date}.',
  'That target is under the healthy weight range for your height.':
    'Dieses Zielgewicht liegt unter dem gesunden Bereich für deine Größe.',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'Kalorien: die Energie, die dein Körper in Ruhe verbraucht (die Mifflin–St-Jeor-Formel), mal deinem Aktivitätslevel. Ein Kilo Körperfett enthält etwa 7.700 kcal (ein Pfund etwa 3.500), daher braucht 0,5 kg pro Woche abzunehmen etwa 550 kcal am Tag weniger, und Zunehmen braucht mehr.',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    'Bei {kcal} kcal gehalten, dem Minimum, das ohne Arzt empfohlen wird, also etwa {pace} pro Woche statt {wanted}.',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '{difference} kcal unter den {maintenance}, die dein Gewicht halten: etwa {pace} pro Woche.',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '{difference} kcal über den {maintenance}, die dein Gewicht halten: etwa {pace} pro Woche. Kombinier es mit Krafttraining.',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    'Das ist mehr als 1 % deines Gewichts pro Woche. Schneller abnehmen kostet oft Muskeln und ist schwerer durchzuhalten.',
  'Time to update':
    'Zeit für ein Update',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'Diese Version der App ist veraltet. Aktualisiere sie über Google Play, um weiterzumachen: Dein Tagebuch, dein Plan und deine Einstellungen bleiben, wie sie sind.',
  'Update now':
    'Jetzt aktualisieren',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    'Die 9 Eiweißbausteine, die dein Körper nicht bilden kann, dann die anderen, die er selbst bildet. Genug Eiweiß aus abwechslungsreichen Lebensmitteln deckt sie ab.',
  '1 serving': '1 Portion',
  '{n} servings': '{n} Portionen',
  'Day {n}': 'Tag {n}',
  'Share this day': 'Diesen Tag teilen',
  '1 session every {d} days': '1 Einheit alle {d} Tage',
  '{n} sessions every {d} days': '{n} Einheiten alle {d} Tage',
  'Share {session}': '{session} teilen',
  'Repeats': 'Wiederholt sich',
  'Every week': 'Jede Woche',
  'Every few days': 'Alle paar Tage',
  'Fewer days': 'Weniger Tage',
  'Every {d} days': 'Alle {d} Tage',
  'More days': 'Mehr Tage',
  'rest {n} s': 'Pause {n} s',
  'No exercises yet.': 'Noch keine Übungen.',
  '1 set': '1 Satz',
  '{n} sets': '{n} Sätze',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{n} Ruhetage alle {d} Tage geben deinen Muskeln Zeit zum Aufbau.',
  'Add a session on day {n}': 'Einheit an Tag {n} hinzufügen',
};

/** Counted nouns, as in "12 exercises": the form for each plural category, with {n} for the number. */
export const NOUNS = {
  exercise: { one: '{n} Übung', other: '{n} Übungen' },
  muscle: { one: '{n} Muskel', other: '{n} Muskeln' },
  'muscle group': { one: '{n} Muskelgruppe', other: '{n} Muskelgruppen' },
  'body area': { one: '{n} Körperbereich', other: '{n} Körperbereiche' },
  nutrient: { one: '{n} Nährstoff', other: '{n} Nährstoffe' },
  food: { one: '{n} Lebensmittel', other: '{n} Lebensmittel' },
  video: { one: '{n} Video', other: '{n} Videos' },
  card: { one: '{n} Karte', other: '{n} Karten' },
};

/** Everyday German words for the muscle groups, by group id, so searching in German finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: 'Brust Brustmuskel Pecs',
  shoulders: 'Schulter Schultern Delta Deltamuskel',
  biceps: 'Bizeps Oberarm Arm',
  triceps: 'Trizeps Oberarm Arm',
  forearms: 'Unterarm Unterarme Griffkraft Hand',
  abdominals: 'Bauch Bauchmuskeln Sixpack Rumpf Core',
  neck: 'Nacken Hals',
  traps: 'Trapez Trapezmuskel Nacken',
  middle_back: 'Mittlerer Rücken Rücken Rhomboiden',
  lats: 'Latissimus Lat Rücken Breiter Rückenmuskel',
  lower_back: 'Unterer Rücken Rücken Kreuz Rückenstrecker',
  glutes: 'Po Gesäß Hintern Gesäßmuskel',
  abductors: 'Abduktoren Hüfte außen Oberschenkel außen',
  adductors: 'Adduktoren Oberschenkel innen Innenschenkel',
  quadriceps: 'Quadrizeps Oberschenkel vorne Beine',
  hamstrings: 'Beinbeuger Oberschenkel hinten Beine',
  calves: 'Waden Wade Unterschenkel',
};
