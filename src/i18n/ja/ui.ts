// Japanese for the app's interface, keyed by the English text. Names of muscles, organs, bones and
// exercises aren't here (see names.ts and exercise-names.json). Placeholders like {n} are filled
// in by t(); keep them as they are. `npm run check:translations -- ja` lists any text missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': '足りないものがあれば教えてください。',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': '追加してほしい食品や運動、アイデア、おかしなところなど。すべてのメッセージを読んでいます。',
  'With your purchase code:': '購入コード：',
  'With your purchase codes:': '購入コード：',
  'You can send it later from your profile.': 'あとでプロフィールから送れます。',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': '名前で運動を探すか、フィルターを開いて筋肉と器具を選びましょう。',
  'Last time': '前回',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'ここをタップして、性別・年齢・身長・体重を入力しましょう。3Dの体、計算機、消費カロリーのすべてに使われます。',
  'Fill in your details': 'あなたの情報を入力',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': '性別・年齢・身長・体重。3Dの体があなたの性別で表示され、計算機・消費カロリー・グラフにあなたの数値が使われます。ここか計算機でいつでも変更できます。',
  'Your notifications': 'あなたの通知',
  'Which reminders are on. Tap one to turn it on or off.': 'オンになっているリマインダーです。タップしてオン・オフを切り替えます。',
  'Help and contact': 'ヘルプとお問い合わせ',
  'See the tutorial again, save your journal to a file, or write to us.': 'チュートリアルをもう一度見る、記録をファイルに保存する、お問い合わせができます。',
  'Filters ({n})': 'フィルター（{n}）',
  'Muscle': '筋肉',
  'mi': 'mi',
  'km': 'km',
  '{m} min {s} s': '{m}分{s}秒',
  'Speed': '速さ',
  'Speed in {unit}': '速さ（{unit}）',
  'Between {min} and {max} {unit}.': '{min}〜{max} {unit}の間で入力してください。',
  's': '秒',
  '{distance} in {time}: about {kcal} kcal burned': '{time}で{distance}：約{kcal} kcal消費',
  'Distance': '距離',
  'Notifications': '通知',
  'On this phone': 'このスマートフォン',
  'Turned off in the phone’s settings': 'スマートフォンの設定でオフになっています',
  'Allowed': '許可',
  'Not allowed': '未許可',
  'About': 'このアプリについて',
  'Your journal file': '記録ファイル',
  'Save it to a file, or read one back': 'ファイルに保存、またはファイルを読み込む',
  'Goal weight': '目標体重',
  'Goal {weight}': '目標 {weight}',
  '{drunk} from drinks · {food} from food':
    '飲み物から{drunk} · 食べ物から{food}',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    '必要量計算機から設定：1日に必要な水分すべて（飲み物と食べ物の合計）。ここで変えると自分の目標になります。',
  'See what’s in {food}':
    '{food}に含まれるものを見る',
  'See its vitamins, minerals and more':
    'ビタミン・ミネラルなどを見る',
  'Pull-up bar, bench & other':
    '懸垂バー・ベンチ・その他',
  'Chloride':
    '塩化物',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    '週2日は全身、それ以上はプッシュ・プル・脚で、脚の日は週1回',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'USDAは測定していないため、各食品の量はナトリウムから計算しています。食品中の塩化物はほぼすべて、塩としてナトリウムと一緒に含まれるからです。トマト、セロリ、オリーブなど塩化物を独自に含む食品は、もう少し多いことがあります。',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': '人体解剖',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    '筋肉・臓器・骨を3Dで見てみましょう。筋肉を選ぶとエクササイズが、臓器を選ぶと必要な栄養素がわかります。',
  Exercises: 'エクササイズ',
  'Themes & badges': 'テーマとバッジ',
  '{n} of {total} themes unlocked': '{total}テーマ中{n}個を解放済み',
  // The main menu as plates, and the tabs along the bottom.
  Anatomy: '人体',
  Home: 'ホーム',
  'The tabs': 'タブ',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'これらのタブで、どこからでもアプリの各パートへ移動できます。「ホーム」でここに戻ります。',
  Language: '言語',
  'Names of exercises, muscles, bones and aches': 'エクササイズ・筋肉・骨・痛みの名前',
  'Keep in English': '英語のまま',
  'Follow the language': '言語に合わせる',
  'Descriptions, exercise instructions and food names are translated either way.':
    '説明文、エクササイズのやり方、食品名はどちらでも翻訳されます。',
  Done: '完了',

  // --- Exercises ---------------------------------------------------------------------
  'Unknown training area.': '不明なトレーニング部位です。',
  'Muscle groups': '部位',
  All: 'すべて',
  Muscles: '筋肉',
  'Muscles of the {group}': '{group}の筋肉',
  'Search {things}': '{things}を検索',
  'Search exercises': 'エクササイズを検索',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    '上でエクササイズを検索するか、エリアを選んでおすすめのエクササイズを見てから、部位や筋肉で絞り込みましょう。',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    '「{query}」に一致するエクササイズはありません。「カール」や「スクワット」など、簡単な言葉で試してください。',
  'Muscle group': '部位',
  'This exercise could not be found.': 'このエクササイズは見つかりませんでした。',
  Equipment: '器具',
  Level: 'レベル',
  Type: '種類',
  Movement: '動き',
  'Compound (several joints)': 'コンパウンド（多関節）',
  'Isolation (one joint)': 'アイソレーション（単関節）',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    '軽い重さから始めて、正しいフォームを意識しましょう。鋭い痛みを感じたら中止し、ケガや持病がある場合は医師や理学療法士に相談してください。',
  'From wger.de · by {author}': 'wger.deより・作成者：{author}',
  'Especially targets': '特に効く部位',
  'Main muscles': 'メインの筋肉',
  'Also works': 'サブの筋肉',
  'How to do it': 'やり方',
  Variations: 'バリエーション',
  'Explosive versions': '爆発的なバージョン',
  'Once the regular version is easy, these build power. Land softly.':
    '通常版が楽にできるようになったら、これでパワーを鍛えましょう。着地はやわらかく。',
  'Ways to make it harder': '負荷を上げる方法',
  'Progression: {name}': 'ステップアップ：{name}',
  Easier: 'やさしい',
  'You are here': '現在地',
  Harder: 'きつい',
  'Start position': '開始姿勢',
  'End position': '終了姿勢',
  'How to': 'やり方',
  Progress: 'ステップアップ',
  'Top pick': 'イチオシ',
  '{n} best for this muscle': 'この筋肉のイチオシ{n}種目',
  '{n} best for your picks': '選んだ筋肉のイチオシ{n}種目',
  'Reset filters': '絞り込みをリセット',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    '選んだ筋肉に最も効果的なイチオシが最初に、次にその筋肉を特に鍛えるエクササイズ、続いて同じ部位のほかのエクササイズ、最後にストレッチが並びます。',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    '選んだ筋肉を特に鍛えるエクササイズが最初に、続いて同じ部位のほかのエクササイズ、最後にストレッチが並びます。',
  'No exercises match these filters. Try removing one.':
    'この条件に合うエクササイズはありません。条件を1つ外してみてください。',

  // --- Foods -------------------------------------------------------------------------
  'This food could not be found.': 'この食品は見つかりませんでした。',
  Popular: '定番',
  'Popular for': 'よく食べられる栄養素',
  'Popular for: {nutrients}': 'よく食べられる栄養素：{nutrients}',
  '{percent} of your {kcal} kcal a day': '1日{kcal}kcalの{percent}',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    '％＝1日分に対する割合。タンパク質・炭水化物・脂質・食物繊維は必要量計算機で出したあなたの必要量、それ以外は1日の基準値に対する割合です。',
  '% = share of the Daily Value.': '％＝1日の基準値に対する割合。',
  'Protein, carbs, fat and fiber: % of your own daily needs': 'タンパク質・炭水化物・脂質・食物繊維：あなたの1日の必要量に対する％',
  '% of the standard Daily Value': '標準的な1日の基準値に対する％',
  Adjust: '調整',
  'Use your needs': 'あなたの必要量を使う',
  'Complete protein.': '完全タンパク質です。',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'このタンパク質には、体が必要とする量の必須アミノ酸がすべて含まれています。',
  'Nearly complete protein.': 'ほぼ完全なタンパク質です。',
  'Lowest in {amino}:': '最も少ないのは{amino}：',
  '{percent} of what you need per gram of protein.': 'タンパク質1gあたりの必要量の{percent}です。',
  'Pair it with foods rich in {amino}.': '{amino}が豊富な食品と組み合わせましょう。',
  'Unknown nutrient.': '不明な栄養素です。',
  'Your daily need: {amount}.': 'あなたの1日の必要量：{amount}。',
  'From the needs calculator; percentages below are of this amount.':
    '必要量計算機より。下の％はこの量に対する割合です。',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    '1日の上限：{amount}。これを最も多く含む食品です。％は上限に対する割合です。',
  'Keep it as low as you can. These are the foods highest in it.':
    'できるだけ控えましょう。これを最も多く含む食品です。',
  'Daily Value: {amount}. Percentages below are of this amount.': '1日の基準値：{amount}。下の％はこの量に対する割合です。',
  'There is no official Daily Value for this nutrient.': 'この栄養素には公式の1日の基準値がありません。',
  '{foods}, highest first': '{foods}、多い順',
  '{foods}, richest first': '{foods}、多い順',
  Affordability: '手頃な価格',
  'Per 100 kcal':
    '100kcalあたり',
  'per 100 kcal':
    '100kcalあたり',
  'Less salt, sugar & fat':
    '塩・糖・脂肪ひかえめ',
  'Only foods not high in salt, sugar or saturated fat':
    '塩分・糖分・飽和脂肪が多くない食品だけ',
  'Complete protein':
    '完全タンパク質',
  'Only foods whose protein is complete':
    'タンパク質が完全な食品だけ',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '「塩・糖・脂肪ひかえめ」は、英国の食品表示でどれかが「多い」とされる食品を除きます：100gあたり塩1.5g、糖類22.5g、飽和脂肪5gを超えるもの（飲み物はその半分）。',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '「100kcalあたり」は、カロリーのわりに多くとれる食品を示します。ブラックコーヒーのようにほとんどカロリーのないものは除きます。',
  'Only foods that usually cost little': 'ふだん安く買える食品だけ',
  'Only the foods people most often eat for this nutrient': 'この栄養素のためによく食べられる食品だけ',
  'No foods match these filters. Try turning one off or picking another diet.':
    'この条件に合う食品はありません。条件を1つ外すか、別の食事タイプを選んでみてください。',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    '「手頃な価格」は、ほかの食品と比べて1食分がふだん安く買える食品です。価格は国や季節によって変わります。「定番」は、この栄養素をとるためによく食べられている食品です。',
  'Source: USDA FoodData Central. General information, not medical advice.':
    '出典：USDA FoodData Central。一般的な情報であり、医療上のアドバイスではありません。',
  'What it does': '働き',
  Tips: 'ヒント',
  'Good to know': '豆知識',
  'Show less': '閉じる',
  'Show more': 'もっと見る',
  'Avoid in the same meal': '同じ食事で避けたいもの',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'やめる必要はありません。この栄養素をしっかりとりたいときは、別のタイミングでとりましょう。',
  'per 100 g': '100gあたり',
  'of limit': '上限比',
  'of your need': '必要量比',
  DV: '基準値比',
  'Search foods': '食品を検索',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    '上で食品を検索するか、栄養素を選んでそれを多く含む食品を見てみましょう。',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    '1日の量は、米国FDAの成人向け1日の基準値です。一般的な情報であり、医療上のアドバイスではありません。',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    '「{query}」に一致する食品はありません。「豆」や「チーズ」など、簡単な言葉で試してください。',
  Nutrients: '栄養素',
  'Your needs: {kcal} kcal a day': 'あなたの必要量：1日{kcal}kcal',
  'Adjust to your body’s needs': '自分の体に合わせる',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g': 'タンパク質{protein}g・炭水化物{carbs}g・脂質{fat}g',
  'Work out how much protein, carbs and fat you need each day.': '1日に必要なタンパク質・炭水化物・脂質の量を計算しましょう。',
  'For you {amount}': 'あなた{amount}',
  'Limit {amount}': '上限{amount}',
  'Daily {amount}': '1日{amount}',
  'Keep low': '控えめに',
  'Shows the foods richest in {nutrient}': '{nutrient}を多く含む食品を表示します',
  'For digestion and feeling full': '消化と満腹感のために',
  '{perKg} g per kg · {share}% of calories': '体重1kgあたり{perKg}g・カロリーの{share}%',
  '{share}% of calories': 'カロリーの{share}%',
  '{label} in {unit}': '{label}（{unit}）',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'トレーニングのために',
  'Nothing found here.': 'ここには何もありません。',
  'General information, not medical advice.': '一般的な情報であり、医療上のアドバイスではありません。',
  'Hormones & enzymes': 'ホルモンと酵素',
  Hormones: 'ホルモン',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    '腺から血液に乗って送られる伝達物質です。食事で健康な値をさらに上げることはできませんが、栄養素が不足すると下がることがあります。',
  Enzymes: '酵素',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    '体の化学反応を動かすタンパク質です。多くはビタミンやミネラルがついて初めて働きます。',
  'Thyroid hormones': '甲状腺ホルモン',
  'T4 and T3, made by the thyroid gland': 'T4とT3、甲状腺でつくられる',
  Insulin: 'インスリン',
  'Made by the pancreas': '膵臓でつくられる',
  'Cortisol and adrenaline': 'コルチゾールとアドレナリン',
  'Made by the adrenal glands': '副腎でつくられる',
  'Serotonin and melatonin': 'セロトニンとメラトニン',
  'Made in the gut, the brain and the pineal gland': '腸、脳、松果体でつくられる',
  'Vitamin D hormone': 'ビタミンDホルモン',
  'Calcitriol, made by the skin, liver and kidneys': 'カルシトリオール、皮膚・肝臓・腎臓でつくられる',
  'Estrogen and progesterone': 'エストロゲンとプロゲステロン',
  'Made by the ovaries, and a little by the testes': '卵巣でつくられ、精巣でも少しつくられる',
  Testosterone: 'テストステロン',
  'Made by the testes, and a little by the ovaries': '精巣でつくられ、卵巣でも少しつくられる',
  'Digestive enzymes': '消化酵素',
  'From the mouth, stomach, pancreas and gut': '口、胃、膵臓、腸から',
  'Energy-making enzymes': 'エネルギーをつくる酵素',
  'In every cell': 'すべての細胞の中に',
  'Antioxidant enzymes': '抗酸化酵素',
  'Collagen-making enzymes': 'コラーゲンをつくる酵素',
  'In skin, tendons, bones and blood vessels': '皮膚、腱、骨、血管の中に',
  'Clotting enzymes': '血液凝固の酵素',
  'Made in the liver, working in the blood': '肝臓でつくられ、血液中で働く',
  'DNA-copying enzymes': 'DNAをコピーする酵素',
  'In every growing cell': '増殖するすべての細胞の中に',

  // --- Macro calculator ---------------------------------------------------------------
  '{feet} ft {inches} in': '{feet}フィート{inches}インチ',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'マクロ栄養素を自分の体に合わせましょう。情報を入力すると、1日に必要な量の目安がわかります。',
  'Your details': 'あなたの情報',
  Units: '単位',
  Sex: '性別',
  Age: '年齢',
  'This calculator is for ages {min} to {max}.': 'この計算機は{min}〜{max}歳向けです。',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'まだ成長期なので、このカロリーは体重を保つ量です。この年齢で、医師に相談せずに食事を減らして減量することはおすすめしません。',
  'Worked out with the formula for teenagers, which allows for growing.': '成長を考慮した10代向けの計算式で算出しています。',
  years: '歳',
  Height: '身長',
  'Between {min} and {max}.': '{min}〜{max}の範囲で入力してください。',
  'Between {min} and {max} cm.': '{min}〜{max}cmの範囲で入力してください。',
  ft: 'フィート',
  in: 'インチ',
  cm: 'cm',
  Weight: '体重',
  'Between {min} and {max} lb.': '{min}〜{max}ポンドの範囲で入力してください。',
  'Between {min} and {max} kg.': '{min}〜{max}kgの範囲で入力してください。',
  lb: 'ポンド',
  kg: 'kg',
  'How active are you?': 'どのくらい体を動かしますか？',
  'Your goal': '目標',
  'How it’s worked out': '計算方法',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'タンパク質：体重1kgあたり1.0〜1.8g。活動量が多いほど多く、減量中や筋肉をつけるときは1.6g以上。脂質：カロリーの約30%。炭水化物：残り。食物繊維：1,000kcalあたり14g。',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    '健康な成人向けの目安です。2〜3週間たっても体重が思うように変わらなければ、200kcalほど調整してください。医療上のアドバイスではありません。妊娠中・授乳中の方や持病のある方は、医師や管理栄養士に相談してください。',
  'Your daily needs': 'あなたの1日の必要量',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    '上に情報を入力すると、1日に必要なカロリー・タンパク質・炭水化物・脂質・食物繊維がわかります。',
  'Keeps your weight steady.': '体重を維持します。',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    '今の体重を保つだけでこれだけ必要です。医師の指導なしにこれより減らすのはおすすめしません。',
  'kcal a day': 'kcal／日',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'あなたの体重は、身長に対する健康的な範囲をすでに下回っています。これ以上の減量はおすすめしません。医師に相談してください。',
  'Daily needs calculator': '必要量計算機',
  'Ounces in a serving': '1食分のオンス',
  'How much?': 'どのくらい？',
  '{kcal} kcal in {amount}': '{amount}で{kcal} kcal',
  'Every amount below is for {amount}.': '以下の量はすべて{amount}あたりです。',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = 1日に占める割合：たんぱく質・炭水化物・脂質・食物繊維は必要量計算機のあなた自身の必要量、その他はあなたの年齢と性別の必要量に対して。',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = 1日に占める割合：あなたの年齢と性別の必要量に対して。たんぱく質・炭水化物・脂質・食物繊維は1日の基準値に対して。',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'ビタミンとミネラル：年齢と性別に応じた米国の食事摂取基準（RDA、ない場合は目安量）。必須アミノ酸：体重1 kgあたりのWHOの必要量。',
  'ft · in': 'ft・in',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'あなたの年齢と性別に必要な1日の量です。食事記録と食品ページはこれを基準にします。',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': '性別と年齢を入力すると、1日に必要な量が表示されます。それまでは標準の1日の基準値です。',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': '年齢を入力すると、1日に必要な量が正確にわかります。それまでは31〜50歳の成人の値です。',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': '性別を設定すると、1日に必要な量が正確にわかります。それまでは男女の必要量のうち多いほうです。',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': '割合は、あなたの年齢と性別に必要な1日の量（米国の食事摂取基準）に対してです。一般的な情報であり、医療上の助言ではありません。',
  'Settings': '設定',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'アプリ全体で使う単位：記録、食事記録、食品ページ、計算機で使われます。',
  'Tracker': '記録',
  'Seconds': '秒',
  'Seconds for {exercise}': '{exercise}の秒数',
  'Weight for {exercise} in {unit}': '{exercise}の重量（{unit}）',
  'Tap again to remove': 'もう一度タップで削除',
  'Go back': '戻る',
  '{n} s': '{n}秒',
  'Set {n}, seconds': 'セット{n}、秒数',
  'All sets done': '全セット完了',
  'Bring back 1 removed exercise': '外した種目1つを戻す',
  'Bring back {n} removed exercises': '外した種目{n}つを戻す',
  'Remove exercise': '種目を外す',
  '1 day logged': '記録した日 1日',
  '{n} days logged': '記録した日 {n}日',
  'Body weight': '体重',
  Female: '女性',
  Male: '男性',
  'Mostly sitting': 'ほぼ座りがち',
  'Desk job, little or no exercise': 'デスクワーク、運動はほとんどしない',
  'Lightly active': 'やや活動的',
  'Exercise 1–3 days a week, or on your feet a lot': '週1〜3日運動する、または立ち仕事が多い',
  Active: '活動的',
  'Exercise 3–5 days a week': '週3〜5日運動する',
  'Very active': 'とても活動的',
  'Hard exercise 6–7 days a week': '週6〜7日ハードに運動する',
  Athlete: 'アスリート',
  'Training twice a day, or a physical job plus exercise': '1日2回トレーニング、または肉体労働に加えて運動',
  'Lose fat': '脂肪を減らす',
  Maintain: '維持する',
  'Build muscle': '筋肉をつける',

  // --- Saved -------------------------------------------------------------------------
  Foods: '食品',
  'Remove {name} from saved': '{name}を保存から削除',
  'No saved exercises yet': '保存したエクササイズはまだありません',
  'No saved foods yet': '保存した食品はまだありません',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'エクササイズ上部のブックマークをタップすると、ここに保存されます。保存したものはこの端末に残り、オフラインでも使えます。',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    '食品上部のブックマークをタップすると、ここに保存されます。保存したものはこの端末に残り、オフラインでも使えます。',
  Saved: '保存済み',
  'Remove from saved': '保存から削除',
  Save: '保存',

  // --- Themes and badges --------------------------------------------------------------
  Themes: 'テーマ',
  'Supporter badges': 'サポーターバッジ',
  'Every theme, including Dark': 'ダークを含むすべてのテーマ',
  'No pop-ups asking to share or watch an ad': '共有や広告のお願いを表示しない',
  'A gold badge on the home screen': 'ホーム画面にゴールドバッジ',
  'Everything in Gold': 'ゴールドの特典すべて',
  'Your name in the app’s credits': 'アプリのクレジットにあなたの名前',
  'A diamond badge on the home screen': 'ホーム画面にダイヤモンドバッジ',
  'Badges and tips work in the app from Google Play.': 'バッジとチップは、Google Play版のアプリで利用できます。',
  'Light or Dark, following your phone': '端末の設定に合わせてライトかダーク',
  'Follows your phone · comes with Dark': '端末の設定に合わせる・ダークと一緒に解放',
  Free: '無料',
  Unlocked: '解放済み',
  '{videos} more': 'あと{videos}',
  'Unlocks after {videos}': '{videos}で解放',
  'Watch a video': '動画を見る',
  'Loading a video…': '動画を読み込み中…',
  'No video right now · Try again': '今は動画がありません・もう一度試す',
  'Videos work in the app from Google Play': '動画はGoogle Play版のアプリで利用できます',
  'Watch a video to unlock {theme}': '動画を1本見て{theme}を解放',
  'Watch {videos} to unlock {theme}': '{videos}見て{theme}を解放',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    '短い動画を最後まで見るごとにカウントされ、このテーマを永久に使えるようになります。',
  '{watched} of {videos}': '{videos}中{watched}本視聴',
  'Test: count a video as watched': 'テスト：動画を見たことにする',
  'You have this badge': 'このバッジを持っています',
  'Included in Diamond': 'ダイヤモンドに含まれます',
  'Get it for {price}': '{price}で入手',
  'Tip jar': 'チップ',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    '金額は自由です。チップは合計され、合計{gold}でゴールド、{diamond}でダイヤモンドの特典がすべて受けられます（バッジは除く）。',
  'Tip {price}': '{price}のチップ',
  'You’ve tipped {amount} in total. Thank you!': 'これまでのチップは合計{amount}です。ありがとうございます！',
  'Your name in the credits': 'クレジットにあなたの名前',
  'Thank you!': 'ありがとうございます！',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'アプリのクレジットにあなたの名前を載せられるようになりました。表示したい名前を入力して、開いたメールを送信してください。',
  'Or email it yourself to:': 'または、こちらに直接メールしてください：',
  Later: 'あとで',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    '表示したい名前を入力して、開いたメールを送信してください。次のアップデートで追加されます。',
  'Name or nickname': '名前またはニックネーム',
  Send: '送信',
  '“{name}” is in the credits from the next update.': '次のアップデートから「{name}」がクレジットに載ります。',
  Change: '変更',
  'Gold supporter': 'ゴールドサポーター',
  'Diamond supporter': 'ダイヤモンドサポーター',
  Light: 'ライト',
  Blue: 'ブルー',
  Dark: 'ダーク',
  Automatic: '自動',
  Forest: 'フォレスト',
  Rose: 'ローズ',
  Sunset: 'サンセット',
  Ocean: 'オーシャン',
  Sakura: '桜',
  Mocha: 'モカ',
  Aurora: 'オーロラ',
  'Neon Black': 'ネオンブラック',
  White: 'ホワイト',
  Black: 'ブラック',
  'The purchase did not go through.': '購入できませんでした。',
  'Google Play is not available': 'Google Playを利用できません',

  // --- Body viewer --------------------------------------------------------------------
  'Show only the body': '体だけを表示',
  Close: '閉じる',
  Undo: '元に戻す',
  Redo: 'やり直す',
  'Reset everything': 'すべてリセット',
  'Turn the body': '体を回転',
  'Show the buttons': 'ボタンを表示',
  Layers: '層',
  'Put a muscle layer back': '筋肉の層を戻す',
  '{shown} of {total} muscle layers showing': '筋肉の層：{total}層中{shown}層を表示',
  'Peel a muscle layer away': '筋肉の層をはがす',
  'view::Front': '前',
  'view::Back': '後ろ',
  'view::Left': '左',
  'view::Right': '右',
  'Hide the list': 'リストを隠す',
  'Show the list': 'リストを表示',
  'Aches and pains: {area}': '痛み：{area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    '骨格の骨をタップするか、上の骨や関節を選ぶと、それが何かがわかります。',
  '{name}: back to all areas': '{name}：すべての部位に戻る',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    '痛いところを選ぶか、その近くの骨格をタップしてください。同じ関節でも、痛む場所によって原因はさまざまです。各部位に痛みの出やすい場所と、そこが痛むときによくある意味を表示します。',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    '体の点をタップするか、上で場所を選ぶと、そこが痛むときによくある意味がわかります。',
  'Also known as {names}': '別名：{names}',
  'How it feels:': '感じ方：',
  'What it means:': '考えられること：',
  'When to see a doctor': '受診の目安',
  '{name}: back to all muscle groups': '{name}：すべての部位に戻る',
  'Deselect all': 'すべて解除',
  'Select all': 'すべて選択',
  'No muscles picked yet': 'まだ筋肉を選んでいません',
  'Pick a group, then its muscles': '部位を選び、次に筋肉を選択',
  'Show exercises': 'エクササイズを表示',
  '{name}: back to the whole body': '{name}：全身に戻る',
  'Body areas': '体の部位',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    '体の臓器をタップするか部位を選ぶと、その働きと必要な栄養素がわかります。',
  'What it needs': '必要な栄養',
  Clear: 'クリア',
  'Isolate group': 'この部位だけ表示',
  'Hide group': '部位を隠す',
  'Show group': '部位を表示',
  'Isolate area': 'この部位だけ表示',
  'Hide area': '部位を隠す',
  'Show area': '部位を表示',
  'Show all': 'すべて表示',
  Isolate: 'これだけ表示',
  Hide: '隠す',
  'Isolate part': 'このパーツだけ表示',
  'Hide part': 'パーツを隠す',
  'Show hidden ({count})': '隠したものを表示（{count}）',
  Bones: '骨',
  'Aches & pains': '痛み',
  'Bones & joints': '骨と関節',
  Joints: '関節',
  Organs: '臓器',

  // --- About -------------------------------------------------------------------------
  'About & credits': 'アプリについて・クレジット',
  'Free, offline, no account': '無料・オフライン・アカウント不要',
  'Not medical advice': '医療上のアドバイスではありません',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'このアプリは、フィットネスと栄養に関する一般的な情報を提供します。診断や治療はできません。栄養不足やケガ、体の不調が気になるときは、医師、管理栄養士、理学療法士に相談してください。栄養素は必要以上にとっても効果は増えず、大量にとると害になるものもあります。',
  'Sources & credits': '出典とクレジット',
  'Names of Diamond supporters': 'ダイヤモンドサポーターのお名前',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'まだお名前はありません。ダイヤモンドバッジで、次のアップデートからあなたの名前がここに載ります。',
  'Nutrient amounts and serving sizes.': '栄養素の量と1食分の量。',
  'Public domain (CC0 1.0)': 'パブリックドメイン（CC0 1.0）',
  'Exercise names, muscles, equipment and instructions.': 'エクササイズ名、筋肉、器具、やり方。',
  'Public domain (Unlicense)': 'パブリックドメイン（Unlicense）',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'その他のエクササイズとやり方。各ページに作成者とライセンスを記載しています。編集版も同じライセンスで公開しています。',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0、CC BY-SA 4.0、CC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    '3Dの人体モデルと、そこから描いた部位の画像。メッシュを選んで結合・簡略化しました。改変したモデルと画像も同じライセンスで公開しています。',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'Z-Anatomyの元になった解剖データ。',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': '3D描画とアプリのフレームワーク。',
  MIT: 'MIT',

  // --- Sharing -----------------------------------------------------------------------
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    '{name}は、どの筋肉にも最適なエクササイズと、どの栄養素でもそれを多く含む食品がわかるアプリです。無料でオフラインでも使えます。',
  'Finding this useful?': '役に立っていますか？',
  'Share the app with someone who’d like it too.': '気に入りそうな人にアプリを共有しましょう。',
  'Watch an ad': '広告を見る',
  'Like what you’re reading?': 'この内容、気に入りましたか？',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    '短い広告を見ると、まだ持っていないカードを1枚もらえます。役立つ豆知識、ヒント、真偽チェックのどれかです。',
  'What’s in {food}?': '{food}には何が含まれている？',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    '1食分のビタミンとミネラルすべてと、1日に必要な量のどれだけをまかなえるかは{name}で見られます。Google Playで無料：',
  'Which foods have the most {nutrient}?': '{nutrient}が一番多い食品は？',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    '食品のランキングと、体の中でのはたらきは{name}で見られます。Google Playで無料：',
  'Try this exercise: {exercise}': 'このエクササイズをやってみよう：{exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'やり方のステップと、強くなるにつれて負荷を上げる方法は{name}で見られます。Google Playで無料：',
  Share: '共有',
  'Clear search': '検索をクリア',

  // --- Units -------------------------------------------------------------------------
  g: 'g',
  mg: 'mg',
  µg: 'µg',
  kcal: 'kcal',

  // --- Equipment, types and levels ----------------------------------------------------
  'No equipment': '器具なし',
  Dumbbells: 'ダンベル',
  Kettlebells: 'ケトルベル',
  Other: 'その他',
  Strength: '筋トレ',
  Stretching: 'ストレッチ',
  Cardio: '有酸素',
  Calisthenics: '自重トレ',
  Flexibility: '柔軟性',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    '自重トレ（キャリステニクス）は、床、懸垂バー、リング、平行棒で自分の体重を使って行う筋トレです。腕立て伏せや懸垂の先には、逆立ち、マッスルアップ、フロントレバー、プランシェといった技があります。各エクササイズの「ステップアップ」タブで段階を確認できます。',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    '柔軟性のトレーニング：ストレッチ、可動性ドリル、可動域の端での筋力づくりです。体が温まっているときに、ゆっくり、痛みが出ない範囲で伸ばし、各ストレッチを30〜60秒、ほぼ毎日行いましょう。「ステップアップ」タブで開脚やブリッジへの段階を確認できます。',
  'Cable machine': 'ケーブルマシン',
  'Resistance bands': 'チューブ',
  'Medicine ball': 'メディシンボール',
  'Foam roller': 'フォームローラー',
  Powerlifting: 'パワーリフティング',
  'Olympic lifting': 'ウエイトリフティング',
  Beginner: '初級',
  Intermediate: '中級',
  Advanced: '上級',

  // --- Training areas ----------------------------------------------------------------
  Chest: '胸',
  Back: '背中',
  Shoulders: '肩',
  Arms: '腕',
  Abs: '腹筋',
  'Glutes & hips': 'お尻・股関節',
  Legs: '脚',
  Neck: '首',

  // --- Body areas --------------------------------------------------------------------
  'Bones & teeth': '骨と歯',
  'Brain & nerves': '脳と神経',
  Eyes: '目',
  'Heart & blood vessels': '心臓と血管',
  Lungs: '肺',
  Liver: '肝臓',
  'Stomach & gut': '胃と腸',
  'Hormone glands': 'ホルモン腺',
  'Kidneys & bladder': '腎臓と膀胱',
  'Reproductive organs': '生殖器',
  'Immune system': '免疫',
  Skin: '肌',
  Blood: '血液',
  'Energy & tiredness': 'エネルギーと疲れ',

  // --- Nutrients ---------------------------------------------------------------------
  Macronutrients: 'マクロ栄養素',
  'The nutrients you need in grams: your energy and building blocks.':
    'グラム単位で必要な栄養素。エネルギー源であり、体をつくる材料です。',
  Vitamins: 'ビタミン',
  'Needed in small amounts. Your body can’t make most of them.': '少量で必要な栄養素。ほとんどは体内でつくれません。',
  Minerals: 'ミネラル',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    '骨や血液をつくり、神経・筋肉・体液のバランスを保ちます。',
  'Essential amino acids': '必須アミノ酸',
  Protein: 'タンパク質',
  Carbohydrates: '炭水化物',
  Fiber: '食物繊維',
  Sugars: '糖類',
  'Added: under 50 g': '添加糖：50g未満',
  Fat: '脂質',
  'Total fat': '総脂質',
  'Vitamin A (All forms)': 'ビタミンA（すべての形）',
  'Vitamin B1 (Thiamin)': 'ビタミンB1（チアミン）',
  'Vitamin B2 (Riboflavin)': 'ビタミンB2（リボフラビン）',
  'Vitamin B3 (Niacin)': 'ビタミンB3（ナイアシン）',
  'Vitamin B5 (Pantothenic acid)': 'ビタミンB5（パントテン酸）',
  'Vitamin B6 (Pyridoxine)': 'ビタミンB6（ピリドキシン）',
  'Vitamin B9 (Folate)': 'ビタミンB9（葉酸）',
  'Folic acid in supplements and fortified foods': 'サプリメントや強化食品では葉酸（合成）',
  'Vitamin B12 (Cobalamin)': 'ビタミンB12（コバラミン）',
  'Vitamin C (Ascorbic acid)': 'ビタミンC（アスコルビン酸）',
  'Vitamin D (Calciferol)': 'ビタミンD（カルシフェロール）',
  'Vitamin E (Tocopherol)': 'ビタミンE（トコフェロール）',
  'Vitamin K (Phylloquinone)': 'ビタミンK（フィロキノン）',
  Choline: 'コリン',
  'Grouped with the B vitamins': 'ビタミンB群の仲間',
  Calcium: 'カルシウム',
  Phosphorus: 'リン',
  Magnesium: 'マグネシウム',
  Potassium: 'カリウム',
  Sodium: 'ナトリウム',
  Iron: '鉄',
  Zinc: '亜鉛',
  Copper: '銅',
  Manganese: 'マンガン',
  Selenium: 'セレン',
  'Saturated fat': '飽和脂肪酸',
  'Monounsaturated fat': '一価不飽和脂肪酸',
  'Polyunsaturated fat': '多価不飽和脂肪酸',
  'Trans fat': 'トランス脂肪酸',
  Cholesterol: 'コレステロール',
  'Omega-3 ALA (Alpha-linolenic acid)': 'オメガ3 ALA（α-リノレン酸）',
  'The plant omega-3': '植物性のオメガ3',
  'About 1.1–1.6 g': '約1.1〜1.6g',
  'Omega-3 EPA + DHA': 'オメガ3 EPA＋DHA',
  'The fish omega-3s': '魚のオメガ3',
  'About 250–500 mg': '約250〜500mg',
  'Omega-6 (Linoleic acid)': 'オメガ6（リノール酸）',
  'About 12–17 g': '約12〜17g',
  Histidine: 'ヒスチジン',
  Isoleucine: 'イソロイシン',
  'Branched-chain amino acid (BCAA)': '分岐鎖アミノ酸（BCAA）',
  Leucine: 'ロイシン',
  Lysine: 'リシン',
  Methionine: 'メチオニン',
  Phenylalanine: 'フェニルアラニン',
  Threonine: 'トレオニン',
  Tryptophan: 'トリプトファン',
  Valine: 'バリン',
  Alanine: 'アラニン',
  Arginine: 'アルギニン',
  'Aspartic acid': 'アスパラギン酸',
  Cystine: 'シスチン',
  'Glutamic acid': 'グルタミン酸',
  Glycine: 'グリシン',
  Proline: 'プロリン',
  Serine: 'セリン',
  Tyrosine: 'チロシン',
  'Per serving': '1食あたり',
  'Per 100 g': '100gあたり',

  // --- Food groups, diets and prices ---------------------------------------------------
  Pescatarian: 'ペスカタリアン',
  Vegetarian: 'ベジタリアン',
  Vegan: 'ヴィーガン',
  'Contains meat': '肉を含む',
  Cheap: '安い',
  Moderate: '普通',
  Pricey: '高い',
  Vegetables: '野菜',
  Fruits: '果物',
  'Beans & legumes': '豆類',
  'Nuts & seeds': 'ナッツ・種実',
  Grains: '穀物',
  'Dairy & eggs': '乳製品・卵',
  Meat: '肉',
  Poultry: '鶏肉など',
  'Fish & seafood': '魚介類',
  'Herbs & spices': 'ハーブ・スパイス',
  'Fats & oils': '油脂',
  'Snacks & sweets': 'おやつ・お菓子',
  'Meals & fast food': '料理・ファストフード',
  Drinks: '飲み物',
  'Sauces & condiments': 'ソース・調味料',

  // --- Aches and pains ---------------------------------------------------------------
  Jaw: 'あご',
  'In front of the ear': '耳の前',
  'Cheek and temples': '頬とこめかみ',
  'One spot, throbbing': '1か所がズキズキ',
  'Back of the neck': '首の後ろ',
  'One side, can’t turn': '片側、首が回らない',
  'Down the arm': '腕に広がる',
  'Base of the skull': '頭の付け根',
  Shoulder: '肩',
  'Outer shoulder': '肩の外側',
  'Top of the shoulder': '肩の上',
  'Front of the shoulder': '肩の前',
  'Deep and stiff': '奥のほうがこわばる',
  'Slips out': '外れそうになる',
  Collarbone: '鎖骨',
  'Shoulder blade': '肩甲骨',
  Elbow: 'ひじ',
  'Outer elbow': 'ひじの外側',
  'Inner elbow': 'ひじの内側',
  'Point of the elbow': 'ひじの先',
  'Front of the elbow': 'ひじの前',
  'Wrist & hand': '手首と手',
  'Thumb side': '親指側',
  'Palm side, tingling': '手のひら側、しびれ',
  'Little-finger side': '小指側',
  'Back of the wrist': '手首の甲側',
  Fingers: '指',
  'Upper back & chest': '背中上部と胸',
  'Between the shoulder blades': '肩甲骨の間',
  'Along a rib': '肋骨に沿って',
  'Beside the breastbone': '胸骨のわき',
  'Sudden, older adults': '突然、高齢の方',
  'Lower back': '腰',
  'Across the low back': '腰全体',
  'Down the leg': '脚に広がる',
  'One side, at the dimple': '片側のくぼみ',
  'Legs, when walking': '歩くと脚が痛む',
  'Stiff in the morning': '朝にこわばる',
  'Arching back hurts': '反らすと痛い',
  Tailbone: '尾骨',
  'Hip & groin': '股関節と鼠径部',
  'Outer hip': '股関節の外側',
  'Groin, deep': '鼠径部の奥',
  'Inner groin, sport': '鼠径部の内側、スポーツ',
  'Front, snapping': '前側、引っかかる音',
  'Deep in the buttock': 'お尻の奥',
  Thigh: '太もも',
  'Back of the thigh': '太ももの裏',
  'Front of the thigh': '太ももの前',
  'Outer thigh, burning': '太ももの外側、ヒリヒリ',
  'Deep in the bone': '骨の奥',
  Knee: 'ひざ',
  'Around the kneecap': 'ひざのお皿のまわり',
  'Below the kneecap': 'ひざのお皿の下',
  'Inner side': '内側',
  'Inner, below the joint': '内側、関節の下',
  'Outer side': '外側',
  'Back of the knee': 'ひざの裏',
  'Gives way': 'ひざ崩れ',
  'The whole knee': 'ひざ全体',
  'Shin & calf': 'すねとふくらはぎ',
  'Inner edge of the shin': 'すねの内側の縁',
  'One spot on the bone': '骨の1か所',
  'Tight during exercise': '運動中に張る',
  Calf: 'ふくらはぎ',
  'Outer lower leg': 'すねの外側',
  Ankle: '足首',
  'Outer ankle': '足首の外側',
  'Behind the outer bone': '外くるぶしの後ろ',
  'Inner ankle': '足首の内側',
  'Achilles tendon': 'アキレス腱',
  'Front of the ankle': '足首の前',
  'Deep, after a sprain': '捻挫のあと、奥のほう',
  'Foot & heel': '足とかかと',
  'Under the heel': 'かかとの下',
  'Back of the heel': 'かかとの後ろ',
  'Ball of the foot': '足の指の付け根',
  'Top of the foot': '足の甲',
  'Big toe joint': '親指の付け根',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    '医師や理学療法士と話し合うためのよくある原因で、診断ではありません。痛みが強い、数週間以上続く、日常生活に支障がある場合は受診してください。',
  // Collectible cards
  Collection: 'コレクション',
  '{found} of {cards} found': '{cards}中{found}枚を発見',
  '{found} of {total}': '{found}/{total}',
  'How cards work': 'カードのしくみ',
  'Today’s free card': '今日の無料カード',
  '{category}, card {n}, {kind}, not found yet': '{category}、カード{n}、{kind}、未発見',
  'Not found yet': '未発見',
  '{category}, card {n}, {kind}': '{category}、カード{n}、{kind}',
  New: '新着',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    '短い動画を見て、ダークを含むカラーテーマを解放し、カードを集めましょう。サポーターバッジもあります。',
  'Free card ready': '無料カードあり',
  'New card': '新しいカード',
  'Theme unlocked: {theme}': '{theme}を解放しました',
  '+1 toward {theme}': '{theme}へ +1',
  'Watch a video for a new card': '動画を見て新しいカードをもらう',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    '動画を最後まで見るごとに、まだ持っていないカードを1枚ランダムにもらえます。',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    '動画を最後まで見るごとに{theme}へのカウントが進み、まだ持っていないカードを1枚ランダムにもらえます。',
  'Source: {source}': '出典：{source}',
  'Collect more cards like this in {name}. It’s free on Google Play:': '{name}でこんなカードをもっと集めよう。Google Playで無料：',
  'No. {n}': 'No.{n}',
  'Read more: {page}': '詳しく見る：{page}',
  'View collection': 'コレクションを見る',
  'You’ve found every card. New cards arrive with updates.': 'すべてのカードを見つけました。新しいカードはアップデートで追加されます。',
  'Open the collection': 'コレクションを開く',
  'Ready to open, no video needed.': '動画なしで開けます。',
  'Next free card': '次の無料カード',
  'You’ve opened today’s card. A new one is ready every day at midnight.': '今日のカードは開封済みです。毎日0時に新しいカードが届きます。',
  'Next free card in {time}': '次の無料カードまで{time}',
  'Open today’s free card': '今日の無料カードを開く',
  Open: '開く',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    '動画を最後まで見るごとに、まだ持っていないカードを1枚もらえます。持っていないカードはどれも同じ確率で出ます。',
  'A card is given only once the whole video has played. You never get a card twice.':
    'カードがもらえるのは動画を最後まで再生したときだけです。同じカードが2回出ることはありません。',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    '1日1回、動画なしで無料カードを開けます。毎日0時に新しいカードが届きます。',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    '未発見のカードには番号・種類・タイトルが表示され、見つけると本文が読めます。',
  'Cards you haven’t found show only their number and kind until you find them.': '未発見のカードは、見つけるまで番号と種類だけが表示されます。',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'カードはこの端末にだけ保存されます。アプリのデータを消去したりアンインストールしたりすると消えます。',
  'All {cards}, by category': '全{cards}（カテゴリー別）',
  'By kind': '種類別',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    '「豆知識」は意外な事実、「ヒント」は試せること、「真偽チェック」はよくある思い込みの検証です。',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'このアプリはすべて、インターネット接続や登録なしで使えます。保存したものはこの端末に残ります。カラーテーマは短い動画を見るか、サポーターバッジでまとめて解放できます。動画を見るたびに豆知識やヒントのカードももらえ、毎日1枚は無料です。それ以外に制限はありません。',
  'Training & recovery': 'トレーニングと回復',
  Fact: '豆知識',
  Tip: 'ヒント',
  'Myth check': '真偽チェック',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} / {total}',
  Skip: 'スキップ',
  Next: '次へ',
  'Choose your language': '言語を選ぶ',
  'Tap here to pick the language of the app.': 'ここをタップしてアプリの言語を選びます。',
  'Pick the language for the whole app. You can change it here any time.': 'アプリ全体の言語を選びます。ここでいつでも変更できます。',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    '英語以外の言語を選ぶと、筋肉・骨・エクササイズの名前をその言語にするか英語のままにするかも選べます。',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'これらの名前は、多くのトレーナーや医師になじみのある英語のままにするか、言語に合わせるかを選べます。各選択肢の下の例で違いがわかります。',
  'Show the tutorial again': 'チュートリアルをもう一度見る',
  'Ad privacy settings': '広告のプライバシー設定',
  'Turn it, zoom in': '回して、ズーム',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.': '本物の3Dの体です。さっそく回したり、部位にズームしたり、動かしたりしてみましょう。',
  'Drag to turn': 'ドラッグで回転',
  'Pinch to zoom': 'ピンチでズーム',
  'Two fingers to move': '2本指で移動',
  'Turn, undo, reset': '回転・元に戻す・リセット',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    '体を正面・背面・側面に向けられます。操作を1つずつ元に戻したりやり直したりでき、リセットで最初からやり直せます。',
  'Muscles, organs, bones': '筋肉・臓器・骨',
  'Switch between the three layers of the body here.': 'ここで体の3つのレイヤーを切り替えます。',
  'Pick muscles': '筋肉を選ぶ',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    '部位を選んでから、鍛えたい筋肉を選びます。体の上でタップするか、これらのボタンから選んでください。',
  'Get the best exercises': '最適なエクササイズを見る',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    '次に「エクササイズを表示」をタップします。選んだ筋肉に最も効くエクササイズから順に並び、星印の「イチオシ」が最も効果的です。器具・種類・レベルで絞り込むこともできます。',
  'Organs and their nutrients': '臓器と栄養素',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    '臓器をタップするか、ここで体の部位を選ぶと、その働きと必要な栄養素がわかります。各栄養素から、それを最も多く含む食品へ進めます。',
  'Bones and joints': '骨と関節',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'すべての骨と関節の名前を覚えましょう。骨格の上でタップするか、これらのボタンから選ぶと、それが何かがわかります。',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'ここで切り替えると、痛む場所から探せます。部位を選んでから痛む点を選ぶと、考えられる原因の名前、それぞれの感じ方、医師に相談すべきタイミングがわかります。',
  Search: '検索',
  'Start from an area': 'エリアから始める',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'または体のエリアを選びます。最適なエクササイズから順に表示され、部位や1つの筋肉まで絞り込んだり、器具・種類・レベルで絞り込んだりできます。',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    '食品を名前で探すとその栄養素が、栄養素を探すとそれを含む食品がわかります。',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    '体の情報と目標を一度入力すると、1日に必要なカロリー・たんぱく質・炭水化物・脂質をアプリが計算します。',
  'Pick a nutrient': '栄養素を選ぶ',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    '各栄養素の働き、1日に必要な量、それを最も多く含む食品を、現実的な1食分で順位付けして表示します。',
  'Color themes': 'カラーテーマ',
  'Tap a locked theme to try its colors here.': 'ロックされたテーマをタップすると、ここで色を試せます。',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': '{theme}を試しています。この画面を離れると{current}に戻ります。',
  Stop: 'やめる',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'テーマをタップすると色と背景が変わります。横のボタンで色・背景・アプリアイコンを選んで、テーマを組み合わせることもできます。アプリアイコンは自分で選んだときだけ変わります。',
  'Colors: {theme}': 'カラー：{theme}',
  'Background: {theme}': '背景：{theme}',
  'Icon: {theme}': 'アイコン：{theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': '{theme}の背景を試しています。この画面を離れると元に戻ります。',
  'Contact us': 'お問い合わせ',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': '質問やアイデア、アプリの気になる点はありますか？メールでお知らせください。すべて読んでいます。',
  'Email us': 'メールする',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'ライトは無料で、ほかのテーマは短い動画を何本か見るとずっと使えるようになります。解放したテーマをタップすると切り替わります。',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    '好きなときに見てください。動画1本ごとに次のテーマに近づき、まだ持っていないカードが1枚もらえます。',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    '豆知識・ヒント・真偽チェックのカードです。毎日1枚無料で開けて、見つけたカードはコレクションで読めます。',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'またはバッジを入手すると、すべてのテーマが一度に解放され、共有や広告のお願いも表示されなくなります。',
  'Mix muscle groups': '部位を組み合わせる',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'いくつの部位からでも筋肉を選べます。ここでは胸と上腕三頭筋です。各部位のボタンに選んだ数が表示され、それらをまとめて鍛えるエクササイズほど上位に並びます。',
  'How to and Progress': 'やり方とステップアップ',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    '「やり方」では鍛えられる筋肉と手順を順番に、「ステップアップ」ではさらに強くなるための方法を確認できます。',
  'Your progress': 'ステップアップのしかた',
  'Done once so far. Log it again to see it change.': 'まだ1回だけの記録です。もう一度記録すると変化が見られます。',
  'Heaviest up {amount} since {date}': '最大重量が{date}から{amount}アップ',
  'Heaviest down {amount} since {date}': '最大重量が{date}から{amount}ダウン',
  'The same as on {date}': '{date}と同じ',
  'Longest hold up {n} s since {date}': '最長キープが{date}から{n}秒アップ',
  'Longest hold down {n} s since {date}': '最長キープが{date}から{n}秒ダウン',
  'Most reps up {n} since {date}': '最多回数が{date}から{n}回アップ',
  'Most reps down {n} since {date}': '最多回数が{date}から{n}回ダウン',
  'Heaviest set, {unit}': '最も重いセット（{unit}）',
  'Longest hold, seconds': '最長キープ（秒）',
  'Most reps in a set': '1セットの最多回数',
  'Progress chart: {exercise}': '進歩のグラフ：{exercise}',
  'Earlier times': '前の記録',
  'Later times': '後の記録',
  'All {n} times': '全{n}回',
  'Tick a set to start its chart.': 'セットにチェックを入れるとグラフが始まります。',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    '簡単になってきたらここを見てください。次に進むより難しいバージョン（あれば一段ずつ）と、負荷を上げるほかの方法がわかります。',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'この栄養素が体の中で果たす働きです。「もっと見る」をタップすると、十分にとるためのヒントや知っておきたいことが読めます。',
  'Your diet': '食事スタイル',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    'ベジタリアン、ヴィーガン、ペスカタリアン？ 食事スタイルを選ぶと、合う食品だけが表示されます。',
  'How foods are compared': '食品の比べ方',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    '1食あたり、100gあたり、100kcalあたりで順位を付けられます。100kcalあたりなら、カロリーの割に多く含む食品がわかります。',
  Filters: '絞り込み',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'たいてい安い食品、この栄養素のためによく食べられている食品、塩分・糖分・飽和脂肪が多くない食品にリストを絞り込めます。もう一度タップすると解除されます。',
  'The richest foods first': '多く含む順',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    '食品は多く含む順に並び、それぞれで1日に必要な量のどれだけをとれるかがわかります。タップするとすべての栄養素が見られます。',
  'Your equipment': '使える器具',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'ダンベルなど、持っている器具を選ぶと、それでできるエクササイズだけが残ります。複数選べます。',
  'The kind of training': 'トレーニングの種類',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    '次にトレーニングの種類を選びます。筋トレ、カリステニクス、ストレッチ、柔軟性、有酸素から選べます。',
  'Your level': 'あなたのレベル',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    '最後にレベルです。ここではダンベルを使った初級の筋トレが、最適なものから順に残ります。もう一度タップすると解除されます。',
  'Open an exercise': 'エクササイズを開く',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'タップするとやり方を順番に確認できます。「ステップアップ」タブでは、強くなるにつれて負荷を上げる方法がわかります。',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': '今日',
  'Nutrients & foods': '栄養素と食品',
  'Train': 'トレーニング',
  'Eat': '食事',
  'Journal': '記録',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'あなたに合わせた1週間のメニューと、どの筋肉にも最適な種目。',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': '食事を記録して、それぞれの食品が体に何をしたかを栄養素ごとに確認。',
  'Each day’s workout, weights and progress, and its food, in a calendar.': '毎日のトレーニング・重量・伸び、そしてその日の食事をカレンダーで。',
  'Month': '月',
  'List': 'リスト',
  'Your plan': 'あなたのプラン',
  'All exercises': 'すべての種目',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': '「{query}」に合う食品はありません。「卵」や「米」のような簡単な言葉で試してください。',
  'Your meals': 'マイ献立',
  'Saved foods': '保存した食品',
  'Eaten before': '前に食べたもの',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': '上で食品を検索してください。食べたもの、保存したもの、保存した献立がここに表示され、すぐ追加できます。',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'ヒント:よく食べる食事を記録したら、その下の「献立として保存」をタップすると、次回はまとめて追加できます。',
  '{kcal} kcal': '{kcal} kcal',
  'Add {amount}': '{amount}を追加',
  'Tap again to delete this meal': 'もう一度タップするとこの献立を削除します',
  'Delete this meal': 'この献立を削除',
  'Saved exercises': '保存した種目',
  'Search for an exercise above. Exercises you save show here.': '上で種目を検索してください。保存した種目がここに表示されます。',
  'Add {exercise}': '{exercise}を追加',
  'Name': '名前',
  'Session name': 'メニュー名',
  'Day': '曜日',
  'No day': '曜日なし',
  'A day another session has moves that one off it.': 'ほかのメニューがある曜日を選ぶと、そのメニューは曜日なしになります。',
  'Move up': '上へ',
  'Move down': '下へ',
  'Remove': '削除',
  'Sets': 'セット',
  'Fewer sets': 'セットを減らす',
  'More sets': 'セットを増やす',
  'Reps': '回数',
  'Reps for {exercise}': '{exercise}の回数',
  'Add an exercise': '種目を追加',
  'Tap again to delete this session': 'もう一度タップするとこのメニューを削除します',
  'Delete this session': 'このメニューを削除',
  'How do you like to train?': 'どんなトレーニングが好き?',
  'What’s your goal?': '目標は?',
  'Your experience': '経験',
  'Days and time': '日数と時間',
  'Days a week': '週の日数',
  'Minutes a session': '1回の時間(分)',
  'Muscles to focus on': '重点的に鍛える筋肉',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': '任意。週のセット数が多くなり、週2日以上鍛え、その種目が最初に来ます。',
  'Areas to go easy on': '負担を減らしたい部位',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': '任意。その部位に最も負担のかかる種目を外します。痛みがあるときは、まず医師か理学療法士に相談してください。',
  'Update my plan': 'プランを更新',
  'Make my plan': 'プランを作る',
  'Pick a goal and your experience first.': '先に目標と経験を選んでください。',
  'This makes your sessions again from these answers, replacing your changes.': 'この回答でメニューを作り直し、あなたの変更は置き換わります。',
  'Tailor your plan': 'プランを調整',
  'Add food': '食品を追加',
  'Edit session': 'メニューを編集',
  'oz': 'oz',
  'Servings': '人前',
  'Grams': 'グラム',
  'Ounces': 'オンス',
  'Less': '減らす',
  'Amount': '量',
  'servings': '人前',
  'More': '増やす',
  'A serving is {serving}.': '1人前は{serving}です。',
  'About {n} servings.': '約{n}人前。',
  'Yesterday': '昨日',
  'Day before': '前の日',
  'Day after': '次の日',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': '割合は成人向けFDA一日摂取基準に対するものです。一般的な情報であり、医療上の助言ではありません。',
  'Saved as a meal': '献立として保存しました',
  'Save as a meal': '献立として保存',
  'Name this meal': '献立に名前をつける',
  'Cancel': 'キャンセル',
  'Calories': 'カロリー',
  'Carbs': '炭水化物',
  'Set your daily needs to see how far along you are': '1日の必要量を設定すると、どれだけとれたかがわかります',
  '{n} of {total} met': '{total}中{n}を達成',
  'Everything in it': '含まれるものすべて',
  'What it fed': '役立ったところ',
  'From {foods}.': '{foods}から。',
  'Show fewer': '少なく表示',
  'Show all {n}': '{n}件すべて表示',
  'Save your journal': '記録を保存',
  'Saved {n} days to {file}.': '{n}日分を{file}に保存しました。',
  'This phone can’t share files.': 'このスマホではファイルを共有できません。',
  'The file couldn’t be saved. Try again.': 'ファイルを保存できませんでした。もう一度お試しください。',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'このファイルは新しいバージョンのBody Atlasのものです。アプリを更新してから、もう一度読み込んでください。',
  'That file isn’t a Body Atlas journal.': 'そのファイルはBody Atlasの記録ではありません。',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': '{added}日分を追加し、{replaced}日分を更新しました。{kept}日分はすでに最新でした。',
  'Added {n} saved meals.': '保存した献立を{n}件追加しました。',
  'Your training plan came over too.': 'トレーニングプランも移しました。',
  'The file couldn’t be read. Try again.': 'ファイルを読み込めませんでした。もう一度お試しください。',
  'Your journal stays on this phone': '記録はこのスマホに保存されます',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': 'ここに1日分が保存されています(アカウント不要)。スマホのバックアップで新しいスマホに移せるほか、ファイルに保存してどのスマホでも読み込めます。',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': 'ここに{n}日分が保存されています(アカウント不要)。スマホのバックアップで新しいスマホに移せるほか、ファイルに保存してどのスマホでも読み込めます。',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'まだ記録はありません。記録はアカウントなしでここに保存され、ほかのスマホ用にファイルにも保存できます。',
  'Save to a file': 'ファイルに保存',
  'Read a file': 'ファイルを読み込む',
  'Test: fill with sample days': 'テスト:サンプルの日で埋める',
  'This week': '今週',
  'Last week': '先週',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'まだ記録はありません。トレーニングでワークアウトを、食事で食べたものを記録すると、ここに毎日が表示されます。',
  '1 exercise': '1種目',
  '{n} exercises': '{n}種目',
  'Rest day': '休養日',
  '{g} g protein': 'たんぱく質{g} g',
  'No food logged': '食事の記録なし',
  'Body weight in {unit}': '体重({unit})',
  'Planned: {list}': '予定:{list}',
  'Rest day. Nothing planned.': '休養日。予定なし。',
  'Skipped. The plan moved on a day.': 'スキップ済み。プランを1日ずらしました。',
  'This session and the rest of your plan moved one day later.': 'このメニューと以降のプランを1日後ろにずらしました。',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': 'できなかった日は？スキップすると、このメニューと以降のプランが1日後ろにずれます。',
  'Undo skip': 'スキップを取り消す',
  'Skip this day': 'この日をスキップ',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps}回',
  'First time': '初めて',
  '{n} reps': '{n}回',
  'Same': '同じ',
  'Food': '食事',
  '{g} g carbs': '炭水化物{g} g',
  '{g} g fat': '脂質{g} g',
  'Nothing logged': '記録なし',
  'Nothing logged this day.': 'この日の記録はありません。',
  'Previous month': '前の月',
  'Next month': '次の月',
  'Food logged': '食事を記録',
  'Notes': 'メモ',
  'Note': 'メモ',
  'No notes for this day.': 'この日のメモはありません。',
  'How did the day go? How you slept, how you felt, anything to remember.': 'どんな一日でしたか？睡眠、体調、覚えておきたいことなど。',
  'Note for the day': 'この日のメモ',
  'The day’s notes': 'その日のメモ',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': '「メモ」を開くと、その日のことを何でも書けます。睡眠、体調、次に変えたいことなど。メモのある日はカレンダーに小さな紙のマークが付きます。',
  'Workout': 'ワークアウト',
  '1 workout': '1回のワークアウト',
  '{n} workouts': 'ワークアウト{n}回',
  '{kcal} kcal a day on average': '1日平均{kcal} kcal',
  'Last time: {sets}': '前回:{sets}',
  'First time: pick a weight you can lift with good form.': '初めて:正しいフォームで扱える重さを選びましょう。',
  'Set': 'セット',
  'Set {n}, weight in {unit}': 'セット{n}、重量({unit})',
  'Set {n}, reps': 'セット{n}、回数',
  'Set {n} done': 'セット{n}完了',
  'Add a set': 'セットを追加',
  'Remove a set': 'セットを削除',
  'Add an exercise to this day': 'この日に種目を追加',
  'Plan check': 'プランチェック',
  '{n} of {total} look good': '{total}項目中{n}項目が良好',
  'Each muscle, in a week': '筋肉ごとの1週間',
  '{n} sets a week on {days} days': '週{n}セット、{days}日',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': '週あたりのセット数(補助的に使う筋肉は半分として数えます)と、鍛える日数(×)。網かけ部分は筋肉が最も育ちやすい10〜20セットです。',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': '根拠:筋肉ごとの週あたりセット数(Schoenfeldら、2017年)、各筋肉を週2回鍛えること(Schoenfeldら、2016年)、約48時間の回復(米国スポーツ医学会)、押す動作と引く動作、大腿四頭筋とハムストリングのバランス。健康な成人向けの目安であり、医療上の助言ではありません。',
  'Your goal and experience': '目標と経験',
  'Build muscle, get stronger, lose fat or stay fit.': '筋肉をつける、強くなる、脂肪を落とす、体力を保つ。',
  'How many days a week you can train, and for how long.': '週に何日、どのくらいトレーニングできるか。',
  'The ones you want to grow first.': '先に大きくしたい筋肉。',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': '痛むひざ、こわばった腰など…その部位に重い種目は外します。',
  'A plan made for you': 'あなたのためのプラン',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'いくつかの質問に答えると、種目・セット・回数つきの1週間のメニューができます。あとは自由に変更できます。メニュー、種目、セット、曜日すべてを編集できます。',
  'Tailor my plan': 'プランを作る',
  'Build my own from scratch': '一から自分で作る',
  '1 session a week': '週1回',
  '{n} sessions a week': '週{n}回',
  'Answer the questions again': '質問にもう一度答える',
  'Change {session}': '{session}を変更',
  'Edit': '編集',
  '{sets} rounds of {reps}': '{reps}を{sets}ラウンド',
  '{sets} sets × {reps} reps': '{sets}セット × {reps}回',
  'No exercises yet. Tap Edit to add some.': 'まだ種目がありません。「編集」をタップして追加してください。',
  'It shows in your Journal on its day, ready for your weights.': 'その日になると記録に表示され、重量を入力できます。',
  'See it in your Journal': '記録で見る',
  'Log today’s workout': '今日のワークアウトを記録',
  'Log it in your Journal': '記録に書き込む',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': '筋肉はトレーニング中ではなく、トレーニングの合間に作られます。今日は散歩かストレッチで十分です。',
  'Add a session on {day}': '{day}にメニューを追加',
  'Your sessions': 'あなたのメニュー',
  'Not on a day': '曜日なし',
  'New session': '新しいメニュー',
  'Sample days': 'サンプルの日',
  'Weights': 'ウエイト',
  'Barbells, dumbbells, cables and machines': 'バーベル、ダンベル、ケーブル、マシン',
  'Your own body weight: floor, bar and dips': '自分の体重:床、鉄棒、ディップス',
  'Squat, bench press and deadlift, heavy': 'スクワット、ベンチプレス、デッドリフトを高重量で',
  'Conditioning': 'コンディショニング',
  'Jumps, sprints and circuits for fitness': 'ジャンプ、ダッシュ、サーキットで体力づくり',
  'Mobility & stretching': 'モビリティとストレッチ',
  'Flexibility, joints and recovery': '柔軟性、関節、回復',
  'Moderate weights, 8 to 12 reps': '中くらいの重さで8〜12回',
  'Get stronger': '強くなる',
  'Heavy weights, 4 to 6 reps': '重い重量で4〜6回',
  'Lighter weights, 12 to 15 reps, short rests': '軽めの重量で12〜15回、短い休憩',
  'Stay fit': '体力を保つ',
  'A bit of everything, 10 reps': 'いろいろ少しずつ、10回',
  'Full gym': 'ジムの設備一式',
  'Pull-up bar': '懸垂バー',
  'Dip bars': 'ディップスバー',
  'Gymnastic rings': '吊り輪',
  'Core': '体幹',
  'Glutes': 'お尻',
  'Elbows': 'ひじ',
  'Wrists': '手首',
  'Knees': 'ひざ',
  'Push': 'プッシュ',
  'Chest, shoulders, triceps': '胸、肩、上腕三頭筋',
  'Pull': 'プル',
  'Back, biceps, rear shoulders': '背中、上腕二頭筋、肩の後ろ',
  'Thighs, glutes, calves': '太もも、お尻、ふくらはぎ',
  'Upper body': '上半身',
  'Chest, back, shoulders, arms': '胸、背中、肩、腕',
  'Lower body': '下半身',
  'Thighs, glutes, core': '太もも、お尻、体幹',
  'Full body A': '全身A',
  'Every major muscle': 'すべての大きな筋肉',
  'Full body B': '全身B',
  'Back, biceps, core': '背中、上腕二頭筋、体幹',
  'Squat day': 'スクワットの日',
  'Squat, legs, core': 'スクワット、脚、体幹',
  'Bench day': 'ベンチの日',
  'Bench press, chest, triceps': 'ベンチプレス、胸、上腕三頭筋',
  'Deadlift day': 'デッドリフトの日',
  'Deadlift, back, hamstrings': 'デッドリフト、背中、ハムストリング',
  'Bench & squat volume': 'ベンチとスクワットのボリューム',
  'Bench press and squat, lighter': 'ベンチプレスとスクワット、軽め',
  'Circuit A': 'サーキットA',
  'Whole body, heart and lungs': '全身、心臓と肺',
  'Circuit B': 'サーキットB',
  'Legs, power, heart and lungs': '脚、パワー、心臓と肺',
  'Steady cardio': 'ゆったり有酸素',
  'Heart and lungs, easy pace': '心臓と肺、楽なペース',
  'Hips & legs': '股関節と脚',
  'Hips, hamstrings, quads, calves': '股関節、ハムストリング、大腿四頭筋、ふくらはぎ',
  'Back & spine': '背中と背骨',
  'Spine, lower and middle back': '背骨、腰、背中の中部',
  'Shoulders & chest': '肩と胸',
  'Shoulders, chest, arms': '肩、胸、腕',
  'Full flow': '全身フロー',
  'Every joint, gently': 'すべての関節を、やさしく',
  'Upper body B': '上半身B',
  'Push B': 'プッシュB',
  'Pull B': 'プルB',
  'Traps': '僧帽筋',
  'Biceps': '上腕二頭筋',
  'Triceps': '上腕三頭筋',
  'Forearms': '前腕',
  'Quads': '大腿四頭筋',
  'Hamstrings': 'ハムストリング',
  'Calves': 'ふくらはぎ',
  'No sessions on a day': '曜日のあるメニューがありません',
  'Put at least one session on a day of the week to start.': '始めるには、少なくとも1つのメニューを曜日に入れてください。',
  'No rest day': '休養日がありません',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': '毎日にメニューがあります。筋肉は休養日に作られます。少なくとも1日は休みましょう。',
  'Rest days': '休養日',
  '{n} rest days a week give your muscles time to rebuild.': '週{n}日の休養日で、筋肉が回復する時間がとれます。',
  'Sessions run long': 'メニューが長すぎます',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions}は約{min}分かかり、あなたの{max}分より長いです。セットか種目を減らしましょう。',
  'Fits your time': '時間内に収まります',
  'Each session takes about {max} minutes or less, warm-up included.': 'どのメニューもウォームアップ込みで約{max}分以内です。',
  'Some muscles get little work': '刺激の少ない筋肉があります',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles}は週{n}セット未満です。筋肉は週に約10〜20のハードなセットで最も育ちます。',
  'Enough sets': 'セット数は十分',
  'Every big muscle gets at least {n} hard sets a week.': '大きな筋肉はどれも週{n}セット以上のハードなセットがあります。',
  'A lot for some muscles': '多すぎる筋肉があります',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles}は週25セットを超えており、多くの人が回復しきれない量です。',
  'Once a week': '週1回',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles}は1日しか鍛えていません。セットを週2日に分けるほうが効果的なことが多いです。',
  'Twice a week': '週2回',
  'Every big muscle is trained on at least two days.': '大きな筋肉はどれも2日以上鍛えています。',
  'More pushing than pulling': '押す動作が引く動作より多い',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'ローイングや懸垂を加えましょう。胸に負けない背中は肩にやさしいです。',
  'More pulling than pushing': '引く動作が押す動作より多い',
  'Add a press or push-ups to keep chest and back in balance.': 'プレスか腕立て伏せを加えて、胸と背中のバランスをとりましょう。',
  'Push and pull balanced': '押すと引くのバランス良好',
  'Chest and back work are close, which is easy on the shoulders.': '胸と背中の量が近く、肩にやさしいです。',
  'Quads outwork hamstrings': '大腿四頭筋がハムストリングより多い',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'ヒンジ動作やカール(ルーマニアンデッドリフト、レッグカール)を加えましょう。強いハムストリングはひざを守ります。',
  'Legs balanced': '脚のバランス良好',
  'Front and back of the thighs get comparable work.': '太ももの前と後ろが同じくらい鍛えられています。',
  'Little recovery': '回復が足りません',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs}:同じ筋肉を2日続けてハードに鍛えています。約48時間あけましょう。',
  'Time to recover': '回復の時間あり',
  'No muscle is trained hard two days in a row.': '2日続けてハードに鍛える筋肉はありません。',
  'Breakfast': '朝食',
  'Lunch': '昼食',
  'Dinner': '夕食',
  'Snacks': '間食',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': '自分の食品',
  'Make “{name}” a food of your own': '「{name}」を自分の食品にする',
  'Make a food of your own': '自分の食品を作る',
  'For example, Grandma’s lentil soup': '例:おばあちゃんのレンズ豆スープ',
  'A serving': '1人前',
  'What a serving is': '1人前の目安',
  'Grams in a serving': '1人前のグラム数',
  'Values, as on the label': '値(ラベルの表示どおりに)',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'わからない欄は空けておいてください。ゼロではなく不明として扱います。',
  '{n} filled in': '{n}項目入力済み',
  'Tap again to delete this food': 'もう一度タップするとこの食品を削除します',
  'Delete this food': 'この食品を削除',
  'Save changes': '変更を保存',
  'Save this food': 'この食品を保存',
  'Your own food': '自分の食品',
  'No pop-ups, no nagging': 'ポップアップも催促もなし',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': '突然の通知も、不要な許可も、うっとうしいポップアップもありません。アプリがカメラ、位置情報、連絡先、ファイルを求めることはありません。リマインダーは使いたいときだけ：オンにしたときだけ通知の許可を求め、送るのは設定したリマインダーだけです。',
  'Missing something? Tell us': '足りないものは？教えてください',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': '見たい食品や運動、アプリをもっと良くするアイデアを送ってください。すべてのメッセージを読んでいます。',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'ここで、臓器が作るホルモンと酵素に切り替えます。インスリンなどを選ぶと、それを作る臓器を体の上で示し、必要な栄養素も表示します。',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': '選ぶと、体のどこで作られるか、何をするか、必要な栄養素がわかります。膵臓や甲状腺などの臓器をタップすることもできます。',
  'Pick a hormone or enzyme to share it': 'ホルモンか酵素を選んで共有',
  'Lit up on the body: {parts}': '体で表示中：{parts}',
  'Lit up on the body: the skin': '体で表示中：皮膚',
  'Made in every cell, so there’s no one place on the body to point at.': 'すべての細胞で作られるため、体の一か所を示すことはできません。',
  'The glands that make it aren’t part of this 3D body.': 'これを作る腺は、この3Dの体には含まれていません。',
  'about {kcal} kcal burned': '約{kcal} kcal消費',
  'Supporter': 'サポーター',
  'Diamond': 'ダイヤモンド',
  'Gold': 'ゴールド',
  'You’re a Diamond supporter!': 'ダイヤモンドサポーターになりました！',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'Body Atlasを無料のままにしてくれてありがとう。すべてのテーマが使えるようになり、あなたの名前がクレジットに載ります。',
  'You’re a Gold supporter!': 'ゴールドサポーターになりました！',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'Body Atlasを無料のままにしてくれてありがとう。すべてのテーマが使えるようになりました。',
  'Men': '男性',
  'No data': 'データなし',
  'Other amino acids': 'その他のアミノ酸',
  'Per 3.5 oz': '3.5オンスあたり',
  'per 3.5 oz': '3.5オンスあたり',
  'Who’s the plan for?': '誰のためのプラン？',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': '女性向けプランは、週の多くをお尻・股関節・脚に充て、セット間の休憩を少し短くしつつ、背中・肩・腕もしっかり鍛えます。',
  'Women': '女性',
  'Glutes & hamstrings': 'お尻とハムストリング',
  'Glutes & hamstrings B': 'お尻とハムストリング B',
  'Glutes, hamstrings, hips': 'お尻、ハムストリング、股関節',
  'Legs & glutes': '脚とお尻',
  'Legs & glutes B': '脚とお尻 B',
  'Back, shoulders, arms, chest': '背中、肩、腕、胸',
  'Glutes, legs, back, shoulders': 'お尻、脚、背中、肩',
  'Glutes, legs, chest, back': 'お尻、脚、胸、背中',
  'Pick where it hurts to share it': '痛む場所を選んで共有',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': '{name}なら、3Dの体で痛む場所、それぞれの痛みがふつう何を意味するか、いつ医師に診てもらうべきかがわかります。Google Playで無料：',
  '{n} over the limit': '上限超え{n}項目',
  'All under the limit': 'すべて上限内',
  'of at most': '/ 上限',
  'as little as you can': 'できるだけ少なく',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': '必要量は体重1kgあたり(WHO)で、マクロ計算の体重、または70kgで計算しています。',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': '糖類は食品中の糖類すべてです。50gの上限は添加糖の目安なので、参考値です。',
  'Edit this food': 'この食品を編集',
  '{session}, not logged yet': '{session}、まだ記録なし',
  'Training': 'トレーニング',
  'Nothing planned. Pick a session from your plan, or add an exercise.': '予定はありません。プランからメニューを選ぶか、種目を追加してください。',
  'Use another session from your plan': 'プランから別のメニューを使う',
  'Use a session from your plan': 'プランからメニューを使う',
  'Workout reminders': 'トレーニングのリマインダー',
  'On your training days at {time}.': 'トレーニングの日の{time}に。',
  'Want a reminder on the days you train?': 'トレーニングの日にリマインダーを受け取りますか?',
  'Remind me at': '通知する時刻',
  'Earlier': '早く',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': '次に、Body Atlasが通知を送ってよいかスマホが確認します。通知はこのスマホの中だけで、トレーニングの時間をお知らせするだけです。',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'Body Atlasの通知がオフになっています。スマホの設定でオンにしてください。',
  'Save the time': '時刻を保存',
  'Turn on reminders': 'リマインダーをオンにする',
  'Change the time': '時刻を変更',
  'Remind me': 'リマインドする',
  'Turn off': 'オフにする',
  'Time to train: {session}': 'トレーニングの時間です:{session}',
  '{n} exercises today. Your sets are ready in your Journal.': '今日は{n}種目。セットは記録で準備できています。',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': '今日食べた量',
  'Eaten yesterday': '昨日食べた量',
  'Eaten that day': 'その日に食べた量',
  'Water you drank': '飲んだ水',
  'Nothing logged with it that day.': 'その日の記録に、これを含むものはありません。',
  'Keep under, a day': '1日にこれ未満に',
  'The most to have, a day': '1日の上限',
  'Enough for you, a day': '1日に必要な量',
  'enough': '十分',
  'keep under': 'これ未満に',
  'the most': '上限',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': '健康のガイドラインでは、毎日これを超えないことがすすめられています。超えるとバーが赤くなります。',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'サプリメントや栄養強化食品から1日にとっても安全な上限です。ふつうの食べ物は安全なので、マルチビタミンなど自分で登録した食品だけが数えられます。',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': '1日の上限に数えるのはレチノールだけです。動物性食品やサプリメントに含まれる、そのままのビタミンAです。植物のβカロテンは数えません。',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'ほとんどの人にとって、食べ物とサプリメントを合わせて1日に安全な上限です。必要な量からここまでなら問題ありません。',
  'No safe maximum a day has been set for it.': '1日の安全な上限は定められていません。',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': '{name}なら、3Dの体で見られて、いちばん効く運動もわかります。Google Playで無料：',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': '{name}なら、3Dの体で見られて、必要な栄養素もわかります。Google Playで無料：',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': '{name}なら、3Dの体ですべての骨と関節の名前がわかります。Google Playで無料：',
  'Pick an organ or an area to share it': '臓器か部位を選ぶと共有できます',
  'Pick a bone or joint to share it': '骨か関節を選ぶと共有できます',
  'Tips and facts': 'ヒントと豆知識',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    '記録か、すべての食品か',
  'Month, or list':
    '月か、リストか',
  'Your plan, or every exercise':
    'プランか、すべての種目か',
  'Your week':
    'あなたの1週間',
  'Nothing in {meal} yet.':
    '{meal}にはまだ何もありません。',
  'Already in {meal}:':
    '{meal}に追加済み：',
  'Take {food} off {meal}':
    '{meal}から{food}を外す',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    'マルチビタミンを飲んでいますか？ラベルの量でここに一度登録し、毎日記録すれば、そのビタミンとミネラルも数えられます。',
  'Multivitamin':
    'マルチビタミン',
  '1 tablet':
    '1錠',
  'Set up a multivitamin':
    'マルチビタミンを登録',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    '{name}で、必要なものとそれを多く含む食品をチェック。Google Playで無料です：',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    '灰色の割合は、控えたい栄養素の1日の上限に対するものです。赤い印は1日に安全な最大量で、そこに達するとバーが赤くなります。出典：USDA FoodData Central（食品番号 {id}）。推定と記した量は公表された表によるものです。',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    '灰色の割合は、控えたい栄養素の1日の上限に対するものです。赤い印は1日に安全な最大量で、そこに達するとバーが赤くなります。出典：USDA FoodData Centralの食品を使った一般的なレシピから算出したもので、家庭や店によって異なります。',
  'estimate':
    '推定',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'USDAは測定していないため、量は{source}による推定値です（掲載されている食品のみ）。',
  'Secs':
    '秒',
  'Body':
    '自重',
  'How to split the week':
    '週の分け方',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    '持っているものをすべて選んでください。できない種目は、同じ筋肉を鍛える別の種目に置き換えます。',
  'What your organs make to run the body, and the nutrients each one needs.':
    '体を動かすために臓器がつくるもの、そしてそれぞれに必要な栄養素。',
  '{n} past the upper limit':
    '上限を{n}超えています',
  'est.':
    '推定',
  'supplement limit {amount}':
    'サプリの上限 {amount}',
  'limit {amount}':
    '上限 {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'バーの赤い印は1日に安全な最大量です。そこに達するとバーが赤くなります。',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    '推定と記した量は、公表された表による推定値です（掲載されている食品のみ）。',
  'Water':
    '水',
  'Add {amount} of water':
    '水を{amount}追加',
  'Add your amount, {amount} of water':
    '自分の量、水{amount}を追加',
  'Long press to change it':
    '長押しで変更',
  'Take off {amount}':
    '{amount}減らす',
  'Water goal and reminders':
    '水の目標とリマインダー',
  'Remind me to drink through the day':
    '1日を通して水を飲むよう知らせる',
  'Next reminder at {time}':
    '次のリマインダーは{time}',
  'Next reminder tomorrow at {time}':
    '次のリマインダーは明日の{time}',
  'Daily goal':
    '1日の目標',
  'Your amount':
    '自分の量',
  'Reminders':
    'リマインダー',
  'On':
    'オン',
  'Turn on':
    'オンにする',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '1日{n}回、{from}から{to}まで、1回約{amount}。「追加」をタップすると数えられます。',
  'First':
    '最初',
  'Last':
    '最後',
  'How many':
    '回数',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    '1日の量は、あなたの年齢と性別に必要な量（米国の食事摂取基準）と、必要量計算機によるあなた自身の量です。一般的な情報であり、医学的な助言ではありません。',
  '{amount} water':
    '水 {amount}',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'フル装備のジムから何もない場合まで、持っているものすべてと、週の分け方。',
  'Water reminders':
    '水のリマインダー',
  'Time for some water':
    '水を飲む時間です',
  'About {amount} now keeps you on track for {goal} today.':
    '今約{amount}飲めば、今日の{goal}に向けて順調です。',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    '炭水化物のなりたち：エネルギーになるでんぷんと糖、そして腸の栄養になる食物繊維。',
  'Fats':
    '脂質',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    '食品に含まれる脂肪の種類。体はALAとリノール酸をつくれず、EPAとDHAも少ししかつくれないので、食品からとる必要があります。飽和脂肪酸とトランス脂肪酸は控えめに。',
  'Water, caffeine & more':
    '水、カフェインなど',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    '水と、飲み物や植物が栄養素以外にもたらすもの：カフェイン、そしてミネラルと結びつくシュウ酸とフィチン酸。',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'ほとんどの人は十分すぎるほどとっています。ほかの栄養素を妨げたり、多量で害になるものもあります。リストで主な供給源を確かめましょう。',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    '女性は1日約2.7 L、男性は約3.7 L（飲み物と食事の合計）',
  'Starch':
    'でんぷん',
  'Long chains of glucose':
    'ブドウ糖の長い鎖',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    '決まった量はありません。穀物、いも、豆の炭水化物の大部分です',
  'Soluble fiber':
    '水溶性食物繊維',
  'The kind that forms a gel':
    'ゲルになるタイプ',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    '決まった量はありません。1日約5〜10gでLDLコレステロールが下がります',
  'Insoluble fiber':
    '不溶性食物繊維',
  'The kind that adds bulk':
    'かさを増やすタイプ',
  'No set amount: most fiber is this kind':
    '決まった量はありません。食物繊維の大部分はこのタイプです',
  'Retinol (Preformed vitamin A)':
    'レチノール（既成ビタミンA）',
  'The ready-made vitamin A in animal foods':
    '動物性食品に含まれる、そのまま使えるビタミンA',
  'Stay under 3,000 µg a day (the adult upper limit)':
    '1日3,000µg未満に（成人の上限）',
  'Vitamin B7 (Biotin)':
    'ビタミンB7（ビオチン）',
  'Iodine':
    'ヨウ素',
  'Fluoride':
    'フッ素',
  'About 3 mg a day for women and 4 mg for men':
    '女性は1日約3mg、男性は4mg',
  'Chromium':
    'クロム',
  'Lycopene':
    'リコピン',
  'The red in tomatoes':
    'トマトの赤',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    '決まった量はありません。1日約10mg以上で健康に良いとする研究があります',
  'Caffeine':
    'カフェイン',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    '健康な成人の多くは1日400mgまで安全（FDA）。妊娠中は200mg',
  'Oxalate':
    'シュウ酸塩',
  'Oxalic acid':
    'シュウ酸',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    '1日約200mg未満に。腎臓結石になったことがあれば100mg（目安であり、公式の上限ではありません）',
  'Phytate':
    'フィチン酸塩',
  'Phytic acid':
    'フィチン酸',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    '鉄と亜鉛を植物からとっているなら1日約1,500mg未満に（目安であり、公式の上限ではありません）',
  'Made from methionine':
    'メチオニンからつくられる',
  'Made from phenylalanine':
    'フェニルアラニンからつくられる',
  'Barbell & plates':
    'バーベルとプレート',
  'Weight machines':
    'ウエイトマシン',
  'Best for my days':
    '自分の日数に合わせて',
  'Full body':
    '全身',
  'Every muscle each session':
    '毎回すべての筋肉',
  'Upper / lower':
    '上半身 / 下半身',
  'Upper body one day, legs the next':
    '上半身の日と脚の日を交互に',
  'Push / pull / legs':
    'プッシュ / プル / 脚',
  'Pushing muscles, pulling muscles, then legs':
    '押す筋肉、引く筋肉、そして脚',
  'Arnold split':
    'アーノルド分割',
  'Chest & back, shoulders & arms, legs':
    '胸と背中、肩と腕、脚',
  'Body-part split':
    '部位別分割',
  'Chest, back, shoulders, arms and legs, a day each':
    '胸、背中、肩、腕、脚を1日ずつ',
  'Chest, front shoulders, triceps':
    '胸、肩の前部、上腕三頭筋',
  'Lats, middle back, rear shoulders':
    '広背筋、背中の中部、肩の後部',
  'Front, side and rear shoulders, traps':
    '肩の前部・側部・後部、僧帽筋',
  'Biceps, triceps, forearms':
    '上腕二頭筋、上腕三頭筋、前腕',
  'Chest & back':
    '胸と背中',
  'Chest, back':
    '胸、背中',
  'Shoulders & arms':
    '肩と腕',
  'Shoulders, biceps, triceps':
    '肩、上腕二頭筋、上腕三頭筋',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'ビタミン、ミネラルなど',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'その日の食事からとれた栄養素すべてを、必要量と比べてタブ別に表示します：炭水化物、ビタミン、ミネラル、脂質、アミノ酸、水、控えたいもの。赤い印は1日に安全な最大量です。栄養素をタップすると、それを多く含む食品が見られます。',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'その日の食事が特に役立った体の部位と、その働きをした栄養素。',
  'Then, what it did for you':
    'そのあと、体への効果',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    '食事を記録すると、食事の下に2つの欄が出てきます。とれたビタミンとミネラルを必要量と比べたものと、栄養が届いた体の部位です。',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'ここで切り替えるか横にスワイプして、食べたものと、アプリのすべての栄養素・食品（含有量の多い順）を行き来できます。',
  'Today, or a day before':
    '今日、またはそれ以前の日',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    '矢印で前の日に戻れば、記録し忘れた日も入力できます。下の内容はすべて表示中の日のものです。',
  'The day’s tally':
    'その日の合計',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'これまでに食べたカロリー、タンパク質、炭水化物、食物繊維、脂質。1日の必要量を設定すると、それぞれにどこまで来たかを示すバーが付きます。',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    '性別、年齢、身長、体重、活動量、目標を入力して「完了」をタップ。カロリー、タンパク質、炭水化物、脂質を計算します。',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'コップの大きさをタップして飲んだ量を数えます。自分の量は長押しで変更でき、歯車アイコンで1日の目標と水を飲むリマインダーを設定できます。',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    '食事名の横の「食品を追加」をタップし、食品や自分で作った食品を探して、量を人分、グラム、オンスで選びます。記録した食品をタップするとその栄養がわかり、2つ以上あれば「献立として保存」でワンタップで再記録できます。',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    '日々を1か月ずつのカレンダーで、または記録した日のリストで見られます。ここをタップするか横にスワイプします。',
  'Your month':
    'あなたの1か月',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'トレーニングした日は赤く塗られ、最初の種目が表示されます。日付の下の緑の線は食事の記録、丸で囲まれた日が今日です。日をタップすると、その日のページが下に開きます。矢印でほかの月へ移れます。',
  'Your body weight':
    '体重',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'その日の体重をここに入力します（アプリの設定に合わせてkgまたはlb）。量らない日は空欄のままでかまいません。',
  'The day’s training':
    'その日のトレーニング',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    '「トレーニング」をタップすると、その日のワークアウトが開きます。プランのその日のメニューが入力済みなので、重量や回数を変え、行ったセットにチェックを入れるか「全セット完了」をタップします。前回の数字が各種目に表示されるので、それを超えましょう。',
  'The day’s food':
    'その日の食事',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'この行にはその日のカロリー、タンパク質、水が表示されます。開くと食べたものと栄養が届いた部位が見られ、その日に食品を追加することもできます。',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'ここで切り替えるか横にスワイプして、1週間のメニューと、アプリのすべての種目（部位別・名前別）を行き来できます。',
  'Five questions':
    '5つの質問',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    '目標と経験、使える日数と時間、器具、重点的に鍛えたい筋肉、無理をしたくない部位。これをもとに、アプリが分け方、種目、セット数、回数を選びます。',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'ここをタップして答えましょう。1週間のメニューがすぐにでき、あとからどこでも変更できます。',
  'Or build your own':
    'または自分で作る',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    '種目を全部自分で選びたいですか？空のメニューから始めて、ライブラリから種目を追加し、セット数、回数、重量も自分で決められます。',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'トレーニング日にはメニューの番号が表示され、今日は丸で囲まれます。日をタップするとそのメニューが下に表示され、休養日ならメニューを追加できます。',
  'The day’s session':
    'その日のメニュー',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    '種目が順番に並び、それぞれセット数、回数、開始重量が付いています。種目をタップすると画像付きでやり方が見られ、「編集」で種目の変更、追加、削除、並べ替えができます。',
  'Log it':
    '記録する',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'トレーニングするときはここをタップ。重量が入力された状態で「記録」タブにメニューが開くので、行ったセットにチェックを入れていきます。',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'プランのすべてのメニュー（曜日の有無を問わず）。開くと名前の変更、別の曜日への移動、種目の変更ができ、「新しいメニュー」で追加できます。',
  'Turn these on for a notification on your training days, at the time you pick.':
    'オンにすると、トレーニング日に選んだ時刻に通知が届きます。',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    '筋肉ごとの週あたりのセット数を数え、それぞれが週2回鍛えられているか、48時間休めているか、押すと引くのバランスが取れているかを確かめます。見直すとよい点を一覧にします。',
  'Start again':
    'やり直す',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    '目標や器具が変わりましたか？質問にもう一度答えれば、新しいプランができます。',
  // --- The tour of the plan questions
  'How you train':
    'トレーニングの種類',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'ウエイト、自重、パワーリフティング、コンディショニング、モビリティ。選んだ種類に合わせて、プランの種目と回数が決まります。',
  'Goal and experience':
    '目標と経験',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'プランづくりに欠かせない2つの答えです。ほかの項目は自動で入力され、あとから変更できます。',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    '週に何日、1回どれくらいの時間トレーニングできるか。メニューの数と種目が選んだ内容に合わせて決まります。',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    '「ジムの設備一式」か「器具なし」をタップすればすぐ始められます。持っている器具を1つずつ選ぶこともできます。',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    '答えはその都度保存されます。目標と経験を選んだらここをタップすると、1週間のメニューができあがります。',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    '自分で設定',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'カロリーや、たんぱく質・炭水化物・脂質への配分を変えられます。空欄にすると計算機の値を使います。',
  'Between {min} and {max} kcal.':
    '{min}〜{max}kcalの間で。',
  'Share of your calories':
    'カロリーに占める割合',
  'These add up to {total}%. Make them add up to 100% to use them.':
    '合計は{total}%です。合計を100%にすると反映されます。',
  'These add up to 100%.':
    '合計100%です。',
  'Use the calculator’s numbers':
    '計算機の値に戻す',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'どの栄養素にも自分の量を入力できます。食事記録と食品ページはその量を基準にします。空欄にすると、あなた向けに計算された必要量を使います。',
  'Use the worked-out needs for all':
    'すべて計算された必要量に戻す',
  'Your own':
    '自分で設定',
  'At most {amount}':
    '上限{amount}',
  'Or set your own calories below.':
    'または下で自分のカロリーを設定してください。',
  'Your own calories. The calculator worked out {kcal}.':
    '自分で設定したカロリーです。計算機の値は{kcal}でした。',
  'Your own calories.':
    '自分で設定したカロリーです。',
  "1 day trained": "トレーニング1日",
  "1 set by you": "1つを自分で設定",
  "About {kcal} kcal burned": "約{kcal} kcalを消費",
  "Add cardio": "有酸素運動を追加",
  "Add": "追加",
  "Basketball": "バスケットボール",
  "Between {min} and {max} minutes.": "{min}〜{max}分の間で入力してください。",
  "Boxing": "ボクシング",
  "Calories burned": "消費カロリー",
  "Calories eaten": "摂取カロリー",
  "Change or remove it": "変更または削除",
  "Charts": "グラフ",
  "Circuit or HIIT": "サーキット・HIIT",
  "Cycling": "サイクリング",
  "Dance workout": "ダンスエクササイズ",
  "Days logged": "記録した日",
  "Days trained": "トレーニングした日",
  "Easy": "楽",
  "Elliptical": "クロストレーナー",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "アプリに入力したことをすべて一か所に。アカウントなしで、このスマホだけに保存されます。",
  "Exercise bike": "エアロバイク",
  "Fill in your details above": "上で情報を入力してください",
  "Football (soccer)": "サッカー",
  "Goal": "目標",
  "Hard": "きつい",
  "Hiking": "ハイキング",
  "How hard": "強度",
  "How long": "時間",
  "Jump rope": "縄跳び",
  "Last weighed": "最後の体重",
  "Minutes": "分",
  "Next week": "翌週",
  "No food logged in this time.": "この期間の食事の記録はありません。",
  "No training logged in this time.": "この期間のトレーニングの記録はありません。",
  "No weight logged in this time.": "この期間の体重の記録はありません。",
  "Not made yet": "まだ作成していません",
  "Not yet": "まだありません",
  "Off": "オフ",
  "Previous week": "前の週",
  "Rowing machine": "ローイングマシン",
  "Running": "ランニング",
  "Same as average": "平均と同じ",
  "Saved meals": "保存した食事",
  "Ski machine": "スキーマシン",
  "Stair climber": "ステアクライマー",
  "Swimming": "水泳",
  "Tap a day to see its numbers.": "日をタップすると数値が表示されます。",
  "Tennis": "テニス",
  "This week: {n} of {goal} active minutes": "今週：活動時間 {n}／{goal}分",
  "Training days": "トレーニング日",
  "Training style": "トレーニングの種類",
  "Use the calculator’s goal, {amount}": "計算機の目標を使う（{amount}）",
  "Very hard": "とてもきつい",
  "Walking": "ウォーキング",
  "Week of {date}": "{date}の週",
  "Week": "週",
  "What did you do?": "何をしましたか？",
  "Worked out for you": "あなた向けに計算",
  "Your journal": "あなたの記録",
  "Your own foods": "自分の食品",
  "Your profile": "プロフィール",
  "above": "上回る",
  "avg {amount}": "平均 {amount}",
  "below": "下回る",
  "min": "分",
  "target {kcal}": "目標 {kcal}",
  "{change} since {date}": "{date}から{change}",
  "{from}–{to} skips a minute": "毎分{from}〜{to}回",
  "{h} h {m} min": "{h}時間{m}分",
  "{h} h": "{h}時間",
  "{kcal} burned": "{kcal}消費",
  "{kcal} eaten": "{kcal}摂取",
  "{n} a day, {from} to {to}": "1日{n}回、{from}〜{to}",
  "{n} a week": "週{n}日",
  "{n} days trained": "トレーニング{n}日",
  "{n} min": "{n}分",
  "{n} set by you": "{n}つを自分で設定",
  "{percent}% {direction} average": "平均を{percent}%{direction}",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'kcal オーバー',
  'kcal left':
    'kcal 残り',
  '{eaten} eaten of {target} kcal':
    '{target} kcal 中 {eaten} を摂取',
  'kcal eaten':
    'kcal 摂取',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    '必要量計算機に入力すると、体が消費する量と食べる量がわかります。',
  'Work out your calories':
    'カロリーを計算する',
  'What your body burns':
    '体が消費するもの',
  'About {kcal} kcal today, in three parts.':
    '今日はおよそ {kcal} kcal、3つの内訳です。',
  'Resting burn':
    '安静時の消費',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    '代謝：呼吸、心拍、脳、体温の維持。1日じっと横になっていても消費する分です。',
  'Daily activity':
    '日常の活動',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    '動き回ること、仕事、そして活動レベルに含まれる運動：{level}。',
  'Exercise logged today':
    '今日記録した運動',
  'Workout {kcal} kcal':
    'ワークアウト {kcal} kcal',
  'Cardio {kcal} kcal':
    '有酸素 {kcal} kcal',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'まだ記録がありません。トレーニングでワークアウトや有酸素を記録するとここに表示されます。',
  'How your calories are set':
    'カロリーの決め方',
  'Keeps your weight steady':
    '体重を維持する量',
  'Resting burn plus daily activity':
    '安静時の消費＋日常の活動',
  'Your own calories':
    '自分で決めたカロリー',
  'Lose {pace} a week':
    '週に {pace} 減らす',
  'Gain {pace} a week':
    '週に {pace} 増やす',
  'Eating less than you burn':
    '消費より少なく食べる',
  'Eating more than you burn':
    '消費より多く食べる',
  'Added, since your activity level counts no exercise':
    '活動レベルに運動が含まれていないので加算',
  'To eat today':
    '今日食べる量',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    '「ほぼ座りがち」に設定されているので、記録した運動はその日のカロリーに加算されます：その分多く食べても目標どおりです。',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    '活動レベルにはふだんの運動がすでに含まれているので、記録した分は上乗せされません。それより多く運動するなら、計算機でより高いレベルを選んでください。',
  'Eaten so far':
    'ここまでに食べた量',
  'Eaten':
    '摂取',
  'Over':
    'オーバー',
  'Left':
    '残り',
  'Change your details':
    '情報を変更する',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'ミフリン・セントジョー式と身体活動大要による推定値です。一般的な情報であり、医学的な助言ではありません。',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    '年齢と性別に応じた1日の食物繊維の必要量です。必要量計算機に入力すると、カロリーから設定されます。',
  'Fill in the needs calculator to get your own target.':
    '必要量計算機に入力すると、自分の目標が出ます。',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '食べる1,000 kcalごとに14 g。米国の食事ガイドラインの推奨です。',
  '{share}% of your calories, as you set it.':
    'カロリーの {share}%（自分で設定）。',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '体重1 kgあたり {perKg} g（{weight}）、カロリーの {share}%。脂肪を減らすときや筋肉をつけるときは、筋肉を保ち増やすために多めにします。',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    'カロリーの {share}%。脂質はビタミンA・D・E・Kを運び、ホルモンを作るのに必要です。',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'タンパク質と脂質を除いた残りのカロリー：{share}%。脳とトレーニングの主な燃料です。',
  'of {target} g':
    '/ {target} g',
  'Target reached':
    '目標達成',
  '{amount} g to go, {percent} of the way':
    'あと {amount} g、{percent} 達成',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    '{kcal} kcal、食べたカロリーの {percent} です。',
  'How your target is set':
    '目標の決め方',
  'Work out your needs':
    '必要量を計算する',
  'Where it came from':
    'どこから摂ったか',
  'Nothing logged yet.':
    'まだ記録がありません。',
  'See the foods richest in it':
    '多く含む食品を見る',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'ここまでに食べたカロリー・タンパク質・炭水化物・食物繊維・脂質を、それぞれ目標に必要な量と比べます。タップすると内訳がわかります。',
  'Shows where your calories go':
    'カロリーの使われ方を表示',
  'Shows where it came from':
    'どこから摂ったかを表示',
  'Your body makes these itself, so you don’t strictly need them from food.':
    '体が自分で作れるので、食事から必ずしもとる必要はありません。',
  'How fast to lose':
    '減らすペース',
  'How fast to gain':
    '増やすペース',
  'About {kcal} kcal a day less than your body uses.':
    '体が使う量より1日およそ {kcal} kcal 少なく。',
  'About {kcal} kcal a day more than your body uses.':
    '体が使う量より1日およそ {kcal} kcal 多く。',
  '{amount} a week':
    '週 {amount}',
  'Target weight':
    '目標体重',
  'That’s not under your weight now. To gain, pick Build muscle.':
    '今の体重より軽くありません。増やすなら「筋肉をつける」を選んでください。',
  'That’s not over your weight now. To lose, pick Lose fat.':
    '今の体重より重くありません。減らすなら「脂肪を減らす」を選んでください。',
  'Optional':
    '任意',
  '{target} in about {weeks} weeks, around {date}.':
    '約 {weeks} 週間で {target}、{date} ごろ。',
  'That target is under the healthy weight range for your height.':
    'その目標体重は、身長に対する健康的な体重の範囲を下回っています。',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'カロリー：安静時に体が使うエネルギー（ミフリン・セントジョー式）に活動量を掛けたもの。体脂肪1 kgはおよそ7,700 kcal（1ポンドでおよそ3,500）なので、週0.5 kg減らすには1日およそ550 kcal少なく、増やすにはその分多く必要です。',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    '医師なしで勧められる最低限の {kcal} kcal にとどめたので、週 {wanted} ではなく約 {pace} です。',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '体重を維持する {maintenance} より {difference} kcal 少なく：週に約 {pace}。',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '体重を維持する {maintenance} より {difference} kcal 多く：週に約 {pace}。筋トレと組み合わせましょう。',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    '週に体重の1%を超えています。速く減らすと筋肉が落ちやすく、続けるのも難しくなります。',
  'Time to update':
    'アップデートの時間です',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'このバージョンのアプリは古くなっています。続けるには Google Play からアップデートしてください。記録、プラン、設定はそのまま残ります。',
  'Update now':
    '今すぐアップデート',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    '体が作れない9種類のタンパク質の構成要素と、体が自分で作るその他のもの。いろいろな食品から十分なタンパク質をとれば足ります。',
  '1 serving': '1人前',
  '{n} servings': '{n}人前',
  'Day {n}': '{n}日目',
  'Share this day': 'この日を共有',
  '1 session every {d} days': '{d}日ごとに1回',
  '{n} sessions every {d} days': '{d}日ごとに{n}回',
  'Share {session}': '{session}を共有',
  'Repeats': 'くり返し',
  'Every week': '毎週',
  'Every few days': '数日ごと',
  'Fewer days': '日数を減らす',
  'Every {d} days': '{d}日ごと',
  'More days': '日数を増やす',
  'rest {n} s': '休憩{n}秒',
  'No exercises yet.': 'まだ種目がありません。',
  '1 set': '1セット',
  '{n} sets': '{n}セット',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{d}日ごとに{n}日の休養日で、筋肉が回復する時間がとれます。',
  'Add a session on day {n}': '{n}日目にメニューを追加',
};

