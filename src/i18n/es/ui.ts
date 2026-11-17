// Spanish for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- es` lists any text missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': '¿Echas algo en falta? Dínoslo.',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': 'Un alimento o ejercicio que te gustaría ver, una idea o algo que parezca mal. Leemos todos los mensajes.',
  'With your purchase code:': 'Con tu código de compra:',
  'With your purchase codes:': 'Con tus códigos de compra:',
  'You can send it later from your profile.': 'Puedes enviarlo más tarde desde tu perfil.',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': 'Encuentra cualquier ejercicio por su nombre, o abre los filtros para elegir un músculo y tu equipo.',
  'Last time': 'La última vez',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'Toca aquí para rellenar tus datos: sexo, edad, altura y peso. El cuerpo 3D, la calculadora y las calorías que quemas los usan todos.',
  'Fill in your details': 'Rellena tus datos',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': 'Tu sexo, edad, altura y peso. El cuerpo 3D muestra entonces tu sexo, y la calculadora, las calorías que quemas y los gráficos usan tus números. Puedes cambiarlos aquí o en la calculadora cuando quieras.',
  'Your notifications': 'Tus notificaciones',
  'Which reminders are on. Tap one to turn it on or off.': 'Qué recordatorios están activados. Toca uno para activarlo o desactivarlo.',
  'Help and contact': 'Ayuda y contacto',
  'See the tutorial again, save your journal to a file, or write to us.': 'Vuelve a ver el tutorial, guarda tu diario en un archivo o escríbenos.',
  'Filters ({n})': 'Filtros ({n})',
  'Muscle': 'Músculo',
  'mi': 'mi',
  'km': 'km',
  '{m} min {s} s': '{m} min {s} s',
  'Speed': 'Velocidad',
  'Speed in {unit}': 'Velocidad en {unit}',
  'Between {min} and {max} {unit}.': 'Entre {min} y {max} {unit}.',
  's': 's',
  '{distance} in {time}: about {kcal} kcal burned': '{distance} en {time}: unas {kcal} kcal quemadas',
  'Distance': 'Distancia',
  'Notifications': 'Notificaciones',
  'On this phone': 'En este teléfono',
  'Turned off in the phone’s settings': 'Desactivadas en los ajustes del teléfono',
  'Allowed': 'Permitidas',
  'Not allowed': 'No permitidas',
  'About': 'Acerca de',
  'Your journal file': 'Tu archivo del diario',
  'Save it to a file, or read one back': 'Guárdalo en un archivo o lee uno',
  'Goal weight': 'Peso objetivo',
  'Goal {weight}': 'Objetivo {weight}',
  '{drunk} from drinks · {food} from food':
    '{drunk} de bebidas · {food} de la comida',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    'Fijado por la calculadora de necesidades: toda el agua que necesitas al día, de bebidas y comida juntas. Cámbialo aquí para fijar tu propio objetivo.',
  'See what’s in {food}':
    'Ver qué tiene {food}',
  'See its vitamins, minerals and more':
    'Ver sus vitaminas, minerales y más',
  'Pull-up bar, bench & other':
    'Barra de dominadas, banco y otros',
  'Chloride':
    'Cloruro',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    'Cuerpo completo en 2 días; con más, empuje, tirón y piernas, con un solo día de piernas por semana',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'El USDA no lo mide, así que la cantidad de cada alimento se calcula a partir de su sodio: casi todo el cloruro de la comida viene con el sodio, como sal. Los alimentos con cloruro propio, como el tomate, el apio y las aceitunas, pueden tener un poco más.',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': 'Anatomía del cuerpo',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'Explora músculos, órganos y huesos en 3D. Elige músculos para ver sus ejercicios, u órganos para ver los nutrientes que necesitan.',
  Exercises: 'Ejercicios',
  'Themes & badges': 'Temas e insignias',
  '{n} of {total} themes unlocked': '{n} de {total} temas desbloqueados',
  // The main menu as plates, and the tabs along the bottom.
  Anatomy: 'Anatomía',
  Home: 'Inicio',
  'The tabs': 'Las pestañas',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'Estas pestañas te llevan a cada parte de la app desde cualquier lugar, e Inicio te trae de vuelta aquí.',
  Language: 'Idioma',
  'Names of exercises, muscles, bones and aches': 'Nombres de ejercicios, músculos, huesos y dolores',
  'Keep in English': 'Dejar en inglés',
  'Follow the language': 'Seguir el idioma',
  'Descriptions, exercise instructions and food names are translated either way.':
    'Las descripciones, las instrucciones de los ejercicios y los nombres de los alimentos se traducen en ambos casos.',
  Done: 'Listo',

  // --- Exercises ---------------------------------------------------------------------
  'Search {things}': 'Buscar en {things}',
  'Search exercises': 'Buscar ejercicios',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    'Busca un ejercicio arriba, o elige una zona para ver sus mejores ejercicios y luego afina por grupo muscular o por un solo músculo.',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    'Ningún ejercicio coincide con “{query}”. Prueba con una palabra más sencilla, como “curl” o “sentadilla”.',
  Muscles: 'Músculos',
  'Muscle group': 'Grupo muscular',
  'Muscle groups': 'Grupos musculares',
  All: 'Todos',
  'Muscles of the {group}': 'Músculos del grupo {group}',
  'Unknown training area.': 'Zona de entrenamiento desconocida.',
  Chest: 'Pecho',
  Back: 'Espalda',
  Shoulders: 'Hombros',
  Arms: 'Brazos',
  Abs: 'Abdomen',
  'Glutes & hips': 'Glúteos y caderas',
  Legs: 'Piernas',
  Neck: 'Cuello',
  Equipment: 'Equipo',
  Type: 'Tipo',
  Level: 'Nivel',
  'No equipment': 'Sin equipo',
  Dumbbells: 'Mancuernas',
  Kettlebells: 'Pesas rusas',
  Other: 'Otro',
  'Cable machine': 'Polea',
  'Resistance bands': 'Bandas elásticas',
  'Medicine ball': 'Balón medicinal',
  'Foam roller': 'Rodillo de espuma',
  Strength: 'Fuerza',
  Stretching: 'Estiramiento',
  Cardio: 'Cardio',
  Powerlifting: 'Powerlifting',
  Calisthenics: 'Calistenia',
  Flexibility: 'Flexibilidad',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    'La calistenia es entrenamiento de fuerza con tu propio peso corporal, en el suelo, en una barra de dominadas, en anillas o en paralelas. Más allá de las flexiones y las dominadas, avanza hacia habilidades como la parada de manos, el muscle up, el front lever y la planche: la pestaña Progresión de cada ejercicio muestra los pasos.',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    'Trabajo de flexibilidad: estiramientos, ejercicios de movilidad y fuerza al final de tu rango. Estira cuando estés en caliente, entra poco a poco y nunca hasta sentir dolor, y mantén los estiramientos 30–60 segundos, casi todos los días. La pestaña Progresión muestra los pasos hacia los splits y el puente.',
  'Olympic lifting': 'Halterofilia',
  Beginner: 'Principiante',
  Intermediate: 'Intermedio',
  Advanced: 'Avanzado',
  '{n} best for this muscle': '{n} mejores para este músculo',
  '{n} best for your picks': '{n} mejores para tu selección',
  'Reset filters': 'Quitar filtros',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Primero van los recomendados, los ejercicios más eficaces para lo que elegiste. Luego los que trabajan especialmente tus músculos, después el resto del grupo, y al final los estiramientos.',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Primero van los ejercicios que trabajan especialmente tus músculos, luego el resto del grupo, y al final los estiramientos.',
  'No exercises match these filters. Try removing one.': 'Ningún ejercicio coincide con estos filtros. Prueba a quitar uno.',
  'Top pick': 'Recomendado',

  // --- One exercise ------------------------------------------------------------------
  'This exercise could not be found.': 'No se encontró este ejercicio.',
  Movement: 'Movimiento',
  'Compound (several joints)': 'Compuesto (varias articulaciones)',
  'Isolation (one joint)': 'Aislamiento (una articulación)',
  'How to': 'Cómo hacerlo',
  Progress: 'Progresión',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    'Empieza con poco peso y cuida la técnica. Para si sientes un dolor agudo, y consulta a un médico o fisioterapeuta si tienes una lesión o un problema de salud.',
  'From wger.de · by {author}': 'De wger.de · por {author}',
  'Especially targets': 'Trabaja especialmente',
  'Main muscles': 'Músculos principales',
  'Also works': 'También trabaja',
  'How to do it': 'Cómo hacerlo',
  Variations: 'Variantes',
  'Explosive versions': 'Versiones explosivas',
  'Once the regular version is easy, these build power. Land softly.':
    'Cuando la versión normal te resulte fácil, estas desarrollan potencia. Aterriza con suavidad.',
  'Ways to make it harder': 'Formas de hacerlo más difícil',
  'Progression: {name}': 'Progresión: {name}',
  Easier: 'Más fácil',
  Harder: 'Más difícil',
  'Start position': 'Posición inicial',
  'End position': 'Posición final',
  'You are here': 'Estás aquí',

  // --- Foods and nutrients -----------------------------------------------------------
  'Search foods': 'Buscar alimentos',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    'Busca un alimento arriba, o elige un nutriente para ver los alimentos más ricos en él.',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    'Las cantidades diarias son los Valores Diarios de la FDA para adultos. Información general, no consejo médico.',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    'Ningún alimento coincide con “{query}”. Prueba con una palabra más sencilla, como “arroz” o “queso”.',
  Nutrients: 'Nutrientes',
  'Your needs: {kcal} kcal a day': 'Lo que necesitas: {kcal} kcal al día',
  'Adjust to your body’s needs': 'Ajustar a lo que necesita tu cuerpo',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g': 'Proteína {protein} g · Carbohidratos {carbs} g · Grasa {fat} g',
  'Work out how much protein, carbs and fat you need each day.':
    'Calcula cuánta proteína, carbohidratos y grasa necesitas cada día.',
  'For you {amount}': 'Para ti {amount}',
  'Limit {amount}': 'Límite {amount}',
  'Daily {amount}': 'Al día {amount}',
  'Keep low': 'Mantener bajo',
  'This food could not be found.': 'No se encontró este alimento.',
  'Per serving': 'Por porción',
  'Per 100 g': 'Por 100 g',
  'per 100 g': 'por 100 g',
  '{percent} of your {kcal} kcal a day': '{percent} de tus {kcal} kcal diarias',
  Macronutrients: 'Macronutrientes',
  Vitamins: 'Vitaminas',
  Minerals: 'Minerales',
  'Protein, carbs, fat and fiber: % of your own daily needs':
    'Proteína, carbohidratos, grasa y fibra: % de lo que tú necesitas al día',
  '% of the standard Daily Value': '% del Valor Diario estándar',
  Adjust: 'Ajustar',
  'Use your needs': 'Usar tus necesidades',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '% = parte de un día: de tus propias necesidades según la calculadora de necesidades para proteína, carbohidratos, grasa y fibra, y del Valor Diario para el resto.',
  '% = share of the Daily Value.': '% = parte del Valor Diario.',
  'Complete protein.': 'Proteína completa.',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'Su proteína tiene todos los aminoácidos esenciales en las cantidades que tu cuerpo necesita.',
  'Nearly complete protein.': 'Proteína casi completa.',
  'Lowest in {amino}:': 'Más baja en {amino}:',
  '{percent} of what you need per gram of protein.': '{percent} de lo que necesitas por gramo de proteína.',
  'Pair it with foods rich in {amino}.': 'Combínalo con alimentos ricos en {amino}.',
  'Unknown nutrient.': 'Nutriente desconocido.',
  'Your daily need: {amount}.': 'Lo que necesitas al día: {amount}.',
  'From the needs calculator; percentages below are of this amount.':
    'Según la calculadora de necesidades; los porcentajes de abajo son de esta cantidad.',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    'Límite diario: {amount}. Estos son los alimentos que más tienen; los porcentajes son del límite.',
  'Keep it as low as you can. These are the foods highest in it.':
    'Mantenlo lo más bajo que puedas. Estos son los alimentos que más tienen.',
  'Daily Value: {amount}. Percentages below are of this amount.':
    'Valor Diario: {amount}. Los porcentajes de abajo son de esta cantidad.',
  'There is no official Daily Value for this nutrient.': 'No hay un Valor Diario oficial para este nutriente.',
  Pescatarian: 'Pescetariano',
  Vegetarian: 'Vegetariano',
  Vegan: 'Vegano',
  'Contains meat': 'Contiene carne',
  '{foods}, highest first': '{foods}, de más a menos',
  '{foods}, richest first': '{foods}, los más ricos primero',
  Affordability: 'Asequibilidad',
  'Per 100 kcal':
    'Por 100 kcal',
  'per 100 kcal':
    'por 100 kcal',
  'Less salt, sugar & fat':
    'Menos sal, azúcar y grasa',
  'Only foods not high in salt, sugar or saturated fat':
    'Solo alimentos que no son altos en sal, azúcar ni grasas saturadas',
  'Complete protein':
    'Proteína completa',
  'Only foods whose protein is complete':
    'Solo alimentos con proteína completa',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '«Menos sal, azúcar y grasa» deja fuera los alimentos que las etiquetas del Reino Unido marcan como altos en alguno de ellos: más de 1,5 g de sal, 22,5 g de azúcares o 5 g de grasas saturadas por 100 g (la mitad en bebidas).',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '«Por 100 kcal» muestra qué alimentos aportan más por sus calorías; los que casi no tienen, como el café solo, quedan fuera.',
  'Source: USDA FoodData Central. General information, not medical advice.':
    'Fuente: USDA FoodData Central. Información general, no consejo médico.',
  'What it does': 'Qué hace',
  Tips: 'Consejos',
  'Good to know': 'Bueno saberlo',
  'Show less': 'Ver menos',
  'Show more': 'Ver más',
  'of limit': 'del límite',
  'of your need': 'de lo que necesitas',
  DV: 'VD',
  Vegetables: 'Verduras',
  Fruits: 'Frutas',
  'Beans & legumes': 'Frijoles y legumbres',
  'Nuts & seeds': 'Frutos secos y semillas',
  Grains: 'Cereales',
  'Dairy & eggs': 'Lácteos y huevos',
  Meat: 'Carne',
  Poultry: 'Aves',
  'Fish & seafood': 'Pescados y mariscos',
  'Herbs & spices': 'Hierbas y especias',
  'Fats & oils': 'Grasas y aceites',
  'Snacks & sweets': 'Snacks y dulces',
  'Meals & fast food': 'Platos y comida rápida',
  Drinks: 'Bebidas',
  'Sauces & condiments': 'Salsas y condimentos',
  Cheap: 'Barato',
  Moderate: 'Moderado',
  Pricey: 'Caro',
  Popular: 'Populares',
  'Popular for': 'Popular por',
  'Popular for: {nutrients}': 'Popular por: {nutrients}',
  'Only foods that usually cost little': 'Solo alimentos que suelen costar poco',
  'Only the foods people most often eat for this nutrient':
    'Solo los alimentos que la gente come más a menudo para obtener este nutriente',
  'No foods match these filters. Try turning one off or picking another diet.':
    'Ningún alimento coincide con estos filtros. Prueba a quitar uno o a elegir otra dieta.',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    'Los alimentos económicos suelen costar poco por porción comparados con otros alimentos; los precios varían según el país y la temporada. Los alimentos populares son los que la gente come más a menudo para obtener este nutriente.',
  'Avoid in the same meal': 'Evitar en la misma comida',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'No hace falta que los dejes. Solo tómalos en otro momento cuando este nutriente te importe.',

  // --- Nutrient sections and names ---------------------------------------------------
  'The nutrients you need in grams: your energy and building blocks.':
    'Los nutrientes que necesitas en gramos: tu energía y tus materiales de construcción.',
  'Needed in small amounts. Your body can’t make most of them.':
    'Se necesitan en cantidades pequeñas. Tu cuerpo no puede fabricar la mayoría.',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    'Forman huesos y sangre, y mantienen en equilibrio los nervios, los músculos y los líquidos.',
  'Essential amino acids': 'Aminoácidos esenciales',
  Protein: 'Proteína',
  Carbohydrates: 'Carbohidratos',
  Fiber: 'Fibra',
  Sugars: 'Azúcares',
  'Added: under 50 g': 'Añadidos: menos de 50 g',
  Fat: 'Grasa',
  'Total fat': 'Grasa total',
  'Vitamin A (All forms)': 'Vitamina A (todas las formas)',
  'Vitamin B1 (Thiamin)': 'Vitamina B1 (Tiamina)',
  'Vitamin B2 (Riboflavin)': 'Vitamina B2 (Riboflavina)',
  'Vitamin B3 (Niacin)': 'Vitamina B3 (Niacina)',
  'Vitamin B5 (Pantothenic acid)': 'Vitamina B5 (Ácido pantoténico)',
  'Vitamin B6 (Pyridoxine)': 'Vitamina B6 (Piridoxina)',
  'Vitamin B9 (Folate)': 'Vitamina B9 (Folato)',
  'Folic acid in supplements and fortified foods': 'Ácido fólico en suplementos y alimentos fortificados',
  'Vitamin B12 (Cobalamin)': 'Vitamina B12 (Cobalamina)',
  'Vitamin C (Ascorbic acid)': 'Vitamina C (Ácido ascórbico)',
  'Vitamin D (Calciferol)': 'Vitamina D (Calciferol)',
  'Vitamin E (Tocopherol)': 'Vitamina E (Tocoferol)',
  'Vitamin K (Phylloquinone)': 'Vitamina K (Filoquinona)',
  Choline: 'Colina',
  'Grouped with the B vitamins': 'Agrupada con las vitaminas B',
  Calcium: 'Calcio',
  Phosphorus: 'Fósforo',
  Magnesium: 'Magnesio',
  Potassium: 'Potasio',
  Sodium: 'Sodio',
  Iron: 'Hierro',
  Zinc: 'Zinc',
  Copper: 'Cobre',
  Manganese: 'Manganeso',
  Selenium: 'Selenio',
  'Saturated fat': 'Grasa saturada',
  'Monounsaturated fat': 'Grasa monoinsaturada',
  'Polyunsaturated fat': 'Grasa poliinsaturada',
  'Trans fat': 'Grasa trans',
  Cholesterol: 'Colesterol',
  'Omega-3 ALA (Alpha-linolenic acid)': 'Omega-3 ALA (Ácido alfa-linolénico)',
  'The plant omega-3': 'El omega-3 vegetal',
  'About 1.1–1.6 g': 'Unos 1,1–1,6 g',
  'Omega-3 EPA + DHA': 'Omega-3 EPA + DHA',
  'The fish omega-3s': 'Los omega-3 del pescado',
  'About 250–500 mg': 'Unos 250–500 mg',
  'Omega-6 (Linoleic acid)': 'Omega-6 (Ácido linoleico)',
  'About 12–17 g': 'Unos 12–17 g',
  Histidine: 'Histidina',
  Isoleucine: 'Isoleucina',
  'Branched-chain amino acid (BCAA)': 'Aminoácido de cadena ramificada (BCAA)',
  Leucine: 'Leucina',
  Lysine: 'Lisina',
  Methionine: 'Metionina',
  Phenylalanine: 'Fenilalanina',
  Threonine: 'Treonina',
  Tryptophan: 'Triptófano',
  Valine: 'Valina',
  Alanine: 'Alanina',
  Arginine: 'Arginina',
  'Aspartic acid': 'Ácido aspártico',
  Cystine: 'Cistina',
  'Glutamic acid': 'Ácido glutámico',
  Glycine: 'Glicina',
  Proline: 'Prolina',
  Serine: 'Serina',
  Tyrosine: 'Tirosina',
  g: 'g',
  mg: 'mg',
  µg: 'µg',
  kcal: 'kcal',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'Para tu entrenamiento',
  'Nothing found here.': 'No se encontró nada aquí.',
  'General information, not medical advice.': 'Información general, no consejo médico.',
  'Hormones & enzymes': 'Hormonas y enzimas',
  Hormones: 'Hormonas',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    'Mensajeros que tus glándulas envían por la sangre. La comida no puede subir más unos niveles sanos, pero que te falte un nutriente puede bajarlos.',
  Enzymes: 'Enzimas',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    'Proteínas que hacen funcionar la química de tu cuerpo. Muchas solo trabajan con una vitamina o un mineral unido a ellas.',
  'Thyroid hormones': 'Hormonas tiroideas',
  'T4 and T3, made by the thyroid gland': 'T4 y T3, producidas por la glándula tiroides',
  Insulin: 'Insulina',
  'Made by the pancreas': 'Producida por el páncreas',
  'Cortisol and adrenaline': 'Cortisol y adrenalina',
  'Made by the adrenal glands': 'Producidas por las glándulas suprarrenales',
  'Serotonin and melatonin': 'Serotonina y melatonina',
  'Made in the gut, the brain and the pineal gland': 'Producidas en el intestino, el cerebro y la glándula pineal',
  'Vitamin D hormone': 'Hormona de la vitamina D',
  'Calcitriol, made by the skin, liver and kidneys': 'Calcitriol, producido por la piel, el hígado y los riñones',
  'Estrogen and progesterone': 'Estrógeno y progesterona',
  'Made by the ovaries, and a little by the testes': 'Producidos por los ovarios, y un poco por los testículos',
  Testosterone: 'Testosterona',
  'Made by the testes, and a little by the ovaries': 'Producida por los testículos, y un poco por los ovarios',
  'Digestive enzymes': 'Enzimas digestivas',
  'From the mouth, stomach, pancreas and gut': 'De la boca, el estómago, el páncreas y el intestino',
  'Energy-making enzymes': 'Enzimas que producen energía',
  'In every cell': 'En cada célula',
  'Antioxidant enzymes': 'Enzimas antioxidantes',
  'Collagen-making enzymes': 'Enzimas que forman colágeno',
  'In skin, tendons, bones and blood vessels': 'En la piel, los tendones, los huesos y los vasos sanguíneos',
  'Clotting enzymes': 'Enzimas de la coagulación',
  'Made in the liver, working in the blood': 'Producidas en el hígado, activas en la sangre',
  'DNA-copying enzymes': 'Enzimas que copian el ADN',
  'In every growing cell': 'En cada célula que crece',

  // --- Macro calculator --------------------------------------------------------------
  'Daily needs calculator': 'Calculadora de necesidades',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'Ajusta los macronutrientes a tu cuerpo. Completa tus datos para obtener una estimación de lo que necesitas cada día.',
  'Your details': 'Tus datos',
  Units: 'Unidades',
  'Ounces in a serving': 'Onzas por ración',
  'How much?': '¿Cuánto?',
  '{kcal} kcal in {amount}': '{kcal} kcal en {amount}',
  'Every amount below is for {amount}.': 'Todas las cantidades de abajo son para {amount}.',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = parte de un día: de tus propias necesidades de la calculadora de necesidades para proteínas, carbohidratos, grasas y fibra, y de lo que necesitan tu edad y sexo para el resto.',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = parte de un día: de lo que necesitan tu edad y sexo, y del Valor Diario para proteínas, carbohidratos, grasas y fibra.',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'Vitaminas y minerales: las Ingestas Dietéticas de Referencia de EE. UU. para tu edad y sexo (la RDA, o la Ingesta Adecuada donde no la hay). Aminoácidos esenciales: las necesidades de la OMS por kg de peso corporal.',
  'ft · in': 'ft · in',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'Lo que necesitas cada día para tu edad y sexo. El registro de comidas y las páginas de alimentos se miden con esto.',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': 'Indica tu sexo y edad para ver lo que necesitas cada día. Hasta entonces, son los Valores Diarios estándar.',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': 'Indica tu edad para ver exactamente lo que necesitas cada día. Hasta entonces, son para un adulto de 31 a 50 años.',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': 'Indica tu sexo para ver exactamente lo que necesitas cada día. Hasta entonces, cada uno es la mayor de las necesidades de hombres y mujeres.',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': 'Los porcentajes son de lo que necesitan tu edad y sexo cada día (las Ingestas Dietéticas de Referencia de EE. UU.). Información general, no consejo médico.',
  'Settings': 'Ajustes',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'Las unidades de toda la app: en el diario, el registro de comidas, las páginas de alimentos y la calculadora.',
  'Tracker': 'Registro',
  'Seconds': 'Segundos',
  'Seconds for {exercise}': 'Segundos de {exercise}',
  'Weight for {exercise} in {unit}': 'Peso de {exercise} en {unit}',
  'Tap again to remove': 'Toca otra vez para quitar',
  'Go back': 'Volver',
  '{n} s': '{n} s',
  'Set {n}, seconds': 'Serie {n}, segundos',
  'All sets done': 'Todas las series hechas',
  'Bring back 1 removed exercise': 'Recuperar 1 ejercicio quitado',
  'Bring back {n} removed exercises': 'Recuperar {n} ejercicios quitados',
  'Remove exercise': 'Quitar ejercicio',
  '1 day logged': '1 día registrado',
  '{n} days logged': '{n} días registrados',
  'Body weight': 'Peso corporal',
  Sex: 'Sexo',
  Female: 'Mujer',
  Male: 'Hombre',
  Age: 'Edad',
  years: 'años',
  'This calculator is for ages {min} to {max}.': 'Esta calculadora es para edades de {min} a {max} años.',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'Todavía estás creciendo, así que estas calorías mantienen tu peso estable: a tu edad no se aconseja comer menos para adelgazar sin un médico.',
  'Worked out with the formula for teenagers, which allows for growing.': 'Calculado con la fórmula para adolescentes, que tiene en cuenta el crecimiento.',
  Height: 'Estatura',
  Weight: 'Peso',
  'Between {min} and {max}.': 'Entre {min} y {max}.',
  'Between {min} and {max} cm.': 'Entre {min} y {max} cm.',
  'Between {min} and {max} lb.': 'Entre {min} y {max} lb.',
  'Between {min} and {max} kg.': 'Entre {min} y {max} kg.',
  '{feet} ft {inches} in': '{feet} ft {inches} in',
  ft: 'ft',
  in: 'in',
  cm: 'cm',
  lb: 'lb',
  kg: 'kg',
  '{label} in {unit}': '{label} en {unit}',
  'How active are you?': '¿Qué tan activo eres?',
  'Mostly sitting': 'Casi siempre sentado',
  'Desk job, little or no exercise': 'Trabajo de oficina, poco o nada de ejercicio',
  'Lightly active': 'Poco activo',
  'Exercise 1–3 days a week, or on your feet a lot': 'Ejercicio 1–3 días a la semana, o mucho tiempo de pie',
  Active: 'Activo',
  'Exercise 3–5 days a week': 'Ejercicio 3–5 días a la semana',
  'Very active': 'Muy activo',
  'Hard exercise 6–7 days a week': 'Ejercicio intenso 6–7 días a la semana',
  Athlete: 'Atleta',
  'Training twice a day, or a physical job plus exercise': 'Entrenas dos veces al día, o trabajo físico más ejercicio',
  'Your goal': 'Tu objetivo',
  'Lose fat': 'Perder grasa',
  Maintain: 'Mantener',
  'Build muscle': 'Ganar músculo',
  'How it’s worked out': 'Cómo se calcula',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'Proteína: 1,0–1,8 g por kg de peso corporal, más cuanto más activo seas, y al menos 1,6 g mientras pierdes grasa o ganas músculo. Grasa: alrededor del 30 % de las calorías. Carbohidratos: el resto. Fibra: 14 g por cada 1000 kcal.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'Son estimaciones para adultos sanos. Si tu peso no cambia como esperas en 2–3 semanas, ajusta unas 200 kcal. No es consejo médico: si estás embarazada, amamantando o tienes un problema de salud, consulta a un médico o nutricionista.',
  'Your daily needs': 'Lo que necesitas al día',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    'Completa tus datos arriba para ver las calorías, proteína, carbohidratos, grasa y fibra que necesitas cada día.',
  'Keeps your weight steady.': 'Mantiene tu peso estable.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'Tu cuerpo necesita esto solo para mantener el mismo peso, así que no se recomienda comer menos sin un médico.',
  'kcal a day': 'kcal al día',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'Tu peso ya está por debajo del rango saludable para tu estatura. No se recomienda bajar más: habla con un médico.',
  'Shows the foods richest in {nutrient}': 'Muestra los alimentos más ricos en {nutrient}',
  'For digestion and feeling full': 'Para la digestión y sentirte lleno',
  '{perKg} g per kg · {share}% of calories': '{perKg} g por kg · {share} % de las calorías',
  '{share}% of calories': '{share} % de las calorías',

  // --- Saved -------------------------------------------------------------------------
  Saved: 'Guardados',
  Foods: 'Alimentos',
  'Remove {name} from saved': 'Quitar {name} de guardados',
  'No saved exercises yet': 'Aún no tienes ejercicios guardados',
  'No saved foods yet': 'Aún no tienes alimentos guardados',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'Toca el marcador en la parte superior de cualquier ejercicio para guardarlo aquí. Lo guardado se queda en este teléfono y funciona sin conexión.',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    'Toca el marcador en la parte superior de cualquier alimento para guardarlo aquí. Lo guardado se queda en este teléfono y funciona sin conexión.',
  'Remove from saved': 'Quitar de guardados',
  Save: 'Guardar',

  // --- Themes, badges and tips -------------------------------------------------------
  Themes: 'Temas',
  'Supporter badges': 'Insignias de colaborador',
  'Every theme, including Dark': 'Todos los temas, incluido el Oscuro',
  'No pop-ups asking to share or watch an ad': 'Sin más avisos para compartir o ver anuncios',
  'A gold badge on the home screen': 'Una insignia de oro en la pantalla de inicio',
  'Everything in Gold': 'Todo lo de Oro',
  'Your name in the app’s credits': 'Tu nombre en los créditos de la app',
  'A diamond badge on the home screen': 'Una insignia de diamante en la pantalla de inicio',
  'Badges and tips work in the app from Google Play.': 'Las insignias y las propinas funcionan en la app de Google Play.',
  'Light or Dark, following your phone': 'Claro u Oscuro, según tu teléfono',
  'Follows your phone · comes with Dark': 'Sigue a tu teléfono · viene con el Oscuro',
  Free: 'Gratis',
  Unlocked: 'Desbloqueado',
  '{videos} more': '{videos} más',
  'Unlocks after {videos}': 'Se desbloquea con {videos}',
  'Watch a video': 'Ver un video',
  'Loading a video…': 'Cargando un video…',
  'No video right now · Try again': 'No hay video ahora · Intentar de nuevo',
  'Videos work in the app from Google Play': 'Los videos funcionan en la app de Google Play',
  'Watch a video to unlock {theme}': 'Mira un video para desbloquear {theme}',
  'Watch {videos} to unlock {theme}': 'Mira {videos} para desbloquear {theme}',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    'Cuenta cada video corto que veas hasta el final, y consigues este tema de forma permanente.',
  '{watched} of {videos}': '{watched} de {videos}',
  'Test: count a video as watched': 'Prueba: contar un video como visto',
  'You have this badge': 'Tienes esta insignia',
  'Included in Diamond': 'Incluido en Diamante',
  'Get it for {price}': 'Consíguela por {price}',
  'Gold supporter': 'Colaborador Oro',
  'Diamond supporter': 'Colaborador Diamante',
  'Tip jar': 'Propinas',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    'Elige cualquier cantidad. Las propinas se suman: al llegar a {gold} en total obtienes todo lo de Oro, y a {diamond} todo lo de Diamante, sin las insignias.',
  'Tip {price}': 'Dar {price}',
  'You’ve tipped {amount} in total. Thank you!': 'Has dado {amount} en propinas en total. ¡Gracias!',
  'Your name in the credits': 'Tu nombre en los créditos',
  'Thank you!': '¡Gracias!',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'Tu nombre ya puede aparecer en los créditos de la app. Escribe el nombre que quieres que aparezca y envía el correo que se abre.',
  'Or email it yourself to:': 'O envíalo tú por correo a:',
  Later: 'Más tarde',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    'Escribe el nombre que quieres que aparezca y envía el correo que se abre. Se añade con la próxima actualización.',
  'Name or nickname': 'Nombre o apodo',
  Send: 'Enviar',
  '“{name}” is in the credits from the next update.': '“{name}” aparecerá en los créditos desde la próxima actualización.',
  Change: 'Cambiar',
  'The purchase did not go through.': 'La compra no se completó.',
  'Google Play is not available': 'Google Play no está disponible',
  Light: 'Claro',
  Blue: 'Azul',
  Dark: 'Oscuro',
  Automatic: 'Automático',
  Forest: 'Bosque',
  Rose: 'Rosa',
  Sunset: 'Atardecer',
  Ocean: 'Océano',
  Sakura: 'Sakura',
  Mocha: 'Moca',
  Aurora: 'Aurora',
  'Neon Black': 'Negro neón',
  White: 'Blanco',
  Black: 'Negro',

  // --- About and credits -------------------------------------------------------------
  'About & credits': 'Acerca de y créditos',
  'Free, offline, no account': 'Gratis, sin conexión, sin cuenta',
  'Not medical advice': 'No es consejo médico',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'Esta app ofrece información general sobre ejercicio y nutrición. No puede diagnosticar ni tratar nada. Si crees que tienes una deficiencia, una lesión o un problema de salud, habla con un médico, nutricionista o fisioterapeuta. Tomar más de un nutriente de lo que necesitas no aporta un beneficio extra, y algunos pueden ser dañinos en grandes cantidades.',
  'Sources & credits': 'Fuentes y créditos',
  'Names of Diamond supporters': 'Nombres de los colaboradores Diamante',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'Aún no hay nombres. Con una insignia Diamante, el tuyo aparece aquí en la próxima actualización.',
  'Nutrient amounts and serving sizes.': 'Cantidades de nutrientes y tamaños de porción.',
  'Public domain (CC0 1.0)': 'Dominio público (CC0 1.0)',
  'Exercise names, muscles, equipment and instructions.': 'Nombres de ejercicios, músculos, equipo e instrucciones.',
  'Public domain (Unlicense)': 'Dominio público (Unlicense)',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'Más ejercicios y sus instrucciones. Cada uno muestra su autor y su licencia en su página; nuestras versiones editadas se comparten con las mismas licencias.',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0, CC BY-SA 4.0 y CC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    'El cuerpo en 3D y las imágenes de los grupos musculares generadas a partir de él. Seleccionamos, unimos y simplificamos sus mallas; nuestro modelo adaptado y nuestras imágenes se comparten con la misma licencia.',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'Los datos anatómicos en los que se basa Z-Anatomy.',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': 'El renderizado 3D y el framework de la app.',
  MIT: 'MIT',

  // --- Share prompt and small buttons ------------------------------------------------
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    '{name} muestra los mejores ejercicios para cualquier músculo y los alimentos más ricos en cualquier nutriente. Es gratis y funciona sin conexión.',
  'Finding this useful?': '¿Te resulta útil?',
  'Share the app with someone who’d like it too.': 'Comparte la app con alguien a quien también le guste.',
  'Watch an ad': 'Ver un anuncio',
  'Like what you’re reading?': '¿Te gusta lo que lees?',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    'Mira un anuncio corto y llévate una carta que aún no tienes: un dato útil, un consejo o un mito a prueba.',
  'What’s in {food}?': '¿Qué tiene {food}?',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    'Mira todas las vitaminas y minerales de una porción, y cuánto cubre de lo que necesitas al día, en {name}. Es gratis en Google Play:',
  'Which foods have the most {nutrient}?': '¿Qué alimentos tienen más {nutrient}?',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    'Mira los alimentos ordenados, y lo que hace en tu cuerpo, en {name}. Es gratis en Google Play:',
  'Try this exercise: {exercise}': 'Prueba este ejercicio: {exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'Mira cómo hacerlo paso a paso, y cómo hacerlo más difícil a medida que ganas fuerza, en {name}. Es gratis en Google Play:',
  Share: 'Compartir',
  Close: 'Cerrar',
  'Clear search': 'Borrar búsqueda',
  Clear: 'Borrar',

  // --- 3D body -----------------------------------------------------------------------
  Organs: 'Órganos',
  Bones: 'Huesos',
  'view::Front': 'Delante',
  'view::Back': 'Detrás',
  'view::Left': 'Izquierda',
  'view::Right': 'Derecha',
  'Reset everything': 'Restablecer todo',
  'Turn the body': 'Girar el cuerpo',
  'Show only the body': 'Mostrar solo el cuerpo',
  'Show the buttons': 'Mostrar los botones',
  Undo: 'Deshacer',
  Redo: 'Rehacer',
  Layers: 'Capas',
  'Put a muscle layer back': 'Volver a poner una capa de músculos',
  'Peel a muscle layer away': 'Quitar una capa de músculos',
  '{shown} of {total} muscle layers showing': '{shown} de {total} capas de músculos visibles',
  Isolate: 'Aislar',
  Hide: 'Ocultar',
  'Isolate part': 'Aislar parte',
  'Hide part': 'Ocultar parte',
  'Show all': 'Mostrar todo',
  'Show hidden ({count})': 'Mostrar ocultos ({count})',
  'Isolate group': 'Aislar grupo',
  'Hide group': 'Ocultar grupo',
  'Show group': 'Mostrar grupo',
  'Isolate area': 'Aislar zona',
  'Hide area': 'Ocultar zona',
  'Show area': 'Mostrar zona',
  'Hide the list': 'Ocultar la lista',
  'Show the list': 'Mostrar la lista',
  '{name}: back to all muscle groups': '{name}: volver a todos los grupos musculares',
  'Deselect all': 'Quitar todos',
  'Select all': 'Elegir todos',
  'No muscles picked yet': 'Aún no elegiste músculos',
  'Pick a group, then its muscles': 'Elige un grupo y luego sus músculos',
  'Show exercises': 'Ver ejercicios',
  '{name}: back to the whole body': '{name}: volver a todo el cuerpo',
  'Body areas': 'Zonas del cuerpo',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    'Toca un órgano en el cuerpo, o elige una zona, para ver qué hace y los nutrientes de los que depende.',
  'What it needs': 'Lo que necesita',
  'Bones & teeth': 'Huesos y dientes',
  'Brain & nerves': 'Cerebro y nervios',
  Eyes: 'Ojos',
  'Heart & blood vessels': 'Corazón y vasos sanguíneos',
  Lungs: 'Pulmones',
  Liver: 'Hígado',
  'Stomach & gut': 'Estómago e intestino',
  'Hormone glands': 'Glándulas hormonales',
  'Kidneys & bladder': 'Riñones y vejiga',
  'Reproductive organs': 'Órganos reproductores',
  'Immune system': 'Sistema inmunitario',
  Skin: 'Piel',
  Blood: 'Sangre',
  'Energy & tiredness': 'Energía y cansancio',
  'Aches & pains': 'Dolores y molestias',
  'Bones & joints': 'Huesos y articulaciones',
  Joints: 'Articulaciones',
  'Aches and pains: {area}': 'Dolores y molestias: {area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    'Toca un hueso del esqueleto, o elige un hueso o una articulación arriba, para ver qué es.',
  '{name}: back to all areas': '{name}: volver a todas las zonas',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    'Elige dónde te duele, o toca el esqueleto cerca de ahí. La misma articulación puede doler por motivos distintos según el punto exacto: cada zona muestra sus puntos de dolor y lo que suele significar el dolor en cada uno.',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    'Toca un punto en el cuerpo, o elige uno arriba, para ver qué suele significar el dolor ahí.',
  'Also known as {names}': 'También llamado {names}',
  'How it feels:': 'Cómo se siente:',
  'What it means:': 'Qué significa:',
  'When to see a doctor': 'Cuándo ir al médico',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    'Causas frecuentes para comentar con un médico o fisioterapeuta, no un diagnóstico. Consulta a uno si el dolor es fuerte, dura más de unas semanas o te impide hacer tus cosas de cada día.',
  Jaw: 'Mandíbula',
  'In front of the ear': 'Delante de la oreja',
  'Cheek and temples': 'Mejilla y sienes',
  'One spot, throbbing': 'Un punto, pulsátil',
  'Back of the neck': 'Nuca',
  'One side, can’t turn': 'Un lado, no puedes girar',
  'Down the arm': 'Baja por el brazo',
  'Base of the skull': 'Base del cráneo',
  Shoulder: 'Hombro',
  'Outer shoulder': 'Parte externa del hombro',
  'Top of the shoulder': 'Parte superior del hombro',
  'Front of the shoulder': 'Parte delantera del hombro',
  'Deep and stiff': 'Profundo y rígido',
  'Slips out': 'Se sale',
  Collarbone: 'Clavícula',
  'Shoulder blade': 'Omóplato',
  Elbow: 'Codo',
  'Outer elbow': 'Parte externa del codo',
  'Inner elbow': 'Parte interna del codo',
  'Point of the elbow': 'Punta del codo',
  'Front of the elbow': 'Parte delantera del codo',
  'Wrist & hand': 'Muñeca y mano',
  'Thumb side': 'Lado del pulgar',
  'Palm side, tingling': 'Lado de la palma, hormigueo',
  'Little-finger side': 'Lado del meñique',
  'Back of the wrist': 'Dorso de la muñeca',
  Fingers: 'Dedos',
  'Upper back & chest': 'Espalda alta y pecho',
  'Between the shoulder blades': 'Entre los omóplatos',
  'Along a rib': 'A lo largo de una costilla',
  'Beside the breastbone': 'Junto al esternón',
  'Sudden, older adults': 'Repentino, personas mayores',
  'Lower back': 'Zona lumbar',
  'Across the low back': 'A lo ancho de la zona lumbar',
  'Down the leg': 'Baja por la pierna',
  'One side, at the dimple': 'Un lado, en el hoyuelo',
  'Legs, when walking': 'Piernas, al caminar',
  'Stiff in the morning': 'Rígido por la mañana',
  'Arching back hurts': 'Duele al arquear la espalda',
  Tailbone: 'Coxis',
  'Hip & groin': 'Cadera e ingle',
  'Outer hip': 'Parte externa de la cadera',
  'Groin, deep': 'Ingle, profundo',
  'Inner groin, sport': 'Ingle interna, deporte',
  'Front, snapping': 'Delante, chasquido',
  'Deep in the buttock': 'Profundo en el glúteo',
  Thigh: 'Muslo',
  'Back of the thigh': 'Parte posterior del muslo',
  'Front of the thigh': 'Parte delantera del muslo',
  'Outer thigh, burning': 'Parte externa del muslo, ardor',
  'Deep in the bone': 'Profundo en el hueso',
  Knee: 'Rodilla',
  'Around the kneecap': 'Alrededor de la rótula',
  'Below the kneecap': 'Debajo de la rótula',
  'Inner side': 'Lado interno',
  'Inner, below the joint': 'Interno, debajo de la articulación',
  'Outer side': 'Lado externo',
  'Back of the knee': 'Parte posterior de la rodilla',
  'Gives way': 'Se dobla',
  'The whole knee': 'Toda la rodilla',
  'Shin & calf': 'Espinilla y pantorrilla',
  'Inner edge of the shin': 'Borde interno de la espinilla',
  'One spot on the bone': 'Un punto en el hueso',
  'Tight during exercise': 'Tensa durante el ejercicio',
  Calf: 'Pantorrilla',
  'Outer lower leg': 'Parte externa de la pierna',
  Ankle: 'Tobillo',
  'Outer ankle': 'Parte externa del tobillo',
  'Behind the outer bone': 'Detrás del hueso externo',
  'Inner ankle': 'Parte interna del tobillo',
  'Achilles tendon': 'Tendón de Aquiles',
  'Front of the ankle': 'Parte delantera del tobillo',
  'Deep, after a sprain': 'Profundo, tras un esguince',
  'Foot & heel': 'Pie y talón',
  'Under the heel': 'Debajo del talón',
  'Back of the heel': 'Parte posterior del talón',
  'Ball of the foot': 'Planta delantera del pie',
  'Top of the foot': 'Empeine',
  'Big toe joint': 'Articulación del dedo gordo',
  // Collectible cards
  Collection: 'Colección',
  '{found} of {cards} found': '{found} de {cards} encontradas',
  '{found} of {total}': '{found} de {total}',
  'How cards work': 'Cómo funcionan las cartas',
  'Today’s free card': 'Carta gratis de hoy',
  '{category}, card {n}, {kind}, not found yet': '{category}, carta {n}, {kind}, aún no encontrada',
  'Not found yet': 'Aún no encontrada',
  '{category}, card {n}, {kind}': '{category}, carta {n}, {kind}',
  New: 'Nueva',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    'Desbloquea temas de color, incluido el Oscuro, y colecciona cartas viendo videos cortos. O consigue una insignia de colaborador.',
  'Free card ready': 'Carta gratis lista',
  'New card': 'Carta nueva',
  'Theme unlocked: {theme}': 'Tema desbloqueado: {theme}',
  '+1 toward {theme}': '+1 para {theme}',
  'Watch a video for a new card': 'Mira un video y gana una carta nueva',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    'Cada video que veas hasta el final te da 1 carta que aún no tienes, elegida al azar.',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    'Cada video que veas hasta el final cuenta para {theme} y te da 1 carta que aún no tienes, elegida al azar.',
  'Source: {source}': 'Fuente: {source}',
  'Collect more cards like this in {name}. It’s free on Google Play:':
    'Colecciona más cartas como esta en {name}. Es gratis en Google Play:',
  'No. {n}': 'N.º {n}',
  'Read more: {page}': 'Más información: {page}',
  'View collection': 'Ver colección',
  'You’ve found every card. New cards arrive with updates.':
    'Has encontrado todas las cartas. Llegarán más con las actualizaciones.',
  'Open the collection': 'Abrir la colección',
  'Ready to open, no video needed.': 'Lista para abrir, sin ver ningún video.',
  'Next free card': 'Próxima carta gratis',
  'You’ve opened today’s card. A new one is ready every day at midnight.':
    'Ya abriste la carta de hoy. Cada día a medianoche hay una nueva.',
  'Next free card in {time}': 'Próxima carta gratis en {time}',
  'Open today’s free card': 'Abrir la carta gratis de hoy',
  Open: 'Abrir',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    'Cada video que veas hasta el final te da 1 carta que aún no tienes. Todas las cartas que te faltan tienen la misma probabilidad.',
  'A card is given only once the whole video has played. You never get a card twice.':
    'Solo recibes una carta cuando el video se ha reproducido entero. Nunca te toca una carta repetida.',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    'Una vez al día puedes abrir una carta gratis sin ver ningún video. Cada día a medianoche hay una nueva.',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    'Las cartas que aún no encontraste muestran su número, tipo y título; su texto aparece cuando las encuentras.',
  'Cards you haven’t found show only their number and kind until you find them.':
    'Las cartas que aún no encontraste solo muestran su número y tipo hasta que las encuentres.',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'Tus cartas se guardan solo en este teléfono. Si borras los datos de la app o la desinstalas, se pierden.',
  'All {cards}, by category': 'Las {cards}, por categoría',
  'By kind': 'Por tipo',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    'Un dato es algo sorprendente, un consejo es algo para probar y un mito a prueba revisa una creencia común.',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'Todo en esta app funciona sin conexión a internet y sin registrarte, y lo que guardas se queda en este teléfono. Los temas de color se desbloquean viendo videos cortos, o todos a la vez con una insignia de colaborador. Cada video también te da una carta con datos y consejos extra, y cada día hay una carta gratis. Nada más está bloqueado.',
  'Training & recovery': 'Entrenamiento y recuperación',
  Fact: 'Dato',
  Tip: 'Consejo',
  'Myth check': 'Mito a prueba',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} de {total}',
  Skip: 'Omitir',
  Next: 'Siguiente',
  'Choose your language': 'Elige tu idioma',
  'Tap here to pick the language of the app.': 'Toca aquí para elegir el idioma de la app.',
  'Pick the language for the whole app. You can change it here any time.':
    'Elige el idioma de toda la app. Puedes cambiarlo aquí cuando quieras.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'Elige cualquier otro idioma y también podrás decidir si los nombres de músculos, huesos y ejercicios lo siguen o se quedan en inglés.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'Deja estos nombres en inglés, como los conocen la mayoría de entrenadores y médicos, o haz que sigan el idioma. Los ejemplos bajo cada opción muestran la diferencia.',
  'Show the tutorial again': 'Ver el tutorial otra vez',
  'Ad privacy settings': 'Configuración de privacidad de anuncios',
  'Turn it, zoom in': 'Gíralo, acércate',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.':
    'Un cuerpo real en 3D. Pruébalo ahora: gíralo, acércate a una parte y muévelo.',
  'Drag to turn': 'Arrastra para girar',
  'Pinch to zoom': 'Pellizca para ampliar',
  'Two fingers to move': 'Dos dedos para mover',
  'Turn, undo, reset': 'Girar, deshacer, restablecer',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    'Gira el cuerpo para verlo de frente, de espaldas o de lado. Deshaz y rehaz cada paso, o restablece todo para empezar de nuevo.',
  'Muscles, organs, bones': 'Músculos, órganos, huesos',
  'Switch between the three layers of the body here.': 'Cambia aquí entre las tres capas del cuerpo.',
  'Pick muscles': 'Elige músculos',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    'Elige un grupo muscular y luego los músculos exactos que quieres trabajar: tócalos en el cuerpo o elígelos con estos botones.',
  'Get the best exercises': 'Consigue los mejores ejercicios',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    'Luego toca Ver ejercicios. Los que mejor trabajan lo que elegiste aparecen primero: los recomendados, marcados con una estrella, son los más eficaces. Puedes filtrarlos por equipo, tipo y nivel.',
  'Organs and their nutrients': 'Los órganos y sus nutrientes',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    'Toca un órgano, o elige aquí una zona del cuerpo, para ver qué hace y los nutrientes de los que depende. Cada nutriente lleva a los alimentos más ricos en él.',
  'Bones and joints': 'Huesos y articulaciones',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'Aprende el nombre de cada hueso y articulación: toca uno en el esqueleto, o elígelo con estos botones, para ver qué es.',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'Cambia aquí para encontrar dónde te duele. Elige una zona y luego el punto que duele para ver los nombres de sus causas probables, cómo se siente cada una y cuándo ver a un médico.',
  Search: 'Buscar',
  'Start from an area': 'Empieza por una zona',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'O elige una zona del cuerpo. Sus mejores ejercicios aparecen primero; afina hasta un grupo muscular o un solo músculo y fíltralos por equipo, tipo y nivel.',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    'Encuentra cualquier alimento por su nombre para ver sus nutrientes, o un nutriente para ver sus alimentos.',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    'Indica una vez tu cuerpo y tu objetivo, y la app calcula las calorías, la proteína, los carbohidratos y la grasa que necesitas cada día.',
  'Pick a nutrient': 'Elige un nutriente',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    'Cada nutriente muestra para qué sirve, cuánto necesitas al día y los alimentos más ricos en él, ordenados por una porción realista.',
  'Color themes': 'Temas de color',
  'Tap a locked theme to try its colors here.': 'Toca un tema bloqueado para probar sus colores aquí.',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': 'Estás probando {theme}. La app vuelve a {current} cuando sales de esta pantalla.',
  Stop: 'Parar',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'Toca un tema para usar sus colores y su fondo, o mezcla temas con los botones de al lado: colores, fondo o icono de la app. El icono de la app solo cambia cuando eliges uno.',
  'Colors: {theme}': 'Colores: {theme}',
  'Background: {theme}': 'Fondo: {theme}',
  'Icon: {theme}': 'Icono: {theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': 'Estás probando el fondo de {theme}. Vuelve al anterior cuando sales de esta pantalla.',
  'Contact us': 'Contáctanos',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': '¿Preguntas, ideas o algo que parece estar mal en la app? Escríbenos: leemos todos los correos.',
  'Email us': 'Escríbenos',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'Claro es gratis, y cada uno de los demás temas se desbloquea para siempre tras unos videos cortos. Toca un tema desbloqueado para usarlo.',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    'Mira uno cuando quieras. Cada video cuenta para el siguiente tema y te da una carta que aún no tienes.',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    'Tus cartas de datos, consejos y mitos a prueba. Abre una gratis cada día y lee las que has encontrado en tu colección.',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'O consigue una insignia para desbloquear todos los temas a la vez y dejar de ver los avisos para compartir o ver anuncios.',
  'Mix muscle groups': 'Combina grupos',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'Elige músculos de tantos grupos como quieras, como el pecho y los tríceps aquí: el botón de cada grupo cuenta lo que elegiste. Los ejercicios que trabajan más de ellos juntos suben en la lista.',
  'How to and Progress': 'Cómo hacerlo y Progresión',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    'Cómo hacerlo muestra los músculos que trabaja y cómo hacerlo, paso a paso. Progresión muestra cómo seguir ganando fuerza en él.',
  'Your progress': 'Tu progresión',
  'Done once so far. Log it again to see it change.': 'Registrado una vez. Regístralo de nuevo para ver cómo cambia.',
  'Heaviest up {amount} since {date}': 'Lo más pesado subió {amount} desde el {date}',
  'Heaviest down {amount} since {date}': 'Lo más pesado bajó {amount} desde el {date}',
  'The same as on {date}': 'Igual que el {date}',
  'Longest hold up {n} s since {date}': 'El aguante más largo subió {n} s desde el {date}',
  'Longest hold down {n} s since {date}': 'El aguante más largo bajó {n} s desde el {date}',
  'Most reps up {n} since {date}': 'Las repeticiones máximas subieron {n} desde el {date}',
  'Most reps down {n} since {date}': 'Las repeticiones máximas bajaron {n} desde el {date}',
  'Heaviest set, {unit}': 'Serie más pesada, {unit}',
  'Longest hold, seconds': 'Aguante más largo, segundos',
  'Most reps in a set': 'Más repeticiones en una serie',
  'Progress chart: {exercise}': 'Gráfico de progreso: {exercise}',
  'Earlier times': 'Veces anteriores',
  'Later times': 'Veces posteriores',
  'All {n} times': 'Las {n} veces',
  'Tick a set to start its chart.': 'Marca una serie para empezar su gráfico.',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    'Cuando te resulte fácil, mira aquí: las versiones más difíciles a las que pasar, paso a paso cuando las hay, y otras formas de hacerlo más difícil.',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'Lo que hace este nutriente en tu cuerpo. Toca Ver más para consejos sobre cómo obtener suficiente y datos que vale la pena saber.',
  'Your diet': 'Tu dieta',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    '¿Vegetariano, vegano o pescetariano? Elige tu dieta y solo se muestran los alimentos que encajan con ella.',
  'How foods are compared': 'Cómo se comparan los alimentos',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    'Ordena los alimentos por una porción habitual, por 100 g o por 100 kcal para encontrar los que más aportan para sus calorías.',
  Filters: 'Filtros',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'Acota la lista a alimentos que suelen costar poco, los que más se comen para este nutriente o los que no son altos en sal, azúcar o grasas saturadas. Toca un filtro otra vez para quitarlo.',
  'The richest foods first': 'Los más ricos primero',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    'Los alimentos aparecen ordenados, los más ricos primero, con cuánto de lo que necesitas al día aporta cada uno. Toca uno para ver todo lo que tiene.',
  'Your equipment': 'Tu equipo',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'Elige el equipo que tienes, como mancuernas aquí, y solo quedan los ejercicios que puedes hacer con él. Puedes elegir más de uno.',
  'The kind of training': 'El tipo de entrenamiento',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    'Luego el tipo de entrenamiento que quieres: fuerza, calistenia, estiramiento, flexibilidad o cardio.',
  'Your level': 'Tu nivel',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    'Y tu nivel. Aquí quedan los ejercicios de fuerza para principiantes con mancuernas, los mejores primero. Toca un botón otra vez para quitarlo.',
  'Open an exercise': 'Abre un ejercicio',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'Toca uno para ver cómo hacerlo, paso a paso. Su pestaña Progresión muestra cómo hacerlo más difícil a medida que te vuelves más fuerte.',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': 'Hoy',
  'Nutrients & foods': 'Nutrientes y alimentos',
  'Train': 'Entrenar',
  'Eat': 'Comer',
  'Journal': 'Diario',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'Tu semana de sesiones, hecha para ti, y los mejores ejercicios para cada músculo.',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': 'Registra tus comidas y mira qué hizo cada alimento por tu cuerpo, nutriente a nutriente.',
  'Each day’s workout, weights and progress, and its food, in a calendar.': 'El entrenamiento, los pesos y el progreso de cada día, y su comida, en un calendario.',
  'Month': 'Mes',
  'List': 'Lista',
  'Your plan': 'Tu plan',
  'All exercises': 'Todos los ejercicios',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': 'Ningún alimento coincide con «{query}». Prueba una palabra más simple, como «huevo» o «arroz».',
  'Your meals': 'Tus comidas',
  'Saved foods': 'Alimentos guardados',
  'Eaten before': 'Comidos antes',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': 'Busca un alimento arriba. Lo que comes, lo que guardas y tus comidas guardadas aparecen aquí, listos para añadir.',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'Consejo: registra una comida que comes a menudo y toca «Guardar como comida» debajo para añadirla entera la próxima vez.',
  '{kcal} kcal': '{kcal} kcal',
  'Add {amount}': 'Añadir {amount}',
  'Tap again to delete this meal': 'Toca otra vez para borrar esta comida',
  'Delete this meal': 'Borrar esta comida',
  'Saved exercises': 'Ejercicios guardados',
  'Search for an exercise above. Exercises you save show here.': 'Busca un ejercicio arriba. Los ejercicios que guardes aparecen aquí.',
  'Add {exercise}': 'Añadir {exercise}',
  'Name': 'Nombre',
  'Session name': 'Nombre de la sesión',
  'Day': 'Día',
  'No day': 'Sin día',
  'A day another session has moves that one off it.': 'Si eliges un día que tiene otra sesión, esa sesión lo deja.',
  'Move up': 'Subir',
  'Move down': 'Bajar',
  'Remove': 'Quitar',
  'Sets': 'Series',
  'Fewer sets': 'Menos series',
  'More sets': 'Más series',
  'Reps': 'Reps',
  'Reps for {exercise}': 'Repeticiones de {exercise}',
  'Add an exercise': 'Añadir un ejercicio',
  'Tap again to delete this session': 'Toca otra vez para borrar esta sesión',
  'Delete this session': 'Borrar esta sesión',
  'How do you like to train?': '¿Cómo te gusta entrenar?',
  'What’s your goal?': '¿Cuál es tu objetivo?',
  'Your experience': 'Tu experiencia',
  'Days and time': 'Días y tiempo',
  'Days a week': 'Días por semana',
  'Minutes a session': 'Minutos por sesión',
  'Muscles to focus on': 'Músculos en los que centrarte',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': 'Opcional. Reciben más series a la semana, al menos dos días por semana, y sus ejercicios van primero.',
  'Areas to go easy on': 'Zonas que cuidar',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': 'Opcional. Se quitan los ejercicios que más las cargan. Si algo te duele, consulta primero a un médico o fisioterapeuta.',
  'Update my plan': 'Actualizar mi plan',
  'Make my plan': 'Crear mi plan',
  'Pick a goal and your experience first.': 'Elige primero un objetivo y tu experiencia.',
  'This makes your sessions again from these answers, replacing your changes.': 'Esto vuelve a crear tus sesiones con estas respuestas y sustituye tus cambios.',
  'Tailor your plan': 'Adapta tu plan',
  'Add food': 'Añadir alimento',
  'Edit session': 'Editar sesión',
  'oz': 'oz',
  'Servings': 'Raciones',
  'Grams': 'Gramos',
  'Ounces': 'Onzas',
  'Less': 'Menos',
  'Amount': 'Cantidad',
  'servings': 'raciones',
  'More': 'Más',
  'A serving is {serving}.': 'Una ración es {serving}.',
  'About {n} servings.': 'Unas {n} raciones.',
  'Yesterday': 'Ayer',
  'Day before': 'Día anterior',
  'Day after': 'Día siguiente',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': 'Los porcentajes son de los Valores Diarios de la FDA para adultos. Información general, no consejo médico.',
  'Saved as a meal': 'Guardada como comida',
  'Save as a meal': 'Guardar como comida',
  'Name this meal': 'Ponle nombre a esta comida',
  'Cancel': 'Cancelar',
  'Calories': 'Calorías',
  'Carbs': 'Carbohidratos',
  'Set your daily needs to see how far along you are': 'Indica tus necesidades diarias para ver cuánto llevas',
  '{n} of {total} met': '{n} de {total} cubiertos',
  'Everything in it': 'Todo lo que contiene',
  'What it fed': 'A qué ayudó',
  'From {foods}.': 'De {foods}.',
  'Show fewer': 'Ver menos',
  'Show all {n}': 'Ver los {n}',
  'Save your journal': 'Guardar tu diario',
  'Saved {n} days to {file}.': '{n} días guardados en {file}.',
  'This phone can’t share files.': 'Este teléfono no puede compartir archivos.',
  'The file couldn’t be saved. Try again.': 'No se pudo guardar el archivo. Inténtalo de nuevo.',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'Este archivo es de una versión más nueva de Body Atlas. Actualiza la app y vuelve a abrirlo.',
  'That file isn’t a Body Atlas journal.': 'Ese archivo no es un diario de Body Atlas.',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': 'Se añadieron {added} días y se actualizaron {replaced}. {kept} ya estaban al día.',
  'Added {n} saved meals.': 'Se añadieron {n} comidas guardadas.',
  'Your training plan came over too.': 'Tu plan de entrenamiento también vino.',
  'The file couldn’t be read. Try again.': 'No se pudo leer el archivo. Inténtalo de nuevo.',
  'Your journal stays on this phone': 'Tu diario se queda en este teléfono',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': 'Aquí se guarda 1 día, sin cuenta. La copia de seguridad de tu teléfono lo lleva a uno nuevo; o guárdalo en un archivo y ábrelo en cualquier teléfono.',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': 'Aquí se guardan {n} días, sin cuenta. La copia de seguridad de tu teléfono los lleva a uno nuevo; o guárdalos en un archivo y ábrelo en cualquier teléfono.',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'Aún no hay nada registrado. Lo que registres se guarda aquí, sin cuenta, y se puede guardar en un archivo para otro teléfono.',
  'Save to a file': 'Guardar en un archivo',
  'Read a file': 'Abrir un archivo',
  'Test: fill with sample days': 'Prueba: llenar con días de ejemplo',
  'This week': 'Esta semana',
  'Last week': 'La semana pasada',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'Aún no hay nada registrado. Registra un entrenamiento en Entrenar, o lo que comes en Comer, y cada día aparecerá aquí.',
  '1 exercise': '1 ejercicio',
  '{n} exercises': '{n} ejercicios',
  'Rest day': 'Día de descanso',
  '{g} g protein': '{g} g de proteína',
  'No food logged': 'Sin comida registrada',
  'Body weight in {unit}': 'Peso corporal en {unit}',
  'Planned: {list}': 'Planeado: {list}',
  'Rest day. Nothing planned.': 'Día de descanso. Nada planeado.',
  'Skipped. The plan moved on a day.': 'Saltado. El plan se movió un día.',
  'This session and the rest of your plan moved one day later.': 'Esta sesión y el resto de tu plan se movieron un día más tarde.',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': '¿Te lo perdiste? Salta el día y esta sesión, con el resto de tu plan, pasa un día más tarde.',
  'Undo skip': 'Deshacer salto',
  'Skip this day': 'Saltar este día',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps} reps',
  'First time': 'Primera vez',
  '{n} reps': '{n} reps',
  'Same': 'Igual',
  'Food': 'Comida',
  '{g} g carbs': '{g} g de carbohidratos',
  '{g} g fat': '{g} g de grasa',
  'Nothing logged': 'Nada registrado',
  'Nothing logged this day.': 'Nada registrado este día.',
  'Previous month': 'Mes anterior',
  'Next month': 'Mes siguiente',
  'Food logged': 'Comida registrada',
  'Notes': 'Notas',
  'Note': 'Nota',
  'No notes for this day.': 'No hay notas para este día.',
  'How did the day go? How you slept, how you felt, anything to remember.': '¿Cómo fue el día? Cómo dormiste, cómo te sentiste, lo que quieras recordar.',
  'Note for the day': 'Nota del día',
  'The day’s notes': 'Las notas del día',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': 'Abre Notas para escribir lo que quieras del día: cómo dormiste, cómo te sentiste, qué cambiar la próxima vez. Un día con nota muestra una pequeña hoja en el calendario.',
  'Workout': 'Entrenamiento',
  '1 workout': '1 entrenamiento',
  '{n} workouts': '{n} entrenamientos',
  '{kcal} kcal a day on average': '{kcal} kcal al día de media',
  'Last time: {sets}': 'La última vez: {sets}',
  'First time: pick a weight you can lift with good form.': 'Primera vez: elige un peso que puedas mover con buena técnica.',
  'Set': 'Serie',
  'Set {n}, weight in {unit}': 'Serie {n}, peso en {unit}',
  'Set {n}, reps': 'Serie {n}, repeticiones',
  'Set {n} done': 'Serie {n} hecha',
  'Add a set': 'Añadir una serie',
  'Remove a set': 'Quitar una serie',
  'Add an exercise to this day': 'Añadir un ejercicio a este día',
  'Plan check': 'Revisión del plan',
  '{n} of {total} look good': '{n} de {total} bien',
  'Each muscle, in a week': 'Cada músculo, en una semana',
  '{n} sets a week on {days} days': '{n} series por semana en {days} días',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': 'Series por semana, contando como media el músculo que solo ayuda, y los días que se entrena (×). La parte sombreada son 10 a 20 series, donde los músculos crecen mejor.',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': 'Basado en: series semanales por músculo (Schoenfeld y otros, 2017), entrenar cada músculo dos veces por semana (Schoenfeld y otros, 2016), unas 48 horas de recuperación (American College of Sports Medicine) y equilibrio entre empujar y tirar, cuádriceps e isquiotibiales. Orientación para adultos sanos, no consejo médico.',
  'Your goal and experience': 'Tu objetivo y experiencia',
  'Build muscle, get stronger, lose fat or stay fit.': 'Ganar músculo, ganar fuerza, perder grasa o mantenerte en forma.',
  'How many days a week you can train, and for how long.': 'Cuántos días a la semana puedes entrenar y cuánto tiempo.',
  'The ones you want to grow first.': 'Los que quieres hacer crecer primero.',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': 'Rodillas que duelen, la zona lumbar rígida… se quitan sus ejercicios más pesados.',
  'A plan made for you': 'Un plan hecho para ti',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'Responde unas preguntas y recibe una semana de sesiones, cada una con sus ejercicios, series y repeticiones. Luego cambia lo que quieras: cada sesión, ejercicio, serie y día es tuyo.',
  'Tailor my plan': 'Adaptar mi plan',
  'Build my own from scratch': 'Crear el mío desde cero',
  '1 session a week': '1 sesión por semana',
  '{n} sessions a week': '{n} sesiones por semana',
  'Answer the questions again': 'Responder otra vez las preguntas',
  'Change {session}': 'Cambiar {session}',
  'Edit': 'Editar',
  '{sets} rounds of {reps}': '{sets} rondas de {reps}',
  '{sets} sets × {reps} reps': '{sets} series × {reps} reps',
  'No exercises yet. Tap Edit to add some.': 'Aún no hay ejercicios. Toca Editar para añadir.',
  'It shows in your Journal on its day, ready for your weights.': 'Aparece en tu Diario ese día, lista para tus pesos.',
  'See it in your Journal': 'Verlo en tu Diario',
  'Log today’s workout': 'Registrar el entrenamiento de hoy',
  'Log it in your Journal': 'Registrarlo en tu Diario',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': 'El músculo se reconstruye entre sesiones, no durante ellas. Hoy basta con caminar o estirar.',
  'Add a session on {day}': 'Añadir una sesión el {day}',
  'Your sessions': 'Tus sesiones',
  'Not on a day': 'Sin día',
  'New session': 'Nueva sesión',
  'Sample days': 'Días de ejemplo',
  'Weights': 'Pesas',
  'Barbells, dumbbells, cables and machines': 'Barras, mancuernas, poleas y máquinas',
  'Your own body weight: floor, bar and dips': 'Tu propio peso: suelo, barra y fondos',
  'Squat, bench press and deadlift, heavy': 'Sentadilla, press de banca y peso muerto, pesado',
  'Conditioning': 'Acondicionamiento',
  'Jumps, sprints and circuits for fitness': 'Saltos, esprints y circuitos para la forma física',
  'Mobility & stretching': 'Movilidad y estiramientos',
  'Flexibility, joints and recovery': 'Flexibilidad, articulaciones y recuperación',
  'Moderate weights, 8 to 12 reps': 'Pesos moderados, de 8 a 12 repeticiones',
  'Get stronger': 'Ganar fuerza',
  'Heavy weights, 4 to 6 reps': 'Pesos altos, de 4 a 6 repeticiones',
  'Lighter weights, 12 to 15 reps, short rests': 'Pesos ligeros, de 12 a 15 repeticiones, descansos cortos',
  'Stay fit': 'Mantenerte en forma',
  'A bit of everything, 10 reps': 'Un poco de todo, 10 repeticiones',
  'Full gym': 'Gimnasio completo',
  'Pull-up bar': 'Barra de dominadas',
  'Dip bars': 'Barras paralelas',
  'Gymnastic rings': 'Anillas de gimnasia',
  'Core': 'Core',
  'Glutes': 'Glúteos',
  'Elbows': 'Codos',
  'Wrists': 'Muñecas',
  'Knees': 'Rodillas',
  'Push': 'Empuje',
  'Chest, shoulders, triceps': 'Pecho, hombros, tríceps',
  'Pull': 'Tirón',
  'Back, biceps, rear shoulders': 'Espalda, bíceps, hombros traseros',
  'Thighs, glutes, calves': 'Muslos, glúteos, pantorrillas',
  'Upper body': 'Tren superior',
  'Chest, back, shoulders, arms': 'Pecho, espalda, hombros, brazos',
  'Lower body': 'Tren inferior',
  'Thighs, glutes, core': 'Muslos, glúteos, core',
  'Full body A': 'Cuerpo completo A',
  'Every major muscle': 'Todos los músculos grandes',
  'Full body B': 'Cuerpo completo B',
  'Back, biceps, core': 'Espalda, bíceps, core',
  'Squat day': 'Día de sentadilla',
  'Squat, legs, core': 'Sentadilla, piernas, core',
  'Bench day': 'Día de banca',
  'Bench press, chest, triceps': 'Press de banca, pecho, tríceps',
  'Deadlift day': 'Día de peso muerto',
  'Deadlift, back, hamstrings': 'Peso muerto, espalda, isquiotibiales',
  'Bench & squat volume': 'Volumen de banca y sentadilla',
  'Bench press and squat, lighter': 'Press de banca y sentadilla, más ligeros',
  'Circuit A': 'Circuito A',
  'Whole body, heart and lungs': 'Todo el cuerpo, corazón y pulmones',
  'Circuit B': 'Circuito B',
  'Legs, power, heart and lungs': 'Piernas, potencia, corazón y pulmones',
  'Steady cardio': 'Cardio suave',
  'Heart and lungs, easy pace': 'Corazón y pulmones, ritmo tranquilo',
  'Hips & legs': 'Caderas y piernas',
  'Hips, hamstrings, quads, calves': 'Caderas, isquiotibiales, cuádriceps, pantorrillas',
  'Back & spine': 'Espalda y columna',
  'Spine, lower and middle back': 'Columna, zona lumbar y media espalda',
  'Shoulders & chest': 'Hombros y pecho',
  'Shoulders, chest, arms': 'Hombros, pecho, brazos',
  'Full flow': 'Flujo completo',
  'Every joint, gently': 'Todas las articulaciones, con suavidad',
  'Upper body B': 'Tren superior B',
  'Push B': 'Empuje B',
  'Pull B': 'Tirón B',
  'Traps': 'Trapecios',
  'Biceps': 'Bíceps',
  'Triceps': 'Tríceps',
  'Forearms': 'Antebrazos',
  'Quads': 'Cuádriceps',
  'Hamstrings': 'Isquiotibiales',
  'Calves': 'Pantorrillas',
  'No sessions on a day': 'Ninguna sesión en un día',
  'Put at least one session on a day of the week to start.': 'Pon al menos una sesión en un día de la semana para empezar.',
  'No rest day': 'Sin día de descanso',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': 'Todos los días tienen sesión. El músculo se reconstruye en los días de descanso; deja al menos uno.',
  'Rest days': 'Días de descanso',
  '{n} rest days a week give your muscles time to rebuild.': '{n} días de descanso a la semana dan tiempo a tus músculos para reconstruirse.',
  'Sessions run long': 'Sesiones demasiado largas',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions} duran unos {min} minutos, más que tus {max}. Quita una serie o un ejercicio.',
  'Fits your time': 'Cabe en tu tiempo',
  'Each session takes about {max} minutes or less, warm-up included.': 'Cada sesión dura unos {max} minutos o menos, con calentamiento.',
  'Some muscles get little work': 'Algunos músculos trabajan poco',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles} reciben menos de {n} series a la semana. Unas 10 a 20 series duras a la semana hacen crecer mejor un músculo.',
  'Enough sets': 'Series suficientes',
  'Every big muscle gets at least {n} hard sets a week.': 'Cada músculo grande recibe al menos {n} series duras a la semana.',
  'A lot for some muscles': 'Mucho para algunos músculos',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles} reciben más de 25 series a la semana, más de lo que la mayoría recupera.',
  'Once a week': 'Una vez por semana',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles} se entrenan solo un día. Repartir sus series en dos días a la semana suele funcionar mejor.',
  'Twice a week': 'Dos veces por semana',
  'Every big muscle is trained on at least two days.': 'Cada músculo grande se entrena al menos dos días.',
  'More pushing than pulling': 'Más empuje que tirón',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'Añade remos o dominadas: una espalda a la altura del pecho cuida los hombros.',
  'More pulling than pushing': 'Más tirón que empuje',
  'Add a press or push-ups to keep chest and back in balance.': 'Añade un press o flexiones para equilibrar pecho y espalda.',
  'Push and pull balanced': 'Empuje y tirón equilibrados',
  'Chest and back work are close, which is easy on the shoulders.': 'El trabajo de pecho y espalda es parecido, y eso cuida los hombros.',
  'Quads outwork hamstrings': 'Los cuádriceps trabajan más que los isquiotibiales',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'Añade una bisagra o un curl (peso muerto rumano, curl femoral): unos isquiotibiales fuertes protegen las rodillas.',
  'Legs balanced': 'Piernas equilibradas',
  'Front and back of the thighs get comparable work.': 'La parte delantera y trasera de los muslos trabajan parecido.',
  'Little recovery': 'Poca recuperación',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs}: los mismos músculos se entrenan fuerte dos días seguidos. Dales unas 48 horas.',
  'Time to recover': 'Tiempo para recuperarse',
  'No muscle is trained hard two days in a row.': 'Ningún músculo se entrena fuerte dos días seguidos.',
  'Breakfast': 'Desayuno',
  'Lunch': 'Almuerzo',
  'Dinner': 'Cena',
  'Snacks': 'Tentempiés',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': 'Tus alimentos',
  'Make “{name}” a food of your own': 'Crear «{name}» como alimento propio',
  'Make a food of your own': 'Crear un alimento propio',
  'For example, Grandma’s lentil soup': 'Por ejemplo, la sopa de lentejas de la abuela',
  'A serving': 'Una ración',
  'What a serving is': 'Qué es una ración',
  'Grams in a serving': 'Gramos por ración',
  'Values, as on the label': 'Valores, como en la etiqueta',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'Deja un campo vacío si no lo sabes; cuenta como desconocido, no como cero.',
  '{n} filled in': '{n} rellenados',
  'Tap again to delete this food': 'Toca otra vez para borrar este alimento',
  'Delete this food': 'Borrar este alimento',
  'Save changes': 'Guardar cambios',
  'Save this food': 'Guardar este alimento',
  'Your own food': 'Tu propio alimento',
  'No pop-ups, no nagging': 'Sin ventanas emergentes ni insistencias',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': 'Sin notificaciones sorpresa, sin permisos no deseados, sin ventanas emergentes molestas. La app nunca pide tu cámara, ubicación, contactos ni archivos. Los recordatorios están ahí si los quieres: solo pide enviar notificaciones cuando activas uno, y entonces solo envía los recordatorios que configuraste.',
  'Missing something? Tell us': '¿Echas algo en falta? Cuéntanoslo',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': 'Un alimento o un ejercicio que te gustaría ver, o una idea para mejorar la app. Leemos cada mensaje.',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'Cambia aquí a las hormonas y enzimas que fabrican tus órganos. Elige una, como la insulina, y el cuerpo señala el órgano que la fabrica, con los nutrientes que necesita.',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': 'Elige una para ver dónde se fabrica en el cuerpo, qué hace y los nutrientes que necesita. También puedes tocar un órgano, como el páncreas o la tiroides.',
  'Pick a hormone or enzyme to share it': 'Elige una hormona o enzima para compartirla',
  'Lit up on the body: {parts}': 'Iluminado en el cuerpo: {parts}',
  'Lit up on the body: the skin': 'Iluminado en el cuerpo: la piel',
  'Made in every cell, so there’s no one place on the body to point at.': 'Se fabrica en todas las células, así que no hay un único lugar del cuerpo que señalar.',
  'The glands that make it aren’t part of this 3D body.': 'Las glándulas que la fabrican no forman parte de este cuerpo 3D.',
  'about {kcal} kcal burned': 'unas {kcal} kcal quemadas',
  'Supporter': 'Colaborador',
  'Diamond': 'Diamante',
  'Gold': 'Oro',
  'You’re a Diamond supporter!': '¡Eres colaborador Diamante!',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'Gracias por mantener Body Atlas gratis. Todos los temas son tuyos y tu nombre irá en los créditos.',
  'You’re a Gold supporter!': '¡Eres colaborador Oro!',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'Gracias por mantener Body Atlas gratis. Todos los temas son tuyos.',
  'Men': 'Para hombres',
  'No data': 'Sin datos',
  'Other amino acids': 'Otros aminoácidos',
  'Per 3.5 oz': 'Por 3,5 oz',
  'per 3.5 oz': 'por 3,5 oz',
  'Who’s the plan for?': '¿Para quién es el plan?',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': 'Un plan para mujeres dedica más de la semana a glúteos, caderas y piernas, con un poco menos de descanso entre series, y sigue entrenando espalda, hombros y brazos.',
  'Women': 'Para mujeres',
  'Glutes & hamstrings': 'Glúteos e isquiotibiales',
  'Glutes & hamstrings B': 'Glúteos e isquiotibiales B',
  'Glutes, hamstrings, hips': 'Glúteos, isquiotibiales, caderas',
  'Legs & glutes': 'Piernas y glúteos',
  'Legs & glutes B': 'Piernas y glúteos B',
  'Back, shoulders, arms, chest': 'Espalda, hombros, brazos, pecho',
  'Glutes, legs, back, shoulders': 'Glúteos, piernas, espalda, hombros',
  'Glutes, legs, chest, back': 'Glúteos, piernas, pecho, espalda',
  'Pick where it hurts to share it': 'Elige dónde duele para compartirlo',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': 'Mira dónde duele en un cuerpo 3D, qué suele significar cada punto dolorido y cuándo ir al médico, en {name}. Es gratis en Google Play:',
  '{n} over the limit': '{n} por encima del límite',
  'All under the limit': 'Todo por debajo del límite',
  'of at most': 'de un máximo de',
  'as little as you can': 'lo menos posible',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': 'Las necesidades son por kg de peso corporal (OMS), para tu peso de la calculadora de necesidades o 70 kg.',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': 'Los azúcares son todos los azúcares del alimento; el límite de 50 g es para el azúcar añadido, así que es solo orientativo.',
  'Edit this food': 'Editar este alimento',
  '{session}, not logged yet': '{session}, aún sin registrar',
  'Training': 'Entrenamiento',
  'Nothing planned. Pick a session from your plan, or add an exercise.': 'Nada planeado. Elige una sesión de tu plan o añade un ejercicio.',
  'Use another session from your plan': 'Usar otra sesión de tu plan',
  'Use a session from your plan': 'Usar una sesión de tu plan',
  'Workout reminders': 'Recordatorios de entrenamiento',
  'On your training days at {time}.': 'Tus días de entrenamiento a las {time}.',
  'Want a reminder on the days you train?': '¿Quieres un recordatorio los días que entrenas?',
  'Remind me at': 'Recuérdamelo a las',
  'Earlier': 'Antes',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': 'A continuación, tu teléfono pregunta si Body Atlas puede enviar notificaciones. Se quedan en este teléfono y solo avisan de que toca entrenar.',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'Las notificaciones de Body Atlas están desactivadas. Actívalas en los ajustes de tu teléfono.',
  'Save the time': 'Guardar la hora',
  'Turn on reminders': 'Activar recordatorios',
  'Change the time': 'Cambiar la hora',
  'Remind me': 'Recuérdamelo',
  'Turn off': 'Desactivar',
  'Time to train: {session}': 'Hora de entrenar: {session}',
  '{n} exercises today. Your sets are ready in your Journal.': '{n} ejercicios hoy. Tus series te esperan en tu Diario.',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': 'Comido hoy',
  'Eaten yesterday': 'Comido ayer',
  'Eaten that day': 'Comido ese día',
  'Water you drank': 'Agua que bebiste',
  'Nothing logged with it that day.': 'Ese día no se registró nada que lo tenga.',
  'Keep under, a day': 'No pasar de esto al día',
  'The most to have, a day': 'Lo máximo al día',
  'Enough for you, a day': 'Suficiente para ti al día',
  'enough': 'suficiente',
  'keep under': 'no pasar',
  'the most': 'lo máximo',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': 'Las guías de salud aconsejan no pasar de esto cada día. Por encima, la barra se pone roja.',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'Es lo máximo seguro al día de suplementos y alimentos enriquecidos. La comida normal es segura, así que solo cuentan tus propios alimentos, como un multivitamínico.',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': 'Para el máximo al día solo cuenta el retinol: la vitamina A ya formada de los alimentos animales y los suplementos. El betacaroteno de las plantas no cuenta.',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'Es lo máximo al día que es seguro para casi todos, sumando comida y suplementos. Cualquier cantidad desde lo suficiente hasta ahí está bien.',
  'No safe maximum a day has been set for it.': 'No hay un máximo seguro al día establecido.',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': 'Míralo en un cuerpo en 3D, con los ejercicios que mejor lo trabajan, en {name}. Es gratis en Google Play:',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': 'Míralo en un cuerpo en 3D, con los nutrientes de los que depende, en {name}. Es gratis en Google Play:',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': 'Míralo en un cuerpo en 3D, con cada hueso y articulación nombrados, en {name}. Es gratis en Google Play:',
  'Pick an organ or an area to share it': 'Elige un órgano o una zona para compartirlo',
  'Pick a bone or joint to share it': 'Elige un hueso o una articulación para compartirlo',
  'Tips and facts': 'Consejos y datos',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    'Registro, o todos los alimentos',
  'Month, or list':
    'Mes, o lista',
  'Your plan, or every exercise':
    'Tu plan, o todos los ejercicios',
  'Your week':
    'Tu semana',
  'Nothing in {meal} yet.':
    'Aún no hay nada en {meal}.',
  'Already in {meal}:':
    'Ya en {meal}:',
  'Take {food} off {meal}':
    'Quitar {food} de {meal}',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    '¿Tomas un multivitamínico? Añádelo aquí una vez, con las cantidades de su etiqueta, y anótalo cada día para que cuenten sus vitaminas y minerales.',
  'Multivitamin':
    'Multivitamínico',
  '1 tablet':
    '1 tableta',
  'Set up a multivitamin':
    'Configurar un multivitamínico',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    'Mira lo que necesita y los alimentos más ricos en ello en {name}. Es gratis en Google Play:',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    'Los porcentajes grises son de un límite diario, para los nutrientes que conviene limitar; una marca roja es lo máximo seguro al día, y la barra se vuelve roja al llegar a ella. Fuente: USDA FoodData Central (alimento n.º {id}); las cantidades marcadas como estimación vienen de tablas publicadas.',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    'Los porcentajes grises son de un límite diario, para los nutrientes que conviene limitar; una marca roja es lo máximo seguro al día, y la barra se vuelve roja al llegar a ella. Fuente: calculado a partir de una receta típica con alimentos de USDA FoodData Central, así que las versiones caseras y de restaurante variarán.',
  'estimate':
    'estimación',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'El USDA no lo mide, así que las cantidades son estimaciones de {source}, para los alimentos que incluye.',
  'Secs':
    'Seg',
  'Body':
    'Cuerpo',
  'How to split the week':
    'Cómo repartir la semana',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    'Elige todo lo que tienes. Los ejercicios que no puedes hacer se cambian por otros que trabajan los mismos músculos.',
  'What your organs make to run the body, and the nutrients each one needs.':
    'Lo que fabrican tus órganos para que el cuerpo funcione, y los nutrientes que necesita cada uno.',
  '{n} past the upper limit':
    '{n} por encima del límite superior',
  'est.':
    'est.',
  'supplement limit {amount}':
    'límite de suplementos {amount}',
  'limit {amount}':
    'límite {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'Una marca roja en una barra es lo máximo seguro al día; la barra se vuelve roja cuando llegas a ella.',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    'Las cantidades marcadas como est. son estimaciones de tablas publicadas, para los alimentos que incluyen.',
  'Water':
    'Agua',
  'Add {amount} of water':
    'Añadir {amount} de agua',
  'Add your amount, {amount} of water':
    'Añadir tu cantidad, {amount} de agua',
  'Long press to change it':
    'Mantén pulsado para cambiarla',
  'Take off {amount}':
    'Quitar {amount}',
  'Water goal and reminders':
    'Meta de agua y recordatorios',
  'Remind me to drink through the day':
    'Recordarme beber a lo largo del día',
  'Next reminder at {time}':
    'Próximo recordatorio a las {time}',
  'Next reminder tomorrow at {time}':
    'Próximo recordatorio mañana a las {time}',
  'Daily goal':
    'Meta diaria',
  'Your amount':
    'Tu cantidad',
  'Reminders':
    'Recordatorios',
  'On':
    'Activados',
  'Turn on':
    'Activar',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '{n} al día, de {from} a {to}, unos {amount} cada uno. Toca «Añadir» en uno para contarlo.',
  'First':
    'Primero',
  'Last':
    'Último',
  'How many':
    'Cuántos',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    'Las cantidades diarias son las que necesitan tu edad y sexo (las ingestas dietéticas de referencia de EE. UU.), y las tuyas según la calculadora de necesidades. Información general, no consejo médico.',
  '{amount} water':
    '{amount} de agua',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'Todo lo que tienes, desde un gimnasio completo hasta nada, y cómo repartir la semana.',
  'Water reminders':
    'Recordatorios de agua',
  'Time for some water':
    'Hora de beber agua',
  'About {amount} now keeps you on track for {goal} today.':
    'Unos {amount} ahora te mantienen en camino hacia los {goal} de hoy.',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    'De qué están hechos los carbohidratos: almidón y azúcares para la energía, y fibra, de la que se alimenta tu intestino.',
  'Fats':
    'Grasas',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    'Los tipos de grasa de los alimentos. Tu cuerpo no puede fabricar ALA ni ácido linoleico, y fabrica muy poco EPA y DHA, así que vienen de la comida; las grasas saturadas y trans conviene mantenerlas bajas.',
  'Water, caffeine & more':
    'Agua, cafeína y más',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    'El agua, y lo que las bebidas y las plantas aportan además de nutrientes: cafeína, y oxalato y fitato, que retienen minerales.',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'La mayoría de la gente obtiene más que suficiente, y algunos bloquean otros nutrientes o dañan en grandes cantidades. Usa las listas para ver las mayores fuentes.',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    'Unos 2,7 L al día para las mujeres y 3,7 L para los hombres, entre bebidas y comida',
  'Starch':
    'Almidón',
  'Long chains of glucose':
    'Largas cadenas de glucosa',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    'Sin cantidad fija: es la mayor parte de los carbohidratos de los cereales, las papas y las legumbres',
  'Soluble fiber':
    'Fibra soluble',
  'The kind that forms a gel':
    'La que forma un gel',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    'Sin cantidad fija. Unos 5–10 g al día ayudan a bajar el colesterol LDL',
  'Insoluble fiber':
    'Fibra insoluble',
  'The kind that adds bulk':
    'La que da volumen',
  'No set amount: most fiber is this kind':
    'Sin cantidad fija: la mayor parte de la fibra es de este tipo',
  'Retinol (Preformed vitamin A)':
    'Retinol (vitamina A preformada)',
  'The ready-made vitamin A in animal foods':
    'La vitamina A ya lista de los alimentos animales',
  'Stay under 3,000 µg a day (the adult upper limit)':
    'No pasar de 3000 µg al día (el límite superior adulto)',
  'Vitamin B7 (Biotin)':
    'Vitamina B7 (biotina)',
  'Iodine':
    'Yodo',
  'Fluoride':
    'Flúor',
  'About 3 mg a day for women and 4 mg for men':
    'Unos 3 mg al día para las mujeres y 4 mg para los hombres',
  'Chromium':
    'Cromo',
  'Lycopene':
    'Licopeno',
  'The red in tomatoes':
    'El rojo de los tomates',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    'Sin cantidad fija. Los estudios relacionan unos 10 mg al día o más con beneficios para la salud',
  'Caffeine':
    'Cafeína',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    'Hasta 400 mg al día es seguro para la mayoría de los adultos sanos (FDA); 200 mg en el embarazo',
  'Oxalate':
    'Oxalato',
  'Oxalic acid':
    'Ácido oxálico',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    'No pasar de unos 200 mg al día, y 100 mg si has tenido cálculos renales (una guía, no un límite oficial)',
  'Phytate':
    'Fitato',
  'Phytic acid':
    'Ácido fítico',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    'No pasar de unos 1500 mg al día si dependes de las plantas para el hierro y el zinc (una guía, no un límite oficial)',
  'Made from methionine':
    'Se forma a partir de la metionina',
  'Made from phenylalanine':
    'Se forma a partir de la fenilalanina',
  'Barbell & plates':
    'Barra y discos',
  'Weight machines':
    'Máquinas de pesas',
  'Best for my days':
    'Lo mejor para mis días',
  'Full body':
    'Cuerpo completo',
  'Every muscle each session':
    'Todos los músculos en cada sesión',
  'Upper / lower':
    'Torso / pierna',
  'Upper body one day, legs the next':
    'Torso un día, piernas al siguiente',
  'Push / pull / legs':
    'Empuje / tirón / piernas',
  'Pushing muscles, pulling muscles, then legs':
    'Músculos de empuje, músculos de tirón y luego piernas',
  'Arnold split':
    'Rutina Arnold',
  'Chest & back, shoulders & arms, legs':
    'Pecho y espalda, hombros y brazos, piernas',
  'Body-part split':
    'Rutina por grupos',
  'Chest, back, shoulders, arms and legs, a day each':
    'Pecho, espalda, hombros, brazos y piernas, un día cada uno',
  'Chest, front shoulders, triceps':
    'Pecho, hombros delanteros, tríceps',
  'Lats, middle back, rear shoulders':
    'Dorsales, espalda media, hombros traseros',
  'Front, side and rear shoulders, traps':
    'Hombros delanteros, laterales y traseros, trapecios',
  'Biceps, triceps, forearms':
    'Bíceps, tríceps, antebrazos',
  'Chest & back':
    'Pecho y espalda',
  'Chest, back':
    'Pecho, espalda',
  'Shoulders & arms':
    'Hombros y brazos',
  'Shoulders, biceps, triceps':
    'Hombros, bíceps, tríceps',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'Vitaminas, minerales y más',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'Cada nutriente que te dio la comida del día, frente a lo que necesitas, en pestañas: carbohidratos, vitaminas, minerales, grasas, aminoácidos, agua y lo que conviene limitar. Una marca roja es lo máximo seguro al día. Toca un nutriente para ver los alimentos más ricos en él.',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'Las partes de tu cuerpo que más ayudó la comida del día, y los nutrientes que lo hicieron.',
  'Then, what it did for you':
    'Luego, lo que hizo por ti',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    'En cuanto anotes algo de comida, aparecen dos paneles bajo las comidas: cada vitamina y mineral que te dio frente a lo que necesitas, y las partes de tu cuerpo que alimentó.',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'Cambia aquí, o desliza hacia un lado, entre lo que comiste y todos los nutrientes y alimentos de la app, ordenados por lo que aportan.',
  'Today, or a day before':
    'Hoy, o un día anterior',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    'Retrocede con las flechas para anotar un día que se te pasó; todo lo de abajo sigue al día que se muestra.',
  'The day’s tally':
    'El balance del día',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'Calorías, proteínas, carbohidratos, fibra y grasas comidas hasta ahora. Indica tus necesidades diarias y cada una tendrá una barra que muestra cuánto llevas.',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    'Indica tu sexo, edad, altura, peso, lo activo que eres y tu objetivo, y toca Listo. Calcula tus calorías, proteínas, carbohidratos y grasas.',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'Toca un tamaño de vaso para contar lo que bebes. Mantén pulsada tu propia cantidad para cambiarla, y toca el engranaje para una meta diaria y recordatorios para beber.',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    'Toca Añadir alimento junto al nombre de una comida, busca cualquier alimento o uno que hayas creado, y elige la cantidad en raciones, gramos u onzas. Toca un alimento anotado para ver lo que te dio; con dos o más, Guardar como comida los vuelve a anotar de un toque.',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    'Ve tus días como un calendario, un mes a la vez, o como una lista de los días que anotaste. Toca aquí o desliza hacia un lado.',
  'Your month':
    'Tu mes',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'Un día que entrenaste se sombrea en rojo y muestra su primer ejercicio; una línea verde bajo un día indica comida anotada; hoy aparece con un círculo. Toca un día para abrir su página debajo. Las flechas llevan a otros meses.',
  'Your body weight':
    'Tu peso',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'Escribe aquí tu peso del día, en kg o lb según la app. Déjalo vacío los días que no te peses.',
  'The day’s training':
    'El entrenamiento del día',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    'Toca Entrenamiento para abrir el entrenamiento del día. La sesión que tu plan tiene ese día ya está rellenada: cambia cualquier peso o repeticiones, y marca cada serie al hacerla, o toca Todas las series hechas. Los números de la última vez aparecen con cada ejercicio, para que los superes.',
  'The day’s food':
    'La comida del día',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'Su línea muestra las calorías, la proteína y el agua del día. Ábrela para ver lo que comiste y lo que alimentó, o para añadir comida a ese día.',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'Cambia aquí, o desliza hacia un lado, entre tu semana de sesiones y todos los ejercicios de la app, por zona del cuerpo o por nombre.',
  'Five questions':
    'Cinco preguntas',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    'Tu objetivo y experiencia, los días y el tiempo que tienes, tu equipo, los músculos en los que centrarte y las zonas a cuidar. Con eso la app elige la división, los ejercicios, las series y las repeticiones.',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'Toca aquí para responderlas. Una semana de sesiones está lista al momento, y todo se puede cambiar después.',
  'Or build your own':
    'O crea el tuyo',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    '¿Prefieres elegir cada ejercicio tú? Empieza con una sesión vacía y añade ejercicios de la biblioteca, con tus propias series, repeticiones y pesos.',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'Cada día de entrenamiento muestra el número de su sesión, y hoy aparece con un círculo. Toca cualquier día para ver su sesión debajo, o un día de descanso para añadir una.',
  'The day’s session':
    'La sesión del día',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    'Sus ejercicios en orden, cada uno con sus series, repeticiones y peso inicial. Toca un ejercicio para ver cómo se hace, con imágenes; toca Editar para cambiar, añadir, quitar o reordenar ejercicios.',
  'Log it':
    'Anótala',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'Cuando entrenes, toca aquí. La sesión se abre en tu Diario con los pesos ya puestos: marca cada serie al hacerla.',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'Todas las sesiones del plan, con día o sin él. Abre una para cambiarle el nombre, moverla a otro día o cambiar sus ejercicios; Nueva sesión añade otra.',
  'Turn these on for a notification on your training days, at the time you pick.':
    'Actívalos para recibir una notificación los días que entrenas, a la hora que elijas.',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    'Cuenta tus series semanales de cada músculo y comprueba que cada uno se entrena dos veces, con 48 horas de descanso, y equilibrado entre empuje y tirón. Enumera todo lo que conviene cambiar.',
  'Start again':
    'Empezar de nuevo',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    '¿Cambió tu objetivo o tu equipo? Responde de nuevo las preguntas para un plan nuevo.',
  // --- The tour of the plan questions
  'How you train':
    'Cómo entrenas',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'Pesas, calistenia, powerlifting, acondicionamiento o movilidad: los ejercicios y las repeticiones del plan siguen el tipo de entrenamiento que elijas.',
  'Goal and experience':
    'Objetivo y experiencia',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'Las dos respuestas que el plan necesita sí o sí. Todo lo demás se rellena por ti y se puede cambiar.',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    'Cuántos días a la semana puedes entrenar, y durante cuánto tiempo. El número de sesiones y sus ejercicios se ajustan a lo que elijas.',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    'Toca Gimnasio completo o Sin equipo para empezar rápido, o elige cada cosa que tengas.',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    'Tus respuestas se guardan sobre la marcha. En cuanto elijas un objetivo y tu experiencia, toca aquí y tu semana estará lista.',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    'Pon los tuyos',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'Cambia las calorías o cómo se reparten entre proteínas, carbohidratos y grasas. Deja una casilla vacía para usar el valor de la calculadora.',
  'Between {min} and {max} kcal.':
    'Entre {min} y {max} kcal.',
  'Share of your calories':
    'Parte de tus calorías',
  'These add up to {total}%. Make them add up to 100% to use them.':
    'Suman {total}%. Haz que sumen 100% para usarlos.',
  'These add up to 100%.':
    'Suman 100%.',
  'Use the calculator’s numbers':
    'Usar los números de la calculadora',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'Escribe tu propia cantidad para cualquier nutriente. El registro de comidas y las páginas de alimentos se miden con ella. Deja una casilla vacía para usar la necesidad calculada para ti.',
  'Use the worked-out needs for all':
    'Usar en todos las necesidades calculadas',
  'Your own':
    'Tu valor',
  'At most {amount}':
    'Como máximo {amount}',
  'Or set your own calories below.':
    'O pon tus propias calorías abajo.',
  'Your own calories. The calculator worked out {kcal}.':
    'Tus propias calorías. La calculadora calculó {kcal}.',
  'Your own calories.':
    'Tus propias calorías.',
  "1 day trained": "1 día de entrenamiento",
  "1 set by you": "1 puesta por ti",
  "About {kcal} kcal burned": "Unas {kcal} kcal quemadas",
  "Add cardio": "Añadir cardio",
  "Add": "Añadir",
  "Basketball": "Baloncesto",
  "Between {min} and {max} minutes.": "Entre {min} y {max} minutos.",
  "Boxing": "Boxeo",
  "Calories burned": "Calorías quemadas",
  "Calories eaten": "Calorías ingeridas",
  "Change or remove it": "Cámbialo o quítalo",
  "Charts": "Gráficos",
  "Circuit or HIIT": "Circuito o HIIT",
  "Cycling": "Ciclismo",
  "Dance workout": "Baile fitness",
  "Days logged": "Días registrados",
  "Days trained": "Días entrenados",
  "Easy": "Suave",
  "Elliptical": "Elíptica",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "Todo lo que le has dicho a la app, en un solo lugar. Se queda en este teléfono, sin cuenta.",
  "Exercise bike": "Bicicleta estática",
  "Fill in your details above": "Rellena tus datos arriba",
  "Football (soccer)": "Fútbol",
  "Goal": "Objetivo",
  "Hard": "Intenso",
  "Hiking": "Senderismo",
  "How hard": "Intensidad",
  "How long": "Duración",
  "Jump rope": "Saltar la cuerda",
  "Last weighed": "Último peso",
  "Minutes": "Minutos",
  "Next week": "Semana siguiente",
  "No food logged in this time.": "No hay comida registrada en este periodo.",
  "No training logged in this time.": "No hay entrenamiento registrado en este periodo.",
  "No weight logged in this time.": "No hay peso registrado en este periodo.",
  "Not made yet": "Aún sin hacer",
  "Not yet": "Todavía no",
  "Off": "Desactivados",
  "Previous week": "Semana anterior",
  "Rowing machine": "Remo",
  "Running": "Correr",
  "Same as average": "Igual que la media",
  "Saved meals": "Comidas guardadas",
  "Ski machine": "Ergómetro de esquí",
  "Stair climber": "Escaladora",
  "Swimming": "Natación",
  "Tap a day to see its numbers.": "Toca un día para ver sus cifras.",
  "Tennis": "Tenis",
  "This week: {n} of {goal} active minutes": "Esta semana: {n} de {goal} minutos activos",
  "Training days": "Días de entrenamiento",
  "Training style": "Tipo de entrenamiento",
  "Use the calculator’s goal, {amount}": "Usar el objetivo de la calculadora, {amount}",
  "Very hard": "Muy intenso",
  "Walking": "Caminar",
  "Week of {date}": "Semana del {date}",
  "Week": "Semana",
  "What did you do?": "¿Qué hiciste?",
  "Worked out for you": "Calculados para ti",
  "Your journal": "Tu diario",
  "Your own foods": "Tus alimentos",
  "Your profile": "Tu perfil",
  "above": "por encima de la",
  "avg {amount}": "media {amount}",
  "below": "por debajo de la",
  "min": "min",
  "target {kcal}": "objetivo {kcal}",
  "{change} since {date}": "{change} desde el {date}",
  "{from}–{to} skips a minute": "{from}–{to} saltos por minuto",
  "{h} h {m} min": "{h} h {m} min",
  "{h} h": "{h} h",
  "{kcal} burned": "{kcal} quemadas",
  "{kcal} eaten": "{kcal} ingeridas",
  "{n} a day, {from} to {to}": "{n} al día, de {from} a {to}",
  "{n} a week": "{n} a la semana",
  "{n} days trained": "{n} días de entrenamiento",
  "{n} min": "{n} min",
  "{n} set by you": "{n} puestas por ti",
  "{percent}% {direction} average": "{percent}% {direction} media",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'kcal de más',
  'kcal left':
    'kcal restantes',
  '{eaten} eaten of {target} kcal':
    '{eaten} comidas de {target} kcal',
  'kcal eaten':
    'kcal comidas',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    'Completa la calculadora de necesidades para ver lo que quema tu cuerpo y cuánto comer.',
  'Work out your calories':
    'Calcula tus calorías',
  'What your body burns':
    'Lo que quema tu cuerpo',
  'About {kcal} kcal today, in three parts.':
    'Unas {kcal} kcal hoy, en tres partes.',
  'Resting burn':
    'Gasto en reposo',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    'Tu metabolismo: respirar, el latido, el cerebro y mantener el calor. Lo que quemarías tumbado todo el día.',
  'Daily activity':
    'Actividad diaria',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    'Moverte, trabajar y el ejercicio que cuenta tu nivel de actividad: {level}.',
  'Exercise logged today':
    'Ejercicio registrado hoy',
  'Workout {kcal} kcal':
    'Entrenamiento {kcal} kcal',
  'Cardio {kcal} kcal':
    'Cardio {kcal} kcal',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'Nada registrado aún. Registra un entrenamiento o cardio en Entrenar y aparecerá aquí.',
  'How your calories are set':
    'Cómo se fijan tus calorías',
  'Keeps your weight steady':
    'Mantiene tu peso estable',
  'Resting burn plus daily activity':
    'Gasto en reposo más actividad diaria',
  'Your own calories':
    'Tus propias calorías',
  'Lose {pace} a week':
    'Perder {pace} a la semana',
  'Gain {pace} a week':
    'Ganar {pace} a la semana',
  'Eating less than you burn':
    'Comer menos de lo que quemas',
  'Eating more than you burn':
    'Comer más de lo que quemas',
  'Added, since your activity level counts no exercise':
    'Sumado, porque tu nivel de actividad no cuenta ejercicio',
  'To eat today':
    'Para comer hoy',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    'Tienes puesto «casi siempre sentado», así que el ejercicio que registras se suma a las calorías del día: puedes comer eso de más y seguir en tu objetivo.',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    'Tu nivel de actividad ya cuenta el ejercicio que haces normalmente, así que lo que registras no se suma encima. Si entrenas más de lo que dice, elige un nivel más alto en la calculadora.',
  'Eaten so far':
    'Comido hasta ahora',
  'Eaten':
    'Comido',
  'Over':
    'De más',
  'Left':
    'Restante',
  'Change your details':
    'Cambiar tus datos',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'Estimaciones con la ecuación de Mifflin–St Jeor y el Compendio de Actividades Físicas. Información general, no consejo médico.',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    'La fibra que necesitas al día para tu edad y sexo. Completa la calculadora de necesidades para fijarla según tus calorías.',
  'Fill in the needs calculator to get your own target.':
    'Completa la calculadora de necesidades para tener tu propio objetivo.',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '14 g por cada 1000 kcal que comes, como aconsejan las Guías Alimentarias de EE. UU.',
  '{share}% of your calories, as you set it.':
    '{share} % de tus calorías, como lo fijaste.',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '{perKg} g por cada kg que pesas ({weight}), {share} % de tus calorías. Más al perder grasa o ganar músculo, para mantener y construir músculo.',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    '{share} % de tus calorías. La grasa transporta las vitaminas A, D, E y K y se necesita para fabricar hormonas.',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'El resto de tus calorías tras la proteína y la grasa: {share} %. Tu combustible principal para el cerebro y para entrenar.',
  'of {target} g':
    'de {target} g',
  'Target reached':
    'Objetivo alcanzado',
  '{amount} g to go, {percent} of the way':
    'Faltan {amount} g, llevas {percent}',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    'Son {kcal} kcal, el {percent} de las calorías que comiste.',
  'How your target is set':
    'Cómo se fija tu objetivo',
  'Work out your needs':
    'Calcula tus necesidades',
  'Where it came from':
    'De dónde vino',
  'Nothing logged yet.':
    'Nada registrado aún.',
  'See the foods richest in it':
    'Ver los alimentos más ricos en ello',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'Calorías, proteína, carbohidratos, fibra y grasa comidos hasta ahora, cada uno frente a lo que necesitas para tu objetivo. Toca uno para ver cómo se suma.',
  'Shows where your calories go':
    'Muestra a dónde van tus calorías',
  'Shows where it came from':
    'Muestra de dónde vino',
  'Your body makes these itself, so you don’t strictly need them from food.':
    'Tu cuerpo los fabrica por sí mismo, así que no los necesitas estrictamente de la comida.',
  'How fast to lose':
    'Qué tan rápido perder',
  'How fast to gain':
    'Qué tan rápido ganar',
  'About {kcal} kcal a day less than your body uses.':
    'Unas {kcal} kcal al día menos de lo que usa tu cuerpo.',
  'About {kcal} kcal a day more than your body uses.':
    'Unas {kcal} kcal al día más de lo que usa tu cuerpo.',
  '{amount} a week':
    '{amount} a la semana',
  'Target weight':
    'Peso objetivo',
  'That’s not under your weight now. To gain, pick Build muscle.':
    'No es menos que tu peso actual. Para ganar, elige Ganar músculo.',
  'That’s not over your weight now. To lose, pick Lose fat.':
    'No es más que tu peso actual. Para perder, elige Perder grasa.',
  'Optional':
    'Opcional',
  '{target} in about {weeks} weeks, around {date}.':
    '{target} en unas {weeks} semanas, hacia el {date}.',
  'That target is under the healthy weight range for your height.':
    'Ese objetivo está por debajo del rango de peso saludable para tu estatura.',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'Calorías: la energía que usa tu cuerpo en reposo (la ecuación de Mifflin–St Jeor), por lo activo que eres. Un kilo de grasa corporal tiene unas 7700 kcal (una libra, unas 3500), así que perder 0,5 kg a la semana requiere unas 550 kcal menos al día, y ganar requiere más.',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    'Fijado en {kcal} kcal, lo mínimo aconsejado sin un médico, así que unos {pace} a la semana en vez de {wanted}.',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '{difference} kcal por debajo de las {maintenance} que mantienen tu peso estable: unos {pace} a la semana.',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '{difference} kcal por encima de las {maintenance} que mantienen tu peso estable: unos {pace} a la semana. Combínalo con entrenamiento de fuerza.',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    'Es más del 1 % de tu peso a la semana. Perder más rápido suele costar músculo y cuesta más mantenerlo.',
  'Time to update':
    'Hora de actualizar',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'Esta versión de la app está desactualizada. Actualízala desde Google Play para seguir: tu diario, tu plan y tus ajustes quedan como están.',
  'Update now':
    'Actualizar ahora',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    'Los 9 componentes de las proteínas que tu cuerpo no puede fabricar, y luego los demás, que fabrica él mismo. Suficiente proteína de alimentos variados los cubre.',
  '1 serving': '1 ración',
  '{n} servings': '{n} raciones',
  'Day {n}': 'Día {n}',
  'Share this day': 'Compartir este día',
  '1 session every {d} days': '1 sesión cada {d} días',
  '{n} sessions every {d} days': '{n} sesiones cada {d} días',
  'Share {session}': 'Compartir {session}',
  'Repeats': 'Se repite',
  'Every week': 'Cada semana',
  'Every few days': 'Cada pocos días',
  'Fewer days': 'Menos días',
  'Every {d} days': 'Cada {d} días',
  'More days': 'Más días',
  'rest {n} s': 'descanso {n} s',
  'No exercises yet.': 'Aún no hay ejercicios.',
  '1 set': '1 serie',
  '{n} sets': '{n} series',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{n} días de descanso cada {d} días dan tiempo a tus músculos para reconstruirse.',
  'Add a session on day {n}': 'Añadir una sesión el día {n}',
};

