// The words on the Google Play pictures and in the promo video, in every language the app speaks.
// Keep the claims true to the app: 85 muscles, 1,200+ exercises, 150 cards, USDA food data.

const nb = ' '; // French puts a no-break space before : ; ! ?

export const COPY = {
  en: {
    free: ['Free', 'Offline', 'No account'],
    slides: [
      { h: 'Tap a muscle. Train it. Feed it.', s: 'A real 3D body: 85 muscles, plus the organs and bones.' },
      { h: 'The best exercises for every muscle', s: 'Pick a muscle and get its exercises, best first.' },
      { h: 'Every move, start to finish', s: 'Pictures, steps and the muscles each exercise works.' },
      { h: 'Go deeper than muscles', s: 'Organs and bones, and the nutrients they rely on.' },
      { h: 'The richest foods for every nutrient', s: 'Ranked by a real serving, from USDA data.' },
      { h: 'A plan that fits your week', s: 'Answer a few questions and get your sessions.' },
      { h: 'Track food, water and workouts', s: 'Calories, macros, vitamins and minerals, day by day.' },
      { h: 'Free. Offline. No account.', s: 'In 7 languages. Collect 150 cards as you go.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Free on Google Play', themes: { h: 'Make it yours', s: '13 themes to unlock as you go. Mix any colors with any background.' } },
  },
  ar: {
    free: ['مجاني', 'بلا إنترنت', 'بلا حساب'],
    slides: [
      { h: 'المس عضلة. درّبها. غذِّها.', s: 'جسم حقيقي ثلاثي الأبعاد: 85 عضلة، مع الأعضاء والعظام.' },
      { h: 'أفضل التمارين لكل عضلة', s: 'اختر عضلة لتظهر لك تمارينها، الأفضل أولًا.' },
      { h: 'كل حركة من البداية إلى النهاية', s: 'صور وخطوات والعضلات التي يشغّلها كل تمرين.' },
      { h: 'تعمّق أكثر من العضلات', s: 'الأعضاء والعظام، والعناصر الغذائية التي تحتاجها.' },
      { h: 'الأطعمة الأغنى بكل عنصر غذائي', s: 'مرتّبة حسب حصة حقيقية، من بيانات USDA.' },
      { h: 'خطة تناسب أسبوعك', s: 'أجب عن بضعة أسئلة واحصل على حصصك التدريبية.' },
      { h: 'تابع طعامك وماءك وتمارينك', s: 'السعرات والعناصر الكبرى والفيتامينات والمعادن، يومًا بيوم.' },
      { h: 'مجاني. بلا إنترنت. بلا حساب.', s: 'بسبع لغات. واجمع 150 بطاقة أثناء استخدامك.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'مجاني على Google Play', themes: { h: 'اجعله على ذوقك', s: '13 سمة تفتحها واحدة تلو الأخرى. امزج أي ألوان مع أي خلفية.' } },
  },
  es: {
    free: ['Gratis', 'Sin conexión', 'Sin cuenta'],
    slides: [
      { h: 'Toca un músculo. Entrénalo. Nútrelo.', s: 'Un cuerpo 3D real: 85 músculos, además de órganos y huesos.' },
      { h: 'Los mejores ejercicios para cada músculo', s: 'Elige un músculo y verás sus ejercicios, los mejores primero.' },
      { h: 'Cada movimiento, de principio a fin', s: 'Imágenes, pasos y los músculos que trabaja cada ejercicio.' },
      { h: 'Más allá de los músculos', s: 'Órganos y huesos, y los nutrientes que necesitan.' },
      { h: 'Los alimentos más ricos en cada nutriente', s: 'Ordenados por una ración real, con datos del USDA.' },
      { h: 'Un plan que se adapta a tu semana', s: 'Responde unas preguntas y obtén tus sesiones.' },
      { h: 'Registra comida, agua y entrenos', s: 'Calorías, macros, vitaminas y minerales, día a día.' },
      { h: 'Gratis. Sin conexión. Sin cuenta.', s: 'En 7 idiomas. Colecciona 150 cartas por el camino.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Gratis en Google Play', themes: { h: 'Hazla tuya', s: '13 temas para desbloquear. Combina cualquier color con cualquier fondo.' } },
  },
  pt: {
    free: ['Grátis', 'Offline', 'Sem conta'],
    slides: [
      { h: 'Toque em um músculo. Treine. Nutra.', s: 'Um corpo 3D de verdade: 85 músculos, além de órgãos e ossos.' },
      { h: 'Os melhores exercícios para cada músculo', s: 'Escolha um músculo e veja os exercícios, os melhores primeiro.' },
      { h: 'Cada movimento, do início ao fim', s: 'Imagens, passos e os músculos que cada exercício trabalha.' },
      { h: 'Vá além dos músculos', s: 'Órgãos e ossos, e os nutrientes de que eles precisam.' },
      { h: 'Os alimentos mais ricos em cada nutriente', s: 'Ordenados por uma porção real, com dados do USDA.' },
      { h: 'Um plano que cabe na sua semana', s: 'Responda algumas perguntas e receba suas sessões.' },
      { h: 'Registre comida, água e treinos', s: 'Calorias, macros, vitaminas e minerais, dia a dia.' },
      { h: 'Grátis. Offline. Sem conta.', s: 'Em 7 idiomas. Colecione 150 cartas pelo caminho.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Grátis no Google Play', themes: { h: 'Do seu jeito', s: '13 temas para desbloquear. Combine qualquer cor com qualquer fundo.' } },
  },
  fr: {
    free: ['Gratuit', `Hors${nb}ligne`, `Sans${nb}compte`],
    slides: [
      { h: 'Touchez un muscle. Entraînez-le. Nourrissez-le.', s: `Un vrai corps en 3D${nb}: 85 muscles, plus les organes et les os.` },
      { h: 'Les meilleurs exercices pour chaque muscle', s: `Choisissez un muscle${nb}: ses exercices, les meilleurs d’abord.` },
      { h: 'Chaque mouvement, du début à la fin', s: 'Images, étapes et muscles sollicités par chaque exercice.' },
      { h: 'Plus loin que les muscles', s: 'Organes et os, et les nutriments dont ils ont besoin.' },
      { h: 'Les aliments les plus riches en chaque nutriment', s: 'Classés par portion réelle, d’après les données de l’USDA.' },
      { h: 'Un programme adapté à votre semaine', s: 'Répondez à quelques questions, recevez vos séances.' },
      { h: 'Suivez repas, eau et séances', s: 'Calories, macros, vitamines et minéraux, jour après jour.' },
      { h: `Gratuit. Hors${nb}ligne. Sans${nb}compte.`, s: 'En 7 langues. Collectionnez 150 cartes en chemin.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Gratuit sur Google Play', themes: { h: 'À votre image', s: '13 thèmes à débloquer. Associez n’importe quelles couleurs à n’importe quel fond.' } },
  },
  de: {
    free: ['Kostenlos', 'Offline', 'Ohne Konto'],
    slides: [
      { h: 'Muskel antippen. Trainieren. Richtig essen.', s: 'Ein echter 3D-Körper: 85 Muskeln, dazu Organe und Knochen.' },
      { h: 'Die besten Übungen für jeden Muskel', s: 'Wähle einen Muskel und sieh seine Übungen, die besten zuerst.' },
      { h: 'Jede Bewegung, von Anfang bis Ende', s: 'Bilder, Schritte und die Muskeln, die jede Übung trainiert.' },
      { h: 'Tiefer als nur Muskeln', s: 'Organe und Knochen – und die Nährstoffe, die sie brauchen.' },
      { h: 'Die besten Quellen für jeden Nährstoff', s: 'Sortiert nach einer echten Portion, mit USDA-Daten.' },
      { h: 'Ein Plan, der zu deiner Woche passt', s: 'Beantworte ein paar Fragen und erhalte deine Einheiten.' },
      { h: 'Essen, Wasser und Training im Blick', s: 'Kalorien, Makros, Vitamine und Mineralstoffe, Tag für Tag.' },
      { h: 'Kostenlos. Offline. Ohne Konto.', s: 'In 7 Sprachen. Sammle unterwegs 150 Karten.' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Kostenlos bei Google Play', themes: { h: 'Ganz nach deinem Stil', s: '13 Designs zum Freischalten. Kombiniere beliebige Farben mit jedem Hintergrund.' } },
  },
  ja: {
    free: ['無料', 'オフライン', '登録不要'],
    slides: [
      { h: '筋肉をタップ。鍛えて、食べて、整える。', s: '本物の3Dボディ：85の筋肉と、臓器や骨まで。' },
      { h: 'どの筋肉にも、最適なエクササイズ', s: '筋肉を選ぶと、効果の高い順にエクササイズを表示。' },
      { h: '動きを最初から最後まで', s: '画像、手順、そして各エクササイズで使う筋肉。' },
      { h: '筋肉の、さらに奥へ', s: '臓器や骨と、それらが必要とする栄養素。' },
      { h: '栄養素ごとに、豊富な食品を', s: '実際の1食分で順位付け。USDAのデータに基づきます。' },
      { h: 'あなたの1週間に合うプラン', s: 'いくつかの質問に答えるだけで、メニューが完成。' },
      { h: '食事・水分・トレーニングを記録', s: 'カロリー、三大栄養素、ビタミンとミネラルを日ごとに。' },
      { h: '無料。オフライン。登録不要。', s: '7言語に対応。使うほど150枚のカードが集まる。' },
    ],
    video: { end: 'Body Atlas: train & nutrition', cta: 'Google Playで無料', themes: { h: '自分好みに', s: '13のテーマを解放。好きな配色と背景を自由に組み合わせ。' } },
  },
};

/** The languages' own names, for the closing picture. */
export const LANGUAGE_NAMES = ['English', 'العربية', 'Español', 'Português', 'Français', 'Deutsch', '日本語'];