/** Counted nouns, as in "12 exercises": the form for each plural category, with {n} for the number. */
export const NOUNS = {
  exercise: { other: '{n}種目' },
  muscle: { other: '{n}個の筋肉' },
  'muscle group': { other: '{n}部位' },
  'body area': { other: '{n}か所' },
  nutrient: { other: '{n}種類の栄養素' },
  food: { other: '{n}品目' },
  video: { other: '動画{n}本' },
  card: { other: 'カード{n}枚' },
};

/** Everyday Japanese words for the muscle groups, by group id, so searching in Japanese finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: '胸 むね 胸筋 大胸筋 チェスト',
  shoulders: '肩 かた 三角筋 ショルダー デルト',
  biceps: '力こぶ 上腕二頭筋 二頭 にのうで バイセップス',
  triceps: '二の腕 にのうで 上腕三頭筋 三頭 トライセップス',
  forearms: '前腕 腕 手首 握力 フォアアーム',
  abdominals: '腹筋 お腹 おなか 腹 シックスパック アブス',
  neck: '首 くび ネック',
  traps: '僧帽筋 肩こり トラップ',
  middle_back: '背中 せなか 背中の真ん中 菱形筋 バック',
  lats: '広背筋 背中 せなか 逆三角形 ラット',
  lower_back: '腰 こし 背中下部 脊柱起立筋 ロワーバック',
  glutes: 'お尻 おしり 尻 臀部 大臀筋 ヒップ グルート',
  abductors: '外もも 股関節の外側 中臀筋 外転筋 アブダクター',
  adductors: '内もも うちもも 内転筋 アダクター',
  quadriceps: '太もも 前もも ふともも 大腿四頭筋 クアッド',
  hamstrings: '裏もも 太ももの裏 もも裏 ハムストリングス ハム',
  calves: 'ふくらはぎ 下腿 腓腹筋 ヒラメ筋 カーフ',
};
