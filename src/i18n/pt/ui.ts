// Brazilian Portuguese for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- pt` lists any text missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  // --- Home -------------------------------------------------------------------------
  'Saved, {n} items': 'Salvos, {n} itens',
  'About and credits': 'Sobre e créditos',
  'Pick a part of the body to train or feed, or start from a nutrient.':
    'Escolha uma parte do corpo para treinar ou nutrir, ou comece por um nutriente.',
  'Body Anatomy': 'Anatomia do corpo',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'Explore músculos, órgãos e ossos em 3D. Escolha músculos para ver exercícios, ou órgãos para ver os nutrientes de que eles precisam.',
  Exercises: 'Exercícios',
  'Pick a muscle group, then the exact muscle, and get the best exercises for it.':
    'Escolha um grupo muscular, depois o músculo exato, e veja os melhores exercícios para ele.',
  'Nutrients & Foods': 'Nutrientes e alimentos',
  'Pick a nutrient your body needs and see the foods richest in it.':
    'Escolha um nutriente de que seu corpo precisa e veja os alimentos mais ricos nele.',
  'Themes & badges': 'Temas e selos',
  '{n} of {total} themes unlocked': '{n} de {total} temas desbloqueados',
  'About, sources & credits': 'Sobre, fontes e créditos',
  // The main menu as plates, and the tabs along the bottom.
  Plates: 'Pranchas',
  'Key to the plates': 'Legenda das pranchas',
  Anatomy: 'Anatomia',
  Home: 'Início',
  'The tabs': 'As abas',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'Estas abas levam você a cada parte do app de qualquer lugar, e Início traz você de volta para cá.',
  Language: 'Idioma',
  'Names of exercises, muscles, bones and aches': 'Nomes de exercícios, músculos, ossos e dores',
  'Keep in English': 'Manter em inglês',
  'Follow the language': 'Seguir o idioma',
  'Descriptions, exercise instructions and food names are translated either way.':
    'Descrições, instruções dos exercícios e nomes dos alimentos são traduzidos de qualquer forma.',
  Done: 'Pronto',
  'Macro calculator': 'Calculadora de macros',
  Saved: 'Salvos',

  // --- Exercises ---------------------------------------------------------------------
  'Search {things}': 'Buscar entre {things}',
  'Search exercises': 'Buscar exercícios',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    'Busque um exercício acima, ou escolha uma região para ver os melhores exercícios dela e depois refine para um grupo muscular ou um único músculo.',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    'Nenhum exercício corresponde a “{query}”. Tente uma palavra mais simples, como “rosca” ou “agachamento”.',
  'Muscle group': 'Grupo muscular',
  'Unknown training area.': 'Região de treino desconhecida.',
  'Muscle groups': 'Grupos musculares',
  All: 'Todos',
  Muscles: 'Músculos',
  'Muscles of the {group}': 'Músculos do grupo {group}',
  '{n} best for this muscle': '{n} melhores para este músculo',
  '{n} best for your picks': '{n} melhores para sua escolha',
  'Reset filters': 'Limpar filtros',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Os destaques, os exercícios mais eficazes para o que você escolheu, vêm primeiro. Depois, os exercícios que focam especialmente seus músculos, em seguida o resto do grupo, com os alongamentos por último.',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'Primeiro vêm os exercícios que focam especialmente seus músculos, depois o resto do grupo, com os alongamentos por último.',
  'No exercises match these filters. Try removing one.':
    'Nenhum exercício corresponde a esses filtros. Tente remover um.',
  'Top pick': 'Destaque',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    'Calistenia é treino de força com o peso do próprio corpo, no chão, na barra fixa, nas argolas ou nas paralelas. Além das flexões e das barras fixas, ela evolui para habilidades como a parada de mão, o muscle-up, o front lever e a planche: a aba Progressão de cada exercício mostra os passos.',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    'Treino de flexibilidade: alongamentos, exercícios de mobilidade e força no fim da sua amplitude. Alongue com o corpo aquecido, vá devagar e nunca até sentir dor, e segure os alongamentos por 30–60 segundos, na maioria dos dias. A aba Progressão mostra os passos rumo ao espacate e à ponte.',

  // Exercise page.
  'This exercise could not be found.': 'Não foi possível encontrar este exercício.',
  Equipment: 'Equipamento',
  Level: 'Nível',
  Type: 'Tipo',
  Movement: 'Movimento',
  'Compound (several joints)': 'Composto (várias articulações)',
  'Isolation (one joint)': 'Isolado (uma articulação)',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    'Comece leve e capriche na execução. Pare se sentir uma dor aguda e consulte um médico ou fisioterapeuta se tiver alguma lesão ou problema de saúde.',
  'From wger.de · by {author}': 'Do wger.de · por {author}',
  'Especially targets': 'Foca especialmente',
  'Main muscles': 'Músculos principais',
  'Also works': 'Também trabalha',
  'How to do it': 'Como fazer',
  Variations: 'Variações',
  'Explosive versions': 'Versões explosivas',
  'Once the regular version is easy, these build power. Land softly.':
    'Quando a versão normal ficar fácil, estas desenvolvem potência. Aterrisse com suavidade.',
  'Ways to make it harder': 'Formas de deixar mais difícil',
  'Progression: {name}': 'Progressão: {name}',
  Easier: 'Mais fácil',
  'You are here': 'Você está aqui',
  Harder: 'Mais difícil',
  'Start position': 'Posição inicial',
  'End position': 'Posição final',
  'Testing pictures': 'Imagens de teste',
  'How to': 'Como fazer',
  Progress: 'Progressão',

  // Exercise options.
  'No equipment': 'Sem equipamento',
  Dumbbells: 'Halteres',
  Barbell: 'Barra',
  'Gym machines': 'Máquinas',
  Kettlebells: 'Kettlebells',
  Bands: 'Elásticos',
  Other: 'Outros',
  Strength: 'Força',
  Stretching: 'Alongamento',
  Cardio: 'Cardio',
  Calisthenics: 'Calistenia',
  Flexibility: 'Flexibilidade',
  'Cable machine': 'Polia',
  Machine: 'Máquina',
  'Resistance bands': 'Elásticos',
  'Medicine ball': 'Medicine ball',
  'Foam roller': 'Rolo de liberação',
  'Other equipment': 'Outros equipamentos',
  Powerlifting: 'Powerlifting',
  'Olympic lifting': 'Levantamento olímpico',
  Beginner: 'Iniciante',
  Intermediate: 'Intermediário',
  Advanced: 'Avançado',

  // Training areas.
  Chest: 'Peito',
  Back: 'Costas',
  Shoulders: 'Ombros',
  Arms: 'Braços',
  Abs: 'Abdômen',
  'Glutes & hips': 'Glúteos e quadril',
  Legs: 'Pernas',
  Neck: 'Pescoço',

  // --- Foods ------------------------------------------------------------------------
  'Search foods': 'Buscar alimentos',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    'Busque um alimento acima, ou escolha um nutriente para ver os alimentos mais ricos nele.',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    'As quantidades diárias são os Valores Diários da FDA para adultos. Informação geral, não é orientação médica.',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    'Nenhum alimento corresponde a “{query}”. Tente uma palavra mais simples, como “feijão” ou “queijo”.',
  Nutrients: 'Nutrientes',
  'Your needs: {kcal} kcal a day': 'Sua necessidade: {kcal} kcal por dia',
  'Adjust to your body’s needs': 'Ajuste às necessidades do seu corpo',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g':
    'Proteína {protein} g · Carboidratos {carbs} g · Gordura {fat} g',
  'Work out how much protein, carbs and fat you need each day.':
    'Calcule quanta proteína, carboidrato e gordura você precisa por dia.',
  'For you {amount}': 'Para você {amount}',
  'Limit {amount}': 'Limite {amount}',
  'Daily {amount}': 'Diário {amount}',
  'Keep low': 'Manter baixo',
  Foods: 'Alimentos',

  // Nutrient page.
  'Unknown nutrient.': 'Nutriente desconhecido.',
  'Your daily need: {amount}.': 'Sua necessidade diária: {amount}.',
  'From the macro calculator; percentages below are of this amount.':
    'Da calculadora de macros; as porcentagens abaixo são em relação a essa quantidade.',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    'Limite diário: {amount}. Estes são os alimentos com mais dele; as porcentagens são em relação ao limite.',
  'Keep it as low as you can. These are the foods highest in it.':
    'Mantenha o mais baixo possível. Estes são os alimentos com mais dele.',
  'Daily Value: {amount}. Percentages below are of this amount.':
    'Valor Diário: {amount}. As porcentagens abaixo são em relação a essa quantidade.',
  'There is no official Daily Value for this nutrient.': 'Não há Valor Diário oficial para este nutriente.',
  '{foods}, highest first': '{foods}, do maior para o menor',
  '{foods}, richest first': '{foods}, dos mais ricos primeiro',
  Affordability: 'Preço acessível',
  'Per 100 kcal':
    'Por 100 kcal',
  'per 100 kcal':
    'por 100 kcal',
  'Less salt, sugar & fat':
    'Menos sal, açúcar e gordura',
  'Only foods not high in salt, sugar or saturated fat':
    'Só alimentos que não são ricos em sal, açúcar ou gordura saturada',
  'Complete protein':
    'Proteína completa',
  'Only foods whose protein is complete':
    'Só alimentos com proteína completa',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '“Menos sal, açúcar e gordura” deixa de fora os alimentos que os rótulos do Reino Unido marcam como altos em algum deles: mais de 1,5 g de sal, 22,5 g de açúcares ou 5 g de gordura saturada por 100 g (metade para bebidas).',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '“Por 100 kcal” mostra quais alimentos dão mais pelas suas calorias; os que quase não têm, como café preto, ficam de fora.',
  'No foods match these filters. Try turning one off or picking another diet.':
    'Nenhum alimento corresponde a esses filtros. Tente desligar um deles ou escolher outra dieta.',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    'Os alimentos acessíveis costumam custar pouco por porção em comparação com outros; os preços variam conforme o país e a estação. Os alimentos populares são os que as pessoas mais comem para obter este nutriente.',
  'Only foods that usually cost little': 'Só alimentos que costumam custar pouco',
  Popular: 'Populares',
  'Only the foods people most often eat for this nutrient': 'Só os alimentos que as pessoas mais comem para este nutriente',
  'Source: USDA FoodData Central. General information, not medical advice.':
    'Fonte: USDA FoodData Central. Informação geral, não é orientação médica.',
  'What it does': 'O que ele faz',
  Tips: 'Dicas',
  'Good to know': 'Bom saber',
  'Show less': 'Mostrar menos',
  'Show more': 'Mostrar mais',
  'Avoid in the same meal': 'Evite na mesma refeição',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'Você não precisa cortá-los. Só consuma em outro horário quando este nutriente for importante para você.',
  'per 100 g': 'por 100 g',
  'of limit': 'do limite',
  'of your need': 'da sua necessidade',
  DV: 'VD',
  Pescatarian: 'Pescetariano',
  Vegetarian: 'Vegetariano',
  Vegan: 'Vegano',
  Cheap: 'Barato',
  Moderate: 'Médio',
  Pricey: 'Caro',

  // Food page.
  'This food could not be found.': 'Não foi possível encontrar este alimento.',
  'Popular for': 'Popular como fonte de',
  'Popular for: {nutrients}': 'Popular como fonte de {nutrients}',
  'One serving: {serving}': 'Uma porção: {serving}',
  '{kcal} kcal per serving': '{kcal} kcal por porção',
  '{kcal} kcal per 100 g': '{kcal} kcal por 100 g',
  '{percent} of your {kcal} kcal a day': '{percent} das suas {kcal} kcal diárias',
  '% = share of a day: of your own needs from the macro calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '% = parte de um dia: das suas próprias necessidades, pela calculadora de macros, para proteína, carboidratos, gordura e fibras, e do Valor Diário para o resto.',
  '% = share of the Daily Value.': '% = parte do Valor Diário.',
  'Grey percentages are of a daily limit, for nutrients to keep low. Source: USDA FoodData Central (food #{id}).':
    'As porcentagens em cinza são de um limite diário, para nutrientes que devem ficar baixos. Fonte: USDA FoodData Central (alimento nº {id}).',
  'Protein, carbs, fat and fiber: % of your own daily needs':
    'Proteína, carboidratos, gordura e fibras: % das suas próprias necessidades diárias',
  '% of the standard Daily Value': '% do Valor Diário padrão',
  Adjust: 'Ajustar',
  'Use your needs': 'Usar suas necessidades',
  'Complete protein.': 'Proteína completa.',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'A proteína dele tem todos os aminoácidos essenciais nas quantidades de que seu corpo precisa.',
  'Nearly complete protein.': 'Proteína quase completa.',
  'Lowest in {amino}:': 'Menor em {amino}:',
  '{percent} of what you need per gram of protein.': '{percent} do que você precisa por grama de proteína.',
  'Pair it with foods rich in {amino}.': 'Combine com alimentos ricos em {amino}.',
  'Per serving': 'Por porção',
  'Per 100 g': 'Por 100 g',
  'Types of fat': 'Tipos de gordura',
  'Protein quality & amino acids': 'Qualidade da proteína e aminoácidos',

  // Food groups and diets.
  Vegetables: 'Verduras e legumes',
  Fruits: 'Frutas',
  'Beans & legumes': 'Feijões e leguminosas',
  'Nuts & seeds': 'Castanhas e sementes',
  Grains: 'Grãos e cereais',
  'Dairy & eggs': 'Laticínios e ovos',
  Meat: 'Carnes',
  Poultry: 'Aves',
  'Fish & seafood': 'Peixes e frutos do mar',
  'Herbs & spices': 'Ervas e especiarias',
  'Fats & oils': 'Gorduras e óleos',
  'Snacks & sweets': 'Lanches e doces',
  Drinks: 'Bebidas',
  'Sauces & condiments': 'Molhos e condimentos',
  'Contains meat': 'Contém carne',

  // Units.
  g: 'g',
  mg: 'mg',
  µg: 'µg',
  kcal: 'kcal',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'Para o seu treino',
  'Nothing found here.': 'Nada encontrado aqui.',
  'General information, not medical advice.': 'Informação geral, não é orientação médica.',
  'Hormones & enzymes': 'Hormônios e enzimas',
  Hormones: 'Hormônios',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    'Mensageiros que suas glândulas enviam pelo sangue. A comida não consegue subir ainda mais níveis saudáveis, mas a falta de um nutriente pode baixá-los.',
  Enzymes: 'Enzimas',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    'Proteínas que fazem a química do seu corpo funcionar. Muitas só trabalham com uma vitamina ou um mineral ligado a elas.',
  'Thyroid hormones': 'Hormônios da tireoide',
  'T4 and T3, made by the thyroid gland': 'T4 e T3, produzidos pela glândula tireoide',
  Insulin: 'Insulina',
  'Made by the pancreas': 'Produzida pelo pâncreas',
  'Cortisol and adrenaline': 'Cortisol e adrenalina',
  'Made by the adrenal glands': 'Produzidos pelas glândulas suprarrenais',
  'Serotonin and melatonin': 'Serotonina e melatonina',
  'Made in the gut, the brain and the pineal gland': 'Produzidas no intestino, no cérebro e na glândula pineal',
  'Vitamin D hormone': 'Hormônio da vitamina D',
  'Calcitriol, made by the skin, liver and kidneys': 'Calcitriol, produzido pela pele, pelo fígado e pelos rins',
  'Estrogen and progesterone': 'Estrogênio e progesterona',
  'Made by the ovaries': 'Produzidos pelos ovários',
  Testosterone: 'Testosterona',
  'Made by the testes, and a little by the ovaries': 'Produzida pelos testículos, e um pouco pelos ovários',
  'Digestive enzymes': 'Enzimas digestivas',
  'From the mouth, stomach, pancreas and gut': 'Da boca, do estômago, do pâncreas e do intestino',
  'Energy-making enzymes': 'Enzimas que produzem energia',
  'In every cell': 'Em todas as células',
  'Antioxidant enzymes': 'Enzimas antioxidantes',
  'Collagen-making enzymes': 'Enzimas que formam colágeno',
  'In skin, tendons, bones and blood vessels': 'Na pele, nos tendões, nos ossos e nos vasos sanguíneos',
  'Clotting enzymes': 'Enzimas da coagulação',
  'Made in the liver, working in the blood': 'Produzidas no fígado, atuando no sangue',
  'DNA-copying enzymes': 'Enzimas que copiam o DNA',
  'In every growing cell': 'Em toda célula em crescimento',

  // --- Macro calculator --------------------------------------------------------------
  '{feet} ft {inches} in': '{feet} pés {inches} pol',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'Ajuste os macronutrientes ao seu corpo. Preencha seus dados para uma estimativa do que você precisa por dia.',
  'Your details': 'Seus dados',
  Units: 'Unidades',
  Sex: 'Sexo',
  'The calorie formula is a little different for men and women.':
    'A fórmula de calorias é um pouco diferente para homens e mulheres.',
  Age: 'Idade',
  'This calculator is for ages {min} to {max}.': 'Esta calculadora é para idades de {min} a {max} anos.',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'Você ainda está crescendo, então estas calorias mantêm seu peso estável: na sua idade, comer menos para perder peso não é recomendado sem um médico.',
  'Worked out with the formula for teenagers, which allows for growing.': 'Calculado com a fórmula para adolescentes, que leva em conta o crescimento.',
  years: 'anos',
  Height: 'Altura',
  'Between {min} and {max}.': 'Entre {min} e {max}.',
  'Between {min} and {max} cm.': 'Entre {min} e {max} cm.',
  ft: 'pés',
  in: 'pol',
  cm: 'cm',
  Weight: 'Peso',
  'Between {min} and {max} lb.': 'Entre {min} e {max} lb.',
  'Between {min} and {max} kg.': 'Entre {min} e {max} kg.',
  lb: 'lb',
  kg: 'kg',
  'How active are you?': 'Quão ativo você é?',
  'Your goal': 'Seu objetivo',
  'How it’s worked out': 'Como é calculado',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. Losing fat takes off 20%; building muscle adds 10%.':
    'Calorias: a energia que seu corpo gasta em repouso (a equação de Mifflin–St Jeor), multiplicada pelo seu nível de atividade. Para perder gordura, tira-se 20%; para ganhar músculo, somam-se 10%.',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'Proteína: 1,0–1,8 g por kg de peso corporal, mais quanto mais ativo você for, e pelo menos 1,6 g enquanto perde gordura ou ganha músculo. Gordura: cerca de 30% das calorias. Carboidratos: o restante. Fibras: 14 g a cada 1.000 kcal.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'Estas são estimativas para adultos saudáveis. Se o seu peso não mudar como você espera em 2–3 semanas, ajuste em cerca de 200 kcal. Não é orientação médica: se você estiver grávida, amamentando ou tiver algum problema de saúde, consulte um médico ou nutricionista.',
  'Your daily needs': 'Suas necessidades diárias',
  'Fill in your details below to see the calories, protein, carbs, fat and fiber you need each day.':
    'Preencha seus dados abaixo para ver as calorias, proteínas, carboidratos, gorduras e fibras de que você precisa por dia.',
  'Keeps your weight steady.': 'Mantém seu peso estável.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'Seu corpo precisa disso só para manter o mesmo peso, então não é recomendado comer menos sem acompanhamento médico.',
  '{difference} kcal under the {maintenance} that keep your weight steady, for a slow, steady loss.':
    '{difference} kcal abaixo das {maintenance} que mantêm seu peso estável, para uma perda lenta e constante.',
  '{difference} kcal over the {maintenance} that keep your weight steady. Pair it with strength training.':
    '{difference} kcal acima das {maintenance} que mantêm seu peso estável. Combine com treino de força.',
  'kcal a day': 'kcal por dia',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'Seu peso já está abaixo da faixa saudável para a sua altura. Não é recomendado perder mais: converse com um médico.',
  'Shows the foods richest in {nutrient}': 'Mostra os alimentos mais ricos em {nutrient}',
  'For digestion and feeling full': 'Para a digestão e a saciedade',
  '{perKg} g per kg · {share}% of calories': '{perKg} g por kg · {share}% das calorias',
  '{share}% of calories': '{share}% das calorias',
  '{label} in {unit}': '{label} em {unit}',
  'kg · cm': 'kg · cm',
  'lb · ft': 'lb · pés',
  Female: 'Feminino',
  Male: 'Masculino',
  'Mostly sitting': 'Sedentário',
  'Desk job, little or no exercise': 'Trabalho sentado, pouco ou nenhum exercício',
  'Lightly active': 'Pouco ativo',
  'Exercise 1–3 days a week, or on your feet a lot': 'Exercício 1–3 dias por semana, ou muito tempo em pé',
  Active: 'Ativo',
  'Exercise 3–5 days a week': 'Exercício 3–5 dias por semana',
  'Very active': 'Muito ativo',
  'Hard exercise 6–7 days a week': 'Exercício intenso 6–7 dias por semana',
  Athlete: 'Atleta',
  'Training twice a day, or a physical job plus exercise': 'Treino duas vezes por dia, ou trabalho braçal mais exercício',
  'Lose fat': 'Perder gordura',
  Maintain: 'Manter',
  'Build muscle': 'Ganhar músculo',

  // --- Nutrients --------------------------------------------------------------------
  Macronutrients: 'Macronutrientes',
  'The nutrients you need in grams: your energy and building blocks.':
    'Os nutrientes de que você precisa em gramas: sua energia e seus blocos de construção.',
  Vitamins: 'Vitaminas',
  'Needed in small amounts. Your body can’t make most of them.':
    'Necessárias em pequenas quantidades. Seu corpo não consegue produzir a maioria delas.',
  Minerals: 'Minerais',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    'Formam ossos e sangue e mantêm nervos, músculos e líquidos em equilíbrio.',
  'Essential fats': 'Gorduras essenciais',
  'Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so these come from food.':
    'Seu corpo não produz ALA nem ácido linoleico, e produz só um pouco de EPA e DHA, então eles vêm da alimentação.',
  'Essential amino acids': 'Aminoácidos essenciais',
  'The 9 protein building blocks your body can’t make. Enough protein from varied foods covers them.':
    'Os 9 blocos de construção da proteína que seu corpo não produz. Proteína suficiente de alimentos variados dá conta deles.',
  'Most people get more than enough of these. Use the lists to spot the biggest sources.':
    'A maioria das pessoas consome mais do que o suficiente destes. Use as listas para identificar as maiores fontes.',
  Protein: 'Proteína',
  Carbohydrates: 'Carboidratos',
  Fiber: 'Fibras',
  Sugars: 'Açúcares',
  'Added: under 50 g': 'Adicionados: menos de 50 g',
  Fat: 'Gordura',
  'Total fat': 'Gordura total',
  'Vitamin A (Retinol)': 'Vitamina A (Retinol)',
  'Vitamin B1 (Thiamin)': 'Vitamina B1 (Tiamina)',
  'Vitamin B2 (Riboflavin)': 'Vitamina B2 (Riboflavina)',
  'Vitamin B3 (Niacin)': 'Vitamina B3 (Niacina)',
  'Vitamin B5 (Pantothenic acid)': 'Vitamina B5 (Ácido pantotênico)',
  'Vitamin B6 (Pyridoxine)': 'Vitamina B6 (Piridoxina)',
  'Vitamin B9 (Folate)': 'Vitamina B9 (Folato)',
  'Folic acid in supplements and fortified foods': 'Ácido fólico em suplementos e alimentos fortificados',
  'Vitamin B12 (Cobalamin)': 'Vitamina B12 (Cobalamina)',
  'Vitamin C (Ascorbic acid)': 'Vitamina C (Ácido ascórbico)',
  'Vitamin D (Calciferol)': 'Vitamina D (Calciferol)',
  'Vitamin E (Tocopherol)': 'Vitamina E (Tocoferol)',
  'Vitamin K (Phylloquinone)': 'Vitamina K (Filoquinona)',
  Choline: 'Colina',
  'Grouped with the B vitamins': 'Agrupada com as vitaminas do complexo B',
  Calcium: 'Cálcio',
  Phosphorus: 'Fósforo',
  Magnesium: 'Magnésio',
  Potassium: 'Potássio',
  Sodium: 'Sódio',
  Iron: 'Ferro',
  Zinc: 'Zinco',
  Copper: 'Cobre',
  Manganese: 'Manganês',
  Selenium: 'Selênio',
  'Saturated fat': 'Gordura saturada',
  'Monounsaturated fat': 'Gordura monoinsaturada',
  'Polyunsaturated fat': 'Gordura poli-insaturada',
  'Trans fat': 'Gordura trans',
  Cholesterol: 'Colesterol',
  'Omega-3 ALA (Alpha-linolenic acid)': 'Ômega-3 ALA (Ácido alfa-linolênico)',
  'The plant omega-3': 'O ômega-3 vegetal',
  'About 1.1–1.6 g': 'Cerca de 1,1–1,6 g',
  'Omega-3 EPA + DHA': 'Ômega-3 EPA + DHA',
  'The fish omega-3s': 'Os ômega-3 dos peixes',
  'About 250–500 mg': 'Cerca de 250–500 mg',
  'Omega-6 (Linoleic acid)': 'Ômega-6 (Ácido linoleico)',
  'About 12–17 g': 'Cerca de 12–17 g',
  Histidine: 'Histidina',
  Isoleucine: 'Isoleucina',
  'Branched-chain amino acid (BCAA)': 'Aminoácido de cadeia ramificada (BCAA)',
  Leucine: 'Leucina',
  Lysine: 'Lisina',
  Methionine: 'Metionina',
  Phenylalanine: 'Fenilalanina',
  Threonine: 'Treonina',
  Tryptophan: 'Triptofano',
  Valine: 'Valina',
  Alanine: 'Alanina',
  Arginine: 'Arginina',
  'Aspartic acid': 'Ácido aspártico',
  Cystine: 'Cistina',
  'Glutamic acid': 'Ácido glutâmico',
  Glycine: 'Glicina',
  Proline: 'Prolina',
  Serine: 'Serina',
  Tyrosine: 'Tirosina',

  // --- Saved ------------------------------------------------------------------------
  'Remove {name} from saved': 'Remover {name} dos salvos',
  'No saved exercises yet': 'Nenhum exercício salvo ainda',
  'No saved foods yet': 'Nenhum alimento salvo ainda',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'Toque no marcador no topo de qualquer exercício para guardá-lo aqui. Os itens salvos ficam neste celular e funcionam offline.',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    'Toque no marcador no topo de qualquer alimento para guardá-lo aqui. Os itens salvos ficam neste celular e funcionam offline.',
  'Remove from saved': 'Remover dos salvos',
  Save: 'Salvar',

  // --- Themes and badges --------------------------------------------------------------
  Themes: 'Temas',
  'Supporter badges': 'Selos de apoiador',
  'Every theme, including Dark': 'Todos os temas, incluindo o Escuro',
  'No pop-ups asking to share or watch an ad': 'Sem mais pedidos para compartilhar ou ver anúncios',
  'A gold badge on the home screen': 'Um selo de ouro na tela inicial',
  'Everything in Gold': 'Tudo do Ouro',
  'Your name in the app’s credits': 'Seu nome nos créditos do app',
  'A diamond badge on the home screen': 'Um selo de diamante na tela inicial',
  'Badges and tips work in the app from Google Play.': 'Selos e gorjetas funcionam no app baixado do Google Play.',
  'Restore purchases': 'Restaurar compras',
  'Light or Dark, following your phone': 'Claro ou Escuro, conforme o seu celular',
  'Follows your phone · comes with Dark': 'Segue o seu celular · vem com o Escuro',
  Free: 'Grátis',
  Unlocked: 'Desbloqueado',
  '{videos} more': 'Faltam {videos}',
  'Unlocks after {videos}': 'Desbloqueia após {videos}',
  'Watch a video': 'Assistir a um vídeo',
  'Loading a video…': 'Carregando um vídeo…',
  'No video right now · Try again': 'Nenhum vídeo agora · Tente de novo',
  'Videos work in the app from Google Play': 'Os vídeos funcionam no app baixado do Google Play',
  'Watch a video to unlock {theme}': 'Assista a um vídeo para desbloquear {theme}',
  'Watch {videos} to unlock {theme}': 'Assista a {videos} para desbloquear {theme}',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    'Cada vídeo curto que você assiste até o fim conta, e você ganha este tema de forma permanente.',
  '{watched} of {videos}': '{watched} de {videos}',
  'Test: count a video as watched': 'Teste: contar um vídeo como assistido',
  'You have this badge': 'Você tem este selo',
  'Included in Diamond': 'Incluído no Diamante',
  'Get it for {price}': 'Garanta por {price}',
  'Tip jar': 'Gorjetas',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    'Escolha qualquer valor. As gorjetas se somam: com {gold} no total você ganha tudo do Ouro, e com {diamond} tudo do Diamante, sem os selos.',
  'Tip {price}': 'Gorjeta de {price}',
  'You’ve tipped {amount} in total. Thank you!': 'Você já deu {amount} em gorjetas. Obrigado!',
  'Your name in the credits': 'Seu nome nos créditos',
  'Thank you!': 'Obrigado!',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'Agora seu nome pode aparecer nos créditos do app. Digite o nome que você quer que apareça e envie o e-mail que vai abrir.',
  'Or email it yourself to:': 'Ou mande você mesmo por e-mail para:',
  Later: 'Mais tarde',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    'Digite o nome que você quer que apareça e envie o e-mail que vai abrir. Ele entra na próxima atualização.',
  'Name or nickname': 'Nome ou apelido',
  Send: 'Enviar',
  '“{name}” is in the credits from the next update.': '“{name}” estará nos créditos a partir da próxima atualização.',
  Change: 'Alterar',
  'Gold supporter': 'Apoiador Ouro',
  'Diamond supporter': 'Apoiador Diamante',
  'The purchase did not go through.': 'A compra não foi concluída.',
  'Google Play is not available': 'O Google Play não está disponível',

  // Theme names.
  Light: 'Claro',
  Blue: 'Azul',
  Dark: 'Escuro',
  Automatic: 'Automático',
  Forest: 'Floresta',
  Rose: 'Rosa',
  Sunset: 'Pôr do sol',
  Ocean: 'Oceano',
  Sakura: 'Sakura',
  Mocha: 'Mocha',
  Aurora: 'Aurora',
  'Neon Black': 'Preto neon',
  White: 'Branco',
  Black: 'Preto',

  // --- About and sharing --------------------------------------------------------------
  'About & credits': 'Sobre e créditos',
  'Free, offline, no account': 'Grátis, offline, sem conta',
  'No permissions, no notifications': 'Sem permissões, sem notificações',
  'The app never asks for any permission: not your camera, location, contacts or files. And it never sends you notifications, so it won’t nag you.':
    'O app nunca pede nenhuma permissão: nem câmera, nem localização, nem contatos, nem arquivos. E nunca manda notificações, então não vai te incomodar.',
  'Not medical advice': 'Não é orientação médica',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'Este app traz informações gerais sobre exercícios e nutrição. Ele não diagnostica nem trata nada. Se você acha que tem uma deficiência, uma lesão ou um problema de saúde, converse com um médico, nutricionista ou fisioterapeuta. Consumir mais de um nutriente do que você precisa não traz benefício extra, e alguns podem fazer mal em grandes quantidades.',
  'Sources & credits': 'Fontes e créditos',
  'Names of Diamond supporters': 'Nomes dos apoiadores Diamante',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'Ainda não há nomes. Com um selo Diamante, o seu aparece aqui na próxima atualização.',
  'Nutrient amounts and serving sizes.': 'Quantidades de nutrientes e tamanhos das porções.',
  'Public domain (CC0 1.0)': 'Domínio público (CC0 1.0)',
  'Exercise names, muscles, equipment and instructions.': 'Nomes dos exercícios, músculos, equipamentos e instruções.',
  'Public domain (Unlicense)': 'Domínio público (Unlicense)',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'Mais exercícios e suas instruções. Cada um mostra o autor e a licença na própria página; nossas versões editadas são compartilhadas sob as mesmas licenças.',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0, CC BY-SA 4.0 e CC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    'O corpo em 3D e as imagens dos grupos musculares geradas a partir dele. Selecionamos, juntamos e simplificamos as malhas; nosso modelo adaptado e as imagens são compartilhados sob a mesma licença.',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'Os dados de anatomia em que o Z-Anatomy se baseia.',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': 'Renderização 3D e a estrutura do app.',
  MIT: 'MIT',
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    'O {name} mostra os melhores exercícios para qualquer músculo e os alimentos mais ricos em qualquer nutriente. É grátis e funciona offline.',
  'Finding this useful?': 'Está achando útil?',
  'Share the app with someone who’d like it too.': 'Compartilhe o app com alguém que também vai gostar.',
  'Watch an ad': 'Assistir a um anúncio',
  'Like what you’re reading?': 'Gostando do que está lendo?',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    'Assista a um anúncio curto e ganhe uma carta que você ainda não tem: um fato útil, uma dica ou um mito em teste.',
  'What’s in {food}?': 'O que tem em {food}?',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    'Veja todas as vitaminas e minerais de uma porção, e quanto ela cobre do que você precisa no dia, no {name}. É grátis no Google Play:',
  'Which foods have the most {nutrient}?': 'Quais alimentos têm mais {nutrient}?',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    'Veja os alimentos em ranking, e o que ele faz no seu corpo, no {name}. É grátis no Google Play:',
  'Try this exercise: {exercise}': 'Experimente este exercício: {exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'Veja como fazer passo a passo, e como deixar mais difícil à medida que você fica mais forte, no {name}. É grátis no Google Play:',
  Share: 'Compartilhar',
  'Clear search': 'Limpar busca',

  // --- Body viewer ----------------------------------------------------------------------
  'Show only the body': 'Mostrar só o corpo',
  Close: 'Fechar',
  Undo: 'Desfazer',
  Redo: 'Refazer',
  'Reset everything': 'Redefinir tudo',
  'Turn the body': 'Girar o corpo',
  'Show the buttons': 'Mostrar os botões',
  Layers: 'Camadas',
  'Put a muscle layer back': 'Recolocar uma camada de músculos',
  '{shown} of {total} muscle layers showing': '{shown} de {total} camadas de músculos visíveis',
  'Peel a muscle layer away': 'Remover uma camada de músculos',
  'view::Front': 'Frente',
  'view::Back': 'Costas',
  'view::Left': 'Esquerda',
  'view::Right': 'Direita',
  'Hide the list': 'Ocultar a lista',
  'Show the list': 'Mostrar a lista',
  Organs: 'Órgãos',
  Bones: 'Ossos',
  'Aches & pains': 'Dores',
  'Bones & joints': 'Ossos e articulações',
  Joints: 'Articulações',

  // Muscles.
  '{name}: back to all muscle groups': '{name}: voltar a todos os grupos musculares',
  'Deselect all': 'Desmarcar todos',
  'Select all': 'Selecionar todos',
  'No muscles picked yet': 'Nenhum músculo escolhido ainda',
  'Pick a group, then its muscles': 'Escolha um grupo e depois os músculos dele',
  'Show exercises': 'Mostrar exercícios',

  // Organs.
  '{name}: back to the whole body': '{name}: voltar ao corpo todo',
  'Body areas': 'Regiões do corpo',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    'Toque em um órgão no corpo, ou escolha uma região, para ver o que ele faz e de quais nutrientes ele depende.',
  'What it needs': 'Do que precisa',
  'Bones & teeth': 'Ossos e dentes',
  'Brain & nerves': 'Cérebro e nervos',
  Eyes: 'Olhos',
  Thyroid: 'Tireoide',
  'Heart & blood vessels': 'Coração e vasos sanguíneos',
  Lungs: 'Pulmões',
  Liver: 'Fígado',
  'Stomach & gut': 'Estômago e intestino',
  'Immune system': 'Sistema imunológico',
  Skin: 'Pele',
  Blood: 'Sangue',
  'Energy & tiredness': 'Energia e cansaço',

  // Part card.
  Clear: 'Limpar',
  'Isolate group': 'Isolar grupo',
  'Hide group': 'Ocultar grupo',
  'Show group': 'Mostrar grupo',
  'Isolate area': 'Isolar região',
  'Hide area': 'Ocultar região',
  'Show area': 'Mostrar região',
  'Show all': 'Mostrar tudo',
  Isolate: 'Isolar',
  Hide: 'Ocultar',
  'Isolate part': 'Isolar parte',
  'Hide part': 'Ocultar parte',
  'Show hidden ({count})': 'Mostrar ocultos ({count})',

  // Bones and aches.
  'Aches and pains: {area}': 'Dores: {area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    'Toque em um osso do esqueleto, ou escolha um osso ou uma articulação acima, para ver o que é.',
  '{name}: back to all areas': '{name}: voltar a todas as regiões',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    'Escolha onde dói, ou toque no esqueleto perto do local. A mesma articulação pode doer por motivos diferentes conforme o ponto exato: cada região mostra seus pontos doloridos e o que a dor em cada um costuma significar.',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    'Toque em um ponto no corpo, ou escolha um local acima, para ver o que a dor ali costuma significar.',
  'Also known as {names}': 'Também conhecido como {names}',
  'How it feels:': 'Como é a sensação:',
  'What it means:': 'O que significa:',
  'When to see a doctor': 'Quando procurar um médico',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    'Causas comuns para conversar com um médico ou fisioterapeuta, não um diagnóstico. Procure um se a dor for forte, durar mais de algumas semanas ou atrapalhar suas atividades do dia a dia.',

  // Aches and pains: areas, then their spots.
  Jaw: 'Mandíbula',
  'In front of the ear': 'Na frente da orelha',
  'Cheek and temples': 'Bochecha e têmporas',
  'One spot, throbbing': 'Um ponto, latejante',
  'Back of the neck': 'Nuca',
  'One side, can’t turn': 'Um lado, não consegue virar',
  'Down the arm': 'Descendo pelo braço',
  'Base of the skull': 'Base do crânio',
  Shoulder: 'Ombro',
  'Outer shoulder': 'Lateral do ombro',
  'Top of the shoulder': 'Topo do ombro',
  'Front of the shoulder': 'Frente do ombro',
  'Deep and stiff': 'Profunda e rígida',
  'Slips out': 'Sai do lugar',
  Collarbone: 'Clavícula',
  'Shoulder blade': 'Escápula',
  Elbow: 'Cotovelo',
  'Outer elbow': 'Lateral do cotovelo',
  'Inner elbow': 'Parte interna do cotovelo',
  'Point of the elbow': 'Ponta do cotovelo',
  'Front of the elbow': 'Frente do cotovelo',
  'Wrist & hand': 'Punho e mão',
  'Thumb side': 'Lado do polegar',
  'Palm side, tingling': 'Lado da palma, formigamento',
  'Little-finger side': 'Lado do dedo mínimo',
  'Back of the wrist': 'Dorso do punho',
  Fingers: 'Dedos',
  'Upper back & chest': 'Parte alta das costas e peito',
  'Between the shoulder blades': 'Entre as escápulas',
  'Along a rib': 'Ao longo de uma costela',
  'Beside the breastbone': 'Ao lado do esterno',
  'Sudden, older adults': 'Repentina, pessoas mais velhas',
  'Lower back': 'Lombar',
  'Across the low back': 'Em toda a lombar',
  'Down the leg': 'Descendo pela perna',
  'One side, at the dimple': 'Um lado, na covinha',
  'Legs, when walking': 'Pernas, ao caminhar',
  'Stiff in the morning': 'Rígida pela manhã',
  'Arching back hurts': 'Dói ao arquear as costas',
  Tailbone: 'Cóccix',
  'Hip & groin': 'Quadril e virilha',
  'Outer hip': 'Lateral do quadril',
  'Groin, deep': 'Virilha, profunda',
  'Inner groin, sport': 'Virilha interna, esporte',
  'Front, snapping': 'Frente, com estalo',
  'Deep in the buttock': 'Fundo no glúteo',
  Thigh: 'Coxa',
  'Back of the thigh': 'Parte de trás da coxa',
  'Front of the thigh': 'Frente da coxa',
  'Outer thigh, burning': 'Lateral da coxa, ardência',
  'Deep in the bone': 'Fundo no osso',
  Knee: 'Joelho',
  'Around the kneecap': 'Em volta da patela',
  'Below the kneecap': 'Abaixo da patela',
  'Inner side': 'Lado interno',
  'Inner, below the joint': 'Interno, abaixo da articulação',
  'Outer side': 'Lado externo',
  'Back of the knee': 'Parte de trás do joelho',
  'Gives way': 'Falseia',
  'The whole knee': 'O joelho todo',
  'Shin & calf': 'Canela e panturrilha',
  'Inner edge of the shin': 'Borda interna da canela',
  'One spot on the bone': 'Um ponto no osso',
  'Tight during exercise': 'Aperto durante o exercício',
  Calf: 'Panturrilha',
  'Outer lower leg': 'Lateral da perna',
  Ankle: 'Tornozelo',
  'Outer ankle': 'Lateral do tornozelo',
  'Behind the outer bone': 'Atrás do osso externo',
  'Inner ankle': 'Parte interna do tornozelo',
  'Achilles tendon': 'Tendão de Aquiles',
  'Front of the ankle': 'Frente do tornozelo',
  'Deep, after a sprain': 'Profunda, após uma torção',
  'Foot & heel': 'Pé e calcanhar',
  'Under the heel': 'Embaixo do calcanhar',
  'Back of the heel': 'Parte de trás do calcanhar',
  'Ball of the foot': 'Planta do pé, na frente',
  'Top of the foot': 'Peito do pé',
  'Big toe joint': 'Articulação do dedão',
  // Collectible cards
  Collection: 'Coleção',
  '{found} of {cards} found': '{found} de {cards} encontradas',
  '{found} of {total}': '{found} de {total}',
  'How cards work': 'Como as cartas funcionam',
  'Today’s free card': 'Carta grátis de hoje',
  '{category}, card {n}, {kind}, not found yet': '{category}, carta {n}, {kind}, ainda não encontrada',
  'Not found yet': 'Ainda não encontrada',
  '{category}, card {n}, {kind}': '{category}, carta {n}, {kind}',
  New: 'Nova',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    'Desbloqueie temas de cores, incluindo o Escuro, e colecione cartas assistindo a vídeos curtos. Ou garanta um selo de apoiador.',
  'Free card ready': 'Carta grátis pronta',
  'New card': 'Carta nova',
  'Theme unlocked: {theme}': 'Tema desbloqueado: {theme}',
  '+1 toward {theme}': '+1 para {theme}',
  'Watch a video for a new card': 'Assista a um vídeo e ganhe uma carta nova',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    'Cada vídeo que você assiste até o fim te dá 1 carta que você ainda não tem, escolhida ao acaso.',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    'Cada vídeo que você assiste até o fim conta para {theme} e te dá 1 carta que você ainda não tem, escolhida ao acaso.',
  'Source: {source}': 'Fonte: {source}',
  'Collect more cards like this in {name}. It’s free on Google Play:':
    'Colecione mais cartas como esta no {name}. É grátis no Google Play:',
  'No. {n}': 'Nº {n}',
  'Read more: {page}': 'Saiba mais: {page}',
  'View collection': 'Ver coleção',
  'You’ve found every card. New cards arrive with updates.':
    'Você encontrou todas as cartas. Novas cartas chegam com as atualizações.',
  'Open the collection': 'Abrir a coleção',
  'Ready to open, no video needed.': 'Pronta para abrir, sem vídeo.',
  'Next free card': 'Próxima carta grátis',
  'You’ve opened today’s card. A new one is ready every day at midnight.':
    'Você já abriu a carta de hoje. Todo dia, à meia-noite, chega uma nova.',
  'Next free card in {time}': 'Próxima carta grátis em {time}',
  'Open today’s free card': 'Abrir a carta grátis de hoje',
  Open: 'Abrir',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    'Cada vídeo que você assiste até o fim te dá 1 carta que você ainda não tem. Todas as cartas que faltam têm a mesma chance.',
  'A card is given only once the whole video has played. You never get a card twice.':
    'A carta só é dada depois que o vídeo inteiro é exibido. Você nunca recebe uma carta repetida.',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    'Uma vez por dia você pode abrir uma carta grátis, sem vídeo. Todo dia, à meia-noite, chega uma nova.',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    'As cartas que você ainda não encontrou mostram número, tipo e título; o texto aparece quando você as encontra.',
  'Cards you haven’t found show only their number and kind until you find them.':
    'As cartas que você ainda não encontrou mostram só o número e o tipo até você encontrá-las.',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'Suas cartas ficam só neste celular. Apagar os dados do app ou desinstalá-lo as remove.',
  'All {cards}, by category': 'As {cards}, por categoria',
  'By kind': 'Por tipo',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    'Um fato é algo surpreendente, uma dica é algo para experimentar, e um mito em teste confere uma crença comum.',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'Tudo neste app funciona sem internet e sem cadastro, e o que você salva fica neste celular. Os temas de cores são desbloqueados quando você assiste a vídeos curtos, ou todos de uma vez com um selo de apoiador. Cada vídeo também te dá uma carta com fatos e dicas extras, e todo dia há uma carta grátis. Nada mais é bloqueado.',
  'Training & recovery': 'Treino e recuperação',
  Fact: 'Fato',
  Tip: 'Dica',
  'Myth check': 'Mito em teste',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} de {total}',
  Skip: 'Pular',
  Next: 'Próximo',
  'Choose your language': 'Escolha seu idioma',
  'Tap here to pick the language of the app.': 'Toque aqui para escolher o idioma do app.',
  'A 3D body to turn and zoom. Tap its muscles to get exercises, its organs to see the nutrients they need, and its bones to learn their names and the aches around them.':
    'Um corpo em 3D para girar e ampliar. Toque nos músculos para ver exercícios, nos órgãos para ver os nutrientes de que precisam e nos ossos para aprender seus nomes e as dores ao redor deles.',
  'Every exercise, by area of the body. Pick an area, a muscle group or a single muscle, and the best exercises come first. Or search for one by name.':
    'Todos os exercícios, por região do corpo. Escolha uma região, um grupo muscular ou um único músculo, e os melhores exercícios vêm primeiro. Ou busque um pelo nome.',
  'Pick a nutrient to see the foods richest in it, or search for a food to see what’s in it. The macro calculator works out the protein, carbs and fat you need each day.':
    'Escolha um nutriente para ver os alimentos mais ricos nele, ou busque um alimento para ver o que ele tem. A calculadora de macros calcula a proteína, os carboidratos e a gordura de que você precisa por dia.',
  'Watch a short video whenever you like to unlock color themes, Dark included, and to collect cards of facts and tips. One card is free every day.':
    'Assista a um vídeo curto quando quiser para desbloquear temas de cores, inclusive o Escuro, e colecionar cartas de fatos e dicas. Uma carta é grátis todo dia.',
  'Pick the language for the whole app. You can change it here any time.':
    'Escolha o idioma de todo o app. Você pode mudá-lo aqui quando quiser.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'Escolha qualquer outro idioma e você também poderá decidir se os nomes de músculos, ossos e exercícios o seguem ou ficam em inglês.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'Mantenha esses nomes em inglês, como a maioria dos treinadores e médicos os conhece, ou faça-os seguir o idioma. Os exemplos em cada opção mostram a diferença.',
  'Show the tutorial again': 'Ver o tutorial de novo',
  'Turn it, zoom in': 'Gire, aproxime',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.':
    'Um corpo real em 3D. Experimente agora: gire o corpo, aproxime uma parte e mova-o.',
  'Drag to turn': 'Arraste para girar',
  'Pinch to zoom': 'Faça pinça para o zoom',
  'Two fingers to move': 'Dois dedos para mover',
  'Turn, undo, reset': 'Girar, desfazer, redefinir',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    'Gire o corpo para vê-lo de frente, de costas ou de lado. Desfaça e refaça cada passo, ou redefina tudo para começar de novo.',
  'Muscles, organs, bones': 'Músculos, órgãos, ossos',
  'Switch between the three layers of the body here.': 'Alterne aqui entre as três camadas do corpo.',
  'Pick muscles': 'Escolha músculos',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    'Escolha um grupo muscular e depois os músculos exatos que você quer trabalhar: toque neles no corpo ou escolha-os nestes botões.',
  'Get the best exercises': 'Veja os melhores exercícios',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    'Depois toque em Mostrar exercícios. Os que melhor trabalham suas escolhas vêm primeiro: os destaques, marcados com uma estrela, são os mais eficazes. Você pode filtrá-los por equipamento, tipo e nível.',
  'Organs and their nutrients': 'Os órgãos e seus nutrientes',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    'Toque em um órgão, ou escolha aqui uma região do corpo, para ver o que ele faz e os nutrientes de que depende. Cada nutriente leva aos alimentos mais ricos nele.',
  'Bones and joints': 'Ossos e articulações',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'Aprenda o nome de cada osso e articulação: toque em um no esqueleto, ou escolha-o nestes botões, para ver o que é.',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'Troque aqui para encontrar onde dói. Escolha uma região e depois o ponto dolorido para ver os nomes das causas prováveis, como cada uma se sente e quando procurar um médico.',
  Search: 'Buscar',
  'Find any exercise by its name, or a muscle to see all of its exercises.':
    'Encontre qualquer exercício pelo nome, ou um músculo para ver todos os exercícios dele.',
  'Start from an area': 'Comece por uma região',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'Ou escolha uma região do corpo. Os melhores exercícios dela vêm primeiro; refine até um grupo muscular ou um único músculo e filtre por equipamento, tipo e nível.',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    'Encontre qualquer alimento pelo nome para ver os nutrientes dele, ou um nutriente para ver seus alimentos.',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    'Informe seu corpo e seu objetivo uma vez, e o app calcula as calorias, a proteína, os carboidratos e a gordura de que você precisa por dia.',
  'Pick a nutrient': 'Escolha um nutriente',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    'Cada nutriente mostra o que faz, quanto você precisa por dia e os alimentos mais ricos nele, classificados por uma porção realista.',
  'Color themes': 'Temas de cores',
  'Tap a locked theme to try its colors here.': 'Toque em um tema bloqueado para experimentar as cores dele aqui.',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': 'Você está experimentando {theme}. O app volta para {current} quando você sai desta tela.',
  Stop: 'Parar',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'Toque em um tema para usar as cores e o fundo dele, ou misture temas com os botões ao lado: cores, fundo ou ícone do app. O ícone do app só muda quando você escolhe um.',
  'Colors: {theme}': 'Cores: {theme}',
  'Background: {theme}': 'Fundo: {theme}',
  'Icon: {theme}': 'Ícone: {theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': 'Você está experimentando o fundo de {theme}. Ele volta ao anterior quando você sai desta tela.',
  'Contact us': 'Fale conosco',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': 'Dúvidas, ideias ou algo que parece errado no app? Escreva para nós: lemos todos os e-mails.',
  'Email us': 'Enviar e-mail',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'O Claro é grátis, e cada um dos outros temas é desbloqueado para sempre depois de alguns vídeos curtos. Toque em um tema desbloqueado para usá-lo.',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    'Assista a um quando quiser. Cada vídeo conta para o próximo tema e dá uma carta que você ainda não tem.',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    'Suas cartas de fatos, dicas e mitos em teste. Abra uma grátis todo dia e leia as que você já encontrou na sua coleção.',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'Ou pegue um selo para desbloquear todos os temas de uma vez e parar os pedidos para compartilhar ou ver anúncios.',
  'Mix muscle groups': 'Combine grupos',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'Escolha músculos de quantos grupos quiser, como o peito e o tríceps aqui: o botão de cada grupo conta suas escolhas. Os exercícios que trabalham mais deles juntos sobem na lista.',
  'How to and Progress': 'Como fazer e Progressão',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    'Como fazer mostra os músculos trabalhados e como fazer, passo a passo. Progressão mostra como continuar ficando mais forte nele.',
  'Your progress': 'Sua progressão',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    'Quando ficar fácil, veja aqui: as versões mais difíceis para avançar, um passo de cada vez quando houver, e outras formas de deixá-lo mais difícil.',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'O que este nutriente faz no seu corpo. Toque em Mostrar mais para dicas de como obter o suficiente e fatos que vale a pena saber.',
  'Your diet': 'Sua dieta',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    'Vegetariano, vegano ou pescetariano? Escolha sua dieta e só aparecem os alimentos que combinam com ela.',
  'How foods are compared': 'Como os alimentos são comparados',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    'Classifique os alimentos por uma porção comum, por 100 g ou por 100 kcal para achar os que mais rendem pelas calorias.',
  Filters: 'Filtros',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'Reduza a lista a alimentos que costumam custar pouco, os mais consumidos para este nutriente ou os que não são ricos em sal, açúcar ou gordura saturada. Toque de novo em um filtro para desligá-lo.',
  'The richest foods first': 'Os mais ricos primeiro',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    'Os alimentos vêm classificados, os mais ricos primeiro, com quanto da necessidade de um dia cada um fornece. Toque em um para ver tudo o que ele tem.',
  'Your equipment': 'Seu equipamento',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'Escolha o equipamento que você tem, como halteres aqui, e só ficam os exercícios que dá para fazer com ele. Você pode escolher mais de um.',
  'The kind of training': 'O tipo de treino',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    'Depois, o tipo de treino que você quer: força, calistenia, alongamento, flexibilidade ou cardio.',
  'Your level': 'Seu nível',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    'E o seu nível. Aqui ficam os exercícios de força para iniciantes com halteres, ainda os melhores primeiro. Toque de novo em um botão para desligá-lo.',
  'Open an exercise': 'Abra um exercício',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'Toque em um para ver como fazer, passo a passo. A aba Progressão mostra como deixá-lo mais difícil conforme você fica mais forte.',
};

