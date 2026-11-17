// Brazilian Portuguese for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- pt` lists any text missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': 'Falta alguma coisa? Conte para nós.',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': 'Um alimento ou exercício que você gostaria de ver, uma ideia ou algo que pareça errado. Lemos todas as mensagens.',
  'With your purchase code:': 'Com seu código de compra:',
  'With your purchase codes:': 'Com seus códigos de compra:',
  'You can send it later from your profile.': 'Você pode enviar depois pelo seu perfil.',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': 'Encontre qualquer exercício pelo nome, ou abra os filtros para escolher um músculo e seu equipamento.',
  'Last time': 'Última vez',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'Toque aqui para preencher seus dados: sexo, idade, altura e peso. O corpo 3D, a calculadora e as calorias que você queima usam todos eles.',
  'Fill in your details': 'Preencha seus dados',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': 'Seu sexo, idade, altura e peso. O corpo 3D passa a mostrar seu sexo, e a calculadora, as calorias que você queima e os gráficos usam seus números. Você pode mudá-los aqui ou na calculadora quando quiser.',
  'Your notifications': 'Suas notificações',
  'Which reminders are on. Tap one to turn it on or off.': 'Quais lembretes estão ativados. Toque em um para ativar ou desativar.',
  'Help and contact': 'Ajuda e contato',
  'See the tutorial again, save your journal to a file, or write to us.': 'Veja o tutorial de novo, salve seu diário em um arquivo ou escreva para nós.',
  'Filters ({n})': 'Filtros ({n})',
  'Muscle': 'Músculo',
  'mi': 'mi',
  'km': 'km',
  '{m} min {s} s': '{m} min {s} s',
  'Speed': 'Velocidade',
  'Speed in {unit}': 'Velocidade em {unit}',
  'Between {min} and {max} {unit}.': 'Entre {min} e {max} {unit}.',
  's': 's',
  '{distance} in {time}: about {kcal} kcal burned': '{distance} em {time}: cerca de {kcal} kcal queimadas',
  'Distance': 'Distância',
  'Notifications': 'Notificações',
  'On this phone': 'Neste celular',
  'Turned off in the phone’s settings': 'Desativadas nas configurações do celular',
  'Allowed': 'Permitidas',
  'Not allowed': 'Não permitidas',
  'About': 'Sobre',
  'Your journal file': 'Seu arquivo do diário',
  'Save it to a file, or read one back': 'Salve em um arquivo ou leia um',
  'Goal weight': 'Peso-alvo',
  'Goal {weight}': 'Meta {weight}',
  '{drunk} from drinks · {food} from food':
    '{drunk} de bebidas · {food} da comida',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    'Definido pela calculadora de necessidades: toda a água de que você precisa por dia, de bebidas e comida juntas. Altere aqui para definir sua própria meta.',
  'See what’s in {food}':
    'Ver o que tem em {food}',
  'See its vitamins, minerals and more':
    'Ver suas vitaminas, minerais e mais',
  'Pull-up bar, bench & other':
    'Barra de barra fixa, banco e outros',
  'Chloride':
    'Cloreto',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    'Corpo inteiro em 2 dias; com mais, empurrar, puxar e pernas, com um só dia de pernas por semana',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'O USDA não mede, então a quantidade de cada alimento é calculada a partir do sódio: quase todo o cloreto da comida vem com o sódio, como sal. Alimentos com cloreto próprio, como tomate, aipo e azeitonas, podem ter um pouco mais.',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': 'Anatomia do corpo',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'Explore músculos, órgãos e ossos em 3D. Escolha músculos para ver exercícios, ou órgãos para ver os nutrientes de que eles precisam.',
  Exercises: 'Exercícios',
  'Themes & badges': 'Temas e selos',
  '{n} of {total} themes unlocked': '{n} de {total} temas desbloqueados',
  // The main menu as plates, and the tabs along the bottom.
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
  'Daily needs calculator': 'Calculadora de necessidades',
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
  'How to': 'Como fazer',
  Progress: 'Progressão',

  // Exercise options.
  'No equipment': 'Sem equipamento',
  Dumbbells: 'Halteres',
  Kettlebells: 'Kettlebells',
  Other: 'Outros',
  Strength: 'Força',
  Stretching: 'Alongamento',
  Cardio: 'Cardio',
  Calisthenics: 'Calistenia',
  Flexibility: 'Flexibilidade',
  'Cable machine': 'Polia',
  'Resistance bands': 'Elásticos',
  'Medicine ball': 'Medicine ball',
  'Foam roller': 'Rolo de liberação',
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
  'From the needs calculator; percentages below are of this amount.':
    'Da calculadora de necessidades; as porcentagens abaixo são em relação a essa quantidade.',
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
  '{percent} of your {kcal} kcal a day': '{percent} das suas {kcal} kcal diárias',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '% = parte de um dia: das suas próprias necessidades, pela calculadora de necessidades, para proteína, carboidratos, gordura e fibras, e do Valor Diário para o resto.',
  '% = share of the Daily Value.': '% = parte do Valor Diário.',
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
  'Meals & fast food': 'Pratos e fast-food',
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
  'Made by the ovaries, and a little by the testes': 'Produzidos pelos ovários, e um pouco pelos testículos',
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
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'Proteína: 1,0–1,8 g por kg de peso corporal, mais quanto mais ativo você for, e pelo menos 1,6 g enquanto perde gordura ou ganha músculo. Gordura: cerca de 30% das calorias. Carboidratos: o restante. Fibras: 14 g a cada 1.000 kcal.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'Estas são estimativas para adultos saudáveis. Se o seu peso não mudar como você espera em 2–3 semanas, ajuste em cerca de 200 kcal. Não é orientação médica: se você estiver grávida, amamentando ou tiver algum problema de saúde, consulte um médico ou nutricionista.',
  'Your daily needs': 'Suas necessidades diárias',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    'Preencha seus dados acima para ver as calorias, proteínas, carboidratos, gorduras e fibras de que você precisa por dia.',
  'Keeps your weight steady.': 'Mantém seu peso estável.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'Seu corpo precisa disso só para manter o mesmo peso, então não é recomendado comer menos sem acompanhamento médico.',
  'kcal a day': 'kcal por dia',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'Seu peso já está abaixo da faixa saudável para a sua altura. Não é recomendado perder mais: converse com um médico.',
  'Shows the foods richest in {nutrient}': 'Mostra os alimentos mais ricos em {nutrient}',
  'For digestion and feeling full': 'Para a digestão e a saciedade',
  '{perKg} g per kg · {share}% of calories': '{perKg} g por kg · {share}% das calorias',
  '{share}% of calories': '{share}% das calorias',
  '{label} in {unit}': '{label} em {unit}',
  'Ounces in a serving': 'Onças por porção',
  'How much?': 'Quanto?',
  '{kcal} kcal in {amount}': '{kcal} kcal em {amount}',
  'Every amount below is for {amount}.': 'Todas as quantidades abaixo são para {amount}.',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = parte de um dia: das suas próprias necessidades da calculadora de necessidades para proteínas, carboidratos, gorduras e fibras, e do que a sua idade e sexo precisam para o resto.',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = parte de um dia: do que a sua idade e sexo precisam, e do Valor Diário para proteínas, carboidratos, gorduras e fibras.',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'Vitaminas e minerais: as Ingestões Dietéticas de Referência dos EUA para a sua idade e sexo (a RDA, ou a Ingestão Adequada onde não há). Aminoácidos essenciais: as necessidades da OMS por kg de peso corporal.',
  'ft · in': 'ft · in',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'O que você precisa a cada dia para a sua idade e sexo. O registro de refeições e as páginas dos alimentos medem com base nisso.',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': 'Indique o seu sexo e idade para ver o que precisa a cada dia. Até lá, estes são os Valores Diários padrão.',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': 'Indique a sua idade para ver exatamente o que precisa a cada dia. Até lá, estes são para um adulto de 31 a 50 anos.',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': 'Indique o seu sexo para ver exatamente o que precisa a cada dia. Até lá, cada um é a maior das necessidades de homens e mulheres.',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': 'As porcentagens são do que a sua idade e sexo precisam a cada dia (as Ingestões Dietéticas de Referência dos EUA). Informação geral, não conselho médico.',
  'Settings': 'Configurações',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'As unidades de todo o app: no diário, no registro de refeições, nas páginas dos alimentos e na calculadora.',
  'Tracker': 'Registro',
  'Seconds': 'Segundos',
  'Seconds for {exercise}': 'Segundos para {exercise}',
  'Weight for {exercise} in {unit}': 'Peso para {exercise} em {unit}',
  'Tap again to remove': 'Toque de novo para remover',
  'Go back': 'Voltar',
  '{n} s': '{n} s',
  'Set {n}, seconds': 'Série {n}, segundos',
  'All sets done': 'Todas as séries feitas',
  'Bring back 1 removed exercise': 'Trazer de volta 1 exercício removido',
  'Bring back {n} removed exercises': 'Trazer de volta {n} exercícios removidos',
  'Remove exercise': 'Remover exercício',
  '1 day logged': '1 dia registrado',
  '{n} days logged': '{n} dias registrados',
  'Body weight': 'Peso corporal',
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
  'Essential amino acids': 'Aminoácidos essenciais',
  Protein: 'Proteína',
  Carbohydrates: 'Carboidratos',
  Fiber: 'Fibras',
  Sugars: 'Açúcares',
  'Added: under 50 g': 'Adicionados: menos de 50 g',
  Fat: 'Gordura',
  'Total fat': 'Gordura total',
  'Vitamin A (All forms)': 'Vitamina A (todas as formas)',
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
  'Heart & blood vessels': 'Coração e vasos sanguíneos',
  Lungs: 'Pulmões',
  Liver: 'Fígado',
  'Stomach & gut': 'Estômago e intestino',
  'Hormone glands': 'Glândulas hormonais',
  'Kidneys & bladder': 'Rins e bexiga',
  'Reproductive organs': 'Órgãos reprodutores',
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
  'Pick the language for the whole app. You can change it here any time.':
    'Escolha o idioma de todo o app. Você pode mudá-lo aqui quando quiser.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'Escolha qualquer outro idioma e você também poderá decidir se os nomes de músculos, ossos e exercícios o seguem ou ficam em inglês.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'Mantenha esses nomes em inglês, como a maioria dos treinadores e médicos os conhece, ou faça-os seguir o idioma. Os exemplos em cada opção mostram a diferença.',
  'Show the tutorial again': 'Ver o tutorial de novo',
  'Ad privacy settings': 'Configurações de privacidade de anúncios',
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
  'Done once so far. Log it again to see it change.': 'Registrado uma vez até agora. Registre de novo para ver a evolução.',
  'Heaviest up {amount} since {date}': 'Maior carga subiu {amount} desde {date}',
  'Heaviest down {amount} since {date}': 'Maior carga caiu {amount} desde {date}',
  'The same as on {date}': 'Igual a {date}',
  'Longest hold up {n} s since {date}': 'Maior sustentação subiu {n} s desde {date}',
  'Longest hold down {n} s since {date}': 'Maior sustentação caiu {n} s desde {date}',
  'Most reps up {n} since {date}': 'Máximo de repetições subiu {n} desde {date}',
  'Most reps down {n} since {date}': 'Máximo de repetições caiu {n} desde {date}',
  'Heaviest set, {unit}': 'Série mais pesada, {unit}',
  'Longest hold, seconds': 'Maior sustentação, segundos',
  'Most reps in a set': 'Mais repetições em uma série',
  'Progress chart: {exercise}': 'Gráfico de progresso: {exercise}',
  'Earlier times': 'Vezes anteriores',
  'Later times': 'Vezes seguintes',
  'All {n} times': 'Todas as {n} vezes',
  'Tick a set to start its chart.': 'Marque uma série para começar o gráfico.',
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
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': 'Hoje',
  'Nutrients & foods': 'Nutrientes e alimentos',
  'Train': 'Treinar',
  'Eat': 'Comer',
  'Journal': 'Diário',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'Sua semana de sessões, feita para você, e os melhores exercícios para cada músculo.',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': 'Registre suas refeições e veja o que cada alimento fez pelo seu corpo, nutriente por nutriente.',
  'Each day’s workout, weights and progress, and its food, in a calendar.': 'O treino, as cargas e o progresso de cada dia, e a comida dele, num calendário.',
  'Month': 'Mês',
  'List': 'Lista',
  'Your plan': 'Seu plano',
  'All exercises': 'Todos os exercícios',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': 'Nenhum alimento corresponde a “{query}”. Tente uma palavra mais simples, como “ovo” ou “arroz”.',
  'Your meals': 'Suas refeições',
  'Saved foods': 'Alimentos salvos',
  'Eaten before': 'Já comidos',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': 'Busque um alimento acima. O que você come, o que você salva e suas refeições salvas aparecem aqui, prontos para adicionar.',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'Dica: registre uma refeição que você come sempre e toque em “Salvar como refeição” embaixo dela para adicioná-la inteira da próxima vez.',
  '{kcal} kcal': '{kcal} kcal',
  'Add {amount}': 'Adicionar {amount}',
  'Tap again to delete this meal': 'Toque de novo para apagar esta refeição',
  'Delete this meal': 'Apagar esta refeição',
  'Saved exercises': 'Exercícios salvos',
  'Search for an exercise above. Exercises you save show here.': 'Busque um exercício acima. Os exercícios que você salvar aparecem aqui.',
  'Add {exercise}': 'Adicionar {exercise}',
  'Name': 'Nome',
  'Session name': 'Nome da sessão',
  'Day': 'Dia',
  'No day': 'Sem dia',
  'A day another session has moves that one off it.': 'Se você escolher um dia que já tem outra sessão, ela sai desse dia.',
  'Move up': 'Subir',
  'Move down': 'Descer',
  'Remove': 'Remover',
  'Sets': 'Séries',
  'Fewer sets': 'Menos séries',
  'More sets': 'Mais séries',
  'Reps': 'Reps',
  'Reps for {exercise}': 'Repetições de {exercise}',
  'Add an exercise': 'Adicionar um exercício',
  'Tap again to delete this session': 'Toque de novo para apagar esta sessão',
  'Delete this session': 'Apagar esta sessão',
  'How do you like to train?': 'Como você gosta de treinar?',
  'What’s your goal?': 'Qual é o seu objetivo?',
  'Your experience': 'Sua experiência',
  'Days and time': 'Dias e tempo',
  'Days a week': 'Dias por semana',
  'Minutes a session': 'Minutos por sessão',
  'Muscles to focus on': 'Músculos em foco',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': 'Opcional. Recebem mais séries na semana, pelo menos dois dias por semana, e os exercícios deles vêm primeiro.',
  'Areas to go easy on': 'Áreas para poupar',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': 'Opcional. Os exercícios que mais as sobrecarregam ficam de fora. Se algo dói, procure um médico ou fisioterapeuta antes.',
  'Update my plan': 'Atualizar meu plano',
  'Make my plan': 'Criar meu plano',
  'Pick a goal and your experience first.': 'Escolha primeiro um objetivo e sua experiência.',
  'This makes your sessions again from these answers, replacing your changes.': 'Isso cria suas sessões de novo a partir destas respostas e substitui suas alterações.',
  'Tailor your plan': 'Personalize seu plano',
  'Add food': 'Adicionar alimento',
  'Edit session': 'Editar sessão',
  'oz': 'oz',
  'Servings': 'Porções',
  'Grams': 'Gramas',
  'Ounces': 'Onças',
  'Less': 'Menos',
  'Amount': 'Quantidade',
  'servings': 'porções',
  'More': 'Mais',
  'A serving is {serving}.': 'Uma porção é {serving}.',
  'About {n} servings.': 'Cerca de {n} porções.',
  'Yesterday': 'Ontem',
  'Day before': 'Dia anterior',
  'Day after': 'Dia seguinte',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': 'As porcentagens são dos Valores Diários da FDA para adultos. Informação geral, não conselho médico.',
  'Saved as a meal': 'Salva como refeição',
  'Save as a meal': 'Salvar como refeição',
  'Name this meal': 'Dê um nome a esta refeição',
  'Cancel': 'Cancelar',
  'Calories': 'Calorias',
  'Carbs': 'Carboidratos',
  'Set your daily needs to see how far along you are': 'Informe suas necessidades diárias para ver quanto já foi',
  '{n} of {total} met': '{n} de {total} atingidos',
  'Everything in it': 'Tudo o que tem nele',
  'What it fed': 'O que nutriu',
  'From {foods}.': 'De {foods}.',
  'Show fewer': 'Ver menos',
  'Show all {n}': 'Ver todos os {n}',
  'Save your journal': 'Salvar seu diário',
  'Saved {n} days to {file}.': '{n} dias salvos em {file}.',
  'This phone can’t share files.': 'Este celular não consegue compartilhar arquivos.',
  'The file couldn’t be saved. Try again.': 'Não foi possível salvar o arquivo. Tente de novo.',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'Este arquivo é de uma versão mais nova do Body Atlas. Atualize o app e abra-o de novo.',
  'That file isn’t a Body Atlas journal.': 'Esse arquivo não é um diário do Body Atlas.',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': '{added} dias adicionados e {replaced} atualizados. {kept} já estavam em dia.',
  'Added {n} saved meals.': '{n} refeições salvas adicionadas.',
  'Your training plan came over too.': 'Seu plano de treino veio junto.',
  'The file couldn’t be read. Try again.': 'Não foi possível ler o arquivo. Tente de novo.',
  'Your journal stays on this phone': 'Seu diário fica neste celular',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': '1 dia está guardado aqui, sem conta. O backup do seu celular o leva para um novo; ou salve-o num arquivo e abra em qualquer celular.',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': '{n} dias estão guardados aqui, sem conta. O backup do seu celular os leva para um novo; ou salve-os num arquivo e abra em qualquer celular.',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'Nada registrado ainda. O que você registrar fica guardado aqui, sem conta, e pode ser salvo num arquivo para outro celular.',
  'Save to a file': 'Salvar num arquivo',
  'Read a file': 'Abrir um arquivo',
  'Test: fill with sample days': 'Teste: preencher com dias de exemplo',
  'This week': 'Esta semana',
  'Last week': 'Semana passada',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'Nada registrado ainda. Registre um treino em Treinar, ou o que você come em Comer, e cada dia aparece aqui.',
  '1 exercise': '1 exercício',
  '{n} exercises': '{n} exercícios',
  'Rest day': 'Dia de descanso',
  '{g} g protein': '{g} g de proteína',
  'No food logged': 'Nenhuma comida registrada',
  'Body weight in {unit}': 'Peso corporal em {unit}',
  'Planned: {list}': 'Planejado: {list}',
  'Rest day. Nothing planned.': 'Dia de descanso. Nada planejado.',
  'Skipped. The plan moved on a day.': 'Pulado. O plano avançou um dia.',
  'This session and the rest of your plan moved one day later.': 'Esta sessão e o resto do seu plano passaram para um dia depois.',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': 'Perdeu o dia? Pule-o e esta sessão, com o resto do seu plano, passa para um dia depois.',
  'Undo skip': 'Desfazer',
  'Skip this day': 'Pular este dia',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps} reps',
  'First time': 'Primeira vez',
  '{n} reps': '{n} reps',
  'Same': 'Igual',
  'Food': 'Comida',
  '{g} g carbs': '{g} g de carboidratos',
  '{g} g fat': '{g} g de gordura',
  'Nothing logged': 'Nada registrado',
  'Nothing logged this day.': 'Nada registrado neste dia.',
  'Previous month': 'Mês anterior',
  'Next month': 'Próximo mês',
  'Food logged': 'Comida registrada',
  'Notes': 'Notas',
  'Note': 'Nota',
  'No notes for this day.': 'Nenhuma nota para este dia.',
  'How did the day go? How you slept, how you felt, anything to remember.': 'Como foi o dia? Como você dormiu, como se sentiu, o que quiser lembrar.',
  'Note for the day': 'Nota do dia',
  'The day’s notes': 'As notas do dia',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': 'Abra Notas para escrever o que quiser sobre o dia: como dormiu, como se sentiu, o que mudar da próxima vez. Um dia com nota mostra uma pequena folha no calendário.',
  'Workout': 'Treino',
  '1 workout': '1 treino',
  '{n} workouts': '{n} treinos',
  '{kcal} kcal a day on average': '{kcal} kcal por dia em média',
  'Last time: {sets}': 'Da última vez: {sets}',
  'First time: pick a weight you can lift with good form.': 'Primeira vez: escolha uma carga que você consiga mover com boa técnica.',
  'Set': 'Série',
  'Set {n}, weight in {unit}': 'Série {n}, carga em {unit}',
  'Set {n}, reps': 'Série {n}, repetições',
  'Set {n} done': 'Série {n} feita',
  'Add a set': 'Adicionar uma série',
  'Remove a set': 'Remover uma série',
  'Add an exercise to this day': 'Adicionar um exercício a este dia',
  'Plan check': 'Revisão do plano',
  '{n} of {total} look good': '{n} de {total} ok',
  'Each muscle, in a week': 'Cada músculo, numa semana',
  '{n} sets a week on {days} days': '{n} séries por semana em {days} dias',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': 'Séries por semana, contando como meia o músculo que só ajuda, e os dias em que ele é treinado (×). A parte sombreada são 10 a 20 séries, onde os músculos crescem melhor.',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': 'Baseado em: séries semanais por músculo (Schoenfeld e outros, 2017), treinar cada músculo duas vezes por semana (Schoenfeld e outros, 2016), cerca de 48 horas de recuperação (American College of Sports Medicine) e equilíbrio entre empurrar e puxar, quadríceps e posteriores da coxa. Orientação para adultos saudáveis, não conselho médico.',
  'Your goal and experience': 'Seu objetivo e experiência',
  'Build muscle, get stronger, lose fat or stay fit.': 'Ganhar músculo, ficar mais forte, perder gordura ou manter a forma.',
  'How many days a week you can train, and for how long.': 'Quantos dias por semana você pode treinar, e por quanto tempo.',
  'The ones you want to grow first.': 'Os que você quer fazer crescer primeiro.',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': 'Joelhos doendo, lombar rígida… os exercícios mais pesados para eles ficam de fora.',
  'A plan made for you': 'Um plano feito para você',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'Responda algumas perguntas e receba uma semana de sessões, cada uma com seus exercícios, séries e repetições. Depois mude o que quiser: cada sessão, exercício, série e dia é seu.',
  'Tailor my plan': 'Personalizar meu plano',
  'Build my own from scratch': 'Montar o meu do zero',
  '1 session a week': '1 sessão por semana',
  '{n} sessions a week': '{n} sessões por semana',
  'Answer the questions again': 'Responder as perguntas de novo',
  'Change {session}': 'Mudar {session}',
  'Edit': 'Editar',
  '{sets} rounds of {reps}': '{sets} rodadas de {reps}',
  '{sets} sets × {reps} reps': '{sets} séries × {reps} reps',
  'No exercises yet. Tap Edit to add some.': 'Nenhum exercício ainda. Toque em Editar para adicionar.',
  'It shows in your Journal on its day, ready for your weights.': 'Aparece no seu Diário no dia, pronta para suas cargas.',
  'See it in your Journal': 'Ver no seu Diário',
  'Log today’s workout': 'Registrar o treino de hoje',
  'Log it in your Journal': 'Registrar no seu Diário',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': 'O músculo se reconstrói entre as sessões, não durante. Hoje uma caminhada ou um alongamento bastam.',
  'Add a session on {day}': 'Adicionar uma sessão ({day})',
  'Your sessions': 'Suas sessões',
  'Not on a day': 'Sem dia',
  'New session': 'Nova sessão',
  'Sample days': 'Dias de exemplo',
  'Weights': 'Pesos',
  'Barbells, dumbbells, cables and machines': 'Barras, halteres, polias e máquinas',
  'Your own body weight: floor, bar and dips': 'Seu próprio peso: chão, barra e paralelas',
  'Squat, bench press and deadlift, heavy': 'Agachamento, supino e levantamento terra, pesado',
  'Conditioning': 'Condicionamento',
  'Jumps, sprints and circuits for fitness': 'Saltos, sprints e circuitos para o condicionamento',
  'Mobility & stretching': 'Mobilidade e alongamento',
  'Flexibility, joints and recovery': 'Flexibilidade, articulações e recuperação',
  'Moderate weights, 8 to 12 reps': 'Cargas moderadas, de 8 a 12 repetições',
  'Get stronger': 'Ficar mais forte',
  'Heavy weights, 4 to 6 reps': 'Cargas altas, de 4 a 6 repetições',
  'Lighter weights, 12 to 15 reps, short rests': 'Cargas leves, de 12 a 15 repetições, descansos curtos',
  'Stay fit': 'Manter a forma',
  'A bit of everything, 10 reps': 'Um pouco de tudo, 10 repetições',
  'Full gym': 'Academia completa',
  'Pull-up bar': 'Barra fixa',
  'Dip bars': 'Barras paralelas',
  'Gymnastic rings': 'Argolas de ginástica',
  'Core': 'Core',
  'Glutes': 'Glúteos',
  'Elbows': 'Cotovelos',
  'Wrists': 'Punhos',
  'Knees': 'Joelhos',
  'Push': 'Empurrar',
  'Chest, shoulders, triceps': 'Peito, ombros, tríceps',
  'Pull': 'Puxar',
  'Back, biceps, rear shoulders': 'Costas, bíceps, ombros posteriores',
  'Thighs, glutes, calves': 'Coxas, glúteos, panturrilhas',
  'Upper body': 'Membros superiores',
  'Chest, back, shoulders, arms': 'Peito, costas, ombros, braços',
  'Lower body': 'Membros inferiores',
  'Thighs, glutes, core': 'Coxas, glúteos, core',
  'Full body A': 'Corpo inteiro A',
  'Every major muscle': 'Todos os músculos grandes',
  'Full body B': 'Corpo inteiro B',
  'Back, biceps, core': 'Costas, bíceps, core',
  'Squat day': 'Dia de agachamento',
  'Squat, legs, core': 'Agachamento, pernas, core',
  'Bench day': 'Dia de supino',
  'Bench press, chest, triceps': 'Supino, peito, tríceps',
  'Deadlift day': 'Dia de terra',
  'Deadlift, back, hamstrings': 'Levantamento terra, costas, posteriores',
  'Bench & squat volume': 'Volume de supino e agachamento',
  'Bench press and squat, lighter': 'Supino e agachamento, mais leves',
  'Circuit A': 'Circuito A',
  'Whole body, heart and lungs': 'Corpo inteiro, coração e pulmões',
  'Circuit B': 'Circuito B',
  'Legs, power, heart and lungs': 'Pernas, potência, coração e pulmões',
  'Steady cardio': 'Cardio leve',
  'Heart and lungs, easy pace': 'Coração e pulmões, ritmo tranquilo',
  'Hips & legs': 'Quadris e pernas',
  'Hips, hamstrings, quads, calves': 'Quadris, posteriores, quadríceps, panturrilhas',
  'Back & spine': 'Costas e coluna',
  'Spine, lower and middle back': 'Coluna, lombar e meio das costas',
  'Shoulders & chest': 'Ombros e peito',
  'Shoulders, chest, arms': 'Ombros, peito, braços',
  'Full flow': 'Fluxo completo',
  'Every joint, gently': 'Todas as articulações, com calma',
  'Upper body B': 'Membros superiores B',
  'Push B': 'Empurrar B',
  'Pull B': 'Puxar B',
  'Traps': 'Trapézio',
  'Biceps': 'Bíceps',
  'Triceps': 'Tríceps',
  'Forearms': 'Antebraços',
  'Quads': 'Quadríceps',
  'Hamstrings': 'Posteriores da coxa',
  'Calves': 'Panturrilhas',
  'No sessions on a day': 'Nenhuma sessão num dia',
  'Put at least one session on a day of the week to start.': 'Coloque pelo menos uma sessão num dia da semana para começar.',
  'No rest day': 'Sem dia de descanso',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': 'Todo dia tem sessão. O músculo se reconstrói nos dias de descanso; deixe pelo menos um.',
  'Rest days': 'Dias de descanso',
  '{n} rest days a week give your muscles time to rebuild.': '{n} dias de descanso por semana dão tempo para seus músculos se reconstruírem.',
  'Sessions run long': 'Sessões longas demais',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions} levam cerca de {min} minutos, mais que os seus {max}. Tire uma série ou um exercício.',
  'Fits your time': 'Cabe no seu tempo',
  'Each session takes about {max} minutes or less, warm-up included.': 'Cada sessão leva cerca de {max} minutos ou menos, com aquecimento.',
  'Some muscles get little work': 'Alguns músculos trabalham pouco',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles} recebem menos de {n} séries por semana. Cerca de 10 a 20 séries pesadas por semana fazem um músculo crescer melhor.',
  'Enough sets': 'Séries suficientes',
  'Every big muscle gets at least {n} hard sets a week.': 'Todo músculo grande recebe pelo menos {n} séries pesadas por semana.',
  'A lot for some muscles': 'Muito para alguns músculos',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles} recebem mais de 25 séries por semana, mais do que a maioria consegue recuperar.',
  'Once a week': 'Uma vez por semana',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles} são treinados em um dia só. Dividir as séries em dois dias por semana costuma funcionar melhor.',
  'Twice a week': 'Duas vezes por semana',
  'Every big muscle is trained on at least two days.': 'Todo músculo grande é treinado em pelo menos dois dias.',
  'More pushing than pulling': 'Mais empurrar que puxar',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'Adicione remadas ou barras: costas que acompanham o peito poupam os ombros.',
  'More pulling than pushing': 'Mais puxar que empurrar',
  'Add a press or push-ups to keep chest and back in balance.': 'Adicione um supino ou flexões para equilibrar peito e costas.',
  'Push and pull balanced': 'Empurrar e puxar equilibrados',
  'Chest and back work are close, which is easy on the shoulders.': 'O trabalho de peito e costas é parecido, o que poupa os ombros.',
  'Quads outwork hamstrings': 'Quadríceps trabalham mais que posteriores',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'Adicione uma flexão de quadril ou um curl (stiff, mesa flexora): posteriores fortes protegem os joelhos.',
  'Legs balanced': 'Pernas equilibradas',
  'Front and back of the thighs get comparable work.': 'A frente e o fundo da coxa recebem trabalho parecido.',
  'Little recovery': 'Pouca recuperação',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs}: os mesmos músculos são treinados pesado dois dias seguidos. Dê a eles cerca de 48 horas.',
  'Time to recover': 'Tempo para recuperar',
  'No muscle is trained hard two days in a row.': 'Nenhum músculo é treinado pesado dois dias seguidos.',
  'Breakfast': 'Café da manhã',
  'Lunch': 'Almoço',
  'Dinner': 'Jantar',
  'Snacks': 'Lanches',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': 'Seus alimentos',
  'Make “{name}” a food of your own': 'Criar “{name}” como alimento seu',
  'Make a food of your own': 'Criar um alimento seu',
  'For example, Grandma’s lentil soup': 'Por exemplo, a sopa de lentilha da vovó',
  'A serving': 'Uma porção',
  'What a serving is': 'O que é uma porção',
  'Grams in a serving': 'Gramas por porção',
  'Values, as on the label': 'Valores, como no rótulo',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'Deixe um campo vazio se não souber; ele conta como desconhecido, não como zero.',
  '{n} filled in': '{n} preenchidos',
  'Tap again to delete this food': 'Toque de novo para apagar este alimento',
  'Delete this food': 'Apagar este alimento',
  'Save changes': 'Salvar alterações',
  'Save this food': 'Salvar este alimento',
  'Your own food': 'Seu próprio alimento',
  'No pop-ups, no nagging': 'Sem pop-ups, sem insistência',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': 'Sem notificações surpresa, sem permissões indesejadas, sem pop-ups irritantes. O app nunca pede sua câmera, localização, contatos ou arquivos. Os lembretes estão lá se você quiser: ele só pede para enviar notificações quando você ativa um, e aí envia só os lembretes que você definiu.',
  'Missing something? Tell us': 'Sentiu falta de algo? Conte pra gente',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': 'Um alimento ou exercício que você gostaria de ver, ou uma ideia para deixar o app melhor. Lemos todas as mensagens.',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'Mude aqui para os hormônios e enzimas que seus órgãos produzem. Escolha um, como a insulina, e o corpo aponta o órgão que o produz, com os nutrientes de que ele precisa.',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': 'Escolha um para ver onde ele é produzido no corpo, o que faz e os nutrientes de que precisa. Você também pode tocar num órgão, como o pâncreas ou a tireoide.',
  'Pick a hormone or enzyme to share it': 'Escolha um hormônio ou enzima para compartilhar',
  'Lit up on the body: {parts}': 'Destacado no corpo: {parts}',
  'Lit up on the body: the skin': 'Destacado no corpo: a pele',
  'Made in every cell, so there’s no one place on the body to point at.': 'É produzido em todas as células, então não há um só lugar do corpo para apontar.',
  'The glands that make it aren’t part of this 3D body.': 'As glândulas que o produzem não fazem parte deste corpo 3D.',
  'about {kcal} kcal burned': 'cerca de {kcal} kcal queimadas',
  'Supporter': 'Apoiador',
  'Diamond': 'Diamante',
  'Gold': 'Ouro',
  'You’re a Diamond supporter!': 'Você é apoiador Diamante!',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'Obrigado por manter o Body Atlas grátis. Todos os temas são seus, e seu nome vai para os créditos.',
  'You’re a Gold supporter!': 'Você é apoiador Ouro!',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'Obrigado por manter o Body Atlas grátis. Todos os temas são seus.',
  'Men': 'Para homens',
  'No data': 'Sem dados',
  'Other amino acids': 'Outros aminoácidos',
  'Per 3.5 oz': 'Por 3,5 oz',
  'per 3.5 oz': 'por 3,5 oz',
  'Who’s the plan for?': 'Para quem é o plano?',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': 'Um plano para mulheres dedica mais da semana aos glúteos, quadris e pernas, com um pouco menos de descanso entre as séries, e continua treinando costas, ombros e braços.',
  'Women': 'Para mulheres',
  'Glutes & hamstrings': 'Glúteos e posteriores',
  'Glutes & hamstrings B': 'Glúteos e posteriores B',
  'Glutes, hamstrings, hips': 'Glúteos, posteriores, quadris',
  'Legs & glutes': 'Pernas e glúteos',
  'Legs & glutes B': 'Pernas e glúteos B',
  'Back, shoulders, arms, chest': 'Costas, ombros, braços, peito',
  'Glutes, legs, back, shoulders': 'Glúteos, pernas, costas, ombros',
  'Glutes, legs, chest, back': 'Glúteos, pernas, peito, costas',
  'Pick where it hurts to share it': 'Escolha onde dói para compartilhar',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': 'Veja onde dói num corpo 3D, o que cada ponto dolorido costuma significar e quando procurar um médico, no {name}. É grátis no Google Play:',
  '{n} over the limit': '{n} acima do limite',
  'All under the limit': 'Tudo abaixo do limite',
  'of at most': 'de no máximo',
  'as little as you can': 'o mínimo possível',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': 'As necessidades são por kg de peso corporal (OMS), para o seu peso da calculadora de necessidades ou 70 kg.',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': 'Açúcares são todos os açúcares do alimento; o limite de 50 g é para açúcar adicionado, então serve só de referência.',
  'Edit this food': 'Editar este alimento',
  '{session}, not logged yet': '{session}, ainda não registrada',
  'Training': 'Treino',
  'Nothing planned. Pick a session from your plan, or add an exercise.': 'Nada planejado. Escolha uma sessão do seu plano ou adicione um exercício.',
  'Use another session from your plan': 'Usar outra sessão do seu plano',
  'Use a session from your plan': 'Usar uma sessão do seu plano',
  'Workout reminders': 'Lembretes de treino',
  'On your training days at {time}.': 'Nos seus dias de treino às {time}.',
  'Want a reminder on the days you train?': 'Quer um lembrete nos dias em que treina?',
  'Remind me at': 'Lembrar às',
  'Earlier': 'Mais cedo',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': 'Em seguida, seu celular pergunta se o Body Atlas pode enviar notificações. Elas ficam neste celular e só avisam que é hora de treinar.',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'As notificações do Body Atlas estão desativadas. Ative-as nas configurações do celular.',
  'Save the time': 'Salvar o horário',
  'Turn on reminders': 'Ativar lembretes',
  'Change the time': 'Mudar o horário',
  'Remind me': 'Lembrar-me',
  'Turn off': 'Desativar',
  'Time to train: {session}': 'Hora de treinar: {session}',
  '{n} exercises today. Your sets are ready in your Journal.': '{n} exercícios hoje. Suas séries estão prontas no seu Diário.',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': 'Comido hoje',
  'Eaten yesterday': 'Comido ontem',
  'Eaten that day': 'Comido nesse dia',
  'Water you drank': 'Água que você bebeu',
  'Nothing logged with it that day.': 'Nada registrado nesse dia tem isso.',
  'Keep under, a day': 'Não passar disto por dia',
  'The most to have, a day': 'O máximo por dia',
  'Enough for you, a day': 'O suficiente para você por dia',
  'enough': 'suficiente',
  'keep under': 'não passar',
  'the most': 'o máximo',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': 'As orientações de saúde recomendam ficar abaixo disto todos os dias. Acima, a barra fica vermelha.',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'É o máximo seguro por dia vindo de suplementos e alimentos fortificados. A comida comum é segura, então só contam os seus próprios alimentos, como um multivitamínico.',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': 'Para o máximo por dia só conta o retinol: a vitamina A pronta dos alimentos de origem animal e dos suplementos. O betacaroteno das plantas não conta.',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'É o máximo por dia seguro para quase todos, somando comida e suplementos. Qualquer quantidade do suficiente até ele está bem.',
  'No safe maximum a day has been set for it.': 'Não há um máximo seguro por dia definido.',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': 'Veja-o num corpo em 3D, com os exercícios que melhor o trabalham, no {name}. É grátis no Google Play:',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': 'Veja-o num corpo em 3D, com os nutrientes de que depende, no {name}. É grátis no Google Play:',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': 'Veja-o num corpo em 3D, com cada osso e articulação nomeados, no {name}. É grátis no Google Play:',
  'Pick an organ or an area to share it': 'Escolha um órgão ou uma área para compartilhar',
  'Pick a bone or joint to share it': 'Escolha um osso ou uma articulação para compartilhar',
  'Tips and facts': 'Dicas e fatos',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    'Registro, ou todos os alimentos',
  'Month, or list':
    'Mês, ou lista',
  'Your plan, or every exercise':
    'Seu plano, ou todos os exercícios',
  'Your week':
    'Sua semana',
  'Nothing in {meal} yet.':
    'Nada em {meal} ainda.',
  'Already in {meal}:':
    'Já em {meal}:',
  'Take {food} off {meal}':
    'Tirar {food} de {meal}',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    'Toma um multivitamínico? Adicione aqui uma vez, com as quantidades do rótulo, e registre todo dia para que as vitaminas e os minerais contem.',
  'Multivitamin':
    'Multivitamínico',
  '1 tablet':
    '1 comprimido',
  'Set up a multivitamin':
    'Configurar um multivitamínico',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    'Veja do que ele precisa e os alimentos mais ricos nisso em {name}. É grátis no Google Play:',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    'As porcentagens cinzas são de um limite diário, para nutrientes a manter baixos; uma marca vermelha é o máximo seguro por dia, e a barra fica vermelha ao chegar nela. Fonte: USDA FoodData Central (alimento nº {id}); as quantidades marcadas como estimativa vêm de tabelas publicadas.',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    'As porcentagens cinzas são de um limite diário, para nutrientes a manter baixos; uma marca vermelha é o máximo seguro por dia, e a barra fica vermelha ao chegar nela. Fonte: calculado a partir de uma receita típica com alimentos do USDA FoodData Central, então as versões caseiras e de restaurante vão variar.',
  'estimate':
    'estimativa',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'O USDA não mede isso, então as quantidades são estimativas de {source}, para os alimentos que abrangem.',
  'Secs':
    'Seg',
  'Body':
    'Corpo',
  'How to split the week':
    'Como dividir a semana',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    'Escolha tudo o que você tem. Exercícios que você não pode fazer são trocados por outros que treinam os mesmos músculos.',
  'What your organs make to run the body, and the nutrients each one needs.':
    'O que seus órgãos produzem para o corpo funcionar, e os nutrientes de que cada um precisa.',
  '{n} past the upper limit':
    '{n} acima do limite máximo',
  'est.':
    'est.',
  'supplement limit {amount}':
    'limite de suplementos {amount}',
  'limit {amount}':
    'limite {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'Uma marca vermelha numa barra é o máximo seguro por dia; a barra fica vermelha quando você chega nela.',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    'As quantidades marcadas como est. são estimativas de tabelas publicadas, para os alimentos que abrangem.',
  'Water':
    'Água',
  'Add {amount} of water':
    'Adicionar {amount} de água',
  'Add your amount, {amount} of water':
    'Adicionar sua quantidade, {amount} de água',
  'Long press to change it':
    'Toque e segure para mudar',
  'Take off {amount}':
    'Tirar {amount}',
  'Water goal and reminders':
    'Meta de água e lembretes',
  'Remind me to drink through the day':
    'Lembrar-me de beber ao longo do dia',
  'Next reminder at {time}':
    'Próximo lembrete às {time}',
  'Next reminder tomorrow at {time}':
    'Próximo lembrete amanhã às {time}',
  'Daily goal':
    'Meta diária',
  'Your amount':
    'Sua quantidade',
  'Reminders':
    'Lembretes',
  'On':
    'Ativados',
  'Turn on':
    'Ativar',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '{n} por dia, das {from} às {to}, cerca de {amount} cada. Toque em “Adicionar” em um para contar.',
  'First':
    'Primeiro',
  'Last':
    'Último',
  'How many':
    'Quantos',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    'As quantidades diárias são as que sua idade e sexo precisam (as Ingestões Dietéticas de Referência dos EUA), e as suas da calculadora de necessidades. Informação geral, não conselho médico.',
  '{amount} water':
    '{amount} de água',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'Tudo o que você tem, de uma academia completa a nada, e como dividir a semana.',
  'Water reminders':
    'Lembretes de água',
  'Time for some water':
    'Hora de beber água',
  'About {amount} now keeps you on track for {goal} today.':
    'Cerca de {amount} agora mantém você no caminho dos {goal} de hoje.',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    'Do que os carboidratos são feitos: amido e açúcares para energia, e fibra, que alimenta seu intestino.',
  'Fats':
    'Gorduras',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    'Os tipos de gordura dos alimentos. Seu corpo não consegue fazer ALA nem ácido linoleico, e faz só um pouco de EPA e DHA, então eles vêm da comida; gorduras saturadas e trans é melhor manter baixas.',
  'Water, caffeine & more':
    'Água, cafeína e mais',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    'A água, e o que bebidas e plantas trazem além de nutrientes: cafeína, e oxalato e fitato, que prendem minerais.',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'A maioria das pessoas obtém mais que o suficiente, e alguns bloqueiam outros nutrientes ou fazem mal em grande quantidade. Use as listas para achar as maiores fontes.',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    'Cerca de 2,7 L por dia para mulheres e 3,7 L para homens, somando bebidas e comida',
  'Starch':
    'Amido',
  'Long chains of glucose':
    'Longas cadeias de glicose',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    'Sem quantidade definida: é a maior parte dos carboidratos dos grãos, batatas e feijões',
  'Soluble fiber':
    'Fibra solúvel',
  'The kind that forms a gel':
    'A que forma gel',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    'Sem quantidade definida. Cerca de 5–10 g por dia ajudam a baixar o colesterol LDL',
  'Insoluble fiber':
    'Fibra insolúvel',
  'The kind that adds bulk':
    'A que dá volume',
  'No set amount: most fiber is this kind':
    'Sem quantidade definida: a maior parte da fibra é desse tipo',
  'Retinol (Preformed vitamin A)':
    'Retinol (vitamina A pré-formada)',
  'The ready-made vitamin A in animal foods':
    'A vitamina A pronta dos alimentos de origem animal',
  'Stay under 3,000 µg a day (the adult upper limit)':
    'Fique abaixo de 3.000 µg por dia (o limite máximo adulto)',
  'Vitamin B7 (Biotin)':
    'Vitamina B7 (biotina)',
  'Iodine':
    'Iodo',
  'Fluoride':
    'Flúor',
  'About 3 mg a day for women and 4 mg for men':
    'Cerca de 3 mg por dia para mulheres e 4 mg para homens',
  'Chromium':
    'Cromo',
  'Lycopene':
    'Licopeno',
  'The red in tomatoes':
    'O vermelho do tomate',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    'Sem quantidade definida. Estudos ligam cerca de 10 mg por dia ou mais a benefícios para a saúde',
  'Caffeine':
    'Cafeína',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    'Até 400 mg por dia é seguro para a maioria dos adultos saudáveis (FDA); 200 mg na gravidez',
  'Oxalate':
    'Oxalato',
  'Oxalic acid':
    'Ácido oxálico',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    'Fique abaixo de cerca de 200 mg por dia, e 100 mg se já teve pedra nos rins (uma referência, não um limite oficial)',
  'Phytate':
    'Fitato',
  'Phytic acid':
    'Ácido fítico',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    'Fique abaixo de cerca de 1.500 mg por dia se depende das plantas para ferro e zinco (uma referência, não um limite oficial)',
  'Made from methionine':
    'Feita a partir da metionina',
  'Made from phenylalanine':
    'Feita a partir da fenilalanina',
  'Barbell & plates':
    'Barra e anilhas',
  'Weight machines':
    'Máquinas de musculação',
  'Best for my days':
    'O melhor para meus dias',
  'Full body':
    'Corpo inteiro',
  'Every muscle each session':
    'Todos os músculos em cada sessão',
  'Upper / lower':
    'Superior / inferior',
  'Upper body one day, legs the next':
    'Parte de cima num dia, pernas no outro',
  'Push / pull / legs':
    'Empurrar / puxar / pernas',
  'Pushing muscles, pulling muscles, then legs':
    'Músculos de empurrar, músculos de puxar, depois pernas',
  'Arnold split':
    'Divisão Arnold',
  'Chest & back, shoulders & arms, legs':
    'Peito e costas, ombros e braços, pernas',
  'Body-part split':
    'Divisão por grupo',
  'Chest, back, shoulders, arms and legs, a day each':
    'Peito, costas, ombros, braços e pernas, um dia cada',
  'Chest, front shoulders, triceps':
    'Peito, ombros da frente, tríceps',
  'Lats, middle back, rear shoulders':
    'Dorsais, meio das costas, ombros de trás',
  'Front, side and rear shoulders, traps':
    'Ombros da frente, laterais e de trás, trapézios',
  'Biceps, triceps, forearms':
    'Bíceps, tríceps, antebraços',
  'Chest & back':
    'Peito e costas',
  'Chest, back':
    'Peito, costas',
  'Shoulders & arms':
    'Ombros e braços',
  'Shoulders, biceps, triceps':
    'Ombros, bíceps, tríceps',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'Vitaminas, minerais e mais',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'Cada nutriente que a comida do dia te deu, comparado ao que você precisa, em abas: carboidratos, vitaminas, minerais, gorduras, aminoácidos, água e o que é melhor manter baixo. Uma marca vermelha é o máximo seguro por dia. Toque em um nutriente para ver os alimentos mais ricos nele.',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'As partes do seu corpo que a comida do dia mais ajudou, e os nutrientes que fizeram isso.',
  'Then, what it did for you':
    'Depois, o que ela fez por você',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    'Assim que você registrar alguma comida, dois painéis aparecem abaixo das refeições: cada vitamina e mineral que ela deu comparado ao que você precisa, e as partes do corpo que ela alimentou.',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'Troque aqui, ou deslize para o lado, entre o que você comeu e todos os nutrientes e alimentos do app, ordenados pelo quanto oferecem.',
  'Today, or a day before':
    'Hoje, ou um dia anterior',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    'Volte com as setas para registrar um dia que ficou para trás; tudo abaixo segue o dia mostrado.',
  'The day’s tally':
    'O balanço do dia',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'Calorias, proteínas, carboidratos, fibras e gorduras ingeridas até agora. Defina suas necessidades diárias e cada uma ganha uma barra mostrando quanto falta.',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    'Informe seu sexo, idade, altura, peso, quanto você se movimenta e seu objetivo, e toque em Pronto. Ele calcula suas calorias, proteínas, carboidratos e gorduras.',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'Toque em um tamanho de copo para contar o que você bebe. Toque e segure sua própria quantidade para mudá-la, e toque na engrenagem para uma meta diária e lembretes para beber.',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    'Toque em Adicionar alimento ao lado do nome de uma refeição, procure qualquer alimento ou um que você criou, e escolha a quantidade em porções, gramas ou onças. Toque em um alimento registrado para ver o que ele te deu; com dois ou mais, Salvar como refeição registra todos de novo com um toque.',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    'Veja seus dias como um calendário, um mês por vez, ou como uma lista dos dias que você registrou. Toque aqui ou deslize para o lado.',
  'Your month':
    'Seu mês',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'Um dia em que você treinou fica sombreado de vermelho e mostra o primeiro exercício; uma linha verde abaixo de um dia indica comida registrada; hoje fica circulado. Toque em um dia para abrir a página dele abaixo. As setas levam a outros meses.',
  'Your body weight':
    'Seu peso',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'Digite aqui seu peso do dia, em kg ou lb conforme o app. Deixe em branco nos dias em que não se pesar.',
  'The day’s training':
    'O treino do dia',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    'Toque em Treino para abrir o treino do dia. A sessão que seu plano tem para esse dia já vem preenchida: mude qualquer peso ou repetições, e marque cada série ao fazê-la, ou toque em Todas as séries feitas. Os números da última vez aparecem com cada exercício, para você superá-los.',
  'The day’s food':
    'A comida do dia',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'A linha dela mostra as calorias, a proteína e a água do dia. Abra para ver o que você comeu e o que isso alimentou, ou para adicionar comida a esse dia.',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'Troque aqui, ou deslize para o lado, entre sua semana de sessões e todos os exercícios do app, por área do corpo ou por nome.',
  'Five questions':
    'Cinco perguntas',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    'Seu objetivo e experiência, os dias e o tempo que você tem, seu equipamento, os músculos para focar e as áreas para poupar. A partir delas o app escolhe a divisão, os exercícios, as séries e as repetições.',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'Toque aqui para respondê-las. Uma semana de sessões fica pronta na hora, e tudo pode ser mudado depois.',
  'Or build your own':
    'Ou monte o seu',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    'Prefere escolher cada exercício você mesmo? Comece com uma sessão vazia e adicione exercícios da biblioteca, com suas próprias séries, repetições e cargas.',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'Cada dia de treino mostra o número da sua sessão, e hoje fica circulado. Toque em qualquer dia para ver a sessão dele abaixo, ou em um dia de descanso para adicionar uma.',
  'The day’s session':
    'A sessão do dia',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    'Os exercícios em ordem, cada um com suas séries, repetições e carga inicial. Toque em um exercício para ver como fazer, com imagens; toque em Editar para mudar, adicionar, remover ou reordenar exercícios.',
  'Log it':
    'Registre',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'Quando treinar, toque aqui. A sessão abre no seu Diário com as cargas preenchidas: marque cada série ao fazê-la.',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'Todas as sessões do plano, com dia ou não. Abra uma para renomear, mudar de dia ou trocar os exercícios; Nova sessão adiciona outra.',
  'Turn these on for a notification on your training days, at the time you pick.':
    'Ative para receber uma notificação nos seus dias de treino, no horário que você escolher.',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    'Ela conta suas séries por semana de cada músculo e verifica se cada um é treinado duas vezes, com 48 horas de descanso, e com equilíbrio entre empurrar e puxar. Ela lista o que vale a pena mudar.',
  'Start again':
    'Começar de novo',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    'Seu objetivo ou equipamento mudou? Responda às perguntas de novo para um novo plano.',
  // --- The tour of the plan questions
  'How you train':
    'Como você treina',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'Musculação, calistenia, powerlifting, condicionamento ou mobilidade: os exercícios e as repetições do plano seguem o tipo de treino que você escolher.',
  'Goal and experience':
    'Objetivo e experiência',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'As duas respostas sem as quais o plano não sai. Todo o resto é preenchido para você e pode ser mudado.',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    'Quantos dias por semana você pode treinar, e por quanto tempo. O número de sessões e os exercícios se ajustam ao que você escolher.',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    'Toque em Academia completa ou Sem equipamento para começar rápido, ou escolha cada coisa que você tem.',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    'Suas respostas ficam salvas enquanto você responde. Assim que escolher um objetivo e sua experiência, toque aqui e sua semana fica pronta.',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    'Definir os seus',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'Mude as calorias ou como elas se dividem entre proteínas, carboidratos e gorduras. Deixe um campo vazio para usar o valor da calculadora.',
  'Between {min} and {max} kcal.':
    'Entre {min} e {max} kcal.',
  'Share of your calories':
    'Parte das suas calorias',
  'These add up to {total}%. Make them add up to 100% to use them.':
    'Somam {total}%. Faça somarem 100% para usá-los.',
  'These add up to 100%.':
    'Somam 100%.',
  'Use the calculator’s numbers':
    'Usar os números da calculadora',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'Digite sua própria quantidade para qualquer nutriente. O registro de refeições e as páginas de alimentos medem com ela. Deixe um campo vazio para usar a necessidade calculada para você.',
  'Use the worked-out needs for all':
    'Usar as necessidades calculadas em todos',
  'Your own':
    'Seu valor',
  'At most {amount}':
    'No máximo {amount}',
  'Or set your own calories below.':
    'Ou defina suas próprias calorias abaixo.',
  'Your own calories. The calculator worked out {kcal}.':
    'Suas próprias calorias. A calculadora chegou a {kcal}.',
  'Your own calories.':
    'Suas próprias calorias.',
  "1 day trained": "1 dia de treino",
  "1 set by you": "1 definida por você",
  "About {kcal} kcal burned": "Cerca de {kcal} kcal queimadas",
  "Add cardio": "Adicionar cardio",
  "Add": "Adicionar",
  "Basketball": "Basquete",
  "Between {min} and {max} minutes.": "Entre {min} e {max} minutos.",
  "Boxing": "Boxe",
  "Calories burned": "Calorias queimadas",
  "Calories eaten": "Calorias ingeridas",
  "Change or remove it": "Altere ou remova",
  "Charts": "Gráficos",
  "Circuit or HIIT": "Circuito ou HIIT",
  "Cycling": "Ciclismo",
  "Dance workout": "Dança fitness",
  "Days logged": "Dias registrados",
  "Days trained": "Dias treinados",
  "Easy": "Leve",
  "Elliptical": "Elíptico",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "Tudo o que você contou ao app, em um só lugar. Fica neste celular, sem conta.",
  "Exercise bike": "Bicicleta ergométrica",
  "Fill in your details above": "Preencha seus dados acima",
  "Football (soccer)": "Futebol",
  "Goal": "Objetivo",
  "Hard": "Intenso",
  "Hiking": "Trilha",
  "How hard": "Intensidade",
  "How long": "Duração",
  "Jump rope": "Pular corda",
  "Last weighed": "Última pesagem",
  "Minutes": "Minutos",
  "Next week": "Próxima semana",
  "No food logged in this time.": "Nenhuma comida registrada neste período.",
  "No training logged in this time.": "Nenhum treino registrado neste período.",
  "No weight logged in this time.": "Nenhum peso registrado neste período.",
  "Not made yet": "Ainda não feito",
  "Not yet": "Ainda não",
  "Off": "Desligados",
  "Previous week": "Semana anterior",
  "Rowing machine": "Remo ergométrico",
  "Running": "Corrida",
  "Same as average": "Igual à média",
  "Saved meals": "Refeições salvas",
  "Ski machine": "Simulador de esqui",
  "Stair climber": "Escada ergométrica",
  "Swimming": "Natação",
  "Tap a day to see its numbers.": "Toque em um dia para ver os números.",
  "Tennis": "Tênis",
  "This week: {n} of {goal} active minutes": "Esta semana: {n} de {goal} minutos ativos",
  "Training days": "Dias de treino",
  "Training style": "Tipo de treino",
  "Use the calculator’s goal, {amount}": "Usar a meta da calculadora, {amount}",
  "Very hard": "Muito intenso",
  "Walking": "Caminhada",
  "Week of {date}": "Semana de {date}",
  "Week": "Semana",
  "What did you do?": "O que você fez?",
  "Worked out for you": "Calculados para você",
  "Your journal": "Seu diário",
  "Your own foods": "Seus alimentos",
  "Your profile": "Seu perfil",
  "above": "acima da",
  "avg {amount}": "média {amount}",
  "below": "abaixo da",
  "min": "min",
  "target {kcal}": "meta {kcal}",
  "{change} since {date}": "{change} desde {date}",
  "{from}–{to} skips a minute": "{from}–{to} saltos por minuto",
  "{h} h {m} min": "{h} h {m} min",
  "{h} h": "{h} h",
  "{kcal} burned": "{kcal} queimadas",
  "{kcal} eaten": "{kcal} ingeridas",
  "{n} a day, {from} to {to}": "{n} por dia, das {from} às {to}",
  "{n} a week": "{n} por semana",
  "{n} days trained": "{n} dias de treino",
  "{n} min": "{n} min",
  "{n} set by you": "{n} definidas por você",
  "{percent}% {direction} average": "{percent}% {direction} média",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'kcal a mais',
  'kcal left':
    'kcal restantes',
  '{eaten} eaten of {target} kcal':
    '{eaten} consumidas de {target} kcal',
  'kcal eaten':
    'kcal consumidas',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    'Preencha a calculadora de necessidades para ver quanto seu corpo queima e quanto comer.',
  'Work out your calories':
    'Calcule suas calorias',
  'What your body burns':
    'O que seu corpo queima',
  'About {kcal} kcal today, in three parts.':
    'Cerca de {kcal} kcal hoje, em três partes.',
  'Resting burn':
    'Gasto em repouso',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    'Seu metabolismo: respiração, batimentos do coração, cérebro e manter o corpo aquecido. O que você queimaria deitado o dia todo.',
  'Daily activity':
    'Atividade diária',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    'Movimentar-se, trabalhar e o exercício que seu nível de atividade conta: {level}.',
  'Exercise logged today':
    'Exercício registrado hoje',
  'Workout {kcal} kcal':
    'Treino {kcal} kcal',
  'Cardio {kcal} kcal':
    'Cardio {kcal} kcal',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'Nada registrado ainda. Registre um treino ou cardio em Treinar e ele aparece aqui.',
  'How your calories are set':
    'Como suas calorias são definidas',
  'Keeps your weight steady':
    'Mantém seu peso estável',
  'Resting burn plus daily activity':
    'Gasto em repouso mais atividade diária',
  'Your own calories':
    'Suas próprias calorias',
  'Lose {pace} a week':
    'Perder {pace} por semana',
  'Gain {pace} a week':
    'Ganhar {pace} por semana',
  'Eating less than you burn':
    'Comer menos do que você queima',
  'Eating more than you burn':
    'Comer mais do que você queima',
  'Added, since your activity level counts no exercise':
    'Somado, já que seu nível de atividade não conta exercício',
  'To eat today':
    'Para comer hoje',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    'Você está como sedentário, então o exercício que você registra é somado às calorias do dia: você pode comer isso a mais e continuar no caminho.',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    'Seu nível de atividade já conta o exercício que você costuma fazer, então o que você registra não é somado por cima. Se você treina mais do que ele diz, escolha um nível mais alto na calculadora.',
  'Eaten so far':
    'Consumido até agora',
  'Eaten':
    'Consumido',
  'Over':
    'A mais',
  'Left':
    'Restante',
  'Change your details':
    'Alterar seus dados',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'Estimativas pela equação de Mifflin–St Jeor e pelo Compêndio de Atividades Físicas. Informação geral, não conselho médico.',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    'A fibra de que você precisa por dia para sua idade e sexo. Preencha a calculadora de necessidades para defini-la pelas suas calorias.',
  'Fill in the needs calculator to get your own target.':
    'Preencha a calculadora de necessidades para ter sua própria meta.',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '14 g para cada 1.000 kcal que você come, como recomendam as Diretrizes Alimentares dos EUA.',
  '{share}% of your calories, as you set it.':
    '{share}% das suas calorias, como você definiu.',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '{perKg} g para cada kg do seu peso ({weight}), {share}% das suas calorias. Mais ao perder gordura ou ganhar músculo, para manter e construir músculo.',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    '{share}% das suas calorias. A gordura transporta as vitaminas A, D, E e K e é necessária para produzir hormônios.',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'O resto das suas calorias depois da proteína e da gordura: {share}%. Seu principal combustível para o cérebro e para treinar.',
  'of {target} g':
    'de {target} g',
  'Target reached':
    'Meta alcançada',
  '{amount} g to go, {percent} of the way':
    'Faltam {amount} g, {percent} do caminho',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    'São {kcal} kcal, {percent} das calorias que você comeu.',
  'How your target is set':
    'Como sua meta é definida',
  'Work out your needs':
    'Calcule suas necessidades',
  'Where it came from':
    'De onde veio',
  'Nothing logged yet.':
    'Nada registrado ainda.',
  'See the foods richest in it':
    'Ver os alimentos mais ricos nisso',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'Calorias, proteína, carboidratos, fibras e gordura consumidos até agora, cada um comparado ao que você precisa para seu objetivo. Toque em um para ver como se soma.',
  'Shows where your calories go':
    'Mostra para onde vão suas calorias',
  'Shows where it came from':
    'Mostra de onde veio',
  'Your body makes these itself, so you don’t strictly need them from food.':
    'Seu corpo os produz sozinho, então você não precisa estritamente deles na alimentação.',
  'How fast to lose':
    'Em que ritmo perder',
  'How fast to gain':
    'Em que ritmo ganhar',
  'About {kcal} kcal a day less than your body uses.':
    'Cerca de {kcal} kcal por dia a menos do que seu corpo usa.',
  'About {kcal} kcal a day more than your body uses.':
    'Cerca de {kcal} kcal por dia a mais do que seu corpo usa.',
  '{amount} a week':
    '{amount} por semana',
  'Target weight':
    'Peso desejado',
  'That’s not under your weight now. To gain, pick Build muscle.':
    'Não está abaixo do seu peso atual. Para ganhar, escolha Ganhar músculo.',
  'That’s not over your weight now. To lose, pick Lose fat.':
    'Não está acima do seu peso atual. Para perder, escolha Perder gordura.',
  'Optional':
    'Opcional',
  '{target} in about {weeks} weeks, around {date}.':
    '{target} em cerca de {weeks} semanas, por volta de {date}.',
  'That target is under the healthy weight range for your height.':
    'Esse peso desejado está abaixo da faixa de peso saudável para sua altura.',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'Calorias: a energia que seu corpo usa em repouso (a equação de Mifflin–St Jeor), multiplicada pelo quanto você é ativo. Um quilo de gordura corporal tem cerca de 7.700 kcal (uma libra, cerca de 3.500), então perder 0,5 kg por semana exige cerca de 550 kcal a menos por dia, e ganhar exige mais.',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    'Mantido em {kcal} kcal, o mínimo recomendado sem um médico, então cerca de {pace} por semana em vez de {wanted}.',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '{difference} kcal abaixo das {maintenance} que mantêm seu peso estável: cerca de {pace} por semana.',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '{difference} kcal acima das {maintenance} que mantêm seu peso estável: cerca de {pace} por semana. Combine com treino de força.',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    'Isso é mais de 1% do seu peso por semana. Perder mais rápido costuma custar músculo e é mais difícil de manter.',
  'Time to update':
    'Hora de atualizar',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'Esta versão do app está desatualizada. Atualize pelo Google Play para continuar: seu diário, seu plano e suas configurações ficam como estão.',
  'Update now':
    'Atualizar agora',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    'Os 9 componentes das proteínas que seu corpo não consegue produzir, e depois os outros, que ele produz sozinho. Proteína suficiente de alimentos variados os cobre.',
  '1 serving': '1 porção',
  '{n} servings': '{n} porções',
  'Day {n}': 'Dia {n}',
  'Share this day': 'Compartilhar este dia',
  '1 session every {d} days': '1 sessão a cada {d} dias',
  '{n} sessions every {d} days': '{n} sessões a cada {d} dias',
  'Share {session}': 'Compartilhar {session}',
  'Repeats': 'Repete',
  'Every week': 'Toda semana',
  'Every few days': 'A cada poucos dias',
  'Fewer days': 'Menos dias',
  'Every {d} days': 'A cada {d} dias',
  'More days': 'Mais dias',
  'rest {n} s': 'descanso {n} s',
  'No exercises yet.': 'Ainda sem exercícios.',
  '1 set': '1 série',
  '{n} sets': '{n} séries',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{n} dias de descanso a cada {d} dias dão tempo para seus músculos se reconstruírem.',
  'Add a session on day {n}': 'Adicionar uma sessão no dia {n}',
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