/** Counted nouns, as in "12 exercises": the form for each plural category, with {n} for the number. */
export const NOUNS = {
  exercise: { one: '{n} ejercicio', other: '{n} ejercicios' },
  muscle: { one: '{n} músculo', other: '{n} músculos' },
  'muscle group': { one: '{n} grupo muscular', other: '{n} grupos musculares' },
  'body area': { one: '{n} zona del cuerpo', other: '{n} zonas del cuerpo' },
  nutrient: { one: '{n} nutriente', other: '{n} nutrientes' },
  food: { one: '{n} alimento', other: '{n} alimentos' },
  video: { one: '{n} video', other: '{n} videos' },
  card: { one: '{n} carta', other: '{n} cartas' },
};

/** Everyday Spanish words for the muscle groups, by group id, so searching in Spanish finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: 'pecho pectorales pectoral',
  shoulders: 'hombros hombro deltoides',
  biceps: 'bíceps biceps brazo',
  triceps: 'tríceps triceps brazo',
  forearms: 'antebrazos antebrazo mano manos agarre muñeca',
  abdominals: 'abdomen abdominales abs barriga core six pack',
  neck: 'cuello',
  traps: 'trapecio trapecios',
  middle_back: 'espalda media espalda',
  lats: 'dorsales dorsal espalda',
  lower_back: 'espalda baja lumbares lumbar espalda',
  glutes: 'glúteos gluteos glúteo pompas nalgas trasero',
  abductors: 'abductores cadera externa',
  adductors: 'aductores muslo interno entrepierna',
  quadriceps: 'cuádriceps cuadriceps muslo pierna',
  hamstrings: 'isquiotibiales femorales muslo posterior pierna',
  calves: 'pantorrillas pantorrilla gemelos chamorro pierna',
};