/** Counted nouns, as in "12 exercises": the form for each plural category, with {n} for the number. */
export const NOUNS = {
  exercise: { one: '{n} exercício', other: '{n} exercícios' },
  muscle: { one: '{n} músculo', other: '{n} músculos' },
  'muscle group': { one: '{n} grupo muscular', other: '{n} grupos musculares' },
  'body area': { one: '{n} região do corpo', other: '{n} regiões do corpo' },
  nutrient: { one: '{n} nutriente', other: '{n} nutrientes' },
  food: { one: '{n} alimento', other: '{n} alimentos' },
  video: { one: '{n} vídeo', other: '{n} vídeos' },
  card: { one: '{n} carta', other: '{n} cartas' },
};

/** Everyday Brazilian Portuguese words for the muscle groups, by group id, so searching in Brazilian Portuguese finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: 'peito peitoral peitorais',
  shoulders: 'ombro ombros deltoide deltoides',
  biceps: 'bíceps biceps braço',
  triceps: 'tríceps triceps braço',
  forearms: 'antebraço antebraços punho pegada',
  abdominals: 'abdômen abdomen abdominal abdominais barriga tanquinho',
  neck: 'pescoço',
  traps: 'trapézio trapezio',
  middle_back: 'meio das costas costas dorsal',
  lats: 'dorsal dorsais latíssimo grande dorsal costas asa',
  lower_back: 'lombar parte baixa das costas costas',
  glutes: 'glúteo glúteos gluteo bumbum bunda',
  abductors: 'abdutor abdutores parte externa da coxa quadril',
  adductors: 'adutor adutores parte interna da coxa',
  quadriceps: 'quadríceps quadriceps coxa frente da coxa',
  hamstrings: 'posterior posteriores de coxa isquiotibiais',
  calves: 'panturrilha panturrilhas batata da perna',
};
