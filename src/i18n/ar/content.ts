// Arabic for the app's descriptions, keyed by the English text: what nutrients, muscles,
// bones and organs do, aches and pains, and exercise progressions. Muscle descriptions add the
// English name in brackets, since the names stay in English unless the user picks Arabic names
// (names.ts). `npm run check:translations` lists any text missing here.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const CONTENT: Record<string, string> = {
  'Balances fluids with sodium and potassium, and makes stomach acid.':
    'يوازن السوائل مع الصوديوم والبوتاسيوم، ويصنع حمض المعدة.',
  'Chloride is the other half of salt (sodium chloride). It works with sodium and potassium to keep the right amount of fluid in and around your cells and to carry nerve signals, and your stomach uses it to make the acid that digests food and kills germs.':
    'الكلوريد هو النصف الآخر من الملح (كلوريد الصوديوم). يعمل مع الصوديوم والبوتاسيوم ليحافظ على الكمية الصحيحة من السوائل داخل خلاياك وحولها ولينقل الإشارات العصبية، وتستخدمه معدتك لصنع الحمض الذي يهضم الطعام ويقتل الجراثيم.',
  'Nearly all of it comes from salt, so getting enough sodium means getting enough chloride.':
    'كله تقريبًا يأتي من الملح، فمن يحصل على ما يكفي من الصوديوم يحصل على ما يكفي من الكلوريد.',
  'Tomatoes, celery, lettuce, olives, rye and seaweed have some of their own.':
    'في الطماطم والكرفس والخس والزيتون والجاودار والأعشاب البحرية شيء خاص بها منه.',
  'A shortage is very rare. It can follow a lot of vomiting, diarrhea or heavy sweating.':
    'النقص نادر جدًا. قد يحدث بعد قيء أو إسهال كثير أو تعرق شديد.',
  'The adult upper limit is 3,600 mg a day. Too much comes with too much salt, so keeping sodium down keeps chloride down too.':
    'الحد الأعلى للبالغين 3,600 ملغ يوميًا. والزيادة تأتي مع زيادة الملح، فإبقاء الصوديوم منخفضًا يبقي الكلوريد منخفضًا أيضًا.',
  'Keeps your blood from turning too acidic. Fruit and vegetables give your body the most.':
    'يمنع دمك من أن يصبح حمضيًا جدًا. الفاكهة والخضار تمنح جسمك أكثره.',
  'Bicarbonate is the base that holds your blood’s acidity in a narrow, healthy range. Your kidneys make most of it, but food adds to it: the potassium, magnesium and calcium in fruit and vegetables come with acids your body turns into bicarbonate, while the protein and phosphorus in meat, cheese and grains leave acid for it to neutralize.':
    'البيكربونات هي القاعدة التي تبقي حموضة دمك في نطاق ضيق وصحي. تصنع كليتاك معظمها، لكن الطعام يضيف إليها: فالبوتاسيوم والمغنيسيوم والكالسيوم في الفاكهة والخضار تأتي مع أحماض يحولها جسمك إلى بيكربونات، بينما يترك البروتين والفوسفور في اللحم والجبن والحبوب حمضًا عليه أن يعادله.',
  'Fruit, vegetables, potatoes and beans give the most. Raisins, spinach and bananas are among the richest.':
    'الفاكهة والخضار والبطاطس والبقول تعطي أكثرها. الزبيب والسبانخ والموز من أغناها.',
  'Meat, fish, eggs, cheese and grains show none: they leave acid instead. Plenty of vegetables alongside them balances it.':
    'اللحم والسمك والبيض والجبن والحبوب لا تظهر لها أي كمية: فهي تترك حمضًا بدلًا منها. الكثير من الخضار معها يعيد التوازن.',
  'Baking soda is sodium bicarbonate, so food baked with it, and some mineral waters, have some of their own.':
    'صودا الخبز هي بيكربونات الصوديوم، لذا فما يُخبز بها، وبعض المياه المعدنية، فيه شيء خاص به منها.',
  'There’s no daily need from food, so there’s no target here, only how much base each food leaves.':
    'لا توجد حاجة يومية منها من الطعام، لذا لا هدف هنا، فقط مقدار القاعدة التي يتركها كل طعام.',
  'A day of mostly meat and grains leaves acid for your kidneys to clear; a day with plenty of plants leaves base instead.':
    'يوم معظمه لحم وحبوب يترك حمضًا على كليتيك التخلص منه؛ ويوم فيه الكثير من النباتات يترك قاعدة بدلًا منه.',
  // --- Nutrients: what each one does, tips and facts
  'Builds and repairs muscle, skin, enzymes and hormones.':
    'يبني ويُصلح العضلات والجلد والإنزيمات والهرمونات.',
  'Protein is made of amino acids, which your body uses to build and repair muscle, skin, hair and organs, and to make enzymes, hormones and antibodies. Your body can’t store extra protein the way it stores fat, so it needs some every day.':
    'يتكوّن البروتين من أحماض أمينية يستخدمها جسمك لبناء وإصلاح العضلات والجلد والشعر والأعضاء، ولصنع الإنزيمات والهرمونات والأجسام المضادة. لا يستطيع جسمك تخزين البروتين الزائد كما يخزّن الدهون، لذا يحتاج إلى بعضه كل يوم.',
  'Spread it over your meals instead of eating most of it at dinner. Around 20–40 g per meal is a common target for building muscle.':
    'وزّعه على وجباتك بدل أن تتناول معظمه في العشاء. نحو 20–40 غ في الوجبة هدف شائع لبناء العضلات.',
  'A protein-rich meal or snack after strength training helps your muscles recover and grow.':
    'وجبة أو وجبة خفيفة غنية بالبروتين بعد تمارين القوة تساعد عضلاتك على التعافي والنمو.',
  'If you eat mostly plants, mix different sources (beans, lentils, grains, nuts, soy) through the day.':
    'إذا كان طعامك نباتيًا في الغالب، فنوّع المصادر (الفول والعدس والحبوب والمكسرات والصويا) على مدار اليوم.',
  'The Daily Value of 50 g is a minimum. Many experts suggest 1.0–1.2 g per kg of body weight for older adults, and up to about 1.6 g per kg for people building muscle.':
    'القيمة اليومية البالغة 50 غ هي حد أدنى. يقترح كثير من الخبراء 1.0–1.2 غ لكل كغ من وزن الجسم لكبار السن، وحتى نحو 1.6 غ لكل كغ لمن يبنون العضلات.',
  'Each gram of protein has 4 calories, the same as carbohydrates.':
    'في كل غرام من البروتين 4 سعرات، مثل الكربوهيدرات.',
  'Your body’s main fuel, especially for the brain and hard exercise.':
    'الوقود الرئيسي لجسمك، خاصة للدماغ والتمارين الشاقة.',
  'Carbohydrates are broken down into glucose, the fuel your brain and muscles use most readily. What you don’t use right away is stored as glycogen in your liver and muscles, ready for exercise or for the hours between meals.':
    'تتحلل الكربوهيدرات إلى غلوكوز، وهو الوقود الذي يستخدمه دماغك وعضلاتك بأكبر سهولة. وما لا تستخدمه فورًا يُخزَّن على هيئة غلايكوجين في الكبد والعضلات، جاهزًا للتمرين أو للساعات بين الوجبات.',
  'Choose whole grains, legumes, fruit and vegetables: they bring fiber, vitamins and minerals along with the energy.':
    'اختر الحبوب الكاملة والبقوليات والفواكه والخضروات: فهي تقدم الألياف والفيتامينات والمعادن مع الطاقة.',
  'Eating carbs with protein, fat or fiber slows how fast they raise your blood sugar.':
    'تناول الكربوهيدرات مع البروتين أو الدهون أو الألياف يبطئ سرعة رفعها لسكر الدم.',
  'Before long or hard exercise, a carbohydrate-rich meal helps you perform better.':
    'قبل التمارين الطويلة أو الشاقة، تساعدك وجبة غنية بالكربوهيدرات على أداء أفضل.',
  'The recommended minimum of 130 g a day is based on how much glucose your brain uses.':
    'الحد الأدنى الموصى به البالغ 130 غ يوميًا مبني على كمية الغلوكوز التي يستهلكها دماغك.',
  'Each gram of carbohydrate has 4 calories.':
    'في كل غرام من الكربوهيدرات 4 سعرات.',
  'Feeds your gut bacteria and supports digestion, fullness, cholesterol and blood sugar.':
    'تغذّي بكتيريا الأمعاء وتدعم الهضم والشبع والكوليسترول وسكر الدم.',
  'Fiber is the part of plant foods you can’t digest. Soluble fiber (oats, beans, apples) forms a gel that slows digestion and helps lower LDL cholesterol. Insoluble fiber (whole grains, vegetable skins) adds bulk and keeps you regular. Your gut bacteria ferment fiber into compounds that nourish the lining of your gut.':
    'الألياف هي الجزء من الأطعمة النباتية الذي لا تستطيع هضمه. الألياف الذائبة (الشوفان والفول والتفاح) تكوّن هلامًا يبطئ الهضم ويساعد على خفض الكوليسترول الضار LDL. والألياف غير الذائبة (الحبوب الكاملة وقشور الخضروات) تزيد حجم الفضلات وتنظّم الإخراج. وتخمّر بكتيريا الأمعاء الألياف إلى مركّبات تغذّي بطانة الأمعاء.',
  'Increase it gradually over a few weeks and drink plenty of water, to avoid bloating.':
    'زِدها تدريجيًا على مدى بضعة أسابيع واشرب الكثير من الماء لتجنّب الانتفاخ.',
  'Eat fruit and potatoes with the skin, and swap white bread, rice and pasta for whole-grain versions.':
    'تناول الفواكه والبطاطس بقشرها، واستبدل الخبز الأبيض والأرز والمعكرونة بأنواعها من الحبوب الكاملة.',
  'Beans and lentils are among the richest sources: half a cup cooked gives about 6–10 g.':
    'الفول والعدس من أغنى المصادر: نصف كوب مطبوخ يعطي نحو 6–10 غ.',
  'In the US, over 90% of women and 97% of men don’t get the recommended amount.':
    'في الولايات المتحدة، أكثر من 90% من النساء و97% من الرجال لا يحصلون على الكمية الموصى بها.',
  'Diets rich in fiber are linked to a lower risk of heart disease, type 2 diabetes and colon cancer.':
    'ترتبط الأنظمة الغذائية الغنية بالألياف بانخفاض خطر أمراض القلب والسكري من النوع الثاني وسرطان القولون.',
  'Natural and added sugars together.':
    'السكريات الطبيعية والمضافة معًا.',
  'Sugars are the simplest carbohydrates. The sugar in whole fruit and milk comes packaged with fiber, water or protein. Added sugars (table sugar, syrups, honey) bring calories without other nutrients, and eating a lot of them is linked to weight gain, type 2 diabetes and tooth decay.':
    'السكريات أبسط أنواع الكربوهيدرات. السكر في الفاكهة الكاملة والحليب يأتي مصحوبًا بالألياف أو الماء أو البروتين. أما السكريات المضافة (سكر المائدة والشراب والعسل) فتعطي سعرات دون عناصر غذائية أخرى، والإكثار منها مرتبط بزيادة الوزن والسكري من النوع الثاني وتسوّس الأسنان.',
  'The 50 g daily limit is for added sugars only. These numbers also count the sugar naturally in fruit and milk, which USDA doesn’t separate.':
    'حد الـ50 غ اليومي للسكريات المضافة فقط. وهذه الأرقام تحسب أيضًا السكر الطبيعي في الفاكهة والحليب، الذي لا تفصله وزارة الزراعة الأمريكية.',
  'Whole fruit is a better choice than juice: its fiber slows down how fast the sugar is absorbed.':
    'الفاكهة الكاملة خيار أفضل من العصير: أليافها تبطئ سرعة امتصاص السكر.',
  'Check labels for added sugars: they hide in sauces, flavored yogurts, cereals and drinks.':
    'افحص الملصقات بحثًا عن السكريات المضافة: فهي تختبئ في الصلصات والزبادي المنكّه والحبوب والمشروبات.',
  'Sugary drinks are the biggest single source of added sugar in American diets.':
    'المشروبات السكرية هي أكبر مصدر منفرد للسكر المضاف في النظام الغذائي الأمريكي.',
  'Honey, maple syrup and agave count as added sugars too.':
    'العسل وشراب القيقب والأغافي تُحسب سكريات مضافة أيضًا.',
  'Supplies energy and essential fats, and helps you absorb vitamins A, D, E and K.':
    'تمدّك بالطاقة والدهون الأساسية، وتساعدك على امتصاص الفيتامينات أ ود وهـ وك.',
  'Fat is the most concentrated source of energy, and it builds every cell membrane and many hormones. You need it to absorb the fat-soluble vitamins A, D, E and K, and plant pigments such as beta-carotene. The type of fat matters more for your heart than the total amount.':
    'الدهون أكثر مصادر الطاقة تركيزًا، وهي تبني كل غشاء خلوي وكثيرًا من الهرمونات. تحتاجها لامتصاص الفيتامينات الذائبة في الدهون أ ود وهـ وك، والأصباغ النباتية مثل بيتا كاروتين. ونوع الدهون أهم لقلبك من كميتها الإجمالية.',
  'Favor unsaturated fats from olive oil, nuts, seeds, avocado and fish over saturated fats from butter, fatty meat and coconut oil.':
    'فضّل الدهون غير المشبعة من زيت الزيتون والمكسرات والبذور والأفوكادو والسمك على الدهون المشبعة من الزبدة واللحوم الدسمة وزيت جوز الهند.',
  'Add a little fat, like olive oil or nuts, to salads and vegetables: it helps you absorb their vitamins.':
    'أضف قليلًا من الدهون، مثل زيت الزيتون أو المكسرات، إلى السلطات والخضروات: فهي تساعدك على امتصاص فيتاميناتها.',
  'Each gram of fat has 9 calories, more than twice as much as protein or carbohydrates.':
    'في كل غرام من الدهون 9 سعرات، أي أكثر من ضعف البروتين أو الكربوهيدرات.',
  'Very low-fat diets can make it hard to get enough vitamin E and essential fats.':
    'الأنظمة الغذائية قليلة الدهون جدًا قد تصعّب الحصول على ما يكفي من فيتامين هـ والدهون الأساسية.',
  'Needed for seeing in dim light, a strong immune system and healthy skin.':
    'ضروري للرؤية في الضوء الخافت ولمناعة قوية وجلد صحي.',
  'Vitamin A forms the light-sensitive pigment in your eyes that lets you see in dim light. It also keeps the surfaces of your eyes, airways and gut healthy, so they can keep germs out. Animal foods contain ready-made vitamin A (retinol); orange and dark-green plants contain beta-carotene, which your body turns into vitamin A as needed.':
    'يكوّن فيتامين أ الصبغة الحساسة للضوء في عينيك التي تتيح لك الرؤية في الضوء الخافت. ويحافظ أيضًا على صحة أسطح العينين والمجاري التنفسية والأمعاء، لتمنع دخول الجراثيم. تحتوي الأطعمة الحيوانية على فيتامين أ الجاهز (الريتينول)، وتحتوي النباتات البرتقالية والخضراء الداكنة على بيتا كاروتين الذي يحوّله جسمك إلى فيتامين أ عند الحاجة.',
  'It’s fat-soluble: eat it with a little fat for better absorption.':
    'يذوب في الدهون: تناوله مع قليل من الدهون لامتصاص أفضل.',
  'Cooking and chopping carrots, sweet potatoes and greens releases more of their beta-carotene.':
    'طهي الجزر والبطاطا الحلوة والخضروات الورقية وتقطيعها يُطلق مزيدًا من البيتا كاروتين فيها.',
  'Liver is extremely high in vitamin A. Keep portions small, especially during pregnancy, when too much can harm the baby.':
    'الكبد غني جدًا بفيتامين أ. اجعل الحصص صغيرة، خاصة أثناء الحمل، حين قد تضر الكمية الكبيرة بالجنين.',
  'Trouble seeing at night is an early sign of too little. Worldwide, vitamin A deficiency is a leading cause of preventable blindness in children.':
    'صعوبة الرؤية ليلًا علامة مبكرة على نقصه. وعالميًا، نقص فيتامين أ سبب رئيسي للعمى الذي يمكن الوقاية منه لدى الأطفال.',
  'Beta-carotene from food can’t cause a vitamin A overdose, because your body converts only what it needs. Eating lots of it can tint your skin slightly orange, which is harmless.':
    'لا يمكن أن يسبب بيتا كاروتين من الطعام جرعة زائدة من فيتامين أ، لأن جسمك لا يحوّل منه إلا ما يحتاجه. والإكثار منه قد يصبغ جلدك بلون برتقالي خفيف، وهذا غير ضار.',
  'Helps turn carbohydrates into energy and keeps nerves working.':
    'يساعد على تحويل الكربوهيدرات إلى طاقة ويحافظ على عمل الأعصاب.',
  'Thiamin helps the enzymes that turn carbohydrates into energy. That matters most for your brain and nerves, which run mainly on glucose, and for your heart and muscles.':
    'يساعد الثيامين الإنزيمات التي تحوّل الكربوهيدرات إلى طاقة. وهذا مهم خاصة لدماغك وأعصابك اللذين يعملان أساسًا بالغلوكوز، ولقلبك وعضلاتك.',
  'Whole grains, pork, legumes, seeds and enriched bread or pasta are good sources.':
    'الحبوب الكاملة ولحم الخنزير والبقوليات والبذور والخبز أو المعكرونة المدعّمة مصادر جيدة.',
  'It dissolves in water and is damaged by long cooking, so steaming keeps more than boiling.':
    'يذوب في الماء ويتلف بالطهي الطويل، لذا يحافظ الطهي بالبخار عليه أكثر من السلق.',
  'Heavy drinking blocks thiamin absorption, so people who drink a lot often run low.':
    'الإفراط في شرب الكحول يمنع امتصاص الثيامين، لذا يعاني كثير من المفرطين في الشرب من نقصه.',
  'Your body stores only a few weeks’ worth, so you need it regularly.':
    'لا يخزّن جسمك منه إلا ما يكفي بضعة أسابيع، لذا تحتاجه بانتظام.',
  'Beriberi, the thiamin deficiency disease, spread in parts of Asia when polished white rice replaced brown rice.':
    'انتشر مرض البري بري، وهو مرض نقص الثيامين، في أجزاء من آسيا حين حلّ الأرز الأبيض المقشور محل الأرز البني.',
  'Helps produce energy and keeps skin, eyes and cells healthy.':
    'يساعد على إنتاج الطاقة ويحافظ على صحة الجلد والعينين والخلايا.',
  'Riboflavin is part of two coenzymes that help turn food into energy. It also helps your body use other B vitamins, such as vitamin B6 and folate, and protects cells from damage.':
    'الريبوفلافين جزء من مرافقين إنزيميين يساعدان على تحويل الطعام إلى طاقة. ويساعد جسمك أيضًا على استخدام فيتامينات ب أخرى مثل فيتامين ب6 والفولات، ويحمي الخلايا من التلف.',
  'Milk, yogurt, eggs, meat, mushrooms and almonds are good sources.':
    'الحليب والزبادي والبيض واللحوم والفطر واللوز مصادر جيدة.',
  'Light breaks it down, which is why milk is best stored in opaque containers.':
    'يتحلل بالضوء، ولهذا يُفضّل حفظ الحليب في عبوات معتمة.',
  'Extra riboflavin turns urine bright yellow. It’s harmless.':
    'الريبوفلافين الزائد يجعل لون البول أصفر زاهيًا. وهذا غير ضار.',
  'Supports energy use, skin, digestion and the nervous system.':
    'يدعم استخدام الطاقة والجلد والهضم والجهاز العصبي.',
  'Niacin is part of NAD, a coenzyme used by more than 400 enzymes: for turning food into energy, making fats and cholesterol, and repairing DNA.':
    'النياسين جزء من NAD، وهو مرافق إنزيمي تستخدمه أكثر من 400 إنزيم: لتحويل الطعام إلى طاقة، وصنع الدهون والكوليسترول، وإصلاح الحمض النووي.',
  'Meat, fish, poultry, peanuts and enriched grains are rich sources.':
    'اللحوم والأسماك والدواجن والفول السوداني والحبوب المدعّمة مصادر غنية.',
  'Your body can also make niacin from tryptophan, an amino acid in protein-rich foods.':
    'يستطيع جسمك أيضًا صنع النياسين من التريبتوفان، وهو حمض أميني في الأطعمة الغنية بالبروتين.',
  'Pellagra, a deficiency that causes rashes, diarrhea and confusion, was common where corn was the staple, because the niacin in corn is hard to absorb. Soaking corn in lime water, as in making tortillas, releases it.':
    'البلاغرا، وهو نقص يسبب طفحًا جلديًا وإسهالًا وتشوشًا ذهنيًا، كان شائعًا حيث كانت الذرة الغذاء الأساسي، لأن نياسين الذرة صعب الامتصاص. ونقع الذرة في ماء الجير، كما في صنع التورتيلا، يُطلقه.',
  'High-dose niacin supplements can cause skin flushing and liver problems. Don’t take them without medical advice.':
    'مكملات النياسين عالية الجرعة قد تسبب احمرار الجلد ومشكلات في الكبد. لا تتناولها دون استشارة طبية.',
  'Helps your body make and break down fats and produce energy.':
    'يساعد جسمك على صنع الدهون وتفكيكها وإنتاج الطاقة.',
  'Pantothenic acid is part of coenzyme A, which your body needs to make and burn fats, build cholesterol and hormones, and get energy from food.':
    'حمض البانتوثينيك جزء من المرافق الإنزيمي A الذي يحتاجه جسمك لصنع الدهون وحرقها، وبناء الكوليسترول والهرمونات، واستخلاص الطاقة من الطعام.',
  'Found in almost every food; liver, mushrooms, fish, eggs, avocado and whole grains are richest.':
    'يوجد في كل الأطعمة تقريبًا، وأغناها الكبد والفطر والأسماك والبيض والأفوكادو والحبوب الكاملة.',
  'Processing, canning and freezing reduce it, so fresh, whole foods keep more.':
    'التصنيع والتعليب والتجميد تقلّله، لذا تحتفظ الأطعمة الطازجة الكاملة بكمية أكبر منه.',
  'Its name comes from the Greek "pantothen", meaning "from everywhere".':
    'اسمه مأخوذ من الكلمة اليونانية «بانتوثين» ومعناها «من كل مكان».',
  'Because it’s in so many foods, a real shortage is very rare.':
    'لأنه موجود في أطعمة كثيرة جدًا، فنقصه الحقيقي نادر جدًا.',
  'Needed to use protein, make brain messengers and keep immunity strong.':
    'ضروري لاستخدام البروتين وصنع مراسيل الدماغ والحفاظ على مناعة قوية.',
  'Vitamin B6 helps more than 100 enzymes, most of them involved in using protein. It’s needed to make brain messengers such as serotonin and dopamine, to form hemoglobin for your red blood cells, and to keep your immune system working.':
    'يساعد فيتامين ب6 أكثر من 100 إنزيم، معظمها يشارك في استخدام البروتين. وهو ضروري لصنع مراسيل الدماغ مثل السيروتونين والدوبامين، ولتكوين الهيموغلوبين في خلايا الدم الحمراء، وللحفاظ على عمل جهاز المناعة.',
  'Fish, poultry, potatoes, chickpeas and bananas are good sources.':
    'الأسماك والدواجن والبطاطس والحمص والموز مصادر جيدة.',
  'It’s water-soluble and partly lost in cooking water, so steam or roast when you can.':
    'يذوب في الماء ويُفقد جزء منه في ماء الطهي، لذا اطهُ بالبخار أو بالشوي متى استطعت.',
  'Older adults, and people with kidney disease or who drink heavily, are more likely to run low.':
    'كبار السن ومرضى الكلى والمفرطون في شرب الكحول أكثر عرضة لنقصه.',
  'Taking more than 100 mg a day from supplements for a long time can damage nerves. Amounts in food are safe.':
    'تناول أكثر من 100 ملغ يوميًا من المكملات لفترة طويلة قد يضر الأعصاب. أما الكميات الموجودة في الطعام فآمنة.',
  'Needed to make DNA and red blood cells; especially important before and during pregnancy.':
    'ضروري لصنع الحمض النووي وخلايا الدم الحمراء، ومهم خاصة قبل الحمل وأثناءه.',
  'Folate helps make and repair DNA, so it’s vital for cells that divide quickly, such as red blood cells and a growing baby’s cells. Getting enough before and in early pregnancy greatly lowers the risk of neural tube defects such as spina bifida.':
    'تساعد الفولات على صنع الحمض النووي وإصلاحه، لذا هي حيوية للخلايا سريعة الانقسام مثل خلايا الدم الحمراء وخلايا الجنين النامي. والحصول على ما يكفي منها قبل الحمل وفي بدايته يقلل كثيرًا خطر عيوب الأنبوب العصبي مثل السنسنة المشقوقة.',
  'Leafy greens, legumes, asparagus and avocado are rich natural sources.':
    'الخضروات الورقية والبقوليات والهليون والأفوكادو مصادر طبيعية غنية.',
  'Boiling in lots of water washes folate out, so steaming or microwaving keeps more.':
    'السلق في كمية كبيرة من الماء يغسل الفولات، لذا يحافظ الطهي بالبخار أو بالميكروويف عليها أكثر.',
  'Anyone who could become pregnant is advised to take 400 µg of folic acid a day, on top of folate from food.':
    'يُنصح كل من قد تحمل بتناول 400 مكغ من حمض الفوليك يوميًا، إضافة إلى الفولات من الطعام.',
  'Its name comes from the Latin "folium", leaf, because it was first found in spinach leaves.':
    'اسمها مأخوذ من الكلمة اللاتينية «فوليوم» أي ورقة، لأنها اكتُشفت أول مرة في أوراق السبانخ.',
  'Folic acid, the form in supplements and fortified foods, is absorbed better than the folate in food. Amounts here are adjusted for that.':
    'حمض الفوليك، وهو الشكل الموجود في المكملات والأطعمة المدعّمة، يُمتص أفضل من الفولات في الطعام. والكميات هنا معدّلة لذلك.',
  'Keeps nerves and red blood cells healthy and helps make DNA.':
    'يحافظ على صحة الأعصاب وخلايا الدم الحمراء ويساعد على صنع الحمض النووي.',
  'Vitamin B12 keeps nerve cells and their protective coating healthy, and works with folate to make red blood cells and DNA. A shortage causes tiredness and anemia, and tingling or numbness that can become permanent if it isn’t treated.':
    'يحافظ فيتامين ب12 على صحة الخلايا العصبية وغلافها الواقي، ويعمل مع الفولات لصنع خلايا الدم الحمراء والحمض النووي. ونقصه يسبب التعب وفقر الدم، ووخزًا أو خدرًا قد يصبح دائمًا إن لم يُعالَج.',
  'It’s found naturally only in animal foods: meat, fish, eggs and dairy. Vegans need fortified foods or a supplement.':
    'يوجد طبيعيًا في الأطعمة الحيوانية فقط: اللحوم والأسماك والبيض ومنتجات الألبان. ويحتاج النباتيون الصرف إلى أطعمة مدعّمة أو مكمل غذائي.',
  'Absorption drops with age and with some medicines, such as metformin and stomach acid reducers. Adults over 50 are advised to get most of it from fortified foods or supplements.':
    'يقل الامتصاص مع التقدم في العمر ومع بعض الأدوية مثل الميتفورمين ومخفّضات حمض المعدة. ويُنصح البالغون فوق الخمسين بالحصول على معظمه من الأطعمة المدعّمة أو المكملات.',
  'Your liver stores several years’ worth, so a shortage can take years to show.':
    'يخزّن كبدك ما يكفي عدة سنوات، لذا قد يستغرق ظهور النقص سنوات.',
  'Only bacteria can make B12. Animals get it from bacteria in their gut or their food.':
    'البكتيريا وحدها تستطيع صنع فيتامين ب12. وتحصل عليه الحيوانات من البكتيريا في أمعائها أو في طعامها.',
  'Needed for collagen, wound healing and immunity, and boosts iron absorption.':
    'ضروري للكولاجين والتئام الجروح والمناعة، ويعزز امتصاص الحديد.',
  'Vitamin C is needed to make collagen, the protein that holds together skin, blood vessels, bones and gums, so it’s essential for healing wounds. It’s also an antioxidant, supports your immune system, and greatly increases how much iron you absorb from plant foods.':
    'فيتامين ج ضروري لصنع الكولاجين، البروتين الذي يربط الجلد والأوعية الدموية والعظام واللثة، لذا هو أساسي لالتئام الجروح. وهو أيضًا مضاد للأكسدة، ويدعم جهاز المناعة، ويزيد كثيرًا كمية الحديد التي تمتصها من الأطعمة النباتية.',
  'Heat, air and long storage destroy it, so raw or lightly cooked fruit and vegetables keep the most.':
    'الحرارة والهواء والتخزين الطويل تتلفه، لذا تحتفظ الفواكه والخضروات النيئة أو المطبوخة قليلًا بأكبر كمية منه.',
  'Eat it in the same meal as plant sources of iron (beans, lentils, spinach, fortified cereal) to absorb more of their iron.':
    'تناوله في الوجبة نفسها مع مصادر الحديد النباتية (الفول والعدس والسبانخ والحبوب المدعّمة) لتمتص مزيدًا من حديدها.',
  'Bell peppers, kiwi, citrus, strawberries and broccoli are rich everyday sources.':
    'الفلفل الحلو والكيوي والحمضيات والفراولة والبروكلي مصادر يومية غنية.',
  'Humans are one of the few animals that can’t make vitamin C, along with guinea pigs and some primates, bats and birds.':
    'الإنسان من الحيوانات القليلة التي لا تستطيع صنع فيتامين ج، مع خنازير غينيا وبعض الرئيسيات والخفافيش والطيور.',
  'Scurvy, the deficiency disease, killed many sailors until citrus was found to prevent it in the 1700s.':
    'داء الإسقربوط، مرض نقصه، قتل كثيرًا من البحارة حتى اكتُشف في القرن الثامن عشر أن الحمضيات تقي منه.',
  'Smokers need about 35 mg more a day, because smoking uses it up.':
    'يحتاج المدخنون إلى نحو 35 ملغ إضافية يوميًا، لأن التدخين يستنفده.',
  'Helps you absorb calcium and keeps bones and muscles strong.':
    'يساعدك على امتصاص الكالسيوم ويحافظ على قوة العظام والعضلات.',
  'Vitamin D lets your gut absorb calcium and phosphorus, so it’s essential for strong bones and teeth. It also supports your muscles and immune system. Your skin makes it from sunlight, which is why it’s called the sunshine vitamin.':
    'يتيح فيتامين د لأمعائك امتصاص الكالسيوم والفوسفور، لذا هو أساسي لعظام وأسنان قوية. ويدعم أيضًا عضلاتك وجهاز المناعة. ويصنعه جلدك من أشعة الشمس، ولهذا يسمى فيتامين الشمس.',
  'Few foods contain it naturally: mainly fatty fish, egg yolks and mushrooms exposed to UV light.':
    'قليلة هي الأطعمة التي تحتويه طبيعيًا: أساسًا الأسماك الدهنية وصفار البيض والفطر المعرّض للأشعة فوق البنفسجية.',
  'It’s fat-soluble, so take supplements with a meal that has some fat.':
    'يذوب في الدهون، لذا تناول المكملات مع وجبة فيها بعض الدهون.',
  'If you get little sun, have darker skin, or live far from the equator, ask a doctor whether you need a supplement.':
    'إذا كنت تتعرض قليلًا للشمس، أو كانت بشرتك داكنة، أو تعيش بعيدًا عن خط الاستواء، فاسأل طبيبًا إن كنت تحتاج إلى مكمل.',
  'Far from the equator, the winter sun is too low for your skin to make much vitamin D.':
    'بعيدًا عن خط الاستواء، تكون شمس الشتاء منخفضة جدًا فلا يصنع جلدك كثيرًا من فيتامين د.',
  'Mushrooms make vitamin D in UV light, much like your skin does.':
    'يصنع الفطر فيتامين د في الأشعة فوق البنفسجية، تمامًا كما يفعل جلدك.',
  'Too much from supplements can raise calcium to harmful levels. The upper limit for adults is 100 µg (4,000 IU) a day.':
    'الإفراط فيه من المكملات قد يرفع الكالسيوم إلى مستويات ضارة. والحد الأعلى للبالغين 100 مكغ (4,000 وحدة دولية) يوميًا.',
  'An antioxidant that protects your cells from damage.':
    'مضاد للأكسدة يحمي خلاياك من التلف.',
  'Vitamin E is a fat-soluble antioxidant that protects cell membranes from damage by free radicals. It also supports your immune system and helps blood vessels widen.':
    'فيتامين هـ مضاد أكسدة يذوب في الدهون ويحمي أغشية الخلايا من تلف الجذور الحرة. ويدعم أيضًا جهاز المناعة ويساعد الأوعية الدموية على الاتساع.',
  'Nuts, seeds and plant oils are the richest sources. A handful of sunflower seeds or almonds covers a large part of your day.':
    'المكسرات والبذور والزيوت النباتية أغنى المصادر. حفنة من بذور دوار الشمس أو اللوز تغطي جزءًا كبيرًا من حاجتك اليومية.',
  'Eat it with meals that contain some fat so you absorb it.':
    'تناوله مع وجبات فيها بعض الدهون حتى تمتصه.',
  'Store oils, nuts and seeds away from heat and light, which break vitamin E down.':
    'احفظ الزيوت والمكسرات والبذور بعيدًا عن الحرارة والضوء، فهما يحللان فيتامين هـ.',
  'A real shortage is rare and usually comes from conditions that block fat absorption.':
    'النقص الحقيقي نادر، ويأتي عادة من حالات تمنع امتصاص الدهون.',
  'High-dose supplements can raise the risk of bleeding, especially with blood thinners.':
    'المكملات عالية الجرعة قد تزيد خطر النزيف، خاصة مع مميعات الدم.',
  'Needed for blood clotting and healthy bones.':
    'ضروري لتخثر الدم وصحة العظام.',
  'Vitamin K switches on the proteins that make your blood clot when you’re cut, and others that help bind calcium into your bones.':
    'ينشّط فيتامين ك البروتينات التي تجعل دمك يتخثر عند الجرح، وأخرى تساعد على تثبيت الكالسيوم في عظامك.',
  'Leafy greens are the top source. Eat them with some fat to absorb it.':
    'الخضروات الورقية أفضل مصدر. تناولها مع بعض الدهون لامتصاصه.',
  'If you take a blood thinner such as warfarin, keep your vitamin K intake steady from day to day and talk to your doctor before changing your diet.':
    'إذا كنت تتناول مميعًا للدم مثل الوارفارين، فحافظ على كمية ثابتة من فيتامين ك يومًا بعد يوم، وتحدّث مع طبيبك قبل تغيير نظامك الغذائي.',
  'Newborns get a vitamin K shot at birth, because they’re born with very little.':
    'يُعطى المولود حقنة فيتامين ك عند الولادة، لأنه يولد بكمية قليلة جدًا منه.',
  'The "K" comes from "Koagulation", German for clotting.':
    'حرف «K» مأخوذ من كلمة «Koagulation» الألمانية ومعناها التخثر.',
  'Bacteria in fermented foods such as natto and cheese make another form, vitamin K2.':
    'البكتيريا في الأطعمة المخمّرة مثل الناتو والجبن تصنع شكلًا آخر هو فيتامين ك2.',
  'Supports the brain, liver and muscles.':
    'يدعم الدماغ والكبد والعضلات.',
  'Choline is used to build cell membranes and to make acetylcholine, a messenger for memory, mood and muscle control. It also helps your liver move fat out, which keeps fat from building up there.':
    'يُستخدم الكولين لبناء أغشية الخلايا ولصنع الأسيتيل كولين، وهو مرسال للذاكرة والمزاج والتحكم بالعضلات. ويساعد أيضًا كبدك على إخراج الدهون، فيمنع تراكمها فيه.',
  'Eggs, liver, fish, chicken and soybeans are top sources. One egg gives about a quarter of the Daily Value.':
    'البيض والكبد والأسماك والدجاج وفول الصويا من أفضل المصادر. بيضة واحدة تعطي نحو ربع القيمة اليومية.',
  'Needs rise during pregnancy and breastfeeding, and many prenatal vitamins contain little or none.':
    'تزداد الحاجة إليه أثناء الحمل والرضاعة، وكثير من فيتامينات الحمل تحتوي قليلًا منه أو لا تحتويه.',
  'Your body makes some choline, but not enough, so you need it from food too.':
    'يصنع جسمك بعض الكولين، لكن ليس بما يكفي، لذا تحتاجه من الطعام أيضًا.',
  'It was only recognized as an essential nutrient in 1998.':
    'لم يُعترف به عنصرًا غذائيًا أساسيًا إلا في عام 1998.',
  'Builds bones and teeth and helps muscles, nerves and the heart work.':
    'يبني العظام والأسنان ويساعد العضلات والأعصاب والقلب على العمل.',
  'About 99% of your body’s calcium is in your bones and teeth. The rest helps muscles contract, nerves send signals, blood clot and your heart beat. If you don’t eat enough, your body takes calcium from your bones.':
    'نحو 99% من كالسيوم جسمك في عظامك وأسنانك. والباقي يساعد العضلات على الانقباض، والأعصاب على إرسال الإشارات، والدم على التخثر، وقلبك على النبض. وإذا لم تأكل ما يكفي، يأخذ جسمك الكالسيوم من عظامك.',
  'Vitamin D helps you absorb it.':
    'فيتامين د يساعدك على امتصاصه.',
  'You absorb calcium best in amounts of 500 mg or less at a time, so spread it over the day.':
    'تمتص الكالسيوم على أفضل وجه بكميات 500 ملغ أو أقل في المرة، لذا وزّعه على مدار اليوم.',
  'Spinach contains calcium, but oxalates block most of it. Kale, bok choy, broccoli and dairy are absorbed much better.':
    'يحتوي السبانخ على الكالسيوم، لكن الأوكسالات تمنع امتصاص معظمه. أما الكرنب الأجعد والبوك تشوي والبروكلي ومنتجات الألبان فتُمتص أفضل بكثير.',
  'Calcium blocks some iron absorption, so take calcium supplements away from iron-rich meals.':
    'يمنع الكالسيوم امتصاص بعض الحديد، لذا تناول مكملات الكالسيوم بعيدًا عن الوجبات الغنية بالحديد.',
  'Bone mass peaks around age 30. Calcium and exercise when you’re young help protect against osteoporosis later.':
    'تبلغ كتلة العظام ذروتها نحو سن الثلاثين. الكالسيوم والتمارين في الصغر يساعدان على الوقاية من هشاشة العظام لاحقًا.',
  'Calcium-set tofu and canned sardines with their bones are rich non-dairy sources.':
    'التوفو المُخثّر بالكالسيوم والسردين المعلّب بعظامه مصادر غنية غير لبنية.',
  'Builds bones and teeth and helps store and use energy.':
    'يبني العظام والأسنان ويساعد على تخزين الطاقة واستخدامها.',
  'Phosphorus pairs with calcium to form bone mineral. It’s also part of ATP, the molecule your cells use to store and spend energy, and of DNA and every cell membrane.':
    'يقترن الفوسفور بالكالسيوم ليكوّنا معدن العظام. وهو أيضًا جزء من ATP، الجزيء الذي تستخدمه خلاياك لتخزين الطاقة وصرفها، ومن الحمض النووي وكل غشاء خلوي.',
  'Most diets get plenty from protein-rich foods such as meat, fish, dairy, nuts and legumes.':
    'تحصل معظم الأنظمة الغذائية على ما يكفي منه من الأطعمة الغنية بالبروتين مثل اللحوم والأسماك والألبان والمكسرات والبقوليات.',
  'In seeds, grains and beans much of it is locked in phytate, which you absorb less of. Soaking, sprouting and leavening release more.':
    'في البذور والحبوب والفول يكون كثير منه محبوسًا في الفيتات التي تمتص منها أقل. والنقع والإنبات والتخمير تُطلق المزيد منه.',
  'Phosphate additives in processed foods and colas are absorbed almost completely.':
    'إضافات الفوسفات في الأطعمة المصنّعة ومشروبات الكولا تُمتص كلها تقريبًا.',
  'People with kidney disease may need to limit phosphorus. Follow your doctor’s advice.':
    'قد يحتاج مرضى الكلى إلى الحد من الفوسفور. اتبع نصيحة طبيبك.',
  'Involved in muscles, nerves, blood sugar, blood pressure and energy.':
    'يشارك في عمل العضلات والأعصاب وسكر الدم وضغط الدم والطاقة.',
  'Magnesium helps more than 300 enzymes, including ones that make energy, build protein, and control blood sugar and blood pressure. It keeps your heart rhythm steady and helps muscles relax after they contract.':
    'يساعد المغنيسيوم أكثر من 300 إنزيم، منها ما يصنع الطاقة ويبني البروتين وينظم سكر الدم وضغط الدم. ويحافظ على انتظام نبض قلبك ويساعد العضلات على الارتخاء بعد انقباضها.',
  'Nuts, seeds, legumes, whole grains and leafy greens are top sources. Pumpkin and hemp seeds are among the richest.':
    'المكسرات والبذور والبقوليات والحبوب الكاملة والخضروات الورقية من أفضل المصادر. وبذور اليقطين والقنب من أغناها.',
  'Refining grains removes most of their magnesium, so choose whole grains.':
    'تكرير الحبوب يزيل معظم المغنيسيوم منها، لذا اختر الحبوب الكاملة.',
  'Many people get less than recommended from food.':
    'كثير من الناس يحصلون من الطعام على أقل من الموصى به.',
  'High-dose supplements can cause diarrhea. The upper limit from supplements is 350 mg a day; food doesn’t count toward it.':
    'المكملات عالية الجرعة قد تسبب الإسهال. والحد الأعلى من المكملات 350 ملغ يوميًا، ولا يُحتسب الطعام ضمنه.',
  'Balances fluids and supports healthy blood pressure and heart rhythm.':
    'يوازن السوائل ويدعم ضغط دم ونبض قلب صحيين.',
  'Potassium works with sodium to balance the fluids in your body and keep nerves and muscles, including your heart, working. Getting more potassium helps lower blood pressure, especially if you eat a lot of salt.':
    'يعمل البوتاسيوم مع الصوديوم لموازنة السوائل في جسمك والحفاظ على عمل الأعصاب والعضلات، ومنها قلبك. والحصول على مزيد من البوتاسيوم يساعد على خفض ضغط الدم، خاصة إن كنت تأكل الكثير من الملح.',
  'Potatoes, beans, lentils, leafy greens, bananas and dried apricots are good sources.':
    'البطاطس والفول والعدس والخضروات الورقية والموز والمشمش المجفف مصادر جيدة.',
  'Boiling vegetables leaches potassium into the water; steaming, baking or using the cooking water keeps it.':
    'سلق الخضروات يُخرج البوتاسيوم إلى الماء، أما الطهي بالبخار أو الخَبز أو استخدام ماء الطهي فيحافظ عليه.',
  'People with kidney disease, or on some blood pressure medicines, may need to limit potassium. Follow your doctor’s advice.':
    'قد يحتاج مرضى الكلى أو من يتناولون بعض أدوية ضغط الدم إلى الحد من البوتاسيوم. اتبع نصيحة طبيبك.',
  'A baked potato with its skin has about twice the potassium of a banana.':
    'حبة بطاطس مخبوزة بقشرها فيها نحو ضعف بوتاسيوم الموزة.',
  'Most adults get far less than the 4,700 mg Daily Value.':
    'يحصل معظم البالغين على أقل بكثير من القيمة اليومية البالغة 4,700 ملغ.',
  'Balances fluids and helps nerves and muscles work. Most people eat far more than they need.':
    'يوازن السوائل ويساعد الأعصاب والعضلات على العمل. ومعظم الناس يأكلون أكثر بكثير مما يحتاجون.',
  'Sodium helps control the balance of fluids in your body and lets nerves and muscles work. Your body needs only a little, but most people eat far more, which raises blood pressure and with it the risk of heart disease and stroke.':
    'يساعد الصوديوم على التحكم في توازن السوائل في جسمك ويتيح للأعصاب والعضلات العمل. لا يحتاج جسمك إلا القليل منه، لكن معظم الناس يأكلون أكثر بكثير، ما يرفع ضغط الدم ومعه خطر أمراض القلب والسكتة الدماغية.',
  'One teaspoon of salt has about 2,300 mg of sodium, the whole daily limit.':
    'ملعقة صغيرة من الملح فيها نحو 2,300 ملغ من الصوديوم، أي الحد اليومي كله.',
  'Season with herbs, spices, garlic, lemon or vinegar instead of salt. Your taste buds get used to less salt within a few weeks.':
    'تبّل بالأعشاب والبهارات والثوم والليمون أو الخل بدل الملح. تعتاد براعم التذوق على ملح أقل خلال بضعة أسابيع.',
  'Rinsing canned beans and vegetables washes away some of their sodium.':
    'شطف الفول والخضروات المعلّبة يزيل بعض الصوديوم منها.',
  'More than 70% of the sodium Americans eat comes from packaged and restaurant food, not the salt shaker: bread, cured meats, cheese, soups, sauces and snacks.':
    'أكثر من 70% من الصوديوم الذي يأكله الأمريكيون يأتي من الأطعمة المعبأة وأطعمة المطاعم، لا من المملحة: الخبز واللحوم المصنّعة والجبن والشوربات والصلصات والوجبات الخفيفة.',
  'Sea salt and kosher salt have about the same sodium as table salt, gram for gram.':
    'ملح البحر وملح الكوشر فيهما تقريبًا صوديوم ملح المائدة نفسه، غرامًا بغرام.',
  'Carries oxygen in your blood and muscles.':
    'ينقل الأكسجين في دمك وعضلاتك.',
  'Iron is the core of hemoglobin, which carries oxygen in your blood, and of myoglobin, which holds it in your muscles. Too little causes anemia, with tiredness, weakness, feeling cold and trouble concentrating. It’s the most common nutrient deficiency in the world.':
    'الحديد هو قلب الهيموغلوبين الذي ينقل الأكسجين في دمك، والميوغلوبين الذي يحفظه في عضلاتك. ونقصه يسبب فقر الدم، مع التعب والضعف والشعور بالبرد وصعوبة التركيز. وهو أكثر نقص غذائي شيوعًا في العالم.',
  'Iron from meat, fish and poultry (heme iron) is absorbed much better than iron from plants.':
    'الحديد من اللحوم والأسماك والدواجن (الحديد الهيمي) يُمتص أفضل بكثير من حديد النباتات.',
  'Eat vitamin C (citrus, bell peppers, tomatoes, strawberries) or a little meat or fish in the same meal to absorb much more of the iron in plant foods.':
    'تناول فيتامين ج (الحمضيات والفلفل الحلو والطماطم والفراولة) أو قليلًا من اللحم أو السمك في الوجبة نفسها لتمتص كمية أكبر بكثير من حديد الأطعمة النباتية.',
  'Acidic foods help too: lemon juice or tomato sauce with beans and greens. Cooking acidic food in a cast-iron pan even adds iron to it.':
    'الأطعمة الحمضية تساعد أيضًا: عصير الليمون أو صلصة الطماطم مع الفول والخضروات الورقية. بل إن طهي الطعام الحمضي في قدر من الحديد الزهر يضيف إليه حديدًا.',
  'Tea, coffee and calcium block iron absorption, so have them between meals rather than with them.':
    'الشاي والقهوة والكالسيوم تمنع امتصاص الحديد، لذا تناولها بين الوجبات لا معها.',
  'Soaking, sprouting and fermenting beans and grains lowers the phytates that block iron.':
    'نقع الفول والحبوب وإنباتها وتخميرها يقلل الفيتات التي تمنع امتصاص الحديد.',
  'Women who have periods need more than twice as much as men: 18 mg a day versus 8 mg.':
    'تحتاج النساء في سن الحيض إلى أكثر من ضعف ما يحتاجه الرجال: 18 ملغ يوميًا مقابل 8 ملغ.',
  'Too much iron is harmful. Don’t take iron supplements unless a blood test shows you need them.':
    'الحديد الزائد ضار. لا تتناول مكملات الحديد إلا إذا أظهر تحليل الدم أنك تحتاجها.',
  'Iron supplements are a common cause of poisoning in young children. Keep them out of reach.':
    'مكملات الحديد سبب شائع للتسمم لدى الأطفال الصغار. احفظها بعيدًا عن متناولهم.',
  'Supports immunity, wound healing, growth, taste and smell.':
    'يدعم المناعة والتئام الجروح والنمو والتذوق والشم.',
  'Zinc is needed by hundreds of enzymes. It helps your immune system fight infections, heals wounds, supports growth during childhood and pregnancy, and is needed for normal taste and smell.':
    'تحتاج مئات الإنزيمات إلى الزنك. يساعد جهاز المناعة على مقاومة العدوى، ويُلئم الجروح، ويدعم النمو في الطفولة والحمل، وهو ضروري للتذوق والشم الطبيعيين.',
  'Oysters are by far the richest source; red meat, crab, beans, seeds and nuts also help.':
    'المحار أغنى مصدر بفارق كبير، وتساعد أيضًا اللحوم الحمراء والسلطعون والفول والبذور والمكسرات.',
  'Zinc from animal foods is absorbed better. Soaking, sprouting or fermenting beans and grains (as in sourdough bread) helps with plant sources.':
    'الزنك من الأطعمة الحيوانية يُمتص أفضل. ونقع الفول والحبوب أو إنباتها أو تخميرها (كما في خبز العجين المخمّر) يساعد مع المصادر النباتية.',
  'Your body has no special zinc store, so you need some every day.':
    'ليس لدى جسمك مخزن خاص للزنك، لذا تحتاج إلى بعضه كل يوم.',
  'Getting more than 40 mg a day for a long time, usually from supplements, can cause copper deficiency.':
    'الحصول على أكثر من 40 ملغ يوميًا لفترة طويلة، عادة من المكملات، قد يسبب نقص النحاس.',
  'Helps make red blood cells and supports nerves, immunity and energy.':
    'يساعد على صنع خلايا الدم الحمراء ويدعم الأعصاب والمناعة والطاقة.',
  'Copper helps your body use iron to make red blood cells. It’s also needed to produce energy, build connective tissue and blood vessels, and keep your nervous and immune systems working.':
    'يساعد النحاس جسمك على استخدام الحديد لصنع خلايا الدم الحمراء. وهو ضروري أيضًا لإنتاج الطاقة وبناء النسيج الضام والأوعية الدموية والحفاظ على عمل الجهازين العصبي والمناعي.',
  'Shellfish, nuts, seeds, organ meats, whole grains and dark chocolate are rich sources.':
    'المحاريات والمكسرات والبذور ولحوم الأحشاء والحبوب الكاملة والشوكولاتة الداكنة مصادر غنية.',
  'High-dose zinc supplements block copper absorption.':
    'مكملات الزنك عالية الجرعة تمنع امتصاص النحاس.',
  'Liver is so rich in copper that one serving covers several days’ needs.':
    'الكبد غني جدًا بالنحاس لدرجة أن حصة واحدة تغطي حاجة عدة أيام.',
  'Helps with bone formation, metabolism and antioxidant defenses.':
    'يساعد على تكوين العظام والأيض والدفاعات المضادة للأكسدة.',
  'Manganese is part of enzymes that build bone and cartilage, process carbohydrates, amino acids and cholesterol, and protect your cells from damage.':
    'المنغنيز جزء من إنزيمات تبني العظام والغضاريف، وتعالج الكربوهيدرات والأحماض الأمينية والكوليسترول، وتحمي خلاياك من التلف.',
  'Whole grains, nuts, legumes, tea and mussels are rich sources.':
    'الحبوب الكاملة والمكسرات والبقوليات والشاي وبلح البحر مصادر غنية.',
  'A shortage from food is very rare.':
    'نقصه من الطعام نادر جدًا.',
  'For many people, tea is one of the main sources.':
    'لدى كثير من الناس، الشاي أحد المصادر الرئيسية.',
  'Supports antioxidant enzymes, the thyroid and immunity.':
    'يدعم الإنزيمات المضادة للأكسدة والغدة الدرقية والمناعة.',
  'Selenium is part of enzymes that protect cells from damage and that make and activate thyroid hormones. It also supports your immune system.':
    'السيلينيوم جزء من إنزيمات تحمي الخلايا من التلف وتصنع هرمونات الغدة الدرقية وتنشّطها. ويدعم أيضًا جهاز المناعة.',
  'Brazil nuts are so rich that one or two a day is plenty. Don’t overdo them.':
    'الجوز البرازيلي غني جدًا لدرجة أن حبة أو حبتين يوميًا تكفي. لا تُكثر منه.',
  'Seafood, meat, eggs and whole grains are reliable everyday sources.':
    'المأكولات البحرية واللحوم والبيض والحبوب الكاملة مصادر يومية موثوقة.',
  'How much selenium plant foods contain depends on the soil they grew in, which varies a lot between regions.':
    'كمية السيلينيوم في الأطعمة النباتية تعتمد على التربة التي نمت فيها، وهي تختلف كثيرًا بين المناطق.',
  'Getting more than the 400 µg upper limit for a long time can make hair and nails brittle and give your breath a garlic smell.':
    'الحصول على أكثر من الحد الأعلى البالغ 400 مكغ لفترة طويلة قد يجعل الشعر والأظافر هشّة ويعطي النَّفَس رائحة الثوم.',
  'Mostly from animal fats and tropical oils. Too much raises LDL (“bad”) cholesterol.':
    'تأتي غالبًا من الدهون الحيوانية والزيوت الاستوائية. والإفراط فيها يرفع الكوليسترول الضار LDL.',
  'Saturated fats are solid at room temperature. They come mostly from fatty meat, butter, cheese, and coconut and palm oil. Eating a lot of them raises LDL cholesterol, which builds up in artery walls.':
    'الدهون المشبعة صلبة في درجة حرارة الغرفة. تأتي غالبًا من اللحوم الدسمة والزبدة والجبن وزيت جوز الهند وزيت النخيل. والإكثار منها يرفع الكوليسترول الضار LDL الذي يتراكم في جدران الشرايين.',
  'Keep it under about 10% of your calories: 20 g on a 2,000-calorie diet.':
    'اجعلها أقل من نحو 10% من سعراتك: 20 غ في نظام غذائي من 2,000 سعرة.',
  'Replacing it with unsaturated fats (olive oil, nuts, fish) helps your heart more than replacing it with refined carbs.':
    'استبدالها بالدهون غير المشبعة (زيت الزيتون والمكسرات والسمك) يفيد قلبك أكثر من استبدالها بالكربوهيدرات المكرّرة.',
  'Choose lean cuts, trim visible fat, and cook with oil instead of butter.':
    'اختر القطع قليلة الدهن، وأزل الدهون الظاهرة، واطبخ بالزيت بدل الزبدة.',
  'Coconut oil is over 80% saturated fat, more than butter.':
    'زيت جوز الهند فيه أكثر من 80% دهون مشبعة، أي أكثر من الزبدة.',
  'For people with high cholesterol, the American Heart Association suggests keeping it to about 6% of calories.':
    'لمن لديهم كوليسترول مرتفع، تقترح جمعية القلب الأمريكية إبقاءها عند نحو 6% من السعرات.',
  'A heart-friendly fat found in olive oil, avocados and most nuts.':
    'دهون صديقة للقلب توجد في زيت الزيتون والأفوكادو ومعظم المكسرات.',
  'Monounsaturated fats are liquid at room temperature. When they replace saturated fat, they help lower LDL cholesterol. They’re the main fat in olive oil, avocados, almonds, hazelnuts and macadamias.':
    'الدهون الأحادية غير المشبعة سائلة في درجة حرارة الغرفة. وحين تحل محل الدهون المشبعة تساعد على خفض الكوليسترول الضار LDL. وهي الدهون الرئيسية في زيت الزيتون والأفوكادو واللوز والبندق والمكاديميا.',
  'Use olive or canola oil instead of butter for cooking and dressings.':
    'استخدم زيت الزيتون أو زيت الكانولا بدل الزبدة في الطهي والتتبيلات.',
  'Olive oil, the base of the Mediterranean diet, is about three-quarters monounsaturated fat.':
    'زيت الزيتون، أساس النظام الغذائي المتوسطي، فيه نحو ثلاثة أرباع دهون أحادية غير مشبعة.',
  'Includes the essential omega-3 and omega-6 fats. Found in seeds, nuts, fish and vegetable oils.':
    'تشمل دهون أوميغا 3 وأوميغا 6 الأساسية. توجد في البذور والمكسرات والأسماك والزيوت النباتية.',
  'Polyunsaturated fats include the omega-3 and omega-6 fats your body can’t make. Eating them instead of saturated fat lowers LDL cholesterol and is linked to fewer heart attacks.':
    'تشمل الدهون المتعددة غير المشبعة دهون أوميغا 3 وأوميغا 6 التي لا يستطيع جسمك صنعها. وتناولها بدل الدهون المشبعة يخفض الكوليسترول الضار LDL ويرتبط بنوبات قلبية أقل.',
  'Keep nut oils, nuts and seeds cool and dark: polyunsaturated fats go rancid faster than other fats.':
    'احفظ زيوت المكسرات والمكسرات والبذور في مكان بارد ومظلم: فالدهون المتعددة غير المشبعة تتزنّخ أسرع من غيرها.',
  'Walnuts are unusual among nuts: most of their fat is polyunsaturated.':
    'عين الجمل (الجوز) استثناء بين المكسرات: معظم دهونه متعددة غير مشبعة.',
  'Raises LDL and lowers HDL cholesterol. Keep it as low as possible.':
    'ترفع الكوليسترول الضار LDL وتخفض النافع HDL. قلّلها قدر الإمكان.',
  'Trans fats raise LDL (“bad”) cholesterol and lower HDL (“good”) cholesterol at the same time, a double hit on your heart. Most used to come from partially hydrogenated oils in margarine, shortening, and fried and baked goods.':
    'الدهون المتحولة ترفع الكوليسترول الضار LDL وتخفض النافع HDL في الوقت نفسه، ضربة مزدوجة لقلبك. كان معظمها يأتي من الزيوت المهدرجة جزئيًا في السمن النباتي والمارغرين والأطعمة المقلية والمخبوزات.',
  'On ingredient lists, "partially hydrogenated oil" means trans fat.':
    'في قوائم المكونات، «زيت مهدرج جزئيًا» يعني دهونًا متحولة.',
  'Artificial trans fats are no longer allowed in US foods, but check imported and older products.':
    'لم تعد الدهون المتحولة الصناعية مسموحًا بها في الأطعمة الأمريكية، لكن افحص المنتجات المستوردة والقديمة.',
  'There is no safe amount of artificial trans fat. The World Health Organization is working to remove it from food worldwide.':
    'لا توجد كمية آمنة من الدهون المتحولة الصناعية. وتعمل منظمة الصحة العالمية على إزالتها من الطعام في العالم كله.',
  'Small natural amounts in beef, lamb and dairy are made by bacteria in the animals’ stomachs.':
    'الكميات الطبيعية الصغيرة في لحم البقر والضأن ومنتجات الألبان تصنعها البكتيريا في معدة الحيوانات.',
  'Your body makes all it needs. In food it comes only from animal products.':
    'يصنع جسمك كل ما يحتاجه منه. وفي الطعام لا يأتي إلا من المنتجات الحيوانية.',
  'Cholesterol is a waxy substance your body uses to build cell membranes, vitamin D and hormones such as estrogen and testosterone. Your liver makes all you need, so you don’t need any from food.':
    'الكوليسترول مادة شمعية يستخدمها جسمك لبناء أغشية الخلايا وفيتامين د وهرمونات مثل الإستروجين والتستوستيرون. يصنع كبدك كل ما تحتاجه، لذا لا تحتاج أي كمية منه من الطعام.',
  'For most people, saturated and trans fat raise blood cholesterol more than cholesterol in food does.':
    'لدى معظم الناس، الدهون المشبعة والمتحولة ترفع كوليسترول الدم أكثر من الكوليسترول الموجود في الطعام.',
  'Eggs are high in cholesterol but low in saturated fat. For most healthy people, an egg a day is fine.':
    'البيض غني بالكوليسترول لكنه قليل الدهون المشبعة. ولمعظم الأصحاء، بيضة يوميًا لا بأس بها.',
  'Most of the cholesterol in your blood is made by your liver, not taken from food.':
    'معظم الكوليسترول في دمك يصنعه كبدك، ولا يأتي من الطعام.',
  'Plant foods contain no cholesterol at all.':
    'الأطعمة النباتية لا تحتوي على أي كوليسترول.',
  'An essential fat from plants, used for energy and to make other omega-3s.':
    'دهون أساسية من النباتات، تُستخدم للطاقة ولصنع أنواع أوميغا 3 الأخرى.',
  'Alpha-linolenic acid is the omega-3 fat found in plants. It’s essential: your body can’t make it. It uses it for energy, for cell membranes, and to make small amounts of the longer omega-3s, EPA and DHA.':
    'حمض ألفا لينولينيك هو دهون أوميغا 3 الموجودة في النباتات. وهو أساسي: لا يستطيع جسمك صنعه. يستخدمه للطاقة ولأغشية الخلايا ولصنع كميات صغيرة من أوميغا 3 الأطول، EPA وDHA.',
  'Grind flaxseeds before eating them: whole seeds often pass through undigested.':
    'اطحن بذور الكتان قبل أكلها: فالبذور الكاملة كثيرًا ما تمر دون هضم.',
  'Stir a spoonful of ground flax or chia into oatmeal, yogurt or smoothies, or snack on walnuts.':
    'أضف ملعقة من الكتان المطحون أو الشيا إلى الشوفان أو الزبادي أو العصائر، أو تناول عين الجمل وجبةً خفيفة.',
  'Adults need about 1.1 g (women) to 1.6 g (men) a day.':
    'يحتاج البالغون إلى نحو 1.1 غ (للنساء) إلى 1.6 غ (للرجال) يوميًا.',
  'Only a small share of ALA is turned into EPA, and even less into DHA, so it doesn’t fully replace fish omega-3s.':
    'لا يتحول إلا جزء صغير من ALA إلى EPA، وأقل منه إلى DHA، لذا لا يعوّض تمامًا عن أوميغا 3 من الأسماك.',
  'Healthy fats for the heart, brain and eyes.':
    'دهون صحية للقلب والدماغ والعينين.',
  'EPA and DHA are the long omega-3 fats found mainly in fish and seafood. DHA is a building block of your brain and retina, and both help keep your heart rhythm steady and your blood fats (triglycerides) low.':
    'EPA وDHA هما دهون أوميغا 3 الطويلة الموجودة أساسًا في الأسماك والمأكولات البحرية. DHA لبنة في بناء دماغك وشبكية عينك، وكلاهما يساعد على انتظام نبض القلب وانخفاض دهون الدم (الدهون الثلاثية).',
  'Eating fatty fish such as salmon, sardines, mackerel or herring twice a week covers most people’s needs.':
    'تناول الأسماك الدهنية مثل السلمون والسردين والماكريل والرنجة مرتين أسبوعيًا يغطي حاجة معظم الناس.',
  'Bake, grill or steam fish rather than deep-frying it.':
    'اخبز السمك أو اشوِه أو اطهُه بالبخار بدل قليه في زيت غزير.',
  'Vegans can get EPA and DHA from algae oil. Fish get theirs from algae in the first place.':
    'يمكن للنباتيين الصرف الحصول على EPA وDHA من زيت الطحالب. فالأسماك نفسها تحصل عليهما من الطحالب أصلًا.',
  'There’s no official Daily Value, but many health groups suggest 250–500 mg of EPA and DHA a day.':
    'لا توجد قيمة يومية رسمية، لكن هيئات صحية كثيرة تقترح 250–500 ملغ من EPA وDHA يوميًا.',
  'Small fish such as sardines and anchovies have far less mercury than big ones such as swordfish and king mackerel.':
    'الأسماك الصغيرة مثل السردين والأنشوفة فيها زئبق أقل بكثير من الكبيرة مثل سمك أبو سيف والماكريل الملكي.',
  'An essential fat for healthy skin and cell membranes.':
    'دهون أساسية لجلد وأغشية خلايا صحية.',
  'Linoleic acid is the main omega-6 fat. Your body needs it for healthy skin and cell membranes and can’t make it. When it replaces saturated fat, it helps lower LDL cholesterol.':
    'حمض اللينوليك هو دهون أوميغا 6 الرئيسية. يحتاجه جسمك لجلد وأغشية خلايا صحية ولا يستطيع صنعه. وحين يحل محل الدهون المشبعة يساعد على خفض الكوليسترول الضار LDL.',
  'Most diets get plenty from vegetable oils, nuts and seeds.':
    'تحصل معظم الأنظمة الغذائية على ما يكفي منه من الزيوت النباتية والمكسرات والبذور.',
  'You don’t need to avoid omega-6. Just make sure you also get enough omega-3.':
    'لا تحتاج إلى تجنّب أوميغا 6. فقط احرص على أن تحصل أيضًا على ما يكفي من أوميغا 3.',
  'Adults need about 12 g (women) to 17 g (men) a day.':
    'يحتاج البالغون إلى نحو 12 غ (للنساء) إلى 17 غ (للرجال) يوميًا.',
  'Sunflower, corn and soybean oils, walnuts and pine nuts are among the richest sources.':
    'زيوت دوار الشمس والذرة وفول الصويا وعين الجمل والصنوبر من أغنى المصادر.',
  'Builds proteins such as hemoglobin, and is used to make histamine.':
    'يبني بروتينات مثل الهيموغلوبين، ويُستخدم لصنع الهيستامين.',
  'Your body uses histidine to build proteins, including hemoglobin in red blood cells, and to make histamine, a messenger involved in immunity, digestion and wakefulness.':
    'يستخدم جسمك الهيستيدين لبناء البروتينات، ومنها الهيموغلوبين في خلايا الدم الحمراء، ولصنع الهيستامين، وهو مرسال يشارك في المناعة والهضم واليقظة.',
  'Meat, fish, eggs, dairy and soy have all the essential amino acids in good proportions. If you eat plants, mixing grains and legumes through the day works too.':
    'اللحوم والأسماك والبيض والألبان والصويا فيها كل الأحماض الأمينية الأساسية بنسب جيدة. وإذا كان طعامك نباتيًا، فالجمع بين الحبوب والبقوليات على مدار اليوم يفي بالغرض أيضًا.',
  'Essential: your body can’t make it, so it has to come from food.':
    'أساسي: لا يستطيع جسمك صنعه، لذا يجب أن يأتي من الطعام.',
  'It was long thought that only children needed it from food. Adults turned out to need it too.':
    'ظُن طويلًا أن الأطفال وحدهم يحتاجونه من الطعام، ثم تبيّن أن البالغين يحتاجونه أيضًا.',
  'A branched-chain amino acid that muscles use for repair and energy.':
    'حمض أميني متفرع السلسلة تستخدمه العضلات للإصلاح والطاقة.',
  'Isoleucine is one of the three branched-chain amino acids (BCAAs). Your muscles can burn it for energy during long exercise, and it helps control blood sugar and make hemoglobin.':
    'الآيزوليوسين أحد الأحماض الأمينية الثلاثة متفرعة السلسلة (BCAA). يمكن لعضلاتك حرقه للطاقة أثناء التمارين الطويلة، ويساعد على ضبط سكر الدم وصنع الهيموغلوبين.',
  'Leucine, isoleucine and valine, the BCAAs, make up about a third of the essential amino acids in muscle.':
    'الليوسين والآيزوليوسين والفالين، أي BCAA، تشكّل نحو ثلث الأحماض الأمينية الأساسية في العضلات.',
  'The amino acid that does most to switch on muscle building after a meal.':
    'الحمض الأميني الأكثر تأثيرًا في تشغيل بناء العضلات بعد الوجبة.',
  'Leucine is a branched-chain amino acid (BCAA). After a meal, it acts as a signal that tells your muscle cells to start building new protein, which is why it matters for gaining and keeping muscle.':
    'الليوسين حمض أميني متفرع السلسلة (BCAA). بعد الوجبة يعمل كإشارة تخبر خلايا عضلاتك ببدء بناء بروتين جديد، ولهذا هو مهم لاكتساب العضلات والحفاظ عليها.',
  'For building muscle, about 2–3 g of leucine per meal is often suggested. Around 25–30 g of protein from meat, fish, dairy or soy usually provides it.':
    'لبناء العضلات يُقترح غالبًا نحو 2–3 غ من الليوسين في الوجبة. ونحو 25–30 غ من البروتين من اللحوم أو الأسماك أو الألبان أو الصويا يوفّرها عادة.',
  'Plant proteins usually have less leucine, so you need a somewhat bigger serving to get the same amount.':
    'البروتينات النباتية فيها عادة ليوسين أقل، لذا تحتاج إلى حصة أكبر قليلًا للحصول على الكمية نفسها.',
  'Needed for collagen and calcium absorption; often the shortest supply in grains.':
    'ضروري للكولاجين وامتصاص الكالسيوم، وكثيرًا ما يكون الأقل في الحبوب.',
  'Lysine goes into every protein your body builds, including collagen in your skin, tendons and bones. It also helps you absorb calcium and is used to make carnitine, which helps turn fat into energy.':
    'يدخل الليسين في كل بروتين يبنيه جسمك، ومنه الكولاجين في جلدك وأوتارك وعظامك. ويساعدك أيضًا على امتصاص الكالسيوم ويُستخدم لصنع الكارنيتين الذي يساعد على تحويل الدهون إلى طاقة.',
  'Legumes, soy, meat, fish and dairy are rich in it.':
    'البقوليات والصويا واللحوم والأسماك والألبان غنية به.',
  'Grains are low in lysine and beans are rich in it, which is one reason rice and beans go so well together.':
    'الحبوب فقيرة بالليسين والفول غني به، وهذا أحد أسباب انسجام الأرز والفول معًا.',
  'A sulfur-containing amino acid that starts every new protein.':
    'حمض أميني يحتوي على الكبريت ويبدأ به كل بروتين جديد.',
  'Methionine is the amino acid that starts every new protein your body makes. It contains sulfur and is used to make cysteine, taurine and glutathione, one of your body’s main antioxidants.':
    'الميثيونين هو الحمض الأميني الذي يبدأ به كل بروتين جديد يصنعه جسمك. يحتوي على الكبريت ويُستخدم لصنع السيستئين والتورين والغلوتاثيون، أحد أهم مضادات الأكسدة في جسمك.',
  'Fish, meat, eggs, Brazil nuts, sesame and grains are good sources.':
    'الأسماك واللحوم والبيض والجوز البرازيلي والسمسم والحبوب مصادر جيدة.',
  'Beans are low in methionine while grains, nuts and seeds have more, so they balance each other out.':
    'الفول فقير بالميثيونين بينما الحبوب والمكسرات والبذور فيها أكثر، فيوازن بعضها بعضًا.',
  'Used to make tyrosine and messengers such as dopamine.':
    'يُستخدم لصنع التيروسين ومراسيل مثل الدوبامين.',
  'Your body turns phenylalanine into tyrosine, which in turn becomes dopamine, adrenaline and thyroid hormones.':
    'يحوّل جسمك الفينيل ألانين إلى تيروسين، الذي يصبح بدوره دوبامين وأدرينالين وهرمونات الغدة الدرقية.',
  'People with phenylketonuria (PKU) can’t break it down and must limit it. Follow your care team’s advice.':
    'المصابون بالبيلة الفينيلكيتونية (PKU) لا يستطيعون تفكيكه ويجب أن يحدّوا منه. اتبع نصيحة فريقك الطبي.',
  'The sweetener aspartame contains phenylalanine, which is why diet drinks carry a warning for people with PKU.':
    'المُحلّي الأسبارتام يحتوي على الفينيل ألانين، ولهذا تحمل المشروبات الدايت تحذيرًا لمرضى PKU.',
  'Part of collagen, elastin and the protective lining of the gut.':
    'جزء من الكولاجين والإيلاستين والبطانة الواقية للأمعاء.',
  'Threonine is part of collagen and elastin, which keep your skin and connective tissue strong and stretchy, and of the mucus that protects the lining of your gut.':
    'الثريونين جزء من الكولاجين والإيلاستين اللذين يحافظان على قوة جلدك ونسيجك الضام ومرونتهما، ومن المخاط الذي يحمي بطانة أمعائك.',
  'Used to make serotonin, melatonin and vitamin B3.':
    'يُستخدم لصنع السيروتونين والميلاتونين وفيتامين ب3.',
  'Your body turns tryptophan into serotonin (for mood and appetite), melatonin (for sleep), and even niacin (vitamin B3).':
    'يحوّل جسمك التريبتوفان إلى سيروتونين (للمزاج والشهية) وميلاتونين (للنوم)، بل وإلى نياسين (فيتامين ب3).',
  'About 60 mg of tryptophan can be turned into 1 mg of niacin.':
    'يمكن تحويل نحو 60 ملغ من التريبتوفان إلى 1 ملغ من النياسين.',
  'Turkey isn’t unusually high in tryptophan. The sleepiness after a big holiday meal comes from the size of the meal.':
    'الديك الرومي ليس غنيًا بالتريبتوفان على نحو استثنائي. فالنعاس بعد وجبة العيد الكبيرة يأتي من حجم الوجبة.',
  'A branched-chain amino acid used for muscle growth and energy.':
    'حمض أميني متفرع السلسلة يُستخدم لنمو العضلات والطاقة.',
  'Valine is one of the three branched-chain amino acids (BCAAs). It helps build and repair muscle and can be burned by your muscles for energy during exercise.':
    'الفالين أحد الأحماض الأمينية الثلاثة متفرعة السلسلة (BCAA). يساعد على بناء العضلات وإصلاحها، ويمكن لعضلاتك حرقه للطاقة أثناء التمرين.',
  'Helps your body make and use glucose for energy.':
    'يساعد جسمك على صنع الغلوكوز واستخدامه للطاقة.',
  'Alanine carries nitrogen from your muscles to your liver, where it is turned into glucose. This helps keep your blood sugar steady between meals and during exercise.':
    'ينقل الألانين النيتروجين من عضلاتك إلى كبدك حيث يتحول إلى غلوكوز. وهذا يساعد على ثبات سكر الدم بين الوجبات وأثناء التمرين.',
  'Your body can make it, so you don’t strictly need it from food.':
    'يستطيع جسمك صنعه، لذا لا تحتاجه من الطعام بالضرورة.',
  'Used to make nitric oxide, which helps blood vessels relax.':
    'يُستخدم لصنع أكسيد النيتريك الذي يساعد الأوعية الدموية على الارتخاء.',
  'Arginine is used to make nitric oxide, which helps your blood vessels relax, and to clear ammonia, a waste product of protein, from your body.':
    'يُستخدم الأرجينين لصنع أكسيد النيتريك الذي يساعد أوعيتك الدموية على الارتخاء، وللتخلص من الأمونيا، وهي فضلات البروتين، من جسمك.',
  'Your body usually makes enough, but needs can rise during growth, illness or injury.':
    'يصنع جسمك عادة ما يكفي منه، لكن الحاجة قد تزيد أثناء النمو أو المرض أو الإصابة.',
  'Used in energy production and to make other amino acids.':
    'يُستخدم في إنتاج الطاقة ولصنع أحماض أمينية أخرى.',
  'Aspartic acid helps make other amino acids and the building blocks of DNA, and takes part in producing energy and clearing ammonia.':
    'يساعد حمض الأسبارتيك على صنع أحماض أمينية أخرى ولبنات الحمض النووي، ويشارك في إنتاج الطاقة والتخلص من الأمونيا.',
  'A sulfur-containing amino acid that strengthens hair, skin and nails.':
    'حمض أميني يحتوي على الكبريت ويقوّي الشعر والجلد والأظافر.',
  'Cystine is made of two linked cysteines, which your body makes from methionine. Its sulfur bonds strengthen keratin in your hair, skin and nails, and it’s needed to make the antioxidant glutathione.':
    'السيستين مكوّن من جزيئي سيستئين مرتبطين، يصنعهما جسمك من الميثيونين. وروابط الكبريت فيه تقوّي الكيراتين في شعرك وجلدك وأظافرك، وهو ضروري لصنع مضاد الأكسدة الغلوتاثيون.',
  'The most common amino acid in food. USDA’s figure includes glutamine.':
    'أكثر الأحماض الأمينية شيوعًا في الطعام. ورقم وزارة الزراعة الأمريكية يشمل الغلوتامين.',
  'Glutamic acid is the most common amino acid in food. It fuels the cells lining your gut and is a key messenger in your brain. On its own, it gives food its savory (umami) taste.':
    'حمض الغلوتاميك أكثر الأحماض الأمينية شيوعًا في الطعام. يغذّي الخلايا المبطّنة لأمعائك وهو مرسال رئيسي في دماغك. وبمفرده يعطي الطعام طعمه المالح اللذيذ (الأومامي).',
  'MSG is the sodium salt of glutamic acid, the same compound that makes tomatoes, cheese and mushrooms taste savory.':
    'الغلوتامات أحادية الصوديوم (MSG) هي ملح الصوديوم لحمض الغلوتاميك، المركّب نفسه الذي يعطي الطماطم والجبن والفطر طعم الأومامي.',
  'A main building block of collagen.':
    'لبنة رئيسية في بناء الكولاجين.',
  'Glycine is a main building block of collagen and part of the antioxidant glutathione. It also acts as a calming messenger in your brain and spinal cord.':
    'الغلايسين لبنة رئيسية في الكولاجين وجزء من مضاد الأكسدة الغلوتاثيون. ويعمل أيضًا مرسالًا مهدّئًا في دماغك وحبلك الشوكي.',
  'About a third of the amino acids in collagen are glycine.':
    'نحو ثلث الأحماض الأمينية في الكولاجين غلايسين.',
  'Another main building block of collagen.':
    'لبنة رئيسية أخرى في بناء الكولاجين.',
  'Proline is one of the main building blocks of collagen. Your body needs vitamin C to turn it into hydroxyproline, which keeps collagen stable and strong.':
    'البرولين من اللبنات الرئيسية للكولاجين. يحتاج جسمك فيتامين ج لتحويله إلى هيدروكسي برولين الذي يحافظ على ثبات الكولاجين وقوته.',
  'Used to build cell membranes and other amino acids.':
    'يُستخدم لبناء أغشية الخلايا وأحماض أمينية أخرى.',
  'Serine is used to build cell membranes, other amino acids such as glycine and cysteine, and the building blocks of DNA.':
    'يُستخدم السيرين لبناء أغشية الخلايا وأحماض أمينية أخرى مثل الغلايسين والسيستئين ولبنات الحمض النووي.',
  'Made from phenylalanine. Used to make thyroid hormones and dopamine.':
    'يُصنع من الفينيل ألانين. ويُستخدم لصنع هرمونات الغدة الدرقية والدوبامين.',
  'Your body makes tyrosine from phenylalanine and uses it to make dopamine, adrenaline, thyroid hormones and melanin, the pigment in your skin and hair.':
    'يصنع جسمك التيروسين من الفينيل ألانين ويستخدمه لصنع الدوبامين والأدرينالين وهرمونات الغدة الدرقية والميلانين، الصبغة الموجودة في جلدك وشعرك.',

  // --- Nutrients: what to avoid in the same meal
  'Meals with no fat at all': 'الوجبات الخالية تمامًا من الدهون',
  'Vitamin A and beta-carotene dissolve in fat. A little oil, nuts or avocado in the meal helps you absorb much more of them.':
    'يذوب فيتامين أ والبيتا كاروتين في الدهون. قليل من الزيت أو المكسرات أو الأفوكادو في الوجبة يساعدك على امتصاص كمية أكبر بكثير منهما.',
  'Tea and coffee': 'الشاي والقهوة',
  'Compounds in them change thiamin into a form your body can’t use.':
    'تحتوي على مركّبات تحوّل الثيامين إلى شكل لا يستطيع جسمك الاستفادة منه.',
  'Raw fish and shellfish': 'السمك والمحار النيء',
  'They contain thiaminase, an enzyme that breaks thiamin down. Cooking destroys the enzyme.':
    'تحتوي على الثياميناز، وهو إنزيم يكسّر الثيامين. والطهي يقضي على هذا الإنزيم.',
  Alcohol: 'الكحول',
  'It blocks thiamin from being absorbed and stored.': 'يمنع امتصاص الثيامين وتخزينه.',
  'It lowers how much folate you absorb and makes your body lose more of it.':
    'يقلّل ما تمتصّه من الفولات ويجعل جسمك يفقد المزيد منه.',
  'Vitamin D is absorbed along with fat, so foods and supplements work best in a meal that has some.':
    'يُمتص فيتامين د مع الدهون، لذا تعمل الأطعمة والمكمّلات بشكل أفضل في وجبة فيها بعض الدهون.',
  'Vitamin E dissolves in fat, and without any in the meal very little of it is absorbed.':
    'يذوب فيتامين هـ في الدهون، ومن دونها في الوجبة لا يُمتص منه إلا القليل جدًا.',
  'The vitamin K in leafy greens is absorbed far better with a little oil or other fat.':
    'يُمتص فيتامين ك الموجود في الخضار الورقية بشكل أفضل بكثير مع قليل من الزيت أو دهون أخرى.',
  'High-dose vitamin E supplements': 'مكمّلات فيتامين هـ بجرعات عالية',
  'Large doses work against vitamin K and can raise the risk of bleeding.':
    'الجرعات الكبيرة تعاكس عمل فيتامين ك وقد تزيد خطر النزيف.',
  'Wheat bran': 'نخالة القمح',
  'Pure wheat bran is the only food known to lower the calcium you absorb from other foods eaten with it. Bran in bread matters much less.':
    'نخالة القمح الصافية هي الطعام الوحيد المعروف بأنه يقلّل الكالسيوم الذي تمتصّه من الأطعمة الأخرى المتناولة معها. أما النخالة في الخبز فتأثيرها أقل بكثير.',
  'Spinach, rhubarb and beet greens': 'السبانخ والراوند وأوراق الشمندر',
  'Their oxalates lock up calcium, mostly their own, so don’t count on them for calcium.':
    'تحبس الأوكسالات فيها الكالسيوم، ومعظمه كالسيومها هي، فلا تعتمد عليها كمصدر للكالسيوم.',
  'Lots of coffee': 'الكثير من القهوة',
  'Caffeine slightly lowers how much calcium you absorb. A cup or two a day makes little difference.':
    'يقلّل الكافيين قليلًا ما تمتصّه من الكالسيوم. كوب أو كوبان في اليوم لا يُحدثان فرقًا يُذكر.',
  'High-dose zinc supplements': 'مكمّلات الزنك بجرعات عالية',
  'Very large doses of zinc, well above 100 mg a day, get in the way of magnesium absorption.':
    'الجرعات الكبيرة جدًا من الزنك، أكثر بكثير من 100 ملغ في اليوم، تعيق امتصاص المغنيسيوم.',
  'Their polyphenols can cut the iron you absorb from a meal by half or more. Have them at least an hour before or after.':
    'قد تقلّل البوليفينولات فيهما الحديد الذي تمتصّه من الوجبة إلى النصف أو أكثر. تناولهما قبل الوجبة أو بعدها بساعة على الأقل.',
  'Milk, cheese and calcium supplements': 'الحليب والجبن ومكمّلات الكالسيوم',
  'Calcium blocks both plant and animal iron when eaten at the same time.':
    'يمنع الكالسيوم امتصاص الحديد النباتي والحيواني معًا عند تناولهما في الوقت نفسه.',
  'Bran and unsoaked beans or grains': 'النخالة والبقول أو الحبوب غير المنقوعة',
  'Their phytates bind iron. Soaking, sprouting and fermenting free more of it.':
    'ترتبط الفيتات فيها بالحديد. والنقع والإنبات والتخمير تحرّر المزيد منه.',
  'Their phytates bind zinc. Soaking, sprouting and sourdough fermenting free more of it.':
    'ترتبط الفيتات فيها بالزنك. والنقع والإنبات والتخمير بالعجين المخمّر تحرّر المزيد منه.',
  'Iron supplements': 'مكمّلات الحديد',
  'Large doses of iron taken at the same time compete with zinc to be absorbed.':
    'الجرعات الكبيرة من الحديد المتناولة في الوقت نفسه تنافس الزنك على الامتصاص.',
  'Zinc makes your gut hold on to copper, so less of it reaches your blood.':
    'يجعل الزنك أمعاءك تحتجز النحاس، فيصل قدر أقل منه إلى دمك.',
  'Iron and manganese use the same way into your body, so a lot of iron means less manganese.':
    'يستخدم الحديد والمنغنيز الطريق نفسه لدخول جسمك، لذا فإن كثرة الحديد تعني منغنيزًا أقل.',

  // --- Muscles: training areas, muscle groups and muscles
  'Several layers of muscle: the trapezius from the neck to the middle of the back, the rhomboids between the shoulder blades, the broad lats down the sides, and the erector spinae along the spine. Rows and pull-ups train most of it; deadlifts and back extensions add the lower back.':
    'عدة طبقات من العضلات: شبه المنحرفة (trapezius) من الرقبة إلى منتصف الظهر، والمعينيتان (rhomboids) بين لوحي الكتف، والظهرية العريضة (lats) على الجانبين، والناصبة للفقار (erector spinae) على امتداد العمود الفقري. تمارين السحب الأفقي والعقلة تدرّب معظمه، والرفعة الميتة وتمديد الظهر تضيفان أسفل الظهر.',
  'The biceps and brachialis on the front bend the elbow, the triceps on the back straighten it, and the forearm muscles move the wrist and fingers. The triceps are the bigger share of the upper arm, so pushing moves matter as much as curls.':
    'العضلة ذات الرأسين (biceps) والعضدية (brachialis) في الأمام تثنيان المرفق، وثلاثية الرؤوس (triceps) في الخلف تمدّه، وعضلات الساعد تحرّك الرسغ والأصابع. ثلاثية الرؤوس هي الجزء الأكبر من العضد، لذا تمارين الدفع مهمة بقدر تمارين الثني.',
  'The gluteus maximus extends the hip, driving you up from squats and forward in sprints and jumps, while the gluteus medius and tensor fasciae latae on the side hold the pelvis level on every step. Strong glutes also help protect the knees and lower back.':
    'الألوية الكبرى (gluteus maximus) تمدّ الورك، فتدفعك صعودًا من القرفصاء وإلى الأمام في العدو والقفز، بينما تحافظ الألوية الوسطى (gluteus medius) وموتّرة اللفافة العريضة (tensor fasciae latae) على الجانب على استواء الحوض في كل خطوة. والأرداف القوية تساعد أيضًا على حماية الركبتين وأسفل الظهر.',
  'The quadriceps on the front straighten the knee, the hamstrings on the back bend it and extend the hip, the adductors pull the legs together, and the calves point the foot. Squats, lunges and deadlifts train most of them at once.':
    'رباعية الرؤوس (quadriceps) في الأمام تمدّ الركبة، وعضلات الفخذ الخلفية (hamstrings) تثنيها وتمدّ الورك، والمقرّبة (adductors) تضم الساقين، وعضلات السمانة (calves) تمدّ القدم. القرفصاء والطعنات والرفعة الميتة تدرّب معظمها معًا.',
  'The pectoralis major fans across the front of the chest, from the collarbone and breastbone to the upper arm, with the serratus anterior along the ribs below the armpit. Together they push your arms forward and across your body, as in a push-up, a bench press or a hug.':
    'الصدرية الكبرى (pectoralis major) تنتشر كالمروحة على مقدمة الصدر، من الترقوة وعظمة القص إلى العضد، ومعها المنشارية الأمامية (serratus anterior) على الأضلاع تحت الإبط. معًا تدفعان ذراعيك إلى الأمام وعبر جسمك، كما في تمرين الضغط والضغط على البنش والعناق.',
  'The deltoid caps the shoulder in three parts, front, side and back, and lifts the arm in every direction. Under it, the rotator cuff holds the ball of the upper arm in its shallow socket, so strong, balanced shoulders are less prone to injury.':
    'الدالية (deltoid) تغطي الكتف بثلاثة أجزاء: أمامي وجانبي وخلفي، وترفع الذراع في كل اتجاه. وتحتها تثبّت الكفة المدوّرة (rotator cuff) رأس عظم العضد في تجويفه الضحل، لذا الأكتاف القوية المتوازنة أقل عرضة للإصابة.',
  'The front of the upper arm: the two-headed biceps over the brachialis, with the small coracobrachialis near the armpit. They bend the elbow, and the biceps also turns the palm up, which is why curls with the palms up work it most.':
    'مقدمة العضد: العضلة ذات الرأسين (biceps) فوق العضدية (brachialis)، ومعهما الغرابية العضدية (coracobrachialis) الصغيرة قرب الإبط. تثني المرفق، وذات الرأسين تقلب الكف إلى الأعلى أيضًا، ولهذا تعمل أكثر في تمارين الثني والكفان إلى الأعلى.',
  'The back of the upper arm, about two-thirds of its muscle. The three heads of the triceps straighten the elbow in every push, from push-ups to overhead presses, helped by the small anconeus.':
    'خلف العضد، نحو ثلثي عضلاته. الرؤوس الثلاثة لثلاثية الرؤوس (triceps) تمدّ المرفق في كل دفع، من تمرين الضغط إلى الضغط فوق الرأس، بمساعدة المرفقية (anconeus) الصغيرة.',
  'About twenty muscles run from the elbow to the wrist and fingers, with more small muscles in the hand itself. Those on the palm side bend the wrist and fingers to grip; those on the back straighten them. A strong grip helps almost every pulling and carrying exercise.':
    'نحو عشرين عضلة تمتد من المرفق إلى الرسغ والأصابع، ومعها عضلات صغيرة أخرى في اليد نفسها. التي في جهة الكف تثني الرسغ والأصابع للقبض، والتي في الخلف تمدّها. والقبضة القوية تساعد في كل تمارين السحب والحمل تقريبًا.',
  'The rectus abdominis, the six-pack, runs down the front of the belly, and the obliques wrap around the sides. They bend and twist the trunk, and brace it to protect the spine when you lift, push or carry. Visible abs depend more on body fat than on training.':
    'المستقيمة البطنية (rectus abdominis)، أي «السكس باك»، تمتد على مقدمة البطن، والمائلة (obliques) تلتف حول الجانبين. تثني الجذع وتلويه، وتشدّه لحماية العمود الفقري حين ترفع أو تدفع أو تحمل. وظهور عضلات البطن يعتمد على دهون الجسم أكثر من التدريب.',
  'Several layers of muscle hold up and move the head, which weighs about 5 kg. They turn, tilt and nod it, and the ones at the back and sides keep it upright all day, which is why they stiffen after hours at a screen.':
    'عدة طبقات من العضلات تحمل الرأس، الذي يزن نحو 5 كغ، وتحرّكه. تلفّه وتميله وتومئ به، والتي في الخلف والجانبين تبقيه منتصبًا طوال اليوم، ولهذا تتيبّس بعد ساعات أمام الشاشة.',
  'The trapezius is a large diamond-shaped muscle from the base of the skull down to the middle of the back. Its upper part runs from the neck to the shoulder and lifts the shoulders, as in a shrug or when you carry heavy bags.':
    'شبه المنحرفة (trapezius) عضلة كبيرة على شكل معيّن من قاعدة الجمجمة إلى منتصف الظهر. جزؤها العلوي يمتد من الرقبة إلى الكتف ويرفع الكتفين، كما في هزّ الكتفين أو حمل الأكياس الثقيلة.',
  'Between and below the shoulder blades: the middle and lower trapezius and the two rhomboids. They pull the shoulder blades together and down, holding your shoulders back and steady for rows, pull-ups and good posture.':
    'بين لوحي الكتف وتحتهما: الجزآن الأوسط والسفلي من شبه المنحرفة (trapezius) والمعينيتان (rhomboids). تجذب لوحي الكتف معًا وإلى الأسفل، فتبقي كتفيك إلى الخلف وثابتين في السحب الأفقي والعقلة والوقفة الجيدة.',
  'The latissimus dorsi is the widest muscle of the back, running from the lower spine and pelvis up to the upper arm, with the teres major beside it. They pull the arms down and back, as in pull-ups and rows, and give the back its V shape.':
    'الظهرية العريضة (latissimus dorsi) أعرض عضلات الظهر، تمتد من أسفل العمود الفقري والحوض إلى العضد، وبجانبها المدوّرة الكبرى (teres major). تجذبان الذراعين إلى الأسفل والخلف كما في العقلة والسحب، وتعطيان الظهر شكل حرف V.',
  'The erector spinae are three columns of muscle along each side of the spine. They straighten the back, hold you upright and keep the spine stable when you bend, lift or carry.':
    'الناصبة للفقار (erector spinae) ثلاثة أعمدة من العضلات على كل جانب من العمود الفقري. تفرد الظهر وتبقيك منتصبًا وتحافظ على ثبات العمود الفقري حين تنحني أو ترفع أو تحمل.',
  'The gluteus maximus is the largest muscle in the body. It extends the hip, driving you up from a squat, up the stairs and forward when you run or jump.':
    'الألوية الكبرى (gluteus maximus) أكبر عضلة في الجسم. تمدّ الورك، فتدفعك صعودًا من القرفصاء وعلى الدرج وإلى الأمام حين تجري أو تقفز.',
  'On the outer side of the hip: the gluteus medius and the tensor fasciae latae. They lift the leg out to the side and, more importantly, keep your pelvis level each time you stand on one leg, which happens with every step.':
    'على الجانب الخارجي للورك: الألوية الوسطى (gluteus medius) وموتّرة اللفافة العريضة (tensor fasciae latae). ترفعان الساق إلى الجانب، والأهم أنهما تحافظان على استواء حوضك كلما وقفت على ساق واحدة، وهذا يحدث مع كل خطوة.',
  'The muscles on the inside of the thigh pull the legs together and steady the hips and knees when you squat, run or change direction.':
    'العضلات على الجانب الداخلي للفخذ تضم الساقين وتثبّت الوركين والركبتين حين تقرفص أو تجري أو تغيّر اتجاهك.',
  'The quadriceps on the front of the thigh straighten the knee; the rectus femoris, the only one that crosses the hip, also lifts the thigh. The long, thin sartorius crosses over them. They’re key for standing up, climbing stairs and jumping.':
    'رباعية الرؤوس (quadriceps) على مقدمة الفخذ تمدّ الركبة، والمستقيمة الفخذية (rectus femoris)، الوحيدة التي تعبر الورك، ترفع الفخذ أيضًا. وتعبر فوقها الخياطية (sartorius) الطويلة الرفيعة. وهي أساسية للنهوض وصعود الدرج والقفز.',
  'Three muscles on the back of the thigh, one of them with two heads, bend the knee and, all but the short head, extend the hip. They’re easily strained when sprinting, so training them helps protect the knees and hips.':
    'ثلاث عضلات على خلف الفخذ، إحداها برأسين، تثني الركبة، وكلها عدا الرأس القصير تمدّ الورك. تتعرض للشد بسهولة في العدو، لذا تدريبها يساعد على حماية الركبتين والوركين.',
  'The gastrocnemius and soleus join into the Achilles tendon and point the foot, pushing you off the ground with every step. The fibularis muscles on the outside steady the ankle, and the tibialis anterior on the shin lifts the foot.':
    'التوأمية (gastrocnemius) والنعلية (soleus) تلتقيان في وتر أخيل وتمدّان القدم، فتدفعانك عن الأرض مع كل خطوة. والعضلات الشظوية (fibularis) على الجانب الخارجي تثبّت الكاحل، والظنبوبية الأمامية (tibialis anterior) على القصبة ترفع القدم.',
  'The upper part of the chest, starting from the inner half of the collarbone. It lifts the arm forward and up as well as across, so incline presses and low-to-high flyes work it most.':
    'الجزء العلوي من الصدر، يبدأ من النصف الداخلي للترقوة. يرفع الذراع إلى الأمام والأعلى وعبر الجسم، لذا الضغط المائل والتفتيح من الأسفل إلى الأعلى يعملان عليه أكثر.',
  'The largest part of the chest, from the breastbone and upper ribs to the upper arm. It does most of the work in flat presses, push-ups and flyes, pulling the arm across the body.':
    'أكبر أجزاء الصدر، من عظمة القص والأضلاع العلوية إلى العضد. يقوم بمعظم العمل في الضغط المستوي وتمرين الضغط والتفتيح، فيجذب الذراع عبر الجسم.',
  'The lowest fibers of the chest, coming up from the sheath around the abs. They pull the arm down and across, so dips, decline presses and high-to-low cable crossovers work them most.':
    'أدنى ألياف الصدر، تصعد من الغلاف المحيط بعضلات البطن. تجذب الذراع إلى الأسفل وعبر الجسم، لذا المتوازي والضغط المنحدر وتقاطع الكابل من الأعلى إلى الأسفل تعمل عليها أكثر.',
  'Saw-toothed strips along the side of the ribs, under the armpit. It pulls the shoulder blade forward around the ribs and holds it flat against them; when it’s weak, the shoulder blade sticks out. An extra push at the top of a push-up trains it.':
    'شرائط مسننة كالمنشار على جانب الأضلاع تحت الإبط. تجذب لوح الكتف إلى الأمام حول الأضلاع وتبقيه ملاصقًا لها، وحين تضعف يبرز لوح الكتف. ودفعة إضافية في أعلى تمرين الضغط تدرّبها.',
  'The front of the shoulder. It raises the arm forward and helps in every press and push, so it often gets plenty of work from chest training already.':
    'مقدمة الكتف. ترفع الذراع إلى الأمام وتساعد في كل ضغط ودفع، لذا تحصل غالبًا على عمل كافٍ من تمارين الصدر.',
  'The side of the shoulder, which gives it its width. It lifts the arm out to the side, as in lateral raises, and is hard to train with presses alone.':
    'جانب الكتف، وهو ما يعطيه عرضه. يرفع الذراع إلى الجانب كما في الرفرفة الجانبية، ويصعب تدريبه بتمارين الضغط وحدها.',
  'The back of the shoulder. It pulls the arm backward and turns it out, as in rear-delt flyes and face pulls. It’s often weaker than the front, which can round the shoulders forward.':
    'خلف الكتف. يجذب الذراع إلى الخلف ويدوّرها للخارج، كما في الرفرفة الخلفية وسحب الوجه. وكثيرًا ما يكون أضعف من الأمام، ما قد يقوّس الكتفين إلى الأمام.',
  'Sits above the ridge of the shoulder blade and runs under the bony top of the shoulder to the upper arm. It starts lifting the arm out to the side and holds the ball in its socket. It’s the rotator cuff muscle most often injured.':
    'تقع فوق حافة لوح الكتف وتمر تحت قمة الكتف العظمية إلى العضد. تبدأ رفع الذراع إلى الجانب وتثبّت رأس العظم في تجويفه. وهي أكثر عضلات الكفة المدوّرة تعرضًا للإصابة.',
  'Covers most of the back of the shoulder blade. As part of the rotator cuff, it turns the arm outward and keeps the ball of the shoulder centered, so external rotations train it.':
    'تغطي معظم خلف لوح الكتف. وبصفتها جزءًا من الكفة المدوّرة، تدوّر الذراع للخارج وتبقي رأس الكتف في مركزه، لذا تدرّبها تمارين التدوير الخارجي.',
  'A small rotator cuff muscle along the outer edge of the shoulder blade. It helps the infraspinatus turn the arm outward and steadies the shoulder joint.':
    'عضلة صغيرة من الكفة المدوّرة على الحافة الخارجية للوح الكتف. تساعد تحت الشوكة (infraspinatus) على تدوير الذراع للخارج وتثبّت مفصل الكتف.',
  'The outer head of the biceps, whose tendon runs over the top of the shoulder joint. Curls with the arms behind the body, like incline curls, stretch it and work it most.':
    'الرأس الخارجي للعضلة ذات الرأسين، ويمر وتره فوق مفصل الكتف. تمارين الثني والذراعان خلف الجسم، مثل الثني على البنش المائل، تمطّه وتعمل عليه أكثر.',
  'The inner head of the biceps, starting from a small hook of the shoulder blade at the front of the shoulder. Curls with the arms in front of the body, like preacher and concentration curls, tend to favor it.':
    'الرأس الداخلي للعضلة ذات الرأسين، يبدأ من نتوء صغير معقوف في لوح الكتف عند مقدمة الكتف. تمارين الثني والذراعان أمام الجسم، مثل ثني الواعظ وثني التركيز، تميل إلى التركيز عليه.',
  'Lies under the biceps and is the elbow’s main bender, whichever way the palm faces. Building it pushes the biceps up and makes the arm look thicker; hammer and reverse curls work it well.':
    'تقع تحت ذات الرأسين وهي المسؤولة الرئيسية عن ثني المرفق أيًا كان اتجاه الكف. تقويتها ترفع ذات الرأسين وتجعل الذراع تبدو أعرض، وثني المطرقة والثني العكسي يعملان عليها جيدًا.',
  'A small muscle high on the inner arm, from the shoulder blade to the upper-arm bone. It helps pull the arm forward and toward the body, and works in chest flyes and presses.':
    'عضلة صغيرة في أعلى الذراع من الداخل، من لوح الكتف إلى عظم العضد. تساعد على جذب الذراع إلى الأمام ونحو الجسم، وتعمل في تفتيح الصدر وتمارين الضغط.',
  'The biggest head, on the inner back of the arm. It’s the only head that crosses the shoulder, so overhead extensions, which stretch it, work it most.':
    'أكبر الرؤوس، على الجهة الداخلية لخلف الذراع. وهو الرأس الوحيد الذي يعبر الكتف، لذا تمارين المدّ فوق الرأس، التي تمطّه، تعمل عليه أكثر.',
  'On the outer back of the arm, forming the visible horseshoe. It’s strong in heavy pushes like pushdowns, dips and close-grip presses.':
    'على الجهة الخارجية لخلف الذراع، ويكوّن شكل حدوة الحصان الظاهر. يكون قويًا في الدفع الثقيل مثل الدفع بالكابل للأسفل والمتوازي والضغط بقبضة ضيقة.',
  'The deep head, mostly hidden under the other two, just above the elbow. It works in every elbow extension, light or heavy; reverse-grip pushdowns favor it a little.':
    'الرأس العميق، المختبئ في معظمه تحت الرأسين الآخرين، فوق المرفق مباشرة. يعمل في كل مدّ للمرفق، خفيفًا كان أو ثقيلًا، والدفع للأسفل بقبضة معكوسة يركّز عليه قليلًا.',
  'A small triangle at the back of the elbow. It helps straighten the elbow and steadies the joint when you turn your forearm.':
    'مثلث صغير خلف المرفق. يساعد على مدّ المرفق ويثبّت المفصل حين تدوّر ساعدك.',
  'The large muscle on top of the forearm, on the thumb side. It bends the elbow most strongly with the thumb pointing up, so hammer and reverse curls work it well.':
    'العضلة الكبيرة أعلى الساعد في جهة الإبهام. تثني المرفق بأقوى شكل والإبهام متجه إلى الأعلى، لذا ثني المطرقة والثني العكسي يعملان عليها جيدًا.',
  'Crosses the front of the forearm just below the elbow. It turns the palm down, as when you pour from a jug or turn a key.':
    'تعبر مقدمة الساعد أسفل المرفق مباشرة. تقلب الكف إلى الأسفل، كما حين تصب من إبريق أو تدير مفتاحًا.',
  'Runs down the inner forearm to the thumb side of the wrist. It bends the wrist and tilts it toward the thumb; wrist curls train it.':
    'تمتد على الساعد من الداخل إلى جهة الإبهام من الرسغ. تثني الرسغ وتميله نحو الإبهام، وتدرّبها تمارين ثني الرسغ.',
  'A thin muscle with a long tendon down the middle of the inner forearm. About one in seven people is missing it on at least one side, with no loss of strength, so surgeons often use its tendon for repairs elsewhere.':
    'عضلة رفيعة بوتر طويل في منتصف الساعد من الداخل. نحو شخص من كل سبعة يفتقدها في جهة واحدة على الأقل دون أي نقص في القوة، لذا يستخدم الجراحون وترها كثيرًا للإصلاح في أماكن أخرى.',
  'Runs along the little-finger side of the inner forearm. It bends the wrist and tilts it toward the little finger, and is the strongest of the wrist benders.':
    'تمتد على جهة الخنصر من الساعد الداخلي. تثني الرسغ وتميله نحو الخنصر، وهي أقوى عضلات ثني الرسغ.',
  'Lies in the middle of the inner forearm and splits into tendons for the four fingers. It bends the fingers at their middle joints, which makes it central to a strong grip.':
    'تقع في منتصف الساعد من الداخل وتنقسم إلى أوتار للأصابع الأربعة. تثني الأصابع عند مفاصلها الوسطى، ما يجعلها محورية في القبضة القوية.',
  'Runs down the thumb side of the forearm, beside the brachioradialis. It straightens the wrist and tilts it toward the thumb, and holds the wrist steady when you grip.':
    'تمتد على جهة الإبهام من الساعد بجانب العضدية الكعبرية (brachioradialis). تمدّ الرسغ وتميله نحو الإبهام، وتثبّت الرسغ حين تقبض.',
  'Lies just beside the longus. It straightens and steadies the wrist whenever you grip, and overusing it is the main cause of tennis elbow.':
    'تقع بجانب الباسطة الطويلة مباشرة. تمدّ الرسغ وتثبّته كلما قبضت، والإفراط في استخدامها هو السبب الرئيسي لمرفق التنس.',
  'Runs down the middle of the back of the forearm and splits into the tendons you can see on the back of your hand. It straightens the fingers and opens the hand.':
    'تمتد في منتصف ظهر الساعد وتنقسم إلى الأوتار التي تراها على ظهر يدك. تمدّ الأصابع وتفتح اليد.',
  'A slim muscle beside the extensor digitorum, with its own tendon to the little finger. It lets you straighten the little finger on its own.':
    'عضلة نحيلة بجانب باسطة الأصابع (extensor digitorum)، لها وترها الخاص إلى الخنصر. تتيح لك مدّ الخنصر وحده.',
  'Runs along the little-finger side of the back of the forearm. It straightens the wrist, tilts it toward the little finger, and steadies the wrist when you make a fist.':
    'تمتد على جهة الخنصر من ظهر الساعد. تمدّ الرسغ وتميله نحو الخنصر، وتثبّت الرسغ حين تضم قبضتك.',
  'Crosses diagonally over the back of the forearm to the base of the thumb. It moves the thumb away from the palm and helps steady the wrist.':
    'تعبر ظهر الساعد قُطريًا إلى قاعدة الإبهام. تبعد الإبهام عن الكف وتساعد على تثبيت الرسغ.',
  'Runs beside the abductor pollicis longus to the thumb and straightens the thumb’s base. When the tendons of these two get inflamed, the result is De Quervain’s tenosynovitis, a painful wrist common in new parents.':
    'تمتد بجانب مبعدة الإبهام الطويلة (abductor pollicis longus) إلى الإبهام وتمدّ قاعدته. وحين تلتهب أوتار هاتين العضلتين يحدث التهاب غمد الوتر لدي كيرفان، وهو ألم في الرسغ شائع لدى الآباء والأمهات الجدد.',
  'The fleshy ball at the base of the thumb, made of a few small muscles. They bring the thumb across the palm to touch each fingertip, which makes pinching and fine grips possible.':
    'الكتلة اللحمية عند قاعدة الإبهام، وتتكون من بضع عضلات صغيرة. تجلب الإبهام عبر الكف ليلمس طرف كل إصبع، ما يجعل القرص والإمساك الدقيق ممكنين.',
  'The pad on the little-finger side of the palm. Its small muscles move the little finger and cup the palm, which helps you grip round objects.':
    'الوسادة في جهة الخنصر من الكف. عضلاتها الصغيرة تحرّك الخنصر وتقعّر الكف، ما يساعدك على الإمساك بالأشياء المستديرة.',
  'Small muscles between and beside the bones of the hand. They spread and close the fingers, and bend the knuckles while keeping the fingers straight, for fine, precise movements.':
    'عضلات صغيرة بين عظام اليد وبجانبها. تباعد الأصابع وتضمها، وتثني المفاصل مع إبقاء الأصابع مستقيمة، للحركات الدقيقة المحكمة.',
  'The part of the six-pack above the navel. It curls the ribcage toward the pelvis, as in crunches and sit-ups. The rectus abdominis is one long muscle, so every ab exercise trains all of it, but some favor one end.':
    'جزء السكس باك فوق السرّة. يلفّ القفص الصدري نحو الحوض كما في الطحن وتمرين الجلوس. المستقيمة البطنية عضلة واحدة طويلة، لذا كل تمرين للبطن يدرّبها كلها، لكن بعضها يركّز على أحد طرفيها.',
  'The part of the six-pack below the navel. Moves that curl the pelvis up toward the ribs, like reverse crunches and hanging leg raises, tend to favor it.':
    'جزء السكس باك تحت السرّة. الحركات التي تلفّ الحوض نحو الأضلاع، مثل الطحن العكسي ورفع الساقين معلقًا، تميل إلى التركيز عليه.',
  'The outermost muscle on the sides of the waist, its fibers running down and forward like hands in your pockets. It twists and side-bends the trunk, and stops it twisting under load, as in side planks and Pallof presses.':
    'العضلة الخارجية على جانبي الخصر، تتجه أليافها إلى الأسفل والأمام كاليدين في الجيبين. تلوي الجذع وتميله جانبيًا، وتمنعه من الالتواء تحت الحمل، كما في البلانك الجانبي وضغط بالوف.',
  'The strap you can see on each side of the neck when you turn your head, running from behind the ear to the breastbone and collarbone. One side turns the head the other way; both together bend it forward.':
    'الحزام الذي تراه على كل جانب من الرقبة حين تدير رأسك، ويمتد من خلف الأذن إلى عظمة القص والترقوة. الجانب الواحد يدير الرأس إلى الجهة الأخرى، والجانبان معًا يثنيانه إلى الأمام.',
  'Three muscles on each side of the neck, from the neck vertebrae to the top ribs. They tilt the neck to the side and lift the top ribs when you breathe hard.':
    'ثلاث عضلات على كل جانب من الرقبة، من فقرات الرقبة إلى الأضلاع العليا. تميل الرقبة إلى الجانب وترفع الأضلاع العليا حين تتنفس بقوة.',
  'A broad muscle at the back of the neck, under the trapezius. It tilts the head back and helps turn it, holding your head up while you look down at a phone.':
    'عضلة عريضة خلف الرقبة تحت شبه المنحرفة. تميل الرأس إلى الخلف وتساعد على إدارته، وتحمل رأسك وأنت تنظر إلى الهاتف.',
  'Runs from the side of the neck down to the top corner of the shoulder blade. It lifts the shoulder blade, and a stiff neck after sleeping awkwardly often comes from it.':
    'تمتد من جانب الرقبة إلى الزاوية العليا للوح الكتف. ترفع لوح الكتف، وكثيرًا ما يأتي تيبّس الرقبة بعد النوم في وضعية غير مريحة منها.',
  'The upper part of the trapezius, from the base of the skull and neck out to the collarbone. It lifts and rotates the shoulder blades, as in shrugs and carrying, and tenses up under stress.':
    'الجزء العلوي من شبه المنحرفة، من قاعدة الجمجمة والرقبة إلى الترقوة. يرفع لوحي الكتف ويدوّرهما كما في هزّ الكتفين والحمل، ويتشنج تحت الضغط النفسي.',
  'The middle part of the trapezius, running straight across between the shoulder blades. It pulls the shoulder blades together, as at the end of every row.':
    'الجزء الأوسط من شبه المنحرفة، يمتد أفقيًا بين لوحي الكتف. يضم لوحي الكتف، كما في نهاية كل سحب أفقي.',
  'The lower part of the trapezius, angling up from the middle of the back. It pulls the shoulder blades down and rotates them so you can raise your arms overhead safely; Y-raises target it.':
    'الجزء السفلي من شبه المنحرفة، يصعد مائلًا من منتصف الظهر. يجذب لوحي الكتف إلى الأسفل ويدوّرهما لتتمكن من رفع ذراعيك فوق رأسك بأمان، وتمرين الرفع على شكل Y يستهدفه.',
  'Lies between the shoulder blades, under the trapezius. It pulls the shoulder blades together and holds them against the ribs, keeping the shoulders back.':
    'تقع بين لوحي الكتف تحت شبه المنحرفة. تضم لوحي الكتف وتثبّتهما على الأضلاع، فتبقي الكتفين إلى الخلف.',
  'A small muscle just above the rhomboid major, from the base of the neck to the shoulder blade. It works with the rhomboid major to squeeze the shoulder blades together.':
    'عضلة صغيرة فوق المعينية الكبرى مباشرة، من قاعدة الرقبة إلى لوح الكتف. تعمل مع المعينية الكبرى على ضم لوحي الكتف.',
  'The widest muscle of the back, from the middle and lower spine and the top of the pelvis up to the upper arm. It pulls the arms down and back, as in pull-ups, pulldowns and rows, and powers swimming strokes.':
    'أعرض عضلات الظهر، من منتصف العمود الفقري وأسفله وأعلى الحوض إلى العضد. تجذب الذراعين إلى الأسفل والخلف كما في العقلة والسحب للأسفل والسحب الأفقي، وتمدّ ضربات السباحة بالقوة.',
  'Runs from the lower corner of the shoulder blade to the upper arm, beside the lats, which is why it’s nicknamed the lat’s little helper. It pulls the arm down and back and turns it in.':
    'تمتد من الزاوية السفلى للوح الكتف إلى العضد بجانب الظهرية العريضة، ولهذا تُلقّب بالمساعد الصغير لها. تجذب الذراع إلى الأسفل والخلف وتدوّرها للداخل.',
  'The outer column of the erector spinae, running from the pelvis up to the ribs and neck. It straightens the spine and bends it to the side.':
    'العمود الخارجي من الناصبة للفقار، يمتد من الحوض إلى الأضلاع والرقبة. يفرد العمود الفقري ويميله إلى الجانب.',
  'The middle and longest column of the erector spinae, reaching from the pelvis up to the skull. It does much of the work of holding the spine straight when you bend and lift.':
    'العمود الأوسط والأطول من الناصبة للفقار، يمتد من الحوض إلى الجمجمة. يقوم بكثير من عمل إبقاء العمود الفقري مستقيمًا حين تنحني وترفع.',
  'The smallest, innermost column, lying right against the spine in the upper and middle back. It helps straighten and steady the spine.':
    'أصغر الأعمدة وأقربها إلى الداخل، يلاصق العمود الفقري في أعلى الظهر ومنتصفه. يساعد على فرد العمود الفقري وتثبيته.',
  'The largest muscle in the body, shaping the buttocks. It extends the hip, powering you up from a squat, up stairs and forward when you sprint or jump, and helps keep the pelvis upright. Hip thrusts, squats and deadlifts train it.':
    'أكبر عضلة في الجسم، وهي التي تشكّل الأرداف. تمدّ الورك فتدفعك من القرفصاء وعلى الدرج وإلى الأمام حين تعدو أو تقفز، وتساعد على إبقاء الحوض منتصبًا. دفع الورك والقرفصاء والرفعة الميتة تدرّبها.',
  'Fan-shaped, on the outer side of the hip, partly under the gluteus maximus. It lifts the leg out to the side and keeps the pelvis level when you stand on one leg; when it’s weak, the hip drops with each step and the knees can cave in.':
    'مروحية الشكل على الجانب الخارجي للورك، وجزء منها تحت الألوية الكبرى. ترفع الساق إلى الجانب وتحافظ على استواء الحوض حين تقف على ساق واحدة، وحين تضعف يهبط الورك مع كل خطوة وقد تنثني الركبتان للداخل.',
  'A small muscle at the front of the hip that pulls on the IT band, a long strip of tough tissue down the outer thigh. It helps lift the leg forward and out, and steadies the hip and knee.':
    'عضلة صغيرة في مقدمة الورك تشدّ الشريط الحرقفي الظنبوبي (IT band)، وهو شريط طويل من نسيج متين على الفخذ من الخارج. تساعد على رفع الساق إلى الأمام والخارج، وتثبّت الورك والركبة.',
  'The adductor at the front of the inner thigh, and the one most often strained in a groin pull. It pulls the thigh in toward the other leg.':
    'المقرّبة الموجودة في مقدمة الفخذ من الداخل، وأكثرها تعرضًا للشد في إصابة الأربية. تجذب الفخذ نحو الساق الأخرى.',
  'The largest adductor, filling much of the inner and back of the thigh. Besides pulling the legs together, part of it works like a hamstring, extending the hip in squats and lunges.':
    'أكبر العضلات المقرّبة، تملأ معظم الفخذ من الداخل والخلف. وإلى جانب ضم الساقين، يعمل جزء منها كعضلة خلفية، فيمدّ الورك في القرفصاء والطعنات.',
  'A long, thin strap down the inner thigh, from the pubic bone to just below the knee. It pulls the leg in and helps bend the knee.':
    'حزام طويل رفيع على الفخذ من الداخل، من عظم العانة إلى أسفل الركبة مباشرة. يجذب الساق إلى الداخل ويساعد على ثني الركبة.',
  'A small, flat muscle at the top of the inner thigh, in the groin. It pulls the thigh in and helps lift it forward.':
    'عضلة صغيرة مسطحة أعلى الفخذ من الداخل عند الأربية. تجذب الفخذ إلى الداخل وتساعد على رفعه إلى الأمام.',
  'Runs straight down the middle of the front thigh and is the only quadriceps muscle that crosses the hip. So besides straightening the knee, it lifts the thigh, as in leg raises and kicks.':
    'تمتد مباشرة في منتصف مقدمة الفخذ، وهي العضلة الوحيدة من رباعية الرؤوس التي تعبر الورك. لذا إلى جانب مدّ الركبة، ترفع الفخذ كما في رفع الساقين والركل.',
  'The largest quadriceps muscle, on the outer front of the thigh. It straightens the knee and does much of the work in squats, lunges and leg presses.':
    'أكبر عضلات رباعية الرؤوس، على مقدمة الفخذ من الخارج. تمدّ الركبة وتقوم بكثير من العمل في القرفصاء والطعنات وضغط الساقين.',
  'On the inner front of the thigh, with a teardrop shape just above the knee. It straightens the knee and helps keep the kneecap on track.':
    'على مقدمة الفخذ من الداخل، بشكل قطرة الدمع فوق الركبة مباشرة. تمدّ الركبة وتساعد على إبقاء الرضفة في مسارها.',
  'The longest muscle in the body, a thin strap crossing the thigh from the outer hip to the inner knee. It helps bend, lift and turn out the leg, as when you sit cross-legged.':
    'أطول عضلة في الجسم، حزام رفيع يعبر الفخذ من الورك الخارجي إلى الركبة الداخلية. تساعد على ثني الساق ورفعها وتدويرها للخارج، كما حين تجلس متربعًا.',
  'The outer hamstring, from the sit bone to the outside of the knee. It extends the hip and bends the knee, and is the hamstring most often strained in sprinting. Hip hinges like Romanian deadlifts work it hard.':
    'العضلة الخلفية الخارجية، من عظم الجلوس إلى خارج الركبة. تمدّ الورك وتثني الركبة، وهي أكثر العضلات الخلفية تعرضًا للشد في العدو. حركات ثني الورك مثل الرفعة الرومانية تعمل عليها بقوة.',
  'Starts on the thigh bone itself, below the long head, so it only bends the knee and doesn’t move the hip. Leg curls train it.':
    'تبدأ من عظم الفخذ نفسه تحت الرأس الطويل، لذا تثني الركبة فقط ولا تحرّك الورك. يدرّبها ثني الساقين على الجهاز.',
  'The upper inner hamstring, named for its long tendon to the inside of the knee. It bends the knee and extends the hip, and leg curls work it strongly. Its tendon is often used to rebuild a torn ACL.':
    'العضلة الخلفية الداخلية العليا، سُميت بوترها الطويل الممتد إلى داخل الركبة. تثني الركبة وتمدّ الورك، ويعمل عليها ثني الساقين بقوة. وكثيرًا ما يُستخدم وترها لإعادة بناء الرباط الصليبي الأمامي الممزق.',
  'The deeper inner hamstring, broad and flat, under the semitendinosus. It extends the hip, bends the knee, and helps steady the back of the knee.':
    'العضلة الخلفية الداخلية الأعمق، عريضة ومسطحة تحت نصف الوترية. تمدّ الورك وتثني الركبة وتساعد على تثبيت خلف الركبة.',
  'The larger, inner head of the two-headed calf muscle. It crosses both the knee and the ankle, so it points the foot hardest with the knee straight, as in standing calf raises.':
    'الرأس الأكبر والداخلي من عضلة السمانة ذات الرأسين. يعبر الركبة والكاحل معًا، لذا يمدّ القدم بأقوى شكل والركبة مستقيمة، كما في رفع السمانة واقفًا.',
  'The outer head of the gastrocnemius. Like the inner head, it points the foot and helps bend the knee, and works most in calf raises with straight legs.':
    'الرأس الخارجي من التوأمية. مثل الرأس الداخلي، يمدّ القدم ويساعد على ثني الركبة، ويعمل أكثر في رفع السمانة والساقان مستقيمتان.',
  'A broad, flat muscle under the gastrocnemius. It only crosses the ankle, so it takes over when the knee is bent, as in seated calf raises, and works all day to keep you upright and pump blood back up from the legs.':
    'عضلة عريضة مسطحة تحت التوأمية. لا تعبر إلا الكاحل، لذا تتولى العمل حين تكون الركبة مثنية كما في رفع السمانة جالسًا، وتعمل طوال اليوم لإبقائك منتصبًا ولضخ الدم صعودًا من الساقين.',
  'Runs down the outer side of the lower leg, and its tendon wraps under the foot. It turns the sole outward and helps hold the arch, steadying the ankle against rolling over.':
    'تمتد على الجانب الخارجي من أسفل الساق، ويلتف وترها تحت القدم. تدير باطن القدم للخارج وتساعد على حمل القوس، فتثبّت الكاحل ضد الالتواء.',
  'Shorter, lying under the longus near the ankle. It turns the foot outward and helps protect the ankle from sprains.':
    'أقصر، وتقع تحت الطويلة قرب الكاحل. تدير القدم للخارج وتساعد على حماية الكاحل من الالتواء.',
  'The muscle you can feel along the front of the shin. It lifts the front of the foot so your toes clear the ground with each step and the foot lands softly.':
    'العضلة التي تشعر بها على مقدمة القصبة. ترفع مقدمة القدم كي لا تلامس أصابعك الأرض مع كل خطوة ولتهبط القدم بلطف.',
  'A small, thin muscle under the pectoralis major, from the upper ribs to the front of the shoulder blade. It pulls the shoulder blade forward and down; when it’s tight from long hours of sitting, it helps round the shoulders forward.':
    'عضلة صغيرة رقيقة تحت الصدرية الكبرى، من الأضلاع العلوية إلى مقدمة لوح الكتف. تجذب لوح الكتف إلى الأمام والأسفل، وحين تشتدّ من طول الجلوس تساعد على تقويس الكتفين إلى الأمام.',
  'The largest rotator cuff muscle, lying on the front of the shoulder blade between it and the ribs. It turns the arm inward and holds the ball of the upper arm in its socket, especially when the arm is raised.':
    'أكبر عضلات الكفة المدوّرة، تقع على الوجه الأمامي للوح الكتف بينه وبين الأضلاع. تدوّر الذراع إلى الداخل وتثبّت رأس العضد في تجويفه، خاصة حين تكون الذراع مرفوعة.',
  'Lies under the flexor digitorum superficialis and runs all the way to the fingertips. It’s the only muscle that bends the last joint of the fingers, so it does much of the work of a firm grip, as in hangs and farmer’s carries.':
    'تقع تحت المثنية السطحية للأصابع وتمتد حتى أطرافها. هي العضلة الوحيدة التي تثني المفصل الأخير من الأصابع، لذا تقوم بكثير من عمل القبضة القوية، كما في التعلّق وحمل الأثقال مشيًا.',
  'A short muscle wrapped around the top of the radius, deep in the upper forearm. It turns the palm up, together with the biceps, and works hard when you turn a screwdriver or a door handle.':
    'عضلة قصيرة ملتفة حول أعلى عظم الكعبرة، في عمق أعلى الساعد. تدير راحة اليد إلى الأعلى مع ذات الرأسين، وتعمل بجد حين تدير مفكًّا أو مقبض باب.',
  'Lies under the external oblique, with its fibers running the other way. The internal oblique of one side works with the external oblique of the other to twist the trunk, and both sides together brace it.':
    'تقع تحت المائلة الخارجية، وأليافها تسير في الاتجاه المعاكس. تعمل المائلة الداخلية في جهة مع المائلة الخارجية في الجهة الأخرى لتدوير الجذع، ويعمل الجانبان معًا على شدّه وتثبيته.',
  'The deepest layer of the belly, with fibers running around the waist like a belt. It doesn’t move the trunk; it tightens before you lift or push, steadying the spine. Planks and drawing the belly in train it.':
    'أعمق طبقات البطن، وأليافها تلتف حول الخصر كالحزام. لا تحرّك الجذع، بل تنقبض قبل أن ترفع أو تدفع فتثبّت العمود الفقري. يدرّبها تمرين البلانك وشفط البطن إلى الداخل.',
  'Two muscles that join into one: the psoas, from the lower spine, and the iliacus, lining the inside of the pelvis. It’s the strongest hip flexor, lifting the thigh in every step, leg raise and sprint. Long hours of sitting can leave it tight.':
    'عضلتان تتحدان في عضلة واحدة: القطنية من أسفل العمود الفقري، والحرقفية التي تبطّن داخل الحوض. هي أقوى عضلات ثني الورك، ترفع الفخذ في كل خطوة ورفعة ساق وعدو سريع. وقد يتركها الجلوس الطويل مشدودة.',
  'A deep, flat muscle on each side of the lower spine, between the lowest rib and the top of the pelvis. It bends the trunk to the side and hitches the hip up, and it’s often behind a stiff, aching lower back.':
    'عضلة عميقة مسطحة على جانبي أسفل العمود الفقري، بين الضلع الأخير وأعلى الحوض. تثني الجذع إلى الجانب وترفع الورك، وكثيرًا ما تكون وراء تيبّس أسفل الظهر وألمه.',
  'Six small muscles under the gluteus maximus: the piriformis, the two obturators, the two gemelli and the quadratus femoris. They turn the thigh out and hold the ball of the hip in its socket. A tight piriformis can press on the sciatic nerve.':
    'ست عضلات صغيرة تحت الألوية الكبرى: الكمثرية، والسدّادتان، والتوأمان، والمربعة الفخذية. تدوّر الفخذ إلى الخارج وتثبّت رأس الفخذ في مفصل الورك. وقد تضغط الكمثرية المشدودة على العصب الوركي.',
  'The smallest and deepest of the three gluteal muscles, under the gluteus medius. It works with the medius to lift the leg out to the side and to keep the pelvis level as you walk.':
    'أصغر الألويات الثلاث وأعمقها، تحت الألوية الوسطى. تعمل مع الوسطى على رفع الساق إلى الجانب وإبقاء الحوض مستويًا أثناء المشي.',
  'A short adductor high on the inner thigh, under the adductor longus and the pectineus. It pulls the thigh in and helps lift it forward.':
    'مقرّبة قصيرة في أعلى باطن الفخذ، تحت المقرّبة الطويلة والعانية. تقرّب الفخذ إلى الداخل وتساعد على رفعه إلى الأمام.',
  'Lies right against the thigh bone, under the rectus femoris and between the other two vasti. It can’t be seen or felt from outside, but it straightens the knee in every squat, lunge and leg extension.':
    'تلاصق عظم الفخذ مباشرة، تحت المستقيمة الفخذية وبين المتسعتين الأخريين. لا تُرى ولا تُلمس من الخارج، لكنها تمدّ الركبة في كل قرفصاء واندفاع وتمرين مدّ للساق.',
  'The deepest muscle in the back of the calf. Its tendon passes behind the inner ankle to the sole, where it holds up the arch of the foot and turns the sole inward; when it tires, the arch can flatten.':
    'أعمق عضلات خلف الساق. يمرّ وترها خلف الكاحل من الداخل إلى باطن القدم، حيث ترفع قوس القدم وتدير باطنها إلى الداخل، وحين تتعب قد يتسطّح القوس.',
  'Clavicular head, just under the collarbone':
    'الرأس الترقوي، تحت الترقوة مباشرة',
  'Sternocostal head, the bulk of the chest':
    'الرأس القصّي الضلعي، الجزء الأكبر من الصدر',
  'Abdominal part, along the lower edge of the chest':
    'الجزء البطني، على الحافة السفلى للصدر',
  'Along the ribs, below the armpit':
    'على الأضلاع، تحت الإبط',
  'Front of the shoulder':
    'مقدمة الكتف',
  'Side of the shoulder':
    'جانب الكتف',
  'Back of the shoulder':
    'خلف الكتف',
  'Rotator cuff, above the spine of the shoulder blade':
    'الكفة المدوّرة، فوق شوكة لوح الكتف',
  'Rotator cuff, on the back of the shoulder blade':
    'الكفة المدوّرة، على خلف لوح الكتف',
  'Rotator cuff, along the outer edge of the shoulder blade':
    'الكفة المدوّرة، على الحافة الخارجية للوح الكتف',
  'Outer head of the biceps':
    'الرأس الخارجي لذات الرأسين',
  'Inner head of the biceps':
    'الرأس الداخلي لذات الرأسين',
  'Under the biceps; makes the upper arm look thicker':
    'تحت ذات الرأسين، وتجعل العضد يبدو أعرض',
  'Inner upper arm, near the armpit':
    'العضد من الداخل، قرب الإبط',
  'Inner back of the arm; the biggest head':
    'خلف الذراع من الداخل، أكبر الرؤوس',
  'Outer back of the arm, the "horseshoe"':
    'خلف الذراع من الخارج، «حدوة الحصان»',
  'Deep head, just above the elbow':
    'الرأس العميق، فوق المرفق مباشرة',
  'Small muscle at the back of the elbow':
    'عضلة صغيرة خلف المرفق',
  'Top of the forearm; bends the elbow':
    'أعلى الساعد، تثني المرفق',
  'Turns the palm down':
    'تقلب الكف إلى الأسفل',
  'Bends the wrist, thumb side':
    'تثني الرسغ، جهة الإبهام',
  'Middle of the inner forearm (some people don’t have it)':
    'منتصف الساعد من الداخل (بعض الناس لا يملكونها)',
  'Bends the wrist, little-finger side':
    'تثني الرسغ، جهة الخنصر',
  'Bends the fingers; key for grip':
    'تثني الأصابع، أساسية للقبضة',
  'Straightens the wrist, thumb side':
    'تمدّ الرسغ، جهة الإبهام',
  'Straightens the wrist':
    'تمدّ الرسغ',
  'Straightens the fingers':
    'تمدّ الأصابع',
  'Straightens the little finger':
    'تمدّ الخنصر',
  'Straightens the wrist, little-finger side':
    'تمدّ الرسغ، جهة الخنصر',
  'Moves the thumb away from the hand':
    'تبعد الإبهام عن اليد',
  'Straightens the thumb':
    'تمدّ الإبهام',
  'The ball of the thumb':
    'كتلة قاعدة الإبهام',
  'The little-finger side of the palm':
    'جهة الخنصر من الكف',
  'Small muscles between the bones of the hand':
    'عضلات صغيرة بين عظام اليد',
  'The six-pack above the navel':
    'السكس باك فوق السرّة',
  'The six-pack below the navel':
    'السكس باك تحت السرّة',
  'Sides of the waist':
    'جانبا الخصر',
  'Front and side of the neck; turns and bends the head':
    'مقدمة الرقبة وجانبها، تدير الرأس وتثنيه',
  'Side of the neck (anterior, middle and posterior scalene)':
    'جانب الرقبة (الأخمعية الأمامية والوسطى والخلفية)',
  'Back of the neck; tilts the head back':
    'خلف الرقبة، تميل الرأس إلى الخلف',
  'Side and back of the neck; lifts the shoulder blade':
    'جانب الرقبة وخلفها، ترفع لوح الكتف',
  'Descending part, from the neck to the shoulder':
    'الجزء النازل، من الرقبة إلى الكتف',
  'Transverse part, across the shoulder blades':
    'الجزء المستعرض، عبر لوحي الكتف',
  'Ascending part, below the shoulder blades':
    'الجزء الصاعد، تحت لوحي الكتف',
  'Between the shoulder blades, under the trapezius':
    'بين لوحي الكتف، تحت شبه المنحرفة',
  'Above the rhomboid major, under the trapezius':
    'فوق المعينية الكبرى، تحت شبه المنحرفة',
  'The wide muscle that shapes the back':
    'العضلة العريضة التي تشكّل الظهر',
  'Below the shoulder blade; works with the lats':
    'تحت لوح الكتف، تعمل مع الظهرية العريضة',
  'Outer column of the erector spinae':
    'العمود الخارجي من الناصبة للفقار',
  'Middle column of the erector spinae':
    'العمود الأوسط من الناصبة للفقار',
  'Inner column of the erector spinae, next to the spine':
    'العمود الداخلي من الناصبة للفقار، بجانب العمود الفقري',
  'The main buttock muscle':
    'عضلة الأرداف الرئيسية',
  'Side of the hip; lifts the leg out to the side':
    'جانب الورك، ترفع الساق إلى الجانب',
  'Front of the hip, at the side; helps lift the leg out':
    'مقدمة الورك من الجانب، تساعد على رفع الساق للخارج',
  'Front of the inner thigh':
    'مقدمة الفخذ من الداخل',
  'The largest inner-thigh muscle':
    'أكبر عضلات الفخذ الداخلية',
  'Long, thin muscle down the inner thigh':
    'عضلة طويلة رفيعة على الفخذ من الداخل',
  'Top of the inner thigh, at the groin':
    'أعلى الفخذ من الداخل، عند الأربية',
  'Middle of the front thigh; also lifts the leg':
    'منتصف مقدمة الفخذ، وترفع الساق أيضًا',
  'Outer front thigh':
    'مقدمة الفخذ من الخارج',
  'Inner front thigh, the "teardrop"':
    'مقدمة الفخذ من الداخل، «قطرة الدمع»',
  'Long strap across the front of the thigh':
    'حزام طويل عبر مقدمة الفخذ',
  'Outer hamstring':
    'العضلة الخلفية الخارجية',
  'Outer hamstring, lower part; only bends the knee':
    'العضلة الخلفية الخارجية، الجزء السفلي، تثني الركبة فقط',
  'Inner hamstring':
    'العضلة الخلفية الداخلية',
  'Inner hamstring, under the semitendinosus':
    'العضلة الخلفية الداخلية، تحت نصف الوترية',
  'Inner upper calf; works most with straight knees':
    'أعلى السمانة من الداخل، تعمل أكثر والركبتان مستقيمتان',
  'Outer upper calf; works most with straight knees':
    'أعلى السمانة من الخارج، تعمل أكثر والركبتان مستقيمتان',
  'Under the gastrocnemius; works most with bent knees':
    'تحت التوأمية، تعمل أكثر والركبتان مثنيتان',
  'Outer lower leg (also called peroneus longus)':
    'أسفل الساق من الخارج (وتسمى أيضًا peroneus longus)',
  'Outer lower leg, near the ankle':
    'أسفل الساق من الخارج، قرب الكاحل',
  'Front of the shin; lifts the foot':
    'مقدمة القصبة، ترفع القدم',
  'Under the pectoralis major; pulls the shoulder blade forward and down':
    'تحت الصدرية الكبرى، وتجذب لوح الكتف إلى الأمام والأسفل',
  'Rotator cuff, on the front of the shoulder blade against the ribs':
    'الكفة المدوّرة، على مقدمة لوح الكتف ملاصقة للأضلاع',
  'Deep finger flexor, under the superficial one; bends the fingertips':
    'مثنية الأصابع العميقة، تحت السطحية، وتثني أطراف الأصابع',
  'Deep in the upper forearm; turns the palm up':
    'في عمق أعلى الساعد، وتدير راحة اليد إلى الأعلى',
  'Under the external oblique; twists and bends the trunk':
    'تحت المائلة الخارجية، وتدوّر الجذع وتثنيه',
  'The deepest layer of the belly; braces the trunk like a belt':
    'أعمق طبقات البطن، وتشدّ الجذع كالحزام',
  'Psoas and iliacus, deep in the belly and the front of the hip; lifts the thigh':
    'القطنية والحرقفية، في عمق البطن ومقدمة الورك، وترفع الفخذ',
  'Deep in the lower back, from the lowest rib to the pelvis; bends the trunk to the side':
    'في عمق أسفل الظهر، من الضلع الأخير إلى الحوض، وتثني الجذع إلى الجانب',
  'Piriformis and its neighbours, under the gluteus maximus; turn the thigh out':
    'الكمثرية وجاراتها، تحت الألوية الكبرى، وتدوّر الفخذ إلى الخارج',
  'Under the gluteus medius; lifts the leg out to the side':
    'تحت الألوية الوسطى، وترفع الساق إلى الجانب',
  'Under the adductor longus, high on the inner thigh':
    'تحت المقرّبة الطويلة، في أعلى باطن الفخذ',
  'Under the rectus femoris, against the thigh bone':
    'تحت المستقيمة الفخذية، ملاصقة لعظم الفخذ',
  'Deep in the back of the calf; holds up the arch of the foot':
    'في عمق خلف الساق، وترفع قوس القدم',

  // --- Bones, organs and body areas, and why they need each nutrient
  'The adult skeleton has 206 bones. Besides holding you up and protecting your organs, bones store almost all of your body’s calcium and make blood cells in their marrow. They’re living tissue, constantly rebuilt: about a tenth of the adult skeleton is replaced every year.':
    'في الهيكل العظمي للبالغ 206 عظمات. إلى جانب حملك وحماية أعضائك، تخزّن العظام كل كالسيوم جسمك تقريبًا وتصنع خلايا الدم في نخاعها. وهي نسيج حي يُعاد بناؤه باستمرار: نحو عُشر الهيكل العظمي للبالغ يُستبدل كل عام.',
  'The skull is 22 bones. Eight form the cranium, a helmet around the brain, and 14 shape the face. All but the jaw are joined by tight, wavy seams called sutures, which let a baby’s head grow and then lock the bones together.':
    'الجمجمة 22 عظمة. ثمانٍ منها تكوّن القحف، خوذة حول الدماغ، و14 تشكّل الوجه. وكلها عدا الفك متصلة بدروز محكمة متموجة تسمى الدروز القحفية، تسمح لرأس الرضيع بالنمو ثم تقفل العظام معًا.',
  'The lower jaw, the only skull bone that moves, and the largest and strongest bone of the face. It holds the lower teeth, and powerful chewing muscles pull on it to bite and grind food.':
    'الفك السفلي، عظم الجمجمة الوحيد الذي يتحرك، وأكبر عظام الوجه وأقواها. يحمل الأسنان السفلية، وتشدّه عضلات مضغ قوية لعضّ الطعام وطحنه.',
  'Adults have 32 teeth. Each has a crown of enamel, the hardest substance in the body, over softer dentin and a living pulp with nerves and blood vessels. Enamel can’t grow back: mouth bacteria turn sugar into acid that dissolves it, and fluoride (from toothpaste and often tap water) helps it resist.':
    'لدى البالغين 32 سنًا. لكل سن تاج من المينا، أصلب مادة في الجسم، فوق العاج الأطرى ولبّ حي فيه أعصاب وأوعية دموية. لا تنمو المينا من جديد: بكتيريا الفم تحوّل السكر إلى حمض يذيبها، والفلورايد (من معجون الأسنان وغالبًا من ماء الصنبور) يساعدها على المقاومة.',
  'Builds the mineral in enamel and dentin.':
    'يبني المعدن في المينا والعاج.',
  'Pairs with calcium to form tooth mineral.':
    'يقترن بالكالسيوم ليكوّنا معدن الأسنان.',
  'Helps you absorb the calcium teeth are made of.':
    'يساعدك على امتصاص الكالسيوم الذي تتكون منه الأسنان.',
  'Keeps the gums that hold your teeth healthy.':
    'يحافظ على صحة اللثة التي تثبّت أسنانك.',
  'Mouth bacteria turn sugar into acid that eats away enamel.':
    'بكتيريا الفم تحوّل السكر إلى حمض يأكل المينا.',
  'Seven vertebrae hold up your head, which weighs about 5 kg. The top two, the atlas and the axis, let you nod and turn your head, and small holes in their sides carry arteries up to the back of the brain.':
    'سبع فقرات تحمل رأسك الذي يزن نحو 5 كغ. العليان، الأطلس والمحور، تتيحان لك الإيماء وإدارة الرأس، وثقوب صغيرة في جانبيهما تمرّر شرايين صاعدة إلى مؤخرة الدماغ.',
  'Twelve vertebrae in the upper and middle back, one for each pair of ribs. Joined to the ribs, this part of the spine is stiffer than the neck or lower back, which helps shield the heart and lungs.':
    'اثنتا عشرة فقرة في أعلى الظهر ومنتصفه، واحدة لكل زوج من الأضلاع. ولأنها متصلة بالأضلاع، فهذا الجزء من العمود الفقري أصلب من الرقبة وأسفل الظهر، ما يساعد على حماية القلب والرئتين.',
  'The five largest vertebrae, built to carry the weight of everything above them. The discs between them take a lot of load, which is why the lower back is the most common place for back pain and slipped discs.':
    'أكبر خمس فقرات، مبنية لتحمل وزن كل ما فوقها. والأقراص بينها تتحمل حملًا كبيرًا، ولهذا أسفل الظهر هو أكثر مكان شيوعًا لآلام الظهر والانزلاق الغضروفي.',
  'The sacrum is five vertebrae fused into one triangular bone that joins the spine to the pelvis. Below it, the coccyx or tailbone is a few tiny fused vertebrae that anchor the muscles of the pelvic floor.':
    'العجز خمس فقرات ملتحمة في عظمة مثلثة واحدة تربط العمود الفقري بالحوض. وتحته العصعص، بضع فقرات صغيرة ملتحمة تثبّت عضلات قاع الحوض.',
  'Twelve pairs of ribs curve from the spine around to the front. The top seven pairs join the breastbone through flexible cartilage, so the chest can expand when you breathe; the last two pairs, the floating ribs, don’t reach the front at all.':
    'اثنا عشر زوجًا من الأضلاع تنحني من العمود الفقري حول الجسم إلى الأمام. الأزواج السبعة العليا تتصل بعظمة القص عبر غضروف مرن، فيتمدد الصدر حين تتنفس، والزوجان الأخيران، الأضلاع العائمة، لا يصلان إلى الأمام إطلاقًا.',
  'The breastbone, a flat bone at the front of the chest where the upper ribs attach. Like other flat bones, it’s filled with red marrow, which keeps making blood cells throughout life.':
    'عظمة القص، عظمة مسطحة في مقدمة الصدر تتصل بها الأضلاع العليا. ومثل العظام المسطحة الأخرى، تمتلئ بالنخاع الأحمر الذي يواصل صنع خلايا الدم طوال الحياة.',
  'The main mineral that makes the bone hard.':
    'المعدن الرئيسي الذي يجعل العظم صلبًا.',
  'Lets your gut absorb the calcium bone is made of.':
    'يتيح لأمعائك امتصاص الكالسيوم الذي يتكون منه العظم.',
  'Its red marrow uses iron to build hemoglobin for new red blood cells.':
    'يستخدم نخاعها الأحمر الحديد لبناء الهيموغلوبين لخلايا الدم الحمراء الجديدة.',
  'Needed by the marrow to make new blood cells.':
    'يحتاجه النخاع لصنع خلايا دم جديدة.',
  'Needed by the marrow to make healthy red blood cells.':
    'يحتاجه النخاع لصنع خلايا دم حمراء سليمة.',
  'The collarbone is the only bony link between the arm and the trunk, holding the shoulder out to the side. It’s one of the most often broken bones, usually from a fall onto the shoulder or an outstretched hand.':
    'الترقوة هي الصلة العظمية الوحيدة بين الذراع والجذع، وتُبقي الكتف ممتدًا إلى الجانب. وهي من أكثر العظام تعرضًا للكسر، عادة من السقوط على الكتف أو على يد ممدودة.',
  'The shoulder blade, a flat triangle that glides over the back of the ribs. Seventeen muscles attach to it, including the rotator cuff, so it steers every movement of the shoulder.':
    'لوح الكتف، مثلث مسطح ينزلق فوق خلف الأضلاع. تتصل به سبع عشرة عضلة، منها الكفة المدوّرة، لذا يوجّه كل حركة للكتف.',
  'The upper-arm bone. Its rounded head sits in a shallow socket of the shoulder blade, giving the shoulder the widest range of motion of any joint, but also the least stability. The “funny bone” is a nerve running past its elbow end.':
    'عظم العضد. يستقر رأسه المستدير في تجويف ضحل في لوح الكتف، ما يعطي الكتف أوسع مدى حركة بين المفاصل، لكن أقلها ثباتًا. و«عظمة الكوع المضحكة» هي في الحقيقة عصب يمر قرب طرفه عند المرفق.',
  'The forearm bone on the thumb side. It rolls around the ulna so you can turn your palm up and down. Its lower end is the most often broken bone in the arm, usually from a fall onto the hand.':
    'عظم الساعد في جهة الإبهام. يدور حول الزند لتتمكن من قلب كفك إلى الأعلى والأسفل. وطرفه السفلي أكثر عظام الذراع تعرضًا للكسر، عادة من السقوط على اليد.',
  'The forearm bone on the little-finger side. Its hooked upper end forms the point of the elbow and locks around the humerus like a hinge.':
    'عظم الساعد في جهة الخنصر. طرفه العلوي المعقوف يكوّن رأس المرفق ويلتف حول عظم العضد كالمفصلة.',
  'Each hand has 27 bones: 8 small carpals in the wrist, 5 metacarpals in the palm and 14 phalanges in the fingers. Your two hands and two feet together hold more than half the bones in your body.':
    'في كل يد 27 عظمة: 8 عظام رسغية صغيرة، و5 عظام مشطية في الكف، و14 سُلامية في الأصابع. ويداك وقدماك معًا تضم أكثر من نصف عظام جسمك.',
  'Each hip bone is three bones, the ilium, ischium and pubis, that fuse by early adulthood. With the sacrum they form the pelvis, which passes the weight of your upper body to your legs. It holds a large share of your red bone marrow, where blood cells are made.':
    'كل عظم ورك ثلاث عظام، الحرقفة والإسك والعانة، تلتحم مع بداية البلوغ. ومع العجز تكوّن الحوض الذي ينقل وزن الجزء العلوي من جسمك إلى ساقيك. ويضم جزءًا كبيرًا من نخاع العظم الأحمر حيث تُصنع خلايا الدم.',
  'The thigh bone, the longest and strongest bone in the body, about a quarter of your height. Its ball-shaped head fits deep into the hip socket. A “broken hip” is usually a break near the top of the femur, most often in older people with weak bones.':
    'عظم الفخذ، أطول عظام الجسم وأقواها، ويبلغ نحو ربع طولك. يستقر رأسه الكروي عميقًا في تجويف الورك. و«كسر الورك» عادة كسر قرب أعلى عظم الفخذ، وأكثر ما يحدث لدى كبار السن ذوي العظام الضعيفة.',
  'The kneecap is a bone that sits inside the tendon of the thigh muscles. It works like a pulley, giving them more leverage to straighten the knee, and shields the front of the joint.':
    'الرضفة (صابونة الركبة) عظمة تقع داخل وتر عضلات الفخذ. تعمل كالبكرة فتمنحها رافعة أكبر لمدّ الركبة، وتحمي مقدمة المفصل.',
  'The shin bone carries almost all of your weight from the knee to the ankle. Its front edge lies just under the skin, which is why a knock to the shin hurts so much.':
    'عظم القصبة يحمل كل وزنك تقريبًا من الركبة إلى الكاحل. وحافته الأمامية تحت الجلد مباشرة، ولهذا تؤلم الضربة على القصبة كثيرًا.',
  'The thin bone on the outside of the lower leg. It carries little weight; it mainly anchors muscles and forms the outer knob of the ankle.':
    'العظم الرفيع على الجانب الخارجي من أسفل الساق. يحمل وزنًا قليلًا، وعمله الرئيسي تثبيت العضلات وتكوين النتوء الخارجي للكاحل.',
  'Each foot has 26 bones and about 30 joints, arranged in arches that work like springs when you walk and run. The heel bone, the calcaneus, is the largest.':
    'في كل قدم 26 عظمة ونحو 30 مفصلًا، مرتبة في أقواس تعمل كالنوابض حين تمشي وتجري. وعظم الكعب (العقب) أكبرها.',
  'The largest lobe, behind your forehead. It plans, makes decisions, controls impulses and keeps your attention, and the strip at its back, the motor cortex, sends the commands that move your muscles. It’s the last part of the brain to finish maturing, in your mid-20s.':
    'أكبر الفصوص، خلف جبهتك. يخطط ويتخذ القرارات ويتحكم في الاندفاعات ويحافظ على انتباهك، والشريط في مؤخرته، القشرة الحركية، يرسل الأوامر التي تحرّك عضلاتك. وهو آخر أجزاء الدماغ اكتمالًا، في منتصف العشرينيات.',
  'At the top of the head, behind the frontal lobe. It processes touch, temperature and pain, and builds your sense of where your body is in space, which lets you reach for things without looking.':
    'في أعلى الرأس خلف الفص الجبهي. يعالج اللمس والحرارة والألم، ويبني إحساسك بمكان جسمك في الفراغ، ما يتيح لك مدّ يدك إلى الأشياء دون النظر.',
  'On each side, by the ears. It processes sound, helps you understand language and recognize faces, and holds the hippocampus, which turns experiences into new memories.':
    'على كل جانب قرب الأذنين. يعالج الصوت، ويساعدك على فهم اللغة والتعرف على الوجوه، ويضم الحُصين الذي يحوّل التجارب إلى ذكريات جديدة.',
  'At the back of the head: the brain’s visual center. It turns the signals from your eyes into shapes, colors and movement, which is why a hard knock to the back of the head can make you “see stars”.':
    'في مؤخرة الرأس: مركز الإبصار في الدماغ. يحوّل الإشارات القادمة من عينيك إلى أشكال وألوان وحركة، ولهذا قد تجعلك ضربة قوية على مؤخرة الرأس «ترى النجوم».',
  'A ring of brain on the inner side of each half, wrapped around its center. It’s part of the limbic system, which links emotions, memory and motivation.':
    'حلقة من الدماغ على الجهة الداخلية لكل نصف، ملتفة حول مركزه. وهي جزء من الجهاز الحوفي الذي يربط العواطف والذاكرة والدافعية.',
  'Folded deep inside the side of the brain, hidden under the other lobes. It senses the state of your body, like a racing heart or an empty stomach, and is involved in taste, disgust and empathy.':
    'مطوية عميقًا داخل جانب الدماغ، مختبئة تحت الفصوص الأخرى. تستشعر حالة جسمك، مثل تسارع القلب أو فراغ المعدة، وتشارك في التذوق والاشمئزاز والتعاطف.',
  'The “little brain” at the back, under the main lobes. It fine-tunes movement, balance and posture, and helps you learn skills like riding a bike. It holds more than half of all the brain’s nerve cells.':
    '«الدماغ الصغير» في الخلف تحت الفصوص الرئيسية. يضبط الحركة والتوازن والوضعية بدقة، ويساعدك على تعلم المهارات مثل ركوب الدراجة. ويضم أكثر من نصف خلايا الدماغ العصبية كلها.',
  'Joins the brain to the spinal cord and runs what you never have to think about: breathing, heart rate, blood pressure, swallowing and sleep. Most of the nerves of the face and head start here.':
    'يربط الدماغ بالحبل الشوكي ويدير ما لا تحتاج أبدًا إلى التفكير فيه: التنفس ونبض القلب وضغط الدم والبلع والنوم. ومعظم أعصاب الوجه والرأس تبدأ من هنا.',
  'A bundle of nerves about 45 cm long, protected inside the spine. It carries signals between the brain and the body, and handles fast reflexes on its own, like pulling your hand away from something hot.':
    'حزمة من الأعصاب بطول نحو 45 سم، محمية داخل العمود الفقري. تنقل الإشارات بين الدماغ والجسم، وتتولى بنفسها ردود الفعل السريعة، مثل سحب يدك بعيدًا عن شيء ساخن.',
  'Keeps the protective coating of nerves healthy. Running low can cause numbness and tingling.':
    'يحافظ على صحة الغلاف الواقي للأعصاب. ونقصه قد يسبب خدرًا ووخزًا.',
  'Nerve cells need it to turn glucose into energy.':
    'تحتاجه الخلايا العصبية لتحويل الغلوكوز إلى طاقة.',
  'Helps make the messengers nerves use. Very high doses from supplements can harm nerves, though.':
    'يساعد على صنع المراسيل التي تستخدمها الأعصاب. لكن الجرعات العالية جدًا من المكملات قد تضر الأعصاب.',
  'Protects nerve cell membranes from damage.':
    'يحمي أغشية الخلايا العصبية من التلف.',
  'The longest and widest nerve in the body, about as thick as a thumb where it starts. It runs from the lower back down the back of each leg and controls most of the leg’s muscles. Pain shooting down the leg when it’s pinched is called sciatica.':
    'أطول أعصاب الجسم وأعرضها، بسماكة الإبهام تقريبًا عند بدايته. يمتد من أسفل الظهر نزولًا على خلف كل ساق ويتحكم في معظم عضلات الساق. والألم الذي ينطلق نزولًا في الساق حين يُضغط يسمى عرق النسا.',
  'Runs down the middle of the arm into the hand, where it moves the thumb and gives feeling to the thumb and first fingers. At the wrist it passes through the narrow carpal tunnel, where swelling can squeeze it and cause tingling and numbness.':
    'يمتد في منتصف الذراع إلى اليد، حيث يحرّك الإبهام ويعطي الإحساس للإبهام والأصابع الأولى. وعند الرسغ يمر عبر النفق الرسغي الضيق، حيث قد يضغطه التورم فيسبب وخزًا وخدرًا.',
  'The tough white outer coat that gives the eye its shape and protects what’s inside. It’s made mostly of collagen, and the six muscles that move the eye attach to it.':
    'الغلاف الخارجي الأبيض المتين الذي يعطي العين شكلها ويحمي ما بداخلها. يتكون أساسًا من الكولاجين، وتتصل به العضلات الست التي تحرّك العين.',
  'Needed to make collagen, the main material of the sclera.':
    'ضروري لصنع الكولاجين، المادة الرئيسية للصُّلبة.',
  'Provides the building blocks for collagen.':
    'يوفّر لبنات بناء الكولاجين.',
  'The clear dome at the front of the eye. It does about two-thirds of the eye’s focusing and has no blood vessels: it takes oxygen straight from the air and nutrients from tears and the fluid behind it.':
    'القبة الشفافة في مقدمة العين. تقوم بنحو ثلثي تركيز العين وليس فيها أوعية دموية: تأخذ الأكسجين مباشرة من الهواء والغذاء من الدموع والسائل خلفها.',
  'Keeps the cornea and the tear film moist and healthy. A severe lack can scar the cornea, a leading cause of preventable blindness in children worldwide.':
    'يحافظ على رطوبة القرنية وطبقة الدموع وصحتهما. والنقص الشديد قد يترك ندبة في القرنية، وهو سبب رئيسي للعمى الذي يمكن الوقاية منه لدى الأطفال في العالم.',
  'Helps your body use vitamin A.':
    'يساعد جسمك على استخدام فيتامين أ.',
  'The colored ring of muscle that widens and narrows the pupil to control how much light gets in. Its pattern is unique to you, and even differs between your two eyes.':
    'حلقة العضلة الملونة التي توسّع البؤبؤ وتضيّقه للتحكم في كمية الضوء الداخل. نقشها فريد لك، بل ويختلف بين عينيك.',
  'A clear, flexible disc behind the iris that changes shape to focus near or far. It stiffens with age, which is why most people need reading glasses after about 40, and clouds over in a cataract.':
    'قرص شفاف مرن خلف القزحية يغيّر شكله للتركيز على القريب أو البعيد. يتصلب مع العمر، ولهذا يحتاج معظم الناس إلى نظارات قراءة بعد سن الأربعين تقريبًا، ويتعكر في حالة الماء الأبيض (الساد).',
  'The lens holds a lot of vitamin C, an antioxidant that helps protect its proteins.':
    'تحتوي العدسة على الكثير من فيتامين ج، وهو مضاد أكسدة يساعد على حماية بروتيناتها.',
  'Another antioxidant that helps protect the lens.':
    'مضاد أكسدة آخر يساعد على حماية العدسة.',
  'Helps keep vision normal.':
    'يساعد على بقاء الرؤية طبيعية.',
  'A thin layer of light-sensing cells lining the back of the eye: rods for dim light and cones for color and detail. Its center, the macula, gives you sharp central vision, and collects pigments from leafy greens and egg yolks (lutein and zeaxanthin).':
    'طبقة رقيقة من الخلايا الحساسة للضوء تبطّن مؤخرة العين: العصي للضوء الخافت والمخاريط للألوان والتفاصيل. مركزها، البقعة الصفراء، يعطيك رؤية مركزية حادة، ويجمع أصباغًا من الخضروات الورقية وصفار البيض (اللوتين والزياكسانثين).',
  'Forms rhodopsin, the pigment rods use to see in dim light. Night blindness is an early sign of too little.':
    'يكوّن الرودوبسين، الصبغة التي تستخدمها العصي للرؤية في الضوء الخافت. والعشى الليلي علامة مبكرة على نقصه.',
  'DHA is a major building block of the retina’s light-sensing cells.':
    'DHA لبنة رئيسية في بناء الخلايا الحساسة للضوء في الشبكية.',
  'Concentrated in the retina, where it helps use vitamin A.':
    'يتركز في الشبكية حيث يساعد على استخدام فيتامين أ.',
  'About a million nerve fibers carrying signals from each retina to the brain. Where it leaves the eye there are no light-sensing cells, so each eye has a small blind spot that your brain quietly fills in.':
    'نحو مليون ليف عصبي ينقل الإشارات من كل شبكية إلى الدماغ. وحيث يخرج من العين لا توجد خلايا حساسة للضوء، فلكل عين بقعة عمياء صغيرة يملؤها دماغك بهدوء.',
  'Keeps the nerve’s protective coating healthy. A severe lack can harm vision.':
    'يحافظ على صحة الغلاف الواقي للعصب. والنقص الشديد قد يضر الرؤية.',
  'A butterfly-shaped gland at the front of the neck, below the Adam’s apple. Its hormones, T4 and T3, set how fast your cells use energy, affecting heart rate, body temperature, weight and mood. It needs iodine to make them, which comes mainly from iodized salt, dairy and seafood.':
    'غدة على شكل فراشة في مقدمة الرقبة تحت تفاحة آدم. هرموناتها T4 وT3 تحدد سرعة استخدام خلاياك للطاقة، فتؤثر في نبض القلب وحرارة الجسم والوزن والمزاج. وتحتاج اليود لصنعها، ويأتي أساسًا من الملح المعالج باليود والألبان والمأكولات البحرية.',
  'Needed by the enzymes that switch T4 into its active form, T3.':
    'تحتاجه الإنزيمات التي تحوّل T4 إلى شكله النشط T3.',
  'The enzyme that makes thyroid hormone needs iron to work.':
    'الإنزيم الذي يصنع هرمون الغدة الدرقية يحتاج الحديد ليعمل.',
  'Collects the oxygen-poor blood coming back from the body through the venae cavae. Its wall holds the sinoatrial node, the heart’s natural pacemaker, which sets off every heartbeat.':
    'يجمع الدم الفقير بالأكسجين العائد من الجسم عبر الوريدين الأجوفين. وفي جداره العقدة الجيبية الأذينية، ناظمة القلب الطبيعية التي تطلق كل نبضة.',
  'Keeps the electrical signals that start each heartbeat steady.':
    'يحافظ على ثبات الإشارات الكهربائية التي تبدأ كل نبضة.',
  'Helps keep a regular heart rhythm.':
    'يساعد على انتظام نبض القلب.',
  'Each heartbeat is triggered by calcium moving into the heart’s muscle cells.':
    'كل نبضة قلب تنطلق بدخول الكالسيوم إلى خلايا عضلة القلب.',
  'Pumps oxygen-poor blood into the lungs to pick up oxygen. The lungs are close by and need little pressure, so its wall is much thinner than the left ventricle’s.':
    'يضخ الدم الفقير بالأكسجين إلى الرئتين ليحمل الأكسجين. الرئتان قريبتان ولا تحتاجان ضغطًا كبيرًا، لذا جداره أرق بكثير من جدار البطين الأيسر.',
  'Receives oxygen-rich blood from the lungs and passes it down to the left ventricle. It’s where atrial fibrillation, the most common irregular heartbeat, usually starts.':
    'يستقبل الدم الغني بالأكسجين من الرئتين ويمرّره إلى البطين الأيسر. ومنه يبدأ عادة الرجفان الأذيني، أكثر اضطرابات نبض القلب شيوعًا.',
  'Keeps the heart’s electrical signals steady.':
    'يحافظ على ثبات الإشارات الكهربائية للقلب.',
  'EPA and DHA support normal heart function.':
    'EPA وDHA يدعمان عمل القلب الطبيعي.',
  'The heart’s strongest chamber. Its thick wall pumps oxygen-rich blood into the aorta and around the whole body, about 70 ml with every beat. Years of high blood pressure make it work harder and thicken.':
    'أقوى حجرات القلب. جداره السميك يضخ الدم الغني بالأكسجين إلى الأبهر وإلى الجسم كله، نحو 70 مل مع كل نبضة. وسنوات من ارتفاع ضغط الدم تجعله يعمل أكثر ويزداد سماكة.',
  'Helps keep blood pressure down, so the ventricle doesn’t have to push as hard.':
    'يساعد على خفض ضغط الدم، فلا يضطر البطين إلى الدفع بقوة كبيرة.',
  'Helps the heart muscle contract and relax with a steady rhythm.':
    'يساعد عضلة القلب على الانقباض والارتخاء بإيقاع ثابت.',
  'The hard-working heart muscle needs it to make energy.':
    'تحتاجه عضلة القلب الدؤوبة لصنع الطاقة.',
  'Too much raises blood pressure, making the heart work harder.':
    'الإفراط فيه يرفع ضغط الدم فيجعل القلب يعمل أكثر.',
  'Wrap around the heart and feed its own muscle. When fatty plaque narrows one, the muscle beyond it gets too little oxygen, which causes chest pain (angina); when a clot blocks it, that’s a heart attack.':
    'تلتف حول القلب وتغذّي عضلته نفسها. حين تضيّق اللويحات الدهنية أحدها، تحصل العضلة خلفه على أكسجين أقل من حاجتها فيحدث ألم الصدر (الذبحة الصدرية)، وحين تسده جلطة تحدث النوبة القلبية.',
  'Helps keep blood pressure in a healthy range.':
    'يساعد على إبقاء ضغط الدم في نطاق صحي.',
  'Soluble fiber helps lower LDL cholesterol, the kind that builds plaque.':
    'الألياف الذائبة تساعد على خفض الكوليسترول الضار LDL، النوع الذي يكوّن اللويحات.',
  'EPA and DHA support normal heart and blood vessel function.':
    'EPA وDHA يدعمان عمل القلب والأوعية الدموية الطبيعي.',
  'Too much raises blood pressure, which strains artery walls.':
    'الإفراط فيه يرفع ضغط الدم، ما يُجهد جدران الشرايين.',
  'Raises LDL cholesterol, which can build up as plaque.':
    'يرفع الكوليسترول الضار LDL الذي قد يتراكم على هيئة لويحات.',
  'Raises LDL and lowers HDL cholesterol.':
    'يرفع الكوليسترول الضار LDL ويخفض النافع HDL.',
  'The body’s largest artery, about 2.5 cm across, arching up from the left ventricle and down through the chest and belly. Its stretchy walls absorb the surge of each heartbeat and keep blood flowing between beats.':
    'أكبر شريان في الجسم، بقطر نحو 2.5 سم، يتقوس صاعدًا من البطين الأيسر ثم نازلًا عبر الصدر والبطن. جدرانه المرنة تمتص اندفاع كل نبضة وتبقي الدم متدفقًا بين النبضات.',
  'Needed to make the collagen that keeps vessel walls strong.':
    'ضروري لصنع الكولاجين الذي يحافظ على قوة جدران الأوعية.',
  'Needed to link the collagen and elastic fibers that make vessel walls strong and stretchy.':
    'ضروري لربط ألياف الكولاجين والألياف المرنة التي تجعل جدران الأوعية قوية ومرنة.',
  'Provides the building blocks for collagen and elastin.':
    'يوفّر لبنات بناء الكولاجين والإيلاستين.',
  'Carry oxygen-poor blood from the right ventricle to the lungs. After birth they’re the only arteries carrying blood low in oxygen: “artery” means a vessel leading away from the heart, whatever it carries.':
    'تنقل الدم الفقير بالأكسجين من البطين الأيمن إلى الرئتين. وبعد الولادة تكون الشرايين الوحيدة التي تحمل دمًا فقيرًا بالأكسجين: فكلمة «شريان» تعني وعاءً يخرج من القلب، أيًا كان ما يحمله.',
  'Run up each side of the neck to supply the brain, face and scalp; you can feel their pulse beside the windpipe. Plaque building up here is a common cause of stroke.':
    'تصعد على جانبي الرقبة لتغذية الدماغ والوجه وفروة الرأس، ويمكنك أن تحس بنبضها بجانب القصبة الهوائية. وتراكم اللويحات هنا سبب شائع للسكتة الدماغية.',
  'The subclavian artery runs under the collarbone and becomes the axillary artery in the armpit, carrying blood to the whole arm. On the left it branches straight off the aorta; on the right, off a short trunk shared with the carotid artery.':
    'يمر الشريان تحت الترقوي تحت الترقوة ويصبح الشريان الإبطي في الإبط، فينقل الدم إلى الذراع كلها. على اليسار يتفرع مباشرة من الأبهر، وعلى اليمين من جذع قصير يشترك فيه مع الشريان السباتي.',
  'The main artery of the upper arm, running along the inside of the biceps. A blood-pressure cuff squeezes it, and the pulse is checked at the inside of the elbow.':
    'الشريان الرئيسي للعضد، يمتد على الجهة الداخلية لذات الرأسين. يضغطه كُم قياس ضغط الدم، ويُفحص النبض على الجهة الداخلية للمرفق.',
  'Below the elbow the brachial artery splits into these two, one along each side of the forearm. They join again in arches in the palm that feed the fingers. The pulse you feel at the wrist is the radial artery.':
    'تحت المرفق ينقسم الشريان العضدي إلى هذين الشريانين، واحد على كل جانب من الساعد. ثم يلتقيان مجددًا في أقواس في الكف تغذّي الأصابع. والنبض الذي تحس به عند الرسغ هو الشريان الكعبري.',
  'In the lower belly the aorta splits into two iliac arteries, one for each side. Their branches feed the bladder and other pelvic organs, then continue into each leg as the femoral artery.':
    'في أسفل البطن ينقسم الأبهر إلى شريانين حرقفيين، واحد لكل جانب. وفروعهما تغذّي المثانة وأعضاء الحوض الأخرى، ثم يستمران إلى كل ساق باسم الشريان الفخذي.',
  'The main artery of the thigh, starting in the groin, where you can feel its pulse. Doctors often thread a catheter through it to reach the heart.':
    'الشريان الرئيسي للفخذ، يبدأ من الأربية حيث يمكنك أن تحس بنبضه. وكثيرًا ما يمرر الأطباء القسطرة عبره للوصول إلى القلب.',
  'The popliteal artery runs behind the knee, then splits into the tibial arteries that feed the lower leg and foot; the pulse on top of the foot comes from one of them. When plaque narrows them, calves can ache while walking.':
    'يمر الشريان المأبضي خلف الركبة ثم ينقسم إلى الشرايين الظنبوبية التي تغذّي أسفل الساق والقدم، ونبض ظهر القدم يأتي من أحدها. وحين تضيّقها اللويحات قد تؤلم السمانة أثناء المشي.',
  'The two largest veins. The superior vena cava brings blood back from the head and arms, and the inferior vena cava from the legs and belly; both empty into the right atrium.':
    'أكبر وريدين في الجسم. الوريد الأجوف العلوي يعيد الدم من الرأس والذراعين، والسفلي من الساقين والبطن، وكلاهما يصبّ في الأذين الأيمن.',
  'Drain blood from the brain, face and neck back toward the heart. The external jugular can be seen on the side of the neck when you strain or lie flat.':
    'تصرّف الدم من الدماغ والوجه والرقبة عائدة به إلى القلب. ويمكن رؤية الوريد الوداجي الخارجي على جانب الرقبة حين تجهد أو تستلقي مستويًا.',
  'The cephalic and basilic veins run just under the skin of the arm, while the brachial veins run deeper beside the artery. The vein at the inside of the elbow is where blood is most often drawn.':
    'الوريدان الرأسي والقاعدي يمتدان تحت جلد الذراع مباشرة، بينما تمتد الأوردة العضدية أعمق بجانب الشريان. والوريد عند الجهة الداخلية للمرفق هو أكثر مكان يُسحب منه الدم.',
  'Collect blood from the legs and pelvis and join to form the inferior vena cava. The left one passes behind an artery that can press on it, one reason clots form a little more often in the left leg.':
    'تجمع الدم من الساقين والحوض وتلتقي لتكوّن الوريد الأجوف السفلي. والأيسر منها يمر خلف شريان قد يضغط عليه، وهذا أحد أسباب تكوّن الجلطات أكثر قليلًا في الساق اليسرى.',
  'The main vein of the thigh, running beside the femoral artery. It’s a common place for deep vein thrombosis, a blood clot that can break off and travel to the lungs.':
    'الوريد الرئيسي للفخذ، يمتد بجانب الشريان الفخذي. وهو مكان شائع للخثار الوريدي العميق، جلطة دموية قد تنفصل وتنتقل إلى الرئتين.',
  'The great saphenous vein, the longest in the body, runs just under the skin from the foot up the inside of the leg. Weak valves in it cause varicose veins, and surgeons often use it for heart bypass grafts.':
    'الوريد الصافن الكبير، أطول وريد في الجسم، يمتد تحت الجلد مباشرة من القدم صعودًا على الجهة الداخلية للساق. وضعف صماماته يسبب الدوالي، وكثيرًا ما يستخدمه الجراحون في عمليات تحويل مسار الشرايين التاجية.',
  'Deep veins of the knee and lower leg. Your calf muscles squeeze them with each step, pumping blood back up toward the heart; sitting still for hours slows this, which is why long flights raise the risk of clots.':
    'أوردة عميقة في الركبة وأسفل الساق. تعصرها عضلات السمانة مع كل خطوة فتضخ الدم صعودًا نحو القلب، والجلوس دون حركة لساعات يبطئ ذلك، ولهذا تزيد الرحلات الجوية الطويلة خطر الجلطات.',
  'The larger part of the liver, under the right ribs. The liver has hundreds of jobs: it stores sugar, iron and vitamins A, D and B12, makes bile and the proteins that clot blood, and breaks down alcohol, medicines and waste. It can regrow after losing part of itself.':
    'الجزء الأكبر من الكبد، تحت الأضلاع اليمنى. للكبد مئات الوظائف: يخزّن السكر والحديد والفيتامينات أ ود وب12، ويصنع العصارة الصفراوية والبروتينات التي تخثّر الدم، ويفكك الكحول والأدوية والفضلات. ويستطيع أن ينمو من جديد بعد فقدان جزء منه.',
  'Needed to move fat out of the liver. Too little can lead to fatty liver.':
    'ضروري لإخراج الدهون من الكبد. ونقصه قد يؤدي إلى الكبد الدهني.',
  'Provides the amino acids the liver uses to make blood proteins and repair itself.':
    'يوفّر الأحماض الأمينية التي يستخدمها الكبد لصنع بروتينات الدم وإصلاح نفسه.',
  'Lots of added sugar, especially fructose, is turned into fat in the liver.':
    'الكثير من السكر المضاف، خاصة الفركتوز، يتحول إلى دهون في الكبد.',
  'Diets high in it are linked to more fat building up in the liver.':
    'الأنظمة الغذائية الغنية بها مرتبطة بتراكم مزيد من الدهون في الكبد.',
  'Reaches across to the left, over the stomach, and works just like the right lobe. The lobes are divided along the blood vessels that feed them, which is how surgeons can safely remove part of the liver.':
    'يمتد نحو اليسار فوق المعدة ويعمل تمامًا مثل الفص الأيمن. والفصوص مقسّمة على امتداد الأوعية الدموية التي تغذيها، وهكذا يستطيع الجراحون إزالة جزء من الكبد بأمان.',
  'A small lobe at the back of the liver, beside the inferior vena cava. It drains straight into the vena cava, so it’s sometimes spared when the rest of the liver is damaged.':
    'فص صغير في مؤخرة الكبد بجانب الوريد الأجوف السفلي. يصبّ مباشرة في الوريد الأجوف، لذا ينجو أحيانًا حين يتضرر بقية الكبد.',
  'A small pouch under the liver that stores and concentrates bile. After a fatty meal it squeezes bile into the gut to help digest fat and absorb vitamins A, D, E and K. Gallstones form when bile holds too much cholesterol.':
    'كيس صغير تحت الكبد يخزّن العصارة الصفراوية ويركّزها. بعد وجبة دسمة يعصرها في الأمعاء للمساعدة على هضم الدهون وامتصاص الفيتامينات أ ود وهـ وك. وتتكون الحصوات حين تحتوي العصارة على كوليسترول زائد.',
  'Diets high in fiber are linked to fewer gallstones.':
    'الأنظمة الغذائية الغنية بالألياف مرتبطة بحصوات مرارة أقل.',
  'A muscular tube about 25 cm long. Waves of muscle push food down to the stomach, so you could even swallow upside down. A ring of muscle at the bottom keeps acid out; when it leaks, you feel heartburn.':
    'أنبوب عضلي بطول نحو 25 سم. موجات من العضلات تدفع الطعام إلى المعدة، حتى إنك تستطيع البلع وأنت مقلوب. وحلقة عضلية في أسفله تمنع الحمض من الصعود، وحين تتسرب تشعر بحرقة المعدة.',
  'A stretchy bag that can hold more than a liter. Its acid kills germs and starts breaking down protein, and its lining makes intrinsic factor, without which you can’t absorb vitamin B12. A layer of mucus keeps the acid from digesting the stomach itself.':
    'كيس مرن يتسع لأكثر من لتر. حمضه يقتل الجراثيم ويبدأ تفكيك البروتين، وبطانته تصنع العامل الداخلي الذي لا تستطيع امتصاص فيتامين ب12 دونه. وطبقة من المخاط تمنع الحمض من هضم المعدة نفسها.',
  'Can only be absorbed with intrinsic factor from the stomach. Older age and acid-lowering medicines can make that harder.':
    'لا يُمتص إلا بالعامل الداخلي من المعدة. والتقدم في العمر وأدوية خفض الحمض قد تصعّب ذلك.',
  'Helps absorb iron from plant foods in the same meal.':
    'يساعد على امتصاص الحديد من الأطعمة النباتية في الوجبة نفسها.',
  'The first 25 cm of the small intestine. Bile from the gallbladder and enzymes from the pancreas pour in here to break down fat, protein and carbohydrates. It’s also where most iron and much of your calcium are absorbed.':
    'أول 25 سم من الأمعاء الدقيقة. هنا تصب العصارة الصفراوية من المرارة والإنزيمات من البنكرياس لتفكيك الدهون والبروتين والكربوهيدرات. وهنا أيضًا يُمتص معظم الحديد وكثير من الكالسيوم.',
  'Mostly absorbed here. Vitamin C in the same meal helps; tea and coffee get in the way.':
    'يُمتص معظمه هنا. فيتامين ج في الوجبة نفسها يساعد، والشاي والقهوة يعيقان.',
  'Much of it is absorbed here.':
    'يُمتص كثير منه هنا.',
  'Switches on calcium absorption in the gut.':
    'ينشّط امتصاص الكالسيوم في الأمعاء.',
  'About 6 meters of tube lined with tiny finger-like villi, giving it a surface of about 30 square meters to absorb most of your nutrients. Its lining renews itself every few days, and its last part, the ileum, takes up vitamin B12.':
    'نحو 6 أمتار من الأنابيب مبطنة بزغابات صغيرة كالأصابع، تمنحها مساحة سطح تقارب 30 مترًا مربعًا لامتصاص معظم عناصرك الغذائية. تتجدد بطانتها كل بضعة أيام، وجزؤها الأخير، اللفائفي، يمتص فيتامين ب12.',
  'Keeps the gut lining healthy.':
    'يحافظ على صحة بطانة الأمعاء.',
  'Helps the lining renew itself and keep a tight barrier.':
    'يساعد البطانة على التجدد والحفاظ على حاجز محكم.',
  'Provides the building blocks for the constantly renewing lining.':
    'يوفّر لبنات بناء البطانة التي تتجدد باستمرار.',
  'Absorbed at the very end of the small intestine.':
    'يُمتص في آخر الأمعاء الدقيقة تمامًا.',
  'A finger-sized pouch hanging off the start of the large intestine. Once thought useless, it may store helpful gut bacteria that restock the colon after an illness. Appendicitis, when it gets blocked and inflamed, needs urgent care.':
    'كيس بحجم الإصبع يتدلى من بداية الأمعاء الغليظة. ظُن يومًا أنه بلا فائدة، لكنه قد يخزّن بكتيريا أمعاء مفيدة تعيد تعبئة القولون بعد المرض. والتهاب الزائدة، حين تنسد وتلتهب، يحتاج رعاية عاجلة.',
  'Low-fiber diets have been linked to appendicitis, though the evidence is mixed.':
    'رُبطت الأنظمة الغذائية قليلة الألياف بالتهاب الزائدة، وإن كانت الأدلة متضاربة.',
  'The start of the large intestine, rising up the right side of the belly. It absorbs water and salts from what’s left of your food, while its trillions of bacteria ferment fiber into short-chain fats that feed the colon’s lining.':
    'بداية الأمعاء الغليظة، تصعد على الجانب الأيمن من البطن. تمتص الماء والأملاح مما تبقى من طعامك، بينما تخمّر تريليونات البكتيريا فيها الألياف إلى دهون قصيرة السلسلة تغذي بطانة القولون.',
  'Crosses the belly from right to left, just below the stomach. It’s the longest and most movable part of the colon; as its contents pass through, more water is absorbed and stool takes shape.':
    'يعبر البطن من اليمين إلى اليسار تحت المعدة مباشرة. وهو أطول أجزاء القولون وأكثرها حركة، ومع مرور محتوياته يُمتص مزيد من الماء ويتشكل البراز.',
  'Runs down the left side of the belly and holds stool until it’s ready to pass. Small pouches called diverticula often form along it and the sigmoid colon, especially on low-fiber diets.':
    'ينزل على الجانب الأيسر من البطن ويحتفظ بالبراز حتى يحين خروجه. وكثيرًا ما تتكون على امتداده وامتداد القولون السيني جيوب صغيرة تسمى الرتوج، خاصة مع الأنظمة قليلة الألياف.',
  'The S-shaped last part of the colon, leading to the rectum. Its strong muscular wall pushes stool along, and it’s one of the most common places for diverticular disease and colon cancer.':
    'الجزء الأخير من القولون، على شكل حرف S، ويؤدي إلى المستقيم. جداره العضلي القوي يدفع البراز، وهو من أكثر الأماكن شيوعًا لداء الرتوج وسرطان القولون.',
  'Lies behind the stomach. It makes about 1.5 liters of digestive juice a day, full of enzymes that break down fat, protein and carbohydrates, and small clusters of cells in it make insulin and glucagon, which keep your blood sugar steady.':
    'يقع خلف المعدة. يصنع نحو 1.5 لتر من العصارة الهضمية يوميًا، مليئة بالإنزيمات التي تفكك الدهون والبروتين والكربوهيدرات، وفيه تجمعات صغيرة من الخلايا تصنع الإنسولين والغلوكاغون اللذين يحافظان على ثبات سكر الدم.',
  'Slows how fast sugar reaches the blood, so the pancreas has less to answer with insulin.':
    'تبطئ سرعة وصول السكر إلى الدم، فيقل ما يحتاج البنكرياس للرد عليه بالإنسولين.',
  'Insulin is stored in the pancreas bound to zinc.':
    'يُخزَّن الإنسولين في البنكرياس مرتبطًا بالزنك.',
  'Large amounts of added sugar cause big blood-sugar swings the pancreas has to manage.':
    'الكميات الكبيرة من السكر المضاف تسبب تقلبات كبيرة في سكر الدم يضطر البنكرياس إلى ضبطها.',
  'Behind the breastbone, above the heart. Here young immune T cells learn to tell your own body from invaders. It’s most active in childhood and slowly turns to fat after puberty, but the T cells it trained last for years.':
    'خلف عظمة القص فوق القلب. هنا تتعلم الخلايا التائية المناعية الصغيرة التمييز بين جسمك والدخلاء. وهي أنشط ما تكون في الطفولة وتتحول ببطء إلى دهون بعد البلوغ، لكن الخلايا التائية التي درّبتها تبقى لسنوات.',
  'Needed for T cells to develop. The thymus shrinks quickly when zinc runs low.':
    'ضروري لنمو الخلايا التائية. وتنكمش الغدة الزعترية سريعًا حين ينخفض الزنك.',
  'Immune cells are built from protein; a severe lack shrinks the thymus.':
    'الخلايا المناعية مبنية من البروتين، والنقص الشديد يقلّص الغدة الزعترية.',
  'Helps immune cells respond to germs.':
    'يساعد الخلايا المناعية على الاستجابة للجراثيم.',
  'Under the left ribs, about the size of a fist. It filters old and damaged red blood cells out of the blood, recycles their iron, and holds white blood cells that fight germs in the blood. You can live without it, but some infections become more dangerous.':
    'تحت الأضلاع اليسرى، بحجم القبضة تقريبًا. يصفّي خلايا الدم الحمراء القديمة والتالفة من الدم ويعيد تدوير حديدها، ويحتفظ بخلايا دم بيضاء تقاوم الجراثيم في الدم. يمكنك العيش دونه، لكن بعض العدوى تصبح أخطر.',
  'The two tonsils at the back of the throat sample what you breathe and swallow, and start immune responses against germs. They’re largest in childhood and usually shrink with age.':
    'اللوزتان في مؤخرة الحلق تأخذان عينات مما تتنفسه وتبلعه، وتبدآن الاستجابات المناعية ضد الجراثيم. تكونان في أكبر حجمهما في الطفولة وعادة تصغران مع العمر.',
  'About a third of your lymph nodes are in the head and neck. Lymph nodes filter lymph, the fluid that drains from tissues, and trap germs for immune cells to attack, which is why the ones in your neck swell and feel tender during a cold or sore throat.':
    'نحو ثلث عقدك اللمفاوية في الرأس والرقبة. تصفّي العقد اللمف، السائل الذي يتصرف من الأنسجة، وتحبس الجراثيم لتهاجمها الخلايا المناعية، ولهذا تتورم عقد رقبتك وتؤلمك أثناء الزكام أو التهاب الحلق.',
  'Needed for immune cells to develop and work.':
    'ضروري لنمو الخلايا المناعية وعملها.',
  'Supports immune cells and protects them from damage.':
    'يدعم الخلايا المناعية ويحميها من التلف.',
  'Helps immune cells respond to infections.':
    'يساعد الخلايا المناعية على الاستجابة للعدوى.',
  'Antibodies and immune cells are built from protein.':
    'الأجسام المضادة والخلايا المناعية مبنية من البروتين.',
  'Mostly in the armpit, filtering lymph from the arm, the chest wall and the breast. They swell after an infected cut on the hand, and doctors check them when looking for the spread of breast cancer.':
    'معظمها في الإبط، تصفّي اللمف من الذراع وجدار الصدر والثدي. تتورم بعد جرح ملتهب في اليد، ويفحصها الأطباء عند البحث عن انتشار سرطان الثدي.',
  'Lie between the lungs and around the windpipe and heart. They filter lymph from the lungs, so they’re checked in chest infections and lung cancer.':
    'تقع بين الرئتين وحول القصبة الهوائية والقلب. تصفّي اللمف من الرئتين، لذا تُفحص في التهابات الصدر وسرطان الرئة.',
  'Hundreds of nodes in the membranes around the gut and in the pelvis. They filter lymph from the intestines, where much of the immune system is stationed to deal with everything you eat.':
    'مئات العقد في الأغشية المحيطة بالأمعاء وفي الحوض. تصفّي اللمف من الأمعاء، حيث يتمركز جزء كبير من جهاز المناعة للتعامل مع كل ما تأكله.',
  'Mostly in the groin, filtering lymph from the leg and lower belly. They can swell after an infected cut or blister on the foot or leg.':
    'معظمها في الأربية، تصفّي اللمف من الساق وأسفل البطن. قد تتورم بعد جرح أو فقاعة ملتهبة في القدم أو الساق.',
  'Bone is living tissue that is rebuilt all the time, so it needs a steady supply of minerals.':
    'العظم نسيج حي يُعاد بناؤه طوال الوقت، لذا يحتاج إلى إمداد ثابت من المعادن.',
  'The main mineral that makes bones and teeth hard.':
    'المعدن الرئيسي الذي يجعل العظام والأسنان صلبة.',
  'Lets your gut absorb calcium.':
    'يتيح لأمعائك امتصاص الكالسيوم.',
  'Activates proteins that bind calcium into bone.':
    'ينشّط البروتينات التي تثبّت الكالسيوم في العظم.',
  'Part of bone structure, and needed to use vitamin D.':
    'جزء من بنية العظم، وضروري لاستخدام فيتامين د.',
  'Pairs with calcium to form bone mineral.':
    'يقترن بالكالسيوم ليكوّنا معدن العظم.',
  'Builds the framework that minerals attach to.':
    'يبني الهيكل الذي تلتصق به المعادن.',
  'Your brain uses about a fifth of your energy and relies on several nutrients to send signals.':
    'يستهلك دماغك نحو خُمس طاقتك ويعتمد على عدة عناصر غذائية لإرسال الإشارات.',
  'DHA is a building block of brain cell membranes.':
    'DHA لبنة في بناء أغشية خلايا الدماغ.',
  'Keeps nerve cells and their protective coating healthy.':
    'يحافظ على صحة الخلايا العصبية وغلافها الواقي.',
  'Used to make acetylcholine, a messenger for memory and muscle control.':
    'يُستخدم لصنع الأسيتيل كولين، مرسال الذاكرة والتحكم بالعضلات.',
  'Helps make messengers such as serotonin and dopamine.':
    'يساعد على صنع مراسيل مثل السيروتونين والدوبامين.',
  'Helps nerve cells turn glucose into energy.':
    'يساعد الخلايا العصبية على تحويل الغلوكوز إلى طاقة.',
  'Supports normal thinking and concentration.':
    'يدعم التفكير والتركيز الطبيعيين.',
  'Seeing depends on light-sensing pigments that your body builds from nutrients.':
    'تعتمد الرؤية على أصباغ حساسة للضوء يبنيها جسمك من العناصر الغذائية.',
  'Forms the pigment that lets you see in dim light.':
    'يكوّن الصبغة التي تتيح لك الرؤية في الضوء الخافت.',
  'Helps your eyes use vitamin A.':
    'يساعد عينيك على استخدام فيتامين أ.',
  'DHA is concentrated in the retina.':
    'يتركز DHA في الشبكية.',
  'Iodine matters most for the thyroid. It comes mainly from iodized salt, dairy and seafood. We don’t have food-by-food iodine data yet.':
    'اليود أهم ما تحتاجه الغدة الدرقية. يأتي أساسًا من الملح المعالج باليود والألبان والمأكولات البحرية. وليست لدينا بعد بيانات اليود لكل طعام.',
  'Needed by the enzymes that activate thyroid hormone.':
    'تحتاجه الإنزيمات التي تنشّط هرمون الغدة الدرقية.',
  'Your heart beats about 100,000 times a day. Some nutrients help keep it and your blood pressure in good shape.':
    'ينبض قلبك نحو 100,000 مرة في اليوم. وبعض العناصر الغذائية تساعد على إبقائه وضغط دمك في حالة جيدة.',
  'Soluble fiber helps lower LDL cholesterol.':
    'الألياف الذائبة تساعد على خفض الكوليسترول الضار LDL.',
  'Helps keep a steady heart rhythm.':
    'يساعد على انتظام نبض القلب.',
  'Needed for normal heart function.':
    'ضروري لعمل القلب الطبيعي.',
  'Your lungs take in about 10,000 liters of air a day, passing oxygen into your blood and carrying carbon dioxide out.':
    'تستقبل رئتاك نحو 10,000 لتر من الهواء يوميًا، فتنقلان الأكسجين إلى دمك وتُخرجان ثاني أكسيد الكربون.',
  'An antioxidant in the thin fluid that lines the lungs.':
    'مضاد أكسدة في السائل الرقيق الذي يبطّن الرئتين.',
  'Keeps the lining of the airways healthy.':
    'يحافظ على سلامة بطانة المجاري الهوائية.',
  'Helps protect lung cells from damage.':
    'يساعد على حماية خلايا الرئة من التلف.',
  'Not smoking and staying active matter far more for your lungs than any nutrient.':
    'الامتناع عن التدخين والبقاء نشيطًا أهم لرئتيك بكثير من أي عنصر غذائي.',
  'The larger of the two lungs, with three lobes. Its airways branch over and over and end in millions of tiny air sacs, the alveoli, where oxygen passes into the blood and carbon dioxide passes out. Spread flat, the air sacs of both lungs would cover about 70 square meters.':
    'الأكبر بين الرئتين، ولها ثلاثة فصوص. تتفرع مجاريها الهوائية مرة بعد مرة وتنتهي بملايين الأكياس الهوائية الصغيرة، الحويصلات، حيث ينتقل الأكسجين إلى الدم ويخرج ثاني أكسيد الكربون. ولو فُردت الحويصلات في الرئتين لغطّت نحو 70 مترًا مربعًا.',
  'A little smaller than the right lung, with two lobes, leaving room for the heart, which sits in a notch on its inner side. Like the right lung it’s soft and spongy, mostly air, and fills and empties with every breath as the diaphragm moves.':
    'أصغر قليلًا من الرئة اليمنى، ولها فصّان، فتترك مكانًا للقلب الذي يستقر في ثلمة على جانبها الداخلي. وهي مثل اليمنى طرية إسفنجية معظمها هواء، تمتلئ وتفرغ مع كل نفَس بحركة الحجاب الحاجز.',
  'The windpipe runs from the voice box down into the chest, held open by C-shaped rings of cartilage. Behind the breastbone it splits into the two main bronchi, one for each lung. Its lining is covered in mucus and tiny hairs that sweep dust and germs back up, to be coughed out or swallowed.':
    'تمتد القصبة الهوائية من الحنجرة نزولًا إلى الصدر، وتبقيها مفتوحةً حلقاتٌ غضروفية على شكل حرف C. وخلف عظمة القص تنقسم إلى الشعبتين الرئيسيتين، واحدة لكل رئة. وبطانتها مغطاة بالمخاط وبشعيرات دقيقة تكنس الغبار والجراثيم إلى الأعلى ليُطرد بالسعال أو يُبلع.',
  'Your liver processes nutrients, stores energy and filters your blood.':
    'يعالج كبدك العناصر الغذائية ويخزّن الطاقة ويصفّي دمك.',
  'Limiting alcohol and added sugar matters more for your liver than any single nutrient.':
    'الحد من الكحول والسكر المضاف أهم لكبدك من أي عنصر غذائي منفرد.',
  'Helps the liver process fat and move it out.':
    'يساعد الكبد على معالجة الدهون وإخراجها.',
  'Your gut breaks down food and is home to trillions of helpful bacteria.':
    'تفكك أمعاؤك الطعام وهي موطن تريليونات البكتيريا النافعة.',
  'Add fiber gradually and drink enough water.':
    'زِد الألياف تدريجيًا واشرب ما يكفي من الماء.',
  'Feeds healthy gut bacteria and keeps digestion regular.':
    'تغذّي بكتيريا الأمعاء النافعة وتحافظ على انتظام الهضم.',
  'Your thymus, spleen, tonsils and hundreds of lymph nodes make and train immune cells, which need a range of vitamins and minerals to do their job.':
    'الغدة الزعترية والطحال واللوزتان ومئات العقد اللمفاوية تصنع الخلايا المناعية وتدرّبها، وتحتاج هذه الخلايا إلى مجموعة من الفيتامينات والمعادن لتؤدي عملها.',
  'Keeps the protective linings of your gut and airways healthy.':
    'يحافظ على صحة البطانات الواقية لأمعائك ومجاريك التنفسية.',
  'Supports antioxidant defenses in immune cells.':
    'يدعم الدفاعات المضادة للأكسدة في الخلايا المناعية.',
  'Helps your body make immune cells.':
    'يساعد جسمك على صنع الخلايا المناعية.',
  'Muscles need building material to grow and minerals to contract and relax.':
    'تحتاج العضلات إلى مواد بناء لتنمو وإلى معادن لتنقبض وترتخي.',
  'Provides the amino acids to build and repair muscle.':
    'يوفّر الأحماض الأمينية لبناء العضلات وإصلاحها.',
  'Needed for every muscle contraction.':
    'ضروري لكل انقباض عضلي.',
  'Helps muscles relax after contracting.':
    'يساعد العضلات على الارتخاء بعد الانقباض.',
  'Triggers muscle contraction.':
    'يطلق الانقباض العضلي.',
  'Supports normal muscle strength.':
    'يدعم قوة العضلات الطبيعية.',
  'Your skin renews itself every few weeks and needs nutrients to stay strong and heal.':
    'يتجدد جلدك كل بضعة أسابيع ويحتاج إلى عناصر غذائية ليبقى قويًا ويلتئم.',
  'Needed to make collagen, which keeps skin firm.':
    'ضروري لصنع الكولاجين الذي يحافظ على تماسك الجلد.',
  'Helps skin cells renew.':
    'يساعد خلايا الجلد على التجدد.',
  'Supports wound healing.':
    'يدعم التئام الجروح.',
  'Helps protect skin cells from damage.':
    'يساعد على حماية خلايا الجلد من التلف.',
  'Helps keep skin healthy.':
    'يساعد على الحفاظ على صحة الجلد.',
  'Red blood cells carry oxygen everywhere, and your body makes millions of new ones every second.':
    'تنقل خلايا الدم الحمراء الأكسجين إلى كل مكان، ويصنع جسمك ملايين منها كل ثانية.',
  'Builds hemoglobin, which carries oxygen.':
    'يبني الهيموغلوبين الذي ينقل الأكسجين.',
  'Needed to make healthy red blood cells.':
    'ضروري لصنع خلايا دم حمراء سليمة.',
  'Needed to make new red blood cells.':
    'ضروري لصنع خلايا دم حمراء جديدة.',
  'Helps make hemoglobin.':
    'يساعد على صنع الهيموغلوبين.',
  'Helps your body use iron.':
    'يساعد جسمك على استخدام الحديد.',
  'Makes blood clot when you get a cut.':
    'يجعل الدم يتخثر حين تُجرح.',
  'Several vitamins and minerals help turn food into energy. Running low on them can leave you tired.':
    'عدة فيتامينات ومعادن تساعد على تحويل الطعام إلى طاقة. ونقصها قد يتركك متعبًا.',
  'If you feel tired all the time, see a doctor. A blood test can show whether you’re low on something.':
    'إذا كنت تشعر بالتعب طوال الوقت فراجع طبيبًا. يمكن لتحليل الدم أن يُظهر إن كان لديك نقص في شيء ما.',
  'Low iron is a common cause of tiredness.':
    'نقص الحديد سبب شائع للتعب.',
  'Low levels can cause fatigue.':
    'انخفاض مستواه قد يسبب الإرهاق.',
  'Helps turn food into usable energy.':
    'يساعد على تحويل الطعام إلى طاقة قابلة للاستخدام.',
  'Low levels can cause tiredness.':
    'انخفاض مستواه قد يسبب التعب.',
  'Helps release energy from food.':
    'يساعد على إطلاق الطاقة من الطعام.',

  // --- Aches and pains: areas, spots, what the causes feel like and mean, when to see a doctor
  'Each jaw joint sits just in front of the ear, where the lower jaw hinges on the skull. Jaw pain usually comes from the joint and the chewing muscles, sometimes from a tooth.':
    'كل مفصل فك يقع أمام الأذن مباشرة، حيث يتمفصل الفك السفلي مع الجمجمة. وألم الفك يأتي عادة من المفصل وعضلات المضغ، وأحيانًا من سن.',
  'In front of the ear, at the jaw joint, often with clicking':
    'أمام الأذن عند مفصل الفك، وغالبًا مع طقطقة',
  'Aching in front of the ear and along the jaw, worse chewing, yawning or talking a lot. The jaw may click, pop, feel stiff or briefly lock.':
    'ألم أمام الأذن وعلى امتداد الفك، يزداد مع المضغ أو التثاؤب أو الكلام الكثير. قد يطقطق الفك أو يفرقع أو يتيبّس أو ينغلق لحظات.',
  'Strain of the jaw joint, its small cartilage disc or the chewing muscles, often with clenching or stress. Soft food, resting the jaw and relaxing the muscles help; most cases settle within weeks.':
    'إجهاد مفصل الفك أو قرصه الغضروفي الصغير أو عضلات المضغ، وغالبًا مع الضغط على الأسنان أو التوتر. الطعام اللين وإراحة الفك وإرخاء العضلات تساعد، ومعظم الحالات تهدأ خلال أسابيع.',
  'Along the side of the jaw, the cheek and the temples, worst on waking':
    'على جانب الفك والخد والصدغين، ويكون أسوأ عند الاستيقاظ',
  'A tired, aching jaw or temples when you wake up, sometimes with a headache or sensitive, worn teeth.':
    'فك أو صدغان متعبان مؤلمان عند الاستيقاظ، أحيانًا مع صداع أو أسنان حساسة متآكلة.',
  'Clenching or grinding, often in sleep, overworks the chewing muscles. A dentist can check for wear and fit a night guard; stress and caffeine late in the day make it worse.':
    'الضغط على الأسنان أو صريرها، غالبًا أثناء النوم، يُرهق عضلات المضغ. يمكن لطبيب الأسنان فحص التآكل وتركيب واقٍ ليلي، والتوتر والكافيين في آخر اليوم يزيدانه سوءًا.',
  'One spot in the jaw or around a tooth, throbbing':
    'نقطة واحدة في الفك أو حول سن، مع ألم نابض',
  'Throbbing pain around one tooth, worse with hot, cold, sweet food or biting, sometimes with swelling or a bad taste.':
    'ألم نابض حول سن واحدة، يزداد مع الطعام الساخن أو البارد أو الحلو أو العض، أحيانًا مع تورم أو طعم سيئ.',
  'A deep cavity or an infection at the tooth’s root. It needs a dentist, and quickly if your face swells or you have a fever.':
    'تسوّس عميق أو التهاب عند جذر السن. يحتاج إلى طبيب أسنان، وبسرعة إذا تورم وجهك أو أصابتك حمى.',
  'Jaw, neck or arm pain that comes on with exertion, or with chest pain, sweating or breathlessness: call emergency services. It can be the heart.':
    'ألم في الفك أو الرقبة أو الذراع يأتي مع المجهود، أو مع ألم في الصدر أو تعرّق أو ضيق تنفس: اتصل بالطوارئ. فقد يكون من القلب.',
  'You can’t open or close your mouth.':
    'لا تستطيع فتح فمك أو إغلاقه.',
  'Swelling of the face or jaw with a fever.':
    'تورم في الوجه أو الفك مع حمى.',
  'Seven small vertebrae carry the head and let it turn and nod, with nerves leaving between them for the arms. Most neck pain is a strain that settles within weeks.':
    'سبع فقرات صغيرة تحمل الرأس وتتيح له الدوران والإيماء، وتخرج من بينها أعصاب إلى الذراعين. ومعظم آلام الرقبة إجهاد يهدأ خلال أسابيع.',
  'The back of the neck and the tops of the shoulders, aching and stiff':
    'خلف الرقبة وأعلى الكتفين، مع ألم وتيبّس',
  'Aching and stiffness in the back of the neck and across the shoulders, worse after long hours at a screen, driving or sleeping awkwardly.':
    'ألم وتيبّس في خلف الرقبة وعبر الكتفين، يزداد بعد ساعات طويلة أمام الشاشة أو القيادة أو النوم في وضعية غير مريحة.',
  'Tired, strained muscles and joints, the most common kind of neck pain. Keep moving it gently, take breaks from one position, and it usually eases within days to a few weeks.':
    'عضلات ومفاصل متعبة ومجهدة، وهو أكثر أنواع ألم الرقبة شيوعًا. واصل تحريكها بلطف، وخذ فترات راحة من الوضعية الواحدة، وعادة يخف خلال أيام إلى بضعة أسابيع.',
  'Stiffness and a grinding feeling when turning the head, coming and going over months, mostly after 40.':
    'تيبّس وإحساس بالاحتكاك عند إدارة الرأس، يأتي ويذهب على مدى أشهر، غالبًا بعد الأربعين.',
  'Age-related wear of the discs and small joints of the neck. It shows on most scans after 50, often without any pain. Staying active and strengthening help.':
    'تآكل مرتبط بالعمر في أقراص الرقبة ومفاصلها الصغيرة. يظهر في معظم صور الأشعة بعد الخمسين، وكثيرًا دون أي ألم. والبقاء نشيطًا وتقوية العضلات يساعدان.',
  'One side of the neck, suddenly stiff and painful to turn':
    'جانب واحد من الرقبة، متيبّس فجأة ومؤلم عند الالتفات',
  'You wake up, or turn quickly, and the neck is locked and painful to turn toward one side, with the head held slightly tilted.':
    'تستيقظ أو تلتفت بسرعة فتجد الرقبة مقفلة ومؤلمة عند الالتفات إلى جهة واحدة، والرأس مائل قليلًا.',
  'A small spine joint or a muscle in spasm. Warmth, painkillers and gentle movement help; it usually clears in a few days to a week.':
    'مفصل صغير في العمود الفقري أو عضلة في تشنج. الدفء والمسكنات والحركة اللطيفة تساعد، وعادة يزول خلال بضعة أيام إلى أسبوع.',
  'From the neck down into the shoulder blade and arm, with tingling':
    'من الرقبة نزولًا إلى لوح الكتف والذراع، مع وخز',
  'Sharp, burning or electric pain from the neck into the shoulder blade and down the arm, with tingling or numbness in part of the hand.':
    'ألم حاد أو حارق أو كالكهرباء من الرقبة إلى لوح الكتف ونزولًا في الذراع، مع وخز أو خدر في جزء من اليد.',
  'A nerve root irritated where it leaves the spine, usually by a bulging disc or a bony spur. Most improve over 6–12 weeks. See a doctor if the arm or hand gets weak.':
    'جذر عصب متهيج حيث يخرج من العمود الفقري، عادة بسبب قرص بارز أو نتوء عظمي. معظم الحالات تتحسن خلال 6–12 أسبوعًا. راجع طبيبًا إذا ضعفت الذراع أو اليد.',
  'The base of the skull, spreading into a one-sided headache':
    'قاعدة الجمجمة، وينتشر إلى صداع في جانب واحد',
  'A headache on one side that starts at the base of the skull and spreads forward, brought on by neck movements or long postures.':
    'صداع في جانب واحد يبدأ من قاعدة الجمجمة وينتشر إلى الأمام، تثيره حركات الرقبة أو الوضعيات الطويلة.',
  'Pain referred from the upper neck’s joints and muscles. Neck exercises and posture breaks help more than headache pills.':
    'ألم منقول من مفاصل وعضلات أعلى الرقبة. تمارين الرقبة واستراحات الوضعية تفيد أكثر من حبوب الصداع.',
  'Neck pain after a fall, a car accident or a blow to the head: get checked before moving it much.':
    'ألم الرقبة بعد سقوط أو حادث سيارة أو ضربة على الرأس: افحصه قبل تحريكها كثيرًا.',
  'A stiff neck with fever, headache, a rash or light hurting your eyes: get emergency help, it can be meningitis.':
    'رقبة متيبّسة مع حمى أو صداع أو طفح جلدي أو تأذي العينين من الضوء: اطلب المساعدة الطارئة، فقد يكون التهاب السحايا.',
  'Weak or clumsy hands, trouble with balance or walking, or numbness in both arms.':
    'ضعف اليدين أو قلة براعتهما، أو صعوبة في التوازن أو المشي، أو خدر في الذراعين كلتيهما.',
  'Pain with unexplained weight loss, fever, or pain that’s worst at night.':
    'ألم مع فقدان وزن غير مبرر أو حمى، أو ألم يشتد ليلًا.',
  'The most mobile joint in the body: a shallow socket on the shoulder blade, held by the rotator cuff muscles, with the collarbone in front. Where it hurts points to which part is irritated.':
    'أكثر مفاصل الجسم حركة: تجويف ضحل في لوح الكتف تثبّته عضلات الكفة المدوّرة، والترقوة في الأمام. ومكان الألم يدل على الجزء المتهيج.',
  'The outside of the shoulder and upper arm, worse lifting the arm':
    'خارج الكتف وأعلى الذراع، ويزداد عند رفع الذراع',
  'An ache on the outside of the shoulder and upper arm, painful when lifting the arm out to the side or overhead, reaching behind your back, and lying on that side at night.':
    'ألم على خارج الكتف وأعلى الذراع، يؤلم عند رفع الذراع إلى الجانب أو فوق الرأس، ومدّ اليد خلف الظهر، والنوم على ذلك الجانب ليلًا.',
  'Irritated rotator cuff tendons and the fluid sac above them, often after more overhead work or lifting than usual. A graded strengthening program helps most people within a few months.':
    'أوتار الكفة المدوّرة والكيس السائلي فوقها متهيجة، غالبًا بعد عمل فوق الرأس أو رفع أكثر من المعتاد. برنامج تقوية متدرج يساعد معظم الناس خلال بضعة أشهر.',
  'The same ache, but with real weakness lifting or turning the arm, often after a fall or a jerk on the arm, or gradually after 50.':
    'الألم نفسه لكن مع ضعف حقيقي في رفع الذراع أو تدويرها، غالبًا بعد سقوط أو شدّ مفاجئ على الذراع، أو تدريجيًا بعد الخمسين.',
  'A partial or full tear in one of the cuff tendons. Weakness after an injury should be checked soon, as some tears are best repaired early.':
    'تمزق جزئي أو كامل في أحد أوتار الكفة. الضعف بعد الإصابة يجب فحصه قريبًا، فبعض التمزقات يُفضل إصلاحها مبكرًا.',
  'The top of the shoulder, at the bony bump where the collarbone ends':
    'أعلى الكتف، عند النتوء العظمي حيث تنتهي الترقوة',
  'Pain and sometimes a raised bump at the top of the shoulder after a fall onto it.':
    'ألم وأحيانًا نتوء بارز في أعلى الكتف بعد السقوط عليه.',
  'A sprain of the ligaments joining the collarbone to the shoulder blade. Most heal with a sling and rest; a big step in the bone needs a doctor.':
    'التواء في الأربطة التي تصل الترقوة بلوح الكتف. معظمها يُشفى بحمالة الذراع والراحة، أما الدرجة الكبيرة في العظم فتحتاج طبيبًا.',
  'An ache at the top of the shoulder when reaching across the body, lifting overhead or doing push-ups and bench press.':
    'ألم في أعلى الكتف عند مدّ اليد عبر الجسم أو الرفع فوق الرأس أو أداء تمرين الضغط والضغط على البنش.',
  'Wear in that small joint, common in weightlifters and with age.':
    'تآكل في ذلك المفصل الصغير، شائع لدى رافعي الأثقال ومع التقدم في العمر.',
  'The front of the shoulder, down into the upper arm':
    'مقدمة الكتف، نزولًا إلى أعلى الذراع',
  'An ache at the front of the shoulder, worse lifting, carrying, curling or throwing.':
    'ألم في مقدمة الكتف، يزداد مع الرفع أو الحمل أو ثني الذراع أو الرمي.',
  'Irritation of the long biceps tendon where it runs in a groove at the front of the upper arm.':
    'تهيج وتر ذات الرأسين الطويل حيث يمر في أخدود في مقدمة العضد.',
  'Deep pain with clicking, catching or a "dead arm" feeling during overhead movements like throwing.':
    'ألم عميق مع طقطقة أو تعلّق أو إحساس «بالذراع الميتة» أثناء الحركات فوق الرأس مثل الرمي.',
  'A tear of the cartilage rim of the socket, often in throwing athletes or after a fall on an outstretched arm.':
    'تمزق في الحافة الغضروفية للتجويف، غالبًا لدى رياضيي الرمي أو بعد السقوط على ذراع ممدودة.',
  'Deep inside the shoulder, with movement lost in every direction':
    'عميقًا داخل الكتف، مع فقدان الحركة في كل الاتجاهات',
  'A deep ache that slowly gets worse over weeks, and then stiffness: you can’t lift the arm or turn it out, even with help. Often painful at night.':
    'ألم عميق يزداد ببطء على مدى أسابيع، ثم تيبّس: لا تستطيع رفع الذراع أو تدويرها للخارج حتى بالمساعدة. وغالبًا مؤلم ليلًا.',
  'The joint’s capsule thickens and tightens. It’s most common at 40–60 and with diabetes, and slowly thaws over 1–3 years; physical therapy and sometimes an injection help.':
    'تتسمك محفظة المفصل وتنكمش. أكثر شيوعًا بين 40 و60 ومع السكري، ويذوب ببطء خلال 1–3 سنوات، ويساعد العلاج الطبيعي وأحيانًا الحقن.',
  'A deep ache with grinding and stiffness, slowly getting worse, mostly in older adults.':
    'ألم عميق مع احتكاك وتيبّس، يزداد سوءًا ببطء، غالبًا لدى كبار السن.',
  'Wear of the ball-and-socket joint’s cartilage.':
    'تآكل غضروف المفصل الكروي.',
  'The shoulder slips, or feels like it will, with the arm up and out':
    'ينزلق الكتف، أو تشعر بأنه سينزلق، والذراع مرفوعة إلى الخارج',
  'The shoulder pops out or slips with the arm raised and turned out, often after an earlier dislocation, with a dead or weak arm afterwards.':
    'يخرج الكتف من مكانه أو ينزلق والذراع مرفوعة ومدوّرة للخارج، غالبًا بعد خلع سابق، مع ذراع ميتة أو ضعيفة بعده.',
  'Stretched or torn ligaments and labrum at the front of the socket. A shoulder that is out needs urgent care to be put back; repeated slips need a specialist.':
    'أربطة وحافة غضروفية ممطوطة أو ممزقة في مقدمة التجويف. الكتف الخارج من مكانه يحتاج رعاية عاجلة لإعادته، والانزلاق المتكرر يحتاج أخصائيًا.',
  'Along the collarbone, after a fall':
    'على امتداد الترقوة، بعد سقوط',
  'Pain, swelling and sometimes a bump or step along the collarbone after falling onto the shoulder or an outstretched arm.':
    'ألم وتورم وأحيانًا نتوء أو درجة على امتداد الترقوة بعد السقوط على الكتف أو على ذراع ممدودة.',
  'A break in the collarbone. It needs an X-ray; most heal in a sling within 6–12 weeks.':
    'كسر في الترقوة. يحتاج إلى أشعة، ومعظمه يُشفى بحمالة الذراع خلال 6–12 أسبوعًا.',
  'On or along the shoulder blade, at the back':
    'على لوح الكتف أو على امتداده، في الخلف',
  'An ache along the inner edge of the shoulder blade, often with some neck stiffness.':
    'ألم على الحافة الداخلية للوح الكتف، غالبًا مع بعض التيبّس في الرقبة.',
  'Many shoulder-blade aches start in the neck’s joints and nerves. Neck movement and exercises often help.':
    'كثير من آلام لوح الكتف تبدأ من مفاصل الرقبة وأعصابها. وحركة الرقبة وتمارينها تساعد غالبًا.',
  'An ache around the shoulder blade after lifting, rowing or long hours hunched over.':
    'ألم حول لوح الكتف بعد الرفع أو التجديف أو ساعات طويلة من الانحناء.',
  'Tired or strained muscles that hold and move the shoulder blade.':
    'عضلات متعبة أو مجهدة تثبّت لوح الكتف وتحرّكه.',
  'Left shoulder or arm pain with chest pain, breathlessness, sweating or nausea: call emergency services.':
    'ألم في الكتف أو الذراع الأيسر مع ألم في الصدر أو ضيق تنفس أو تعرّق أو غثيان: اتصل بالطوارئ.',
  'The shoulder looks out of place, or you can’t move the arm after an injury.':
    'يبدو الكتف في غير مكانه، أو لا تستطيع تحريك الذراع بعد إصابة.',
  'You suddenly can’t lift the arm at all.':
    'فجأة لا تستطيع رفع الذراع إطلاقًا.',
  'A hot, red, swollen shoulder with fever.':
    'كتف ساخن أحمر متورم مع حمى.',
  'Right shoulder-tip pain with pain under the right ribs: it can come from the gallbladder.':
    'ألم في قمة الكتف الأيمن مع ألم تحت الأضلاع اليمنى: قد يأتي من المرارة.',
  'A hinge between the upper arm and the two forearm bones. The tendons of the wrist and finger muscles start on its two bony bumps, which is where most elbow pain is.':
    'مفصلة بين العضد وعظمي الساعد. أوتار عضلات الرسغ والأصابع تبدأ من نتوءيه العظميين، وهناك معظم آلام المرفق.',
  'The bony bump on the outside of the elbow':
    'النتوء العظمي على خارج المرفق',
  'Pain on the outer bony bump, sometimes down the forearm, worse gripping, lifting with the palm down, using a mouse or turning a key.':
    'ألم على النتوء العظمي الخارجي، أحيانًا نزولًا في الساعد، يزداد مع القبض أو الرفع والكف إلى الأسفل أو استخدام الفأرة أو إدارة المفتاح.',
  'Overload of the tendon of the muscles that lift the wrist. Most people get it from work or hobbies, not tennis. It improves over months with less gripping and then strengthening.':
    'إجهاد وتر العضلات التي ترفع الرسغ. معظم الناس يصابون به من العمل أو الهوايات لا من التنس. ويتحسن خلال أشهر بتقليل القبض ثم التقوية.',
  'The bony bump on the inside of the elbow':
    'النتوء العظمي على داخل المرفق',
  'Pain on the inner bony bump, worse gripping, bending the wrist or throwing.':
    'ألم على النتوء العظمي الداخلي، يزداد مع القبض أو ثني الرسغ أو الرمي.',
  'Overload of the tendon of the muscles that bend the wrist and fingers.':
    'إجهاد وتر العضلات التي تثني الرسغ والأصابع.',
  'Tingling or numbness in the ring and little fingers, worse with the elbow bent for long, like holding a phone.':
    'وخز أو خدر في البنصر والخنصر، يزداد مع ثني المرفق لفترة طويلة، مثل حمل الهاتف.',
  'Pressure on the nerve behind the inner elbow, the "funny bone". Keeping the elbow straighter, especially at night, helps.':
    'ضغط على العصب خلف المرفق الداخلي، «عظمة الكوع المضحكة». إبقاء المرفق أكثر استقامة، خاصة ليلًا، يساعد.',
  'Inner elbow pain when throwing hard, sometimes after a pop.':
    'ألم المرفق الداخلي عند الرمي بقوة، أحيانًا بعد فرقعة.',
  'A strain or tear of the ligament on the inner side, mostly in throwing athletes.':
    'إجهاد أو تمزق الرباط على الجانب الداخلي، غالبًا لدى رياضيي الرمي.',
  'The point of the elbow, at the back':
    'رأس المرفق، في الخلف',
  'A soft swelling like a small balloon on the point of the elbow, often after leaning on it a lot.':
    'تورم لين كالبالون الصغير على رأس المرفق، غالبًا بعد الاتكاء عليه كثيرًا.',
  'An inflamed fluid sac. It usually settles if you stop leaning on it; if it’s red, hot and you feel unwell, it may be infected.':
    'كيس سائلي ملتهب. يهدأ عادة إذا توقفت عن الاتكاء عليه، وإذا كان أحمر ساخنًا وتشعر بتوعك فقد يكون ملتهبًا بعدوى.',
  'Pain just above the point of the elbow when pushing, pressing or doing dips.':
    'ألم فوق رأس المرفق مباشرة عند الدفع أو الضغط أو أداء المتوازي.',
  'An overloaded triceps tendon where it attaches.':
    'وتر ثلاثية الرؤوس مُجهد عند موضع اتصاله.',
  'The crease at the front of the elbow':
    'ثنية مقدمة المرفق',
  'An ache in the elbow crease when lifting. A sudden pop while lifting something heavy, with bruising and weakness turning the palm up, means a tear.':
    'ألم في ثنية المرفق عند الرفع. وفرقعة مفاجئة أثناء رفع شيء ثقيل، مع كدمة وضعف في قلب الكف إلى الأعلى، تعني تمزقًا.',
  'An overloaded or torn biceps tendon. A tear needs a doctor within days, as repair works best early.':
    'وتر ذات الرأسين مُجهد أو ممزق. التمزق يحتاج طبيبًا خلال أيام، فالإصلاح أنجح مبكرًا.',
  'The elbow looks out of shape or won’t move after a fall.':
    'يبدو المرفق مشوّه الشكل أو لا يتحرك بعد سقوط.',
  'A red, hot, swollen elbow with fever.':
    'مرفق أحمر ساخن متورم مع حمى.',
  'Numbness or weakness in the hand that doesn’t go away.':
    'خدر أو ضعف في اليد لا يزول.',
  'Eight small wrist bones link the forearm to the hand, with tendons and nerves passing through tight tunnels. Which side hurts, and whether there’s tingling, tells a lot.':
    'ثماني عظام رسغية صغيرة تصل الساعد باليد، وتمر أوتار وأعصاب عبر أنفاق ضيقة. وأي جانب يؤلم، وهل يوجد وخز، يدل على الكثير.',
  'The thumb side of the wrist and the base of the thumb':
    'جهة الإبهام من الرسغ وقاعدة الإبهام',
  'Pain at the base of the thumb on the wrist, worse moving the thumb, gripping or lifting with the wrist bent, such as lifting a baby.':
    'ألم عند قاعدة الإبهام على الرسغ، يزداد مع تحريك الإبهام أو القبض أو الرفع والرسغ مثني، مثل حمل طفل.',
  'The two tendons that move the thumb out are irritated in their tunnel at the wrist. A splint and rest help; an injection if not.':
    'الوتران اللذان يحركان الإبهام إلى الخارج متهيجان في نفقهما عند الرسغ. الجبيرة والراحة تساعدان، والحقن إن لم تنفعا.',
  'An ache at the base of the thumb when pinching, opening jars or turning keys, mostly after 50.':
    'ألم عند قاعدة الإبهام عند القرص أو فتح البرطمانات أو إدارة المفاتيح، غالبًا بعد الخمسين.',
  'Wear of the joint where the thumb meets the wrist. A splint and hand exercises help.':
    'تآكل المفصل حيث يلتقي الإبهام بالرسغ. الجبيرة وتمارين اليد تساعد.',
  'Pain in the hollow at the base of the thumb after falling on an outstretched hand.':
    'ألم في التجويف عند قاعدة الإبهام بعد السقوط على يد ممدودة.',
  'A break in a small wrist bone that can be missed on a first X-ray and heal poorly without a cast. Get it checked even if it seems like just a sprain.':
    'كسر في عظمة رسغية صغيرة قد لا يظهر في الأشعة الأولى ويلتئم بشكل سيئ دون جبس. افحصه حتى لو بدا مجرد التواء.',
  'The palm side of the wrist, with tingling in the fingers':
    'جهة الكف من الرسغ، مع وخز في الأصابع',
  'Numbness, tingling or pain in the thumb, index and middle fingers, often waking you at night; shaking the hand helps. Later, a weak grip.':
    'خدر أو وخز أو ألم في الإبهام والسبابة والوسطى، غالبًا يوقظك ليلًا، وهزّ اليد يساعد. ولاحقًا ضعف في القبضة.',
  'Pressure on the median nerve in the tunnel at the wrist. It’s common in pregnancy, diabetes and with repetitive gripping. A night splint often helps.':
    'ضغط على العصب الناصف في النفق عند الرسغ. شائع في الحمل والسكري ومع القبض المتكرر. والجبيرة الليلية تساعد غالبًا.',
  'The little-finger side of the wrist':
    'جهة الخنصر من الرسغ',
  'Pain on the little-finger side, worse twisting (a door handle, a screwdriver) or leaning on the hand, sometimes clicking.':
    'ألم في جهة الخنصر، يزداد مع اللي (مقبض الباب، المفك) أو الاتكاء على اليد، أحيانًا مع طقطقة.',
  'A strain or tear of the cartilage cushion on that side of the wrist, often after a fall or a twist.':
    'إجهاد أو تمزق في الوسادة الغضروفية على ذلك الجانب من الرسغ، غالبًا بعد سقوط أو التواء.',
  'The back of the wrist, sometimes with a lump':
    'ظهر الرسغ، أحيانًا مع كتلة',
  'A smooth, rubbery lump on the back of the wrist, sometimes achy when bending it.':
    'كتلة ناعمة مطاطية على ظهر الرسغ، تؤلم أحيانًا عند ثنيه.',
  'A harmless fluid sac from a joint or tendon. Many go away on their own.':
    'كيس سائلي غير ضار من مفصل أو وتر. كثير منها يختفي من تلقاء نفسه.',
  'Pain and swelling after falling on an outstretched hand.':
    'ألم وتورم بعد السقوط على يد ممدودة.',
  'Stretched ligaments, or a break at the end of the forearm bone. Swelling, a change in shape or pain that stops you using it needs an X-ray.':
    'أربطة ممطوطة، أو كسر في نهاية عظم الساعد. التورم أو تغير الشكل أو الألم الذي يمنعك من استخدامه يحتاج إلى أشعة.',
  'The fingers and their joints':
    'الأصابع ومفاصلها',
  'A finger catches, clicks or locks when bent, then snaps straight, often worse in the morning.':
    'إصبع يتعلّق أو يطقطق أو ينقفل عند ثنيه ثم يستقيم فجأة، غالبًا أسوأ صباحًا.',
  'A thickened tendon catching in its tunnel at the base of the finger. A splint or an injection usually helps.':
    'وتر متسمك يتعلق في نفقه عند قاعدة الإصبع. الجبيرة أو الحقن تساعد عادة.',
  'Aching, stiff finger joints with bony bumps at the end or middle knuckles, mostly after 50.':
    'مفاصل أصابع مؤلمة متيبسة مع نتوءات عظمية عند المفاصل الطرفية أو الوسطى، غالبًا بعد الخمسين.',
  'Wear of the finger joints. It’s common and often runs in families.':
    'تآكل مفاصل الأصابع. شائع وكثيرًا ما يكون وراثيًا في العائلة.',
  'Swollen, warm, painful knuckles in both hands, with morning stiffness lasting over an hour.':
    'مفاصل أصابع متورمة دافئة مؤلمة في اليدين كلتيهما، مع تيبّس صباحي يدوم أكثر من ساعة.',
  'An immune condition that inflames the joints. Early treatment protects them, so see a doctor.':
    'حالة مناعية تُلهب المفاصل. العلاج المبكر يحميها، لذا راجع طبيبًا.',
  'Pain, swelling or a change in shape after a fall on the hand.':
    'ألم أو تورم أو تغير في الشكل بعد السقوط على اليد.',
  'Numbness that doesn’t go away, or weakness or wasting at the base of the thumb.':
    'خدر لا يزول، أو ضعف أو ضمور عند قاعدة الإبهام.',
  'Several swollen finger joints, or a red, hot joint with fever.':
    'عدة مفاصل أصابع متورمة، أو مفصل أحمر ساخن مع حمى.',
  'Twelve vertebrae, each with a pair of ribs, form a cage around the heart and lungs. Most aches here are muscles and small joints, but new chest pain always needs a heart check first.':
    'اثنتا عشرة فقرة، لكل منها زوج من الأضلاع، تكوّن قفصًا حول القلب والرئتين. ومعظم الآلام هنا من العضلات والمفاصل الصغيرة، لكن أي ألم جديد في الصدر يحتاج دائمًا إلى فحص القلب أولًا.',
  'Between the shoulder blades':
    'بين لوحي الكتف',
  'Aching between the shoulder blades after long hours sitting, driving or at a desk.':
    'ألم بين لوحي الكتف بعد ساعات طويلة من الجلوس أو القيادة أو العمل المكتبي.',
  'Tired muscles and stiff joints of the upper back. Regular movement breaks and strengthening help.':
    'عضلات متعبة ومفاصل متيبسة في أعلى الظهر. فترات الحركة المنتظمة والتقوية تساعد.',
  'A sharp pain at one spot next to the spine, worse twisting, reaching or breathing deeply.':
    'ألم حاد في نقطة واحدة بجانب العمود الفقري، يزداد مع اللف أو مدّ اليد أو التنفس العميق.',
  'A strained small joint where a rib meets the spine. It usually settles in days to a few weeks.':
    'مفصل صغير مُجهد حيث يلتقي ضلع بالعمود الفقري. يهدأ عادة خلال أيام إلى بضعة أسابيع.',
  'Along one rib, at the side of the chest':
    'على امتداد ضلع واحد، على جانب الصدر',
  'A sharp pain at one spot on a rib after a knock or a hard cough, worse breathing deeply, coughing or twisting.':
    'ألم حاد في نقطة واحدة على ضلع بعد ضربة أو سعال شديد، يزداد مع التنفس العميق أو السعال أو اللف.',
  'A bruised, strained or cracked rib. Most heal in 3–6 weeks; keep breathing deeply to protect the lungs.':
    'ضلع مكدوم أو مجهد أو مشروخ. معظمها يُشفى خلال 3–6 أسابيع، وواصل التنفس العميق لحماية الرئتين.',
  'Burning or tingling pain in a band around one side of the chest, then a blistering rash a few days later.':
    'ألم حارق أو واخز في شريط حول جانب واحد من الصدر، ثم طفح فقاعي بعد أيام قليلة.',
  'The chickenpox virus waking up in a nerve. Antiviral medicine works best in the first 3 days of the rash.':
    'فيروس جدري الماء يستيقظ في عصب. الأدوية المضادة للفيروسات تعمل على أفضل وجه في أول 3 أيام من الطفح.',
  'The front of the chest, where the ribs join the breastbone':
    'مقدمة الصدر، حيث تلتقي الأضلاع بعظمة القص',
  'Sharp or aching pain beside the breastbone that is tender to press, worse moving or breathing deeply.':
    'ألم حاد أو مزعج بجانب عظمة القص، يؤلم عند الضغط عليه، ويزداد مع الحركة أو التنفس العميق.',
  'Irritated cartilage where the ribs join the breastbone. It’s harmless and settles over weeks, but new chest pain should always be checked by a doctor first.':
    'غضروف متهيج حيث تلتقي الأضلاع بعظمة القص. غير ضار ويهدأ خلال أسابيع، لكن أي ألم جديد في الصدر يجب أن يفحصه طبيب أولًا.',
  'Sudden pain in the middle of the spine after a small strain, in older adults':
    'ألم مفاجئ في منتصف العمود الفقري بعد إجهاد بسيط، لدى كبار السن',
  'Sudden back pain after lifting, a cough or a minor fall, and over time a loss of height or a rounded back.':
    'ألم ظهر مفاجئ بعد رفع شيء أو سعال أو سقوط بسيط، ومع الوقت نقص في الطول أو تقوّس في الظهر.',
  'A vertebra collapsing under load, usually because of osteoporosis. See a doctor: it’s a sign to check and treat bone strength.':
    'فقرة تنهار تحت الحمل، عادة بسبب هشاشة العظام. راجع طبيبًا: إنها إشارة لفحص قوة العظام وعلاجها.',
  'Chest pain with breathlessness, sweating, nausea, or pain spreading to the arm, jaw or back: call emergency services.':
    'ألم في الصدر مع ضيق تنفس أو تعرّق أو غثيان، أو ألم ينتشر إلى الذراع أو الفك أو الظهر: اتصل بالطوارئ.',
  'A sudden, tearing pain between the shoulder blades: call emergency services.':
    'ألم مفاجئ ممزِّق بين لوحي الكتف: اتصل بالطوارئ.',
  'Back pain with fever, unexplained weight loss, a history of cancer, or pain that’s worst at night.':
    'ألم ظهر مع حمى أو فقدان وزن غير مبرر أو تاريخ إصابة بالسرطان، أو ألم يشتد ليلًا.',
  'Five large vertebrae carry most of your weight, with the sacrum and tailbone below. Low back pain is very common and usually not serious; staying gently active is the best treatment for most kinds.':
    'خمس فقرات كبيرة تحمل معظم وزنك، وتحتها العجز والعصعص. ألم أسفل الظهر شائع جدًا وغالبًا غير خطير، والبقاء نشيطًا بلطف أفضل علاج لمعظم أنواعه.',
  'Across the low back, aching or tight':
    'على عرض أسفل الظهر، مؤلم أو مشدود',
  'Aching or tightness across the low back, worse bending, lifting or sitting long, sometimes starting with a sudden twist.':
    'ألم أو شدّ على عرض أسفل الظهر، يزداد مع الانحناء أو الرفع أو الجلوس الطويل، وأحيانًا يبدأ مع لفة مفاجئة.',
  'Strained muscles, ligaments or joints, with no serious cause. Most gets much better within 6 weeks; keep moving, as bed rest makes it slower to recover.':
    'عضلات أو أربطة أو مفاصل مجهدة، دون سبب خطير. معظمه يتحسن كثيرًا خلال 6 أسابيع، واستمر في الحركة لأن ملازمة الفراش تبطئ التعافي.',
  'From the buttock down the back or side of the leg, below the knee':
    'من الأرداف نزولًا على خلف الساق أو جانبها، تحت الركبة',
  'Sharp, shooting or burning pain from the buttock down the leg, often below the knee, with tingling or numbness. The leg often hurts more than the back.':
    'ألم حاد أو منطلق أو حارق من الأرداف نزولًا في الساق، غالبًا تحت الركبة، مع وخز أو خدر. وكثيرًا ما تؤلم الساق أكثر من الظهر.',
  'A nerve root pinched in the low back, usually by a bulging disc. Most improve within 6–12 weeks with activity and time.':
    'جذر عصب مضغوط في أسفل الظهر، عادة بسبب قرص بارز. معظم الحالات تتحسن خلال 6–12 أسبوعًا مع النشاط والوقت.',
  'One side, at the dimple just below the waist, sometimes into the buttock':
    'جانب واحد، عند الغمازة تحت الخصر مباشرة، وأحيانًا إلى الأرداف',
  'Pain over one side of the low back at the dimple, sometimes into the buttock or groin, worse standing on one leg, climbing stairs or rolling in bed.':
    'ألم على جانب واحد من أسفل الظهر عند الغمازة، أحيانًا إلى الأرداف أو الأربية، يزداد مع الوقوف على ساق واحدة أو صعود الدرج أو التقلب في السرير.',
  'Irritation of the joint between the base of the spine and the pelvis, common in pregnancy and after falls.':
    'تهيج المفصل بين قاعدة العمود الفقري والحوض، شائع في الحمل وبعد السقوط.',
  'The low back and both legs, after standing or walking a while':
    'أسفل الظهر والساقان كلتاهما، بعد الوقوف أو المشي فترة',
  'Heavy, aching, tingling legs after standing or walking for a few minutes, eased by sitting or bending forward, like leaning on a shopping cart.':
    'ساقان ثقيلتان مؤلمتان واخزتان بعد الوقوف أو المشي بضع دقائق، يخف بالجلوس أو الانحناء إلى الأمام، مثل الاتكاء على عربة التسوق.',
  'The space around the nerves in the low back narrowing with age. Exercise, especially bending-forward ones like cycling, helps.':
    'تضيّق المساحة حول الأعصاب في أسفل الظهر مع التقدم في العمر. التمارين، خاصة التي فيها انحناء إلى الأمام مثل ركوب الدراجة، تساعد.',
  'The low back and buttocks, stiffest in the morning, better with movement':
    'أسفل الظهر والأرداف، الأكثر تيبّسًا صباحًا، ويتحسن بالحركة',
  'Back pain that started before 45, has lasted over 3 months, is stiffest in the morning for over half an hour, wakes you late in the night and eases with exercise, not rest.':
    'ألم ظهر بدأ قبل الخامسة والأربعين، ويستمر أكثر من 3 أشهر، ويكون الأكثر تيبّسًا صباحًا لأكثر من نصف ساعة، ويوقظك في أواخر الليل، ويخف بالتمارين لا بالراحة.',
  'An inflammatory condition of the spine and pelvis. A doctor can test for it, and treatment works well.':
    'حالة التهابية في العمود الفقري والحوض. يمكن للطبيب فحصها، والعلاج فعّال.',
  'The low back of a young athlete, worse arching backwards':
    'أسفل ظهر رياضي شاب، ويزداد عند التقوّس إلى الخلف',
  'Low back pain in a young athlete, worse leaning backward, as in gymnastics, dancing, diving or fast bowling.':
    'ألم أسفل الظهر لدى رياضي شاب، يزداد عند الميل إلى الخلف، كما في الجمباز والرقص والغطس والرمي السريع.',
  'A stress fracture at the back of a vertebra. It needs a break from the sport and a doctor’s check.':
    'كسر إجهادي في الجزء الخلفي من فقرة. يحتاج إلى استراحة من الرياضة وفحص الطبيب.',
  'The very bottom of the spine, when sitting':
    'أسفل العمود الفقري تمامًا، عند الجلوس',
  'Pain at the tailbone when sitting, especially leaning back, and when getting up.':
    'ألم عند العصعص أثناء الجلوس، خاصة عند الميل إلى الخلف، وعند النهوض.',
  'A bruised or strained tailbone, often after a fall or childbirth. A cushion with a cut-out and sitting forward help.':
    'عصعص مكدوم أو مجهد، غالبًا بعد سقوط أو ولادة. وسادة بفتحة والجلوس مائلًا إلى الأمام يساعدان.',
  'Numbness around the genitals, bottom or inner thighs, new trouble controlling bladder or bowels, or weakness in both legs: get emergency help.':
    'خدر حول الأعضاء التناسلية أو المقعدة أو باطن الفخذين، أو صعوبة جديدة في التحكم بالمثانة أو الأمعاء، أو ضعف في الساقين كلتيهما: اطلب المساعدة الطارئة.',
  'Back pain with fever, after a big fall or accident, or with a history of cancer or unexplained weight loss.':
    'ألم ظهر مع حمى، أو بعد سقوط أو حادث كبير، أو مع تاريخ إصابة بالسرطان أو فقدان وزن غير مبرر.',
  'Pain that’s worst at night and doesn’t ease with rest or changing position.':
    'ألم يشتد ليلًا ولا يخف بالراحة أو تغيير الوضعية.',
  'Sudden pain with osteoporosis or long-term steroid use.':
    'ألم مفاجئ مع هشاشة العظام أو تناول الستيرويدات لفترة طويلة.',
  'Pain in the side below the ribs with fever or pain passing urine: it may be the kidney.':
    'ألم في الجنب تحت الأضلاع مع حمى أو ألم عند التبول: قد يكون من الكلية.',
  'A deep ball-and-socket joint. Real hip joint pain is usually felt in the groin; pain on the outer hip or in the buttock usually comes from tendons or the back.':
    'مفصل كروي عميق. ألم مفصل الورك الحقيقي يُحس عادة في الأربية، والألم على الورك من الخارج أو في الأرداف يأتي عادة من الأوتار أو الظهر.',
  'The bony point on the outside of the hip, tender to lie on':
    'النتوء العظمي على خارج الورك، ويؤلم عند الاستلقاء عليه',
  'An ache on the outside of the hip, worse lying on that side, climbing stairs, standing on one leg or sitting with crossed legs.':
    'ألم على خارج الورك، يزداد مع الاستلقاء على ذلك الجانب أو صعود الدرج أو الوقوف على ساق واحدة أو الجلوس واضعًا ساقًا على ساق.',
  'Overloaded hip muscle tendons where they attach to the thigh bone, most common in women over 40. Specific strengthening helps most.':
    'أوتار عضلات الورك مُجهدة حيث تتصل بعظم الفخذ، والأكثر شيوعًا لدى النساء فوق الأربعين. التقوية المخصصة تساعد أكثر.',
  'Deep in the groin, sometimes down to the knee':
    'عميقًا في الأربية، وأحيانًا نزولًا إلى الركبة',
  'A deep ache in the groin, sometimes down the thigh to the knee, with stiffness getting in and out of cars or putting on socks; mostly after 50.':
    'ألم عميق في الأربية، أحيانًا نزولًا على الفخذ إلى الركبة، مع تيبّس عند ركوب السيارة والنزول منها أو لبس الجوارب، غالبًا بعد الخمسين.',
  'Wear of the hip joint’s cartilage. Exercise and a healthy weight help a lot; a replacement works well when it’s severe.':
    'تآكل غضروف مفصل الورك. التمارين والوزن الصحي يساعدان كثيرًا، والاستبدال ينجح جيدًا حين يكون شديدًا.',
  'A deep groin pain with clicking or catching, worse sitting long, deep squats or twisting; in younger, active people.':
    'ألم عميق في الأربية مع طقطقة أو تعلّق، يزداد مع الجلوس الطويل أو القرفصاء العميقة أو اللف، لدى الأصغر سنًا والنشيطين.',
  'An extra bump of bone on the ball or the socket pinching the cartilage rim (the labrum).':
    'نتوء عظمي زائد على رأس المفصل أو تجويفه يضغط على الحافة الغضروفية (labrum).',
  'The inner groin and the top of the inner thigh, in sport':
    'داخل الأربية وأعلى الفخذ من الداخل، في الرياضة',
  'Pain on the inside top of the thigh, worse kicking, sprinting, changing direction or squeezing the knees together.':
    'ألم أعلى الفخذ من الداخل، يزداد مع الركل أو العدو أو تغيير الاتجاه أو ضم الركبتين.',
  'Strained or overloaded inner-thigh muscles where they attach to the pelvis.':
    'عضلات الفخذ الداخلية مُجهدة أو مُحمّلة فوق طاقتها حيث تتصل بالحوض.',
  'Pain low in the belly and the groin with sprinting, sit-ups, kicking or coughing.':
    'ألم أسفل البطن والأربية مع العدو أو تمارين البطن أو الركل أو السعال.',
  'Strain of the belly wall at the groin. A bulge that comes and goes is a true hernia, which a doctor should see.':
    'إجهاد جدار البطن عند الأربية. والانتفاخ الذي يظهر ويختفي فتق حقيقي يجب أن يراه طبيب.',
  'The front of the hip, with a snap or clunk':
    'مقدمة الورك، مع طقطقة أو صوت خبطة',
  'A clunk or snap at the front of the hip when lifting the leg or getting up, sometimes painful.':
    'صوت خبطة أو طقطقة في مقدمة الورك عند رفع الساق أو النهوض، مؤلم أحيانًا.',
  'A tendon flicking over a bony ridge. Painless snapping is harmless; painful snapping improves with stretching and strengthening.':
    'وتر ينقر فوق حافة عظمية. الطقطقة غير المؤلمة لا ضرر منها، والمؤلمة تتحسن بالإطالة والتقوية.',
  'Deep in the buttock, sometimes down the leg':
    'عميقًا في الأرداف، وأحيانًا نزولًا في الساق',
  'A deep ache in the buttock, worse sitting, sometimes with sciatica-like pain down the leg.':
    'ألم عميق في الأرداف، يزداد مع الجلوس، أحيانًا مع ألم يشبه عرق النسا نزولًا في الساق.',
  'The sciatic nerve irritated in the buttock. Pain from the low back feels similar and is more common.':
    'العصب الوركي متهيج في الأرداف. والألم القادم من أسفل الظهر يشبهه وهو أكثر شيوعًا.',
  'An older person who can’t stand or walk after a fall: get emergency help, it may be a broken hip.':
    'شخص مسن لا يستطيع الوقوف أو المشي بعد سقوط: اطلب المساعدة الطارئة، فقد يكون كسرًا في الورك.',
  'Hip pain with fever, or a hot, swollen joint.':
    'ألم الورك مع حمى، أو مفصل ساخن متورم.',
  'A child or teenager with a limp, or hip or knee pain that doesn’t settle.':
    'طفل أو مراهق يعرج، أو ألم في الورك أو الركبة لا يهدأ.',
  'A painful or hard lump in the groin, or one that won’t go back in.':
    'كتلة مؤلمة أو صلبة في الأربية، أو كتلة لا تعود إلى مكانها.',
  'The thigh bone is the body’s strongest, wrapped in the biggest muscles. Thigh pain is mostly muscle, but a deep, growing ache in runners can be the bone.':
    'عظم الفخذ أقوى عظام الجسم، تلفّه أكبر العضلات. ألم الفخذ غالبًا من العضلات، لكن الألم العميق المتزايد لدى العدّائين قد يكون من العظم.',
  'The back of the thigh, suddenly while running':
    'خلف الفخذ، فجأة أثناء الجري',
  'A sudden sharp pain at the back of the thigh while sprinting or kicking, sometimes with a pop and bruising later.':
    'ألم حاد مفاجئ في خلف الفخذ أثناء العدو أو الركل، أحيانًا مع فرقعة وكدمة لاحقًا.',
  'A tear in a hamstring muscle. Most heal in a few weeks with gradually building exercises; a loud pop with big bruising near the buttock needs a doctor.':
    'تمزق في إحدى عضلات الفخذ الخلفية. معظمها يُشفى خلال بضعة أسابيع بتمارين متدرجة، أما الفرقعة العالية مع كدمة كبيرة قرب الأرداف فتحتاج طبيبًا.',
  'The front of the thigh':
    'مقدمة الفخذ',
  'Pain at the front of the thigh after sprinting, kicking or jumping.':
    'ألم في مقدمة الفخذ بعد العدو أو الركل أو القفز.',
  'A strained thigh muscle.':
    'عضلة فخذ مُجهدة.',
  'A deep, sore bruise after a knock, making it hard to bend the knee.':
    'كدمة عميقة مؤلمة بعد ضربة، تصعّب ثني الركبة.',
  'Bleeding in the muscle. Gentle movement helps; avoid massaging it hard for the first days.':
    'نزيف داخل العضلة. الحركة اللطيفة تساعد، وتجنب تدليكها بقوة في الأيام الأولى.',
  'The outer thigh, burning or numb':
    'الفخذ من الخارج، مع حرقة أو خدر',
  'Burning, tingling or numbness on the outer thigh, worse standing or walking, and with tight belts or trousers.':
    'حرقة أو وخز أو خدر على الفخذ من الخارج، يزداد مع الوقوف أو المشي ومع الأحزمة أو البناطيل الضيقة.',
  'A skin nerve squeezed at the hip crease, often with weight gain, pregnancy or tight clothing. Usually harmless.':
    'عصب جلدي مضغوط عند ثنية الورك، غالبًا مع زيادة الوزن أو الحمل أو الملابس الضيقة. عادة غير ضار.',
  'Deep in the thigh or groin, building with running':
    'عميقًا في الفخذ أو الأربية، ويتزايد مع الجري',
  'A deep, vague ache in the thigh or groin that builds with running and later aches at rest or at night.':
    'ألم عميق غامض في الفخذ أو الأربية يتزايد مع الجري ثم يؤلم لاحقًا في الراحة أو ليلًا.',
  'A small crack from repeated load, more likely with low energy intake, missed periods or low bone density. Stop running and see a doctor.':
    'شرخ صغير من الحمل المتكرر، أكثر احتمالًا مع قلة الطاقة المتناولة أو انقطاع الدورة الشهرية أو انخفاض كثافة العظام. توقف عن الجري وراجع طبيبًا.',
  'A swollen, warm, tender calf or thigh, especially after a long journey or surgery: it may be a blood clot.':
    'ربلة ساق أو فخذ متورم دافئ مؤلم عند اللمس، خاصة بعد رحلة طويلة أو عملية جراحية: قد يكون جلطة دموية.',
  'Deep thigh pain at night or at rest, or after a big impact.':
    'ألم عميق في الفخذ ليلًا أو في الراحة، أو بعد صدمة قوية.',
  'A hinge between the thigh bone and the shin bone, with the kneecap in front, two cartilage cushions (the menisci) inside and strong ligaments on every side. Where exactly it hurts says a lot about why.':
    'مفصلة بين عظم الفخذ وعظم القصبة، والرضفة في الأمام، ووسادتان غضروفيتان (الغضروفان الهلاليان) في الداخل، وأربطة قوية من كل جانب. ومكان الألم بالضبط يقول الكثير عن سببه.',
  'The front, around or behind the kneecap':
    'المقدمة، حول الرضفة أو خلفها',
  'A dull ache around or behind the kneecap, worse with stairs, squats, running downhill or sitting with bent knees for long.':
    'ألم خفيف حول الرضفة أو خلفها، يزداد مع الدرج أو القرفصاء أو الجري نزولًا أو الجلوس طويلًا والركبتان مثنيتان.',
  'An overloaded joint behind the kneecap, very common in runners and teenagers. Strengthening the hips and thighs helps most.':
    'مفصل مُجهد خلف الرضفة، شائع جدًا لدى العدّائين والمراهقين. تقوية الوركين والفخذين تساعد أكثر.',
  'A soft, swollen bump on the front of the kneecap after a lot of kneeling.':
    'نتوء لين متورم على مقدمة الرضفة بعد الركوع كثيرًا.',
  'An inflamed fluid sac in front of the kneecap. Red, hot swelling with fever can mean infection.':
    'كيس سائلي ملتهب أمام الرضفة. والتورم الأحمر الساخن مع حمى قد يعني عدوى.',
  'Just below the kneecap, on the tendon':
    'تحت الرضفة مباشرة، على الوتر',
  'Pain on the tendon just below the kneecap, worse jumping, squatting or on stairs, and often stiff at the start of exercise.':
    'ألم على الوتر تحت الرضفة مباشرة، يزداد مع القفز أو القرفصاء أو على الدرج، وكثيرًا ما يتيبّس في بداية التمرين.',
  'An overloaded kneecap tendon, common in jumping sports. It responds to gradual strengthening over a few months.':
    'وتر رضفة مُجهد، شائع في رياضات القفز. يستجيب للتقوية المتدرجة خلال بضعة أشهر.',
  'A tender, sometimes swollen bump just below the kneecap in a growing, sporty child or teen (about 10–15).':
    'نتوء مؤلم، متورم أحيانًا، تحت الرضفة مباشرة لدى طفل أو مراهق رياضي في طور النمو (نحو 10–15 سنة).',
  'Irritation where the kneecap tendon pulls on the shin bone’s growth plate. It settles once growth slows.':
    'تهيج حيث يشد وتر الرضفة صفيحة النمو في عظم القصبة. يهدأ حين يتباطأ النمو.',
  'The inner side, along the joint line':
    'الجانب الداخلي، على امتداد خط المفصل',
  'Pain on the inner joint line after twisting with the foot planted, swelling the next day, and catching or locking. After 40 it can come on with little or no injury.':
    'ألم على خط المفصل الداخلي بعد لفّ الجسم والقدم ثابتة، مع تورم في اليوم التالي وتعلّق أو انقفال. وبعد الأربعين قد يأتي بإصابة بسيطة أو دونها.',
  'A tear in the knee’s inner cartilage cushion. Many settle with exercise; locking needs a doctor.':
    'تمزق في الوسادة الغضروفية الداخلية للركبة. كثير منها يهدأ بالتمارين، أما الانقفال فيحتاج طبيبًا.',
  'Pain on the inner side after a blow to the outside of the knee or a twist, and it may feel unstable.':
    'ألم على الجانب الداخلي بعد ضربة على خارج الركبة أو التواء، وقد تشعر بعدم ثباتها.',
  'A sprain of the ligament on the inner side. Most heal without surgery in a few weeks, sometimes with a brace.':
    'التواء الرباط على الجانب الداخلي. معظمها يُشفى دون جراحة خلال بضعة أسابيع، أحيانًا مع دعامة.',
  'The inner side, a few centimeters below the joint':
    'الجانب الداخلي، على بُعد بضعة سنتيمترات تحت المفصل',
  'Tenderness on the inner shin just below the knee, worse climbing stairs or getting up from a chair, often with knee arthritis.':
    'ألم عند اللمس على القصبة من الداخل تحت الركبة مباشرة، يزداد مع صعود الدرج أو النهوض من الكرسي، وغالبًا مع خشونة الركبة.',
  'Irritation where three thigh tendons attach to the shin bone.':
    'تهيج حيث تتصل ثلاثة أوتار من الفخذ بعظم القصبة.',
  'The outer side of the knee':
    'الجانب الخارجي للركبة',
  'A sharp or burning pain on the outside of the knee in runners and cyclists, starting at about the same point in every run and worse downhill.':
    'ألم حاد أو حارق على خارج الركبة لدى العدّائين وراكبي الدراجات، يبدأ عند النقطة نفسها تقريبًا في كل جري ويزداد في النزول.',
  'Irritation where the thick band down the outer thigh crosses the knee. Reducing training for a while and strengthening the hips help.':
    'تهيج حيث يعبر الشريط السميك الممتد على الفخذ من الخارج فوق الركبة. تقليل التدريب فترة وتقوية الوركين يساعدان.',
  'Pain on the outer joint line after a twist, or after a blow to the inside of the knee.':
    'ألم على خط المفصل الخارجي بعد التواء، أو بعد ضربة على داخل الركبة.',
  'A tear of the outer cartilage cushion, or a sprain of the ligament on the outer side.':
    'تمزق في الوسادة الغضروفية الخارجية، أو التواء الرباط على الجانب الخارجي.',
  'The back of the knee':
    'خلف الركبة',
  'Tightness or a swelling behind the knee, worse when fully bending or straightening it.':
    'شدّ أو تورم خلف الركبة، يزداد عند ثنيها أو فردها بالكامل.',
  'Fluid from the knee joint collecting behind it, usually with arthritis or a meniscus tear.':
    'سائل من مفصل الركبة يتجمع خلفها، عادة مع الخشونة أو تمزق الغضروف الهلالي.',
  'Pain at the back of the knee after sprinting, jumping or hill running.':
    'ألم في خلف الركبة بعد العدو أو القفز أو الجري على المرتفعات.',
  'Strain where the hamstring or calf muscles attach around the back of the knee.':
    'إجهاد حيث تتصل عضلات الفخذ الخلفية أو السمانة حول خلف الركبة.',
  'Deep in the knee, giving way after a twist':
    'عميقًا في الركبة، وتخذلك بعد التواء',
  'A pop during a twist, jump landing or sudden stop, fast swelling within hours, and the knee giving way afterwards.':
    'فرقعة أثناء لفّ الجسم أو الهبوط من قفزة أو التوقف المفاجئ، مع تورم سريع خلال ساعات، ثم تخذلك الركبة بعد ذلك.',
  'A torn anterior cruciate ligament, which stops the shin bone sliding forward. See a doctor: it needs rehab and sometimes surgery.':
    'تمزق الرباط الصليبي الأمامي الذي يمنع عظم القصبة من الانزلاق إلى الأمام. راجع طبيبًا: يحتاج إلى تأهيل وأحيانًا جراحة.',
  'The kneecap slides out to the side during a twist, then often pops back, with swelling and fear of it happening again.':
    'تنزلق الرضفة إلى الجانب أثناء اللف، ثم غالبًا تعود إلى مكانها، مع تورم وخوف من تكرار ذلك.',
  'The kneecap left its groove, most often in teenagers. It needs a doctor’s check.':
    'خرجت الرضفة من أخدودها، وأكثر ما يحدث لدى المراهقين. تحتاج إلى فحص الطبيب.',
  'The whole knee, aching, stiff or swollen':
    'الركبة كلها، مؤلمة أو متيبسة أو متورمة',
  'Aching, stiffness after rest, grinding and sometimes swelling, mostly after 50, worse with activity and later in the day.':
    'ألم وتيبّس بعد الراحة واحتكاك وأحيانًا تورم، غالبًا بعد الخمسين، يزداد مع النشاط وفي آخر اليوم.',
  'Gradual wear of the knee’s cartilage. Exercise, strengthening and a healthy weight help a lot; it isn’t a reason to stop moving.':
    'تآكل تدريجي في غضروف الركبة. التمارين والتقوية والوزن الصحي تساعد كثيرًا، وهو ليس سببًا للتوقف عن الحركة.',
  'A sudden, very painful, hot, red and swollen knee, often coming on overnight.':
    'ركبة مؤلمة جدًا ساخنة حمراء متورمة فجأة، وغالبًا يأتي ذلك خلال الليل.',
  'Crystals in the joint. See a doctor the same day, to treat it and rule out an infection.':
    'بلورات في المفصل. راجع طبيبًا في اليوم نفسه لعلاجها واستبعاد العدوى.',
  'A hot, red, swollen knee with fever, or you feel unwell: see a doctor the same day.':
    'ركبة ساخنة حمراء متورمة مع حمى، أو تشعر بتوعك: راجع طبيبًا في اليوم نفسه.',
  'You can’t put weight on it, or it’s locked and won’t straighten.':
    'لا تستطيع الارتكاز عليها، أو هي مقفلة ولا تستقيم.',
  'Fast swelling within hours of an injury.':
    'تورم سريع خلال ساعات من الإصابة.',
  'A swollen, warm, tender calf, especially after a long journey or surgery: it may be a blood clot.':
    'ربلة ساق متورمة دافئة مؤلمة عند اللمس، خاصة بعد رحلة طويلة أو عملية جراحية: قد تكون جلطة دموية.',
  'The shin bone carries the weight, the thin fibula runs beside it, and the calf muscles sit behind. Shin pain in runners is usually overload; one very sore spot on the bone needs checking.':
    'عظم القصبة يحمل الوزن، والشظية الرفيعة تمتد بجانبه، وعضلات السمانة خلفهما. ألم القصبة لدى العدّائين عادة من الإجهاد، أما النقطة الواحدة شديدة الألم على العظم فتحتاج فحصًا.',
  'The inner edge of the lower shin bone, along a stretch of it':
    'الحافة الداخلية لأسفل عظم القصبة، على امتداد جزء منها',
  'An ache along the inner edge of the lower shin, over 5 cm or more, during and after running.':
    'ألم على امتداد الحافة الداخلية لأسفل القصبة، على طول 5 سم أو أكثر، أثناء الجري وبعده.',
  'Overload of the bone and its lining, common when running more or on hard ground. Cut back, then build up gradually.':
    'إجهاد العظم وغشائه، شائع عند زيادة الجري أو الجري على أرض صلبة. خفّف ثم زِد تدريجيًا.',
  'One small, very tender spot on the shin bone':
    'نقطة صغيرة واحدة شديدة الألم على عظم القصبة',
  'Pain on one small spot that gets worse with every step, then aches at rest or at night; hopping on that leg hurts.':
    'ألم في نقطة صغيرة واحدة يزداد مع كل خطوة، ثم يؤلم في الراحة أو ليلًا، والقفز على تلك الساق يؤلم.',
  'A small crack from repeated load. Stop running and see a doctor; it needs weeks off impact.':
    'شرخ صغير من الحمل المتكرر. توقف عن الجري وراجع طبيبًا، فهو يحتاج إلى أسابيع بلا تمارين صدمية.',
  'The front or outer shin, tight and burning during exercise':
    'مقدمة القصبة أو جانبها الخارجي، مشدودة وحارقة أثناء التمرين',
  'Tightness, burning or aching that builds at about the same point in every run, sometimes with numbness in the foot, and eases within minutes of stopping.':
    'شدّ أو حرقة أو ألم يتزايد عند النقطة نفسها تقريبًا في كل جري، أحيانًا مع خدر في القدم، ويخف خلال دقائق من التوقف.',
  'The muscles swell inside a tight casing during exercise. A specialist can measure the pressure.':
    'تتورم العضلات داخل غلاف ضيق أثناء التمرين. يستطيع الأخصائي قياس الضغط.',
  'The calf muscle, at the back of the lower leg':
    'عضلة السمانة، في خلف أسفل الساق',
  'A sudden sharp pain in the calf, as if kicked, while pushing off or lunging.':
    'ألم حاد مفاجئ في السمانة، كأن أحدًا ركلك، أثناء الدفع أو الطعن.',
  'A tear in a calf muscle, usually the inner one. Most heal in a few weeks with gradual loading.':
    'تمزق في عضلة السمانة، عادة الداخلية. معظمها يُشفى خلال بضعة أسابيع بالتحميل التدريجي.',
  'A sudden, hard, painful knot in the calf for seconds to minutes, often at night.':
    'عقدة مفاجئة صلبة مؤلمة في السمانة لثوانٍ أو دقائق، غالبًا ليلًا.',
  'An involuntary muscle contraction; stretching the calf eases it. Frequent cramps are worth mentioning to a doctor.':
    'انقباض عضلي لا إرادي، وإطالة السمانة تخففه. والتقلصات المتكررة تستحق ذكرها للطبيب.',
  'The outer lower leg, on the thin bone':
    'أسفل الساق من الخارج، على العظم الرفيع',
  'Pain on one spot of the outer lower leg bone that builds with running.':
    'ألم في نقطة واحدة على عظم أسفل الساق الخارجي يتزايد مع الجري.',
  'A small crack in the thin outer bone. Rest from running and see a doctor.':
    'شرخ صغير في العظم الخارجي الرفيع. استرح من الجري وراجع طبيبًا.',
  'One calf swollen, warm, red or tender, especially after a long journey, surgery or on the pill: get it checked urgently for a blood clot.':
    'ربلة ساق واحدة متورمة أو دافئة أو حمراء أو مؤلمة عند اللمس، خاصة بعد رحلة طويلة أو جراحة أو مع حبوب منع الحمل: افحصها عاجلًا بحثًا عن جلطة.',
  'Severe, growing pain with a tight, hard, swollen leg after an injury: get emergency help.':
    'ألم شديد متزايد مع ساق مشدودة صلبة متورمة بعد إصابة: اطلب المساعدة الطارئة.',
  'You can’t put weight on the leg after an injury.':
    'لا تستطيع الارتكاز على الساق بعد إصابة.',
  'The shin bones grip the top of the foot like a clamp, held by ligaments on each side, with the Achilles tendon behind. Sprains are the most common sports injury of all.':
    'عظما الساق يمسكان أعلى القدم كالملزمة، وتثبّتهما أربطة من كل جانب، ووتر أخيل خلفهما. والالتواءات أكثر الإصابات الرياضية شيوعًا على الإطلاق.',
  'The outer ankle, in front of and below the ankle bone':
    'الكاحل من الخارج، أمام عظم الكاحل وتحته',
  'Pain, swelling and bruising on the outer ankle after rolling the foot inward.':
    'ألم وتورم وكدمة على الكاحل من الخارج بعد التواء القدم إلى الداخل.',
  'Stretched or torn ligaments on the outside of the ankle. Early gentle movement and balance exercises speed recovery and help prevent the next one.':
    'أربطة ممطوطة أو ممزقة على خارج الكاحل. الحركة اللطيفة المبكرة وتمارين التوازن تسرّع التعافي وتساعد على منع تكراره.',
  'Behind the outer ankle bone':
    'خلف عظم الكاحل الخارجي',
  'Pain and sometimes swelling behind and below the outer ankle bone, worse on uneven ground.':
    'ألم وأحيانًا تورم خلف عظم الكاحل الخارجي وتحته، يزداد على الأرض غير المستوية.',
  'Overloaded tendons that steady the ankle, often after a sprain.':
    'أوتار مُجهدة تثبّت الكاحل، غالبًا بعد التواء.',
  'The inner ankle and arch':
    'الكاحل من الداخل وقوس القدم',
  'Pain and swelling on the inner ankle and arch, with the arch slowly flattening, mostly in middle age.':
    'ألم وتورم على الكاحل من الداخل وقوس القدم، مع تسطح القوس ببطء، غالبًا في منتصف العمر.',
  'The main tendon that holds up the arch is overloaded. Early treatment with support and exercises prevents a flat foot.':
    'الوتر الرئيسي الذي يحمل القوس مُجهد. العلاج المبكر بالدعامات والتمارين يمنع تسطح القدم.',
  'Burning, tingling or numbness along the inner ankle into the sole of the foot.':
    'حرقة أو وخز أو خدر على امتداد الكاحل من الداخل إلى باطن القدم.',
  'A nerve squeezed behind the inner ankle bone.':
    'عصب مضغوط خلف عظم الكاحل الداخلي.',
  'The back of the ankle, on the tendon above the heel':
    'خلف الكاحل، على الوتر فوق الكعب',
  'Pain and stiffness in the tendon 2–6 cm above the heel, worst in the morning and at the start of exercise.':
    'ألم وتيبّس في الوتر على بعد 2–6 سم فوق الكعب، يكون أسوأ صباحًا وفي بداية التمرين.',
  'An overloaded Achilles tendon. Calf strengthening over about 3 months works well.':
    'وتر أخيل مُجهد. تقوية السمانة على مدى نحو 3 أشهر تنجح جيدًا.',
  'A sudden snap, as if kicked in the back of the ankle, then you can’t push off or stand on tiptoe.':
    'طقّة مفاجئة، كأن أحدًا ركلك في خلف الكاحل، ثم لا تستطيع الدفع أو الوقوف على أطراف أصابعك.',
  'A torn Achilles tendon. See a doctor the same day; early treatment matters.':
    'وتر أخيل ممزق. راجع طبيبًا في اليوم نفسه، فالعلاج المبكر مهم.',
  'The front of the ankle':
    'مقدمة الكاحل',
  'A pinching pain at the front of the ankle at the bottom of a squat, lunge or when kicking.':
    'ألم قارص في مقدمة الكاحل في أسفل القرفصاء أو الطعن أو عند الركل.',
  'Bone spurs or soft tissue pinched as the shin moves over the foot, common in footballers.':
    'نتوءات عظمية أو أنسجة رخوة تنضغط حين تتحرك القصبة فوق القدم، شائعة لدى لاعبي كرة القدم.',
  'Pain above the ankle at the front after the foot was twisted outward.':
    'ألم فوق الكاحل في المقدمة بعد التواء القدم إلى الخارج.',
  'A sprain of the ligaments joining the two shin bones. It takes longer to heal than a usual sprain.':
    'التواء في الأربطة التي تصل عظمي الساق. يستغرق شفاؤه وقتًا أطول من الالتواء المعتاد.',
  'Deep in the ankle, weeks after a sprain that won’t settle':
    'عميقًا في الكاحل، بعد أسابيع من التواء لا يهدأ',
  'A deep ache, swelling, catching or locking months after a sprain, worse with impact.':
    'ألم عميق أو تورم أو تعلّق أو انقفال بعد أشهر من التواء، يزداد مع الصدمات.',
  'Damage to the cartilage and bone surface inside the ankle joint. An MRI shows it.':
    'تلف في الغضروف وسطح العظم داخل مفصل الكاحل. يظهر بالرنين المغناطيسي.',
  'You couldn’t take four steps right after the injury, or the bone is tender at the back edge or tip of either ankle bone: you need an X-ray.':
    'لم تستطع أن تخطو أربع خطوات بعد الإصابة مباشرة، أو العظم مؤلم عند اللمس على الحافة الخلفية أو طرف أي من عظمي الكاحل: تحتاج إلى أشعة.',
  'A snap at the back of the heel, or you can’t stand on tiptoe.':
    'طقّة في خلف الكعب، أو لا تستطيع الوقوف على أطراف أصابعك.',
  'The foot is cold, pale, blue or numb, or the ankle looks out of shape.':
    'القدم باردة أو شاحبة أو زرقاء أو مخدرة، أو يبدو الكاحل مشوّه الشكل.',
  'Twenty-six bones, with a band under the sole holding up the arch. Foot pain often comes from shoes, a sudden increase in walking or running, or how much time you spend standing.':
    'ست وعشرون عظمة، وشريط تحت باطن القدم يحمل القوس. ألم القدم يأتي كثيرًا من الأحذية، أو زيادة مفاجئة في المشي أو الجري، أو طول الوقوف.',
  'Under the heel, worst with the first steps in the morning':
    'تحت الكعب، ويكون أسوأ مع أولى خطوات الصباح',
  'A sharp pain under the heel with the first steps in the morning or after sitting, easing as you walk, then aching after long standing.':
    'ألم حاد تحت الكعب مع أولى الخطوات صباحًا أو بعد الجلوس، يخف مع المشي، ثم يؤلم بعد الوقوف الطويل.',
  'Overload of the thick band under the sole where it attaches to the heel. Calf stretches, supportive shoes and gradual loading help; most cases settle within months.':
    'إجهاد الشريط السميك تحت باطن القدم حيث يتصل بالكعب. إطالة السمانة والأحذية الداعمة والتحميل التدريجي تساعد، ومعظم الحالات تهدأ خلال أشهر.',
  'The back of the heel, where the tendon attaches':
    'خلف الكعب، حيث يتصل الوتر',
  'Pain where the Achilles attaches to the heel, sometimes with a bony bump that rubs on shoes.':
    'ألم حيث يتصل وتر أخيل بالكعب، أحيانًا مع نتوء عظمي يحتك بالحذاء.',
  'An irritated tendon and fluid sac at the heel bone. A small heel raise and open-backed shoes help.':
    'وتر وكيس سائلي متهيجان عند عظم الكعب. رفع الكعب قليلًا والأحذية المفتوحة من الخلف تساعد.',
  'Heel pain in active children aged about 8–14, worse with running and jumping.':
    'ألم الكعب لدى الأطفال النشيطين بين نحو 8 و14 سنة، يزداد مع الجري والقفز.',
  'Irritation of the growth plate at the back of the heel bone. It settles as growth slows.':
    'تهيج صفيحة النمو في خلف عظم الكعب. يهدأ حين يتباطأ النمو.',
  'The ball of the foot, under the base of the toes':
    'مقدمة باطن القدم، تحت قاعدة الأصابع',
  'An ache under the ball of the foot, like walking on a stone, worse in thin soles or high heels.':
    'ألم تحت مقدمة باطن القدم، كالمشي على حجر، يزداد مع النعال الرقيقة أو الكعب العالي.',
  'Overload of the ends of the long foot bones. Cushioned shoes and a small pad help.':
    'إجهاد أطراف عظام القدم الطويلة. الأحذية المبطّنة ووسادة صغيرة تساعد.',
  'Burning, tingling or numbness between the 3rd and 4th toes, like a pebble in the shoe, eased by taking the shoe off.':
    'حرقة أو وخز أو خدر بين الإصبعين الثالث والرابع، كحصاة في الحذاء، يخف بخلع الحذاء.',
  'A thickened nerve between the toe bones. Wider shoes help.':
    'عصب متسمك بين عظام الأصابع. الأحذية الأعرض تساعد.',
  'One spot on the top of the foot':
    'نقطة واحدة على ظهر القدم',
  'Pain on one spot on top of the foot that builds with running or long walks, sometimes with swelling.':
    'ألم في نقطة واحدة على ظهر القدم يتزايد مع الجري أو المشي الطويل، أحيانًا مع تورم.',
  'A small crack in one of the long foot bones. Rest from impact and see a doctor.':
    'شرخ صغير في إحدى عظام القدم الطويلة. استرح من التمارين الصدمية وراجع طبيبًا.',
  'The big toe joint':
    'مفصل إصبع القدم الكبير',
  'A bony bump on the inner side of the big toe joint, with the toe leaning toward the others, sore in tight shoes.':
    'نتوء عظمي على الجانب الداخلي لمفصل الإصبع الكبير، مع ميل الإصبع نحو الأصابع الأخرى، ويؤلم في الأحذية الضيقة.',
  'The big toe joint slowly drifting out of line. Wider shoes help; surgery only if it stays painful.':
    'مفصل الإصبع الكبير ينحرف ببطء عن استقامته. الأحذية الأعرض تساعد، والجراحة فقط إن بقي مؤلمًا.',
  'A stiff, painful big toe joint, worse pushing off when walking or running.':
    'مفصل إصبع كبير متيبس مؤلم، يزداد عند الدفع أثناء المشي أو الجري.',
  'Wear of the big toe joint. Stiff-soled shoes help.':
    'تآكل مفصل الإصبع الكبير. الأحذية ذات النعال الصلبة تساعد.',
  'Sudden, severe pain, redness and swelling of the big toe joint, often overnight, so even a bedsheet hurts.':
    'ألم شديد مفاجئ واحمرار وتورم في مفصل الإصبع الكبير، غالبًا خلال الليل، حتى إن ملاءة السرير تؤلم.',
  'Uric acid crystals in the joint. See a doctor; medicine and diet changes prevent attacks.':
    'بلورات حمض اليوريك في المفصل. راجع طبيبًا، فالدواء وتغيير النظام الغذائي يمنعان النوبات.',
  'Diabetes and a foot sore, a color change or new numbness: see a doctor promptly.':
    'سكري مع قرحة في القدم أو تغير في اللون أو خدر جديد: راجع طبيبًا فورًا.',
  'You can’t take four steps after an injury, or the bone is tender on the outer side of the midfoot or the bump on the inner side.':
    'لا تستطيع أن تخطو أربع خطوات بعد إصابة، أو العظم مؤلم عند اللمس على الجانب الخارجي لمنتصف القدم أو على النتوء في الجانب الداخلي.',
  'A red, hot, swollen foot with fever, or a foot or toe that’s cold, pale or blue.':
    'قدم حمراء ساخنة متورمة مع حمى، أو قدم أو إصبع بارد أو شاحب أو أزرق.',

  // --- Exercise progressions: when to move up, and ways to make an exercise harder
  'Move up a step when you can do 3 sets of 12–15 clean reps.':
    'انتقل إلى الخطوة التالية حين تستطيع أداء 3 مجموعات من 12–15 تكرارًا نظيفًا.',
  'Bring your hands close together (diamond push-up) to work your triceps more.':
    'قرّب يديك من بعضهما (تمرين الضغط الماسي) لتعمل على ثلاثية الرؤوس أكثر.',
  'Lean your shoulders forward past your hands (pseudo planche push-up) for more front-shoulder work.':
    'مِل بكتفيك إلى الأمام متجاوزًا يديك (ضغط شبه البلانش) لعمل أكبر على مقدمة الكتف.',
  'Wear a backpack with books in it, or a weight vest.':
    'ارتدِ حقيبة ظهر فيها كتب، أو سترة أثقال.',
  'Move up a step when you can do 3 sets of 8 clean reps.':
    'انتقل إلى الخطوة التالية حين تستطيع أداء 3 مجموعات من 8 تكرارات نظيفة.',
  'Pause for a second with your chin over the bar.':
    'توقف ثانية وذقنك فوق العارضة.',
  'Lower yourself over 3–5 seconds on every rep.':
    'انزل على مدى 3–5 ثوانٍ في كل تكرار.',
  'Raise your feet on a bench during inverted rows to make them harder.':
    'ارفع قدميك على مقعد أثناء السحب المقلوب لجعله أصعب.',
  'On bench dips, straighten your legs or put your feet up on a second bench.':
    'في الغطس على البنش، افرد ساقيك أو ضع قدميك على مقعد ثانٍ.',
  'Try the shrimp squat, a single-leg squat with the free leg held behind you.':
    'جرّب قرفصاء الجمبري، قرفصاء على ساق واحدة والساق الحرة ممسوكة خلفك.',
  'Hold dumbbells or a backpack for split squats and Bulgarian split squats.':
    'احمل دمبلز أو حقيبة ظهر في القرفصاء المنفصلة والقرفصاء البلغارية.',
  'Pause and squeeze for 2 seconds at the top of every rep.':
    'توقف واعصر لمدة ثانيتين في أعلى كل تكرار.',
  'Before going fully single-leg with weight, try the B-stance hip thrust.':
    'قبل الانتقال إلى ساق واحدة بالكامل مع وزن، جرّب دفع الورك بوضعية B.',
  'On Nordic negatives, try to control the fall a little further each week.':
    'في نزول الهامسترنغ النوردي، حاول التحكم في السقوط مسافة أطول قليلًا كل أسبوع.',
  'Move up a step when you can hold 3 × 30–45 seconds with good form.':
    'انتقل إلى الخطوة التالية حين تستطيع الثبات 3 × 30–45 ثانية بأداء صحيح.',
  'Lift one foot or one arm off the floor during the plank.':
    'ارفع قدمًا واحدة أو ذراعًا واحدة عن الأرض أثناء البلانك.',
  'Lower your legs over 3 seconds, without swinging.':
    'أنزل ساقيك على مدى 3 ثوانٍ، دون تأرجح.',
  'Move up a step when you can do 3 sets of 20 slow reps.':
    'انتقل إلى الخطوة التالية حين تستطيع أداء 3 مجموعات من 20 تكرارًا بطيئًا.',
  'Pause for 2 seconds at the top and at the bottom of every rep.':
    'توقف ثانيتين في أعلى كل تكرار وأسفله.',
  'Hold each stretch for 30–60 seconds.':
    'اثبت في كل إطالة 30–60 ثانية.',
  'Ease a little deeper each week, never into pain.':
    'تعمّق قليلًا كل أسبوع، ولا تصل أبدًا إلى الألم.',
  'Breathe out slowly as you settle into the stretch.':
    'أخرج نفسك ببطء وأنت تستقر في الإطالة.',
  'Go longer first, then faster.':
    'زِد المدة أولًا، ثم السرعة.',
  'Try intervals: short hard efforts with easy recovery in between.':
    'جرّب التمارين المتقطعة: جهود قصيرة شاقة مع تعافٍ سهل بينها.',
  'Add weight in small jumps, only once every rep looks the same.':
    'زِد الوزن بقفزات صغيرة، فقط حين يبدو كل تكرار متماثلًا.',
  'Practice the technique with a light bar before adding weight.':
    'تدرّب على التقنية ببار خفيف قبل إضافة الوزن.',
  'Hold longer, up to about 60 seconds.':
    'اثبت مدة أطول، حتى نحو 60 ثانية.',
  'Past that, move to a harder version rather than holding even longer.':
    'بعد ذلك، انتقل إلى نسخة أصعب بدل الثبات مدة أطول.',
  'Once long holds feel easy, add weight such as a plate or a backpack.':
    'حين يصبح الثبات الطويل سهلًا، أضف وزنًا مثل قرص حديد أو حقيبة ظهر.',
  'Pick a rep range, like 8–12. When every set reaches the top of it with good form, add the smallest weight jump and start again at the bottom.':
    'اختر نطاق تكرارات، مثل 8–12. حين تصل كل مجموعة إلى أعلاه بأداء صحيح، أضف أصغر زيادة في الوزن وابدأ من جديد من أسفله.',
  'Lower the weight over 3–4 seconds.':
    'أنزل الوزن على مدى 3–4 ثوانٍ.',
  'Pause for 1–2 seconds at the hardest point of each rep.':
    'توقف 1–2 ثانية عند أصعب نقطة في كل تكرار.',
  'Add a set, up to about 4.':
    'أضف مجموعة، حتى نحو 4 مجموعات.',
  'Do it one arm or one leg at a time, if the movement allows.':
    'أدِّه بذراع واحدة أو ساق واحدة في كل مرة، إن سمحت الحركة.',
  'Work one side at a time to even out a weaker side.':
    'اعمل على جانب واحد في كل مرة لموازنة الجانب الأضعف.',
  'Use a heavier band, or stand further from the anchor so it starts with more tension.':
    'استخدم شريطًا أثقل، أو قف أبعد عن نقطة التثبيت ليبدأ بشدّ أكبر.',
  'Lower over 3–4 seconds and pause where it’s hardest.':
    'انزل على مدى 3–4 ثوانٍ وتوقف حيث يكون أصعب.',
  'Add reps until you reach about 15–20 per set.':
    'زِد التكرارات حتى تصل إلى نحو 15–20 في المجموعة.',
  'Lower over 3–4 seconds and pause at the hardest point.':
    'انزل على مدى 3–4 ثوانٍ وتوقف عند أصعب نقطة.',
  'Add weight with a backpack full of books or a weight vest.':
    'أضف وزنًا بحقيبة ظهر مليئة بالكتب أو سترة أثقال.',
  // Calisthenics skills and flexibility
  'Pike compression lifts build the hip strength to raise your legs higher.':
    'رفع الساقين في جلسة البايك يبني قوة الورك اللازمة لرفع ساقيك أعلى.',
  'Move up a step when you can hold 3 × 45–60 seconds against the wall with a straight body.':
    'انتقل إلى الخطوة التالية حين تستطيع الثبات 3 × 45–60 ثانية على الحائط بجسم مستقيم.',
  'Practice a little most days: balance improves with frequent short tries more than with long sessions.':
    'تدرّب قليلًا في معظم الأيام: يتحسن التوازن بالمحاولات القصيرة المتكررة أكثر من الجلسات الطويلة.',
  'Move up a step when you can hold 3 × 10–15 seconds with straight arms and good form.':
    'انتقل إلى الخطوة التالية حين تستطيع الثبات 3 × 10–15 ثانية بذراعين مستقيمتين وأداء صحيح.',
  'Pseudo planche push-ups build the same straight-arm lean with movement.':
    'ضغط شبه البلانش يبني الميل نفسه إلى الأمام، مع الحركة.',
  'Train it 2–3 times a week when you’re fresh, at the start of a session.':
    'تدرّب عليه 2–3 مرات في الأسبوع وأنت في كامل نشاطك، في بداية الحصة.',
  'From the top of a pull-up, lower yourself slowly into the hold and as far below it as you can control.':
    'من أعلى العقلة، أنزل نفسك ببطء إلى وضعية الثبات ثم إلى أبعد ما تتحكم فيه تحتها.',
  'Strong pull-ups and rows make every step easier.': 'العقلة والتجديف القويان يسهّلان كل خطوة.',
  'Build up the German hang slowly: it prepares your shoulders and biceps for the stretch of the back lever.':
    'تدرّج في التعلّق الألماني ببطء: فهو يهيّئ كتفيك وعضلة البايسبس لمطّ الرافعة الخلفية.',
  'Pull higher rather than harder: aim to get your chest, then your stomach, to the bar.':
    'اسحب إلى أعلى لا بقوة أكبر: استهدف أن يصل صدرك ثم بطنك إلى العارضة.',
  'Train both sides, and hold the side plank with your top leg raised to build the side of your body.':
    'تدرّب على الجانبين، واثبت في البلانك الجانبي وساقك العلوية مرفوعة لتقوية جانب جسمك.',
  'Move on when you can hold 60 seconds at your deepest point while breathing easily.':
    'انتقل إلى التالي حين تستطيع الثبات 60 ثانية عند أعمق نقطة لديك وأنت تتنفس بسهولة.',
  'Stretch when you’re warm, after training or a few minutes of easy movement.':
    'تمدّد وجسمك دافئ، بعد التمرين أو بعد بضع دقائق من الحركة الخفيفة.',
  'Short sessions most days work better than one long session a week.':
    'الجلسات القصيرة في معظم الأيام أفضل من جلسة طويلة واحدة في الأسبوع.',
  'Cossack squats and straddle leg lifts build strength in your new range, so it lasts.':
    'قرفصاء القوزاق ورفع الساقين المفتوحتين يبنيان القوة في مداك الجديد، فيدوم.',
  'Stretch the front of your shoulders and hips first, with puppy pose and the couch stretch.':
    'مطّط مقدمة كتفيك ووركيك أولًا، بوضعية الجرو ومطّ الأريكة.',

  // --- Joints --------------------------------------------------------------------------
  'The jaw joint, where the lower jaw hinges on the skull just in front of each ear. It both hinges and slides forward, which lets you open wide, chew and talk, and a small disc of cartilage cushions it. It works thousands of times a day; clenching or grinding the teeth is a common reason it aches.':
    'مفصل الفك، حيث يتمفصل الفك السفلي مع الجمجمة أمام كل أذن مباشرة. يعمل كمفصّلة وينزلق أيضًا إلى الأمام، ما يتيح لك فتح فمك على اتساعه والمضغ والكلام، ويحميه قرص صغير من الغضروف. يعمل آلاف المرات في اليوم، والضغط على الأسنان أو صريرها سبب شائع لألمه.',
  'A ball-and-socket joint: the rounded head of the humerus against a shallow socket on the shoulder blade. The shallow fit gives it the widest range of motion in the body, and the rotator cuff muscles hold it in place, which is why they strain so often and why the shoulder dislocates more than any other joint.':
    'مفصل كروي حُقّي: رأس العضد المستدير مقابل تجويف ضحل في لوح الكتف. يمنحه هذا التلاؤم الضحل أوسع مدى حركة في الجسم، وتثبّته عضلات الكفة المدوّرة في مكانه، ولهذا تُجهَد كثيرًا، ولهذا أيضًا يُخلع الكتف أكثر من أي مفصل آخر.',
  'A hinge between the humerus and the ulna, with the radius turning beside it. The hinge bends and straightens the arm; the radius rolling over the ulna turns the palm up and down. The forearm muscles’ tendons attach on either side of it, where tennis and golfer’s elbow hurt.':
    'مفصّلة بين العضد والزند، وتدور الكعبرة إلى جانبها. تثني المفصّلة الذراع وتمدّها، ودوران الكعبرة فوق الزند يقلب الكف إلى الأعلى والأسفل. تتصل أوتار عضلات الساعد على جانبيه، حيث يظهر ألم مرفق التنس ومرفق لاعبي الغولف.',
  'Where the radius meets the first row of the small carpal bones. It tips the hand up, down and side to side, while turning it comes from the forearm. On the palm side, the finger tendons and a nerve to the hand pass through the narrow carpal tunnel.':
    'حيث تلتقي الكعبرة بالصف الأول من عظام الرسغ الصغيرة. يميل اليد إلى الأعلى والأسفل ومن جانب إلى جانب، أما دورانها فيأتي من الساعد. وفي جهة الكف تمر أوتار الأصابع وعصب يغذي اليد عبر النفق الرسغي الضيق.',
  'Each pair of vertebrae is joined three ways: a cushioning disc between them and two small facet joints behind. Each moves only a little, but together they let the spine bend, twist and take shocks. The discs lose water with age, one reason people get slightly shorter.':
    'تتصل كل فقرتين متجاورتين بثلاث طرق: قرص يمتص الصدمات بينهما، ومفصلان وجيهيان صغيران خلفهما. لا يتحرك كل منها إلا قليلًا، لكنها معًا تتيح للعمود الفقري الانحناء والالتواء وامتصاص الصدمات. وتفقد الأقراص الماء مع التقدم في العمر، وهذا أحد أسباب نقص الطول قليلًا.',
  'Where the base of the spine, the sacrum, meets the hip bone on each side. It moves only a few millimeters, locking the spine into the pelvis and passing your weight down to the legs. It loosens in pregnancy, and it’s a common, often overlooked cause of low back pain.':
    'حيث تلتقي قاعدة العمود الفقري، أي العجز، بعظم الورك على كل جانب. لا يتحرك إلا بضعة مليمترات، فيثبّت العمود الفقري في الحوض وينقل وزنك إلى الساقين. يرتخي أثناء الحمل، وهو سبب شائع وكثيرًا ما يُغفَل لألم أسفل الظهر.',
  'A deep ball-and-socket joint: the head of the femur sits snugly in the hip bone’s socket, held by some of the strongest ligaments in the body. It carries your upper body with every step and several times your weight when you run, so it’s built for stability more than range.':
    'مفصل كروي حُقّي عميق: يستقر رأس عظم الفخذ بإحكام في تجويف عظم الورك، وتثبّته بعض أقوى الأربطة في الجسم. يحمل الجزء العلوي من جسمك مع كل خطوة، وعدة أضعاف وزنك عند الجري، لذا بُني للثبات أكثر من مدى الحركة.',
  'The largest joint in the body, where the femur rests on the tibia and the kneecap glides in front. Two crescent-shaped menisci cushion it, and four main ligaments, the ACL among them, keep the bones from sliding apart. It mostly bends and straightens, with a little twist, which is why sudden turns are hard on it.':
    'أكبر مفصل في الجسم، حيث يرتكز عظم الفخذ على الظنبوب وتنزلق الرضفة أمامهما. يحميه غضروفان هلاليان، وتمنع أربعة أربطة رئيسية، منها الرباط الصليبي الأمامي، العظام من الانزلاق بعيدًا. يثني الساق ويمدّها في الغالب مع قليل من الالتواء، ولهذا تُرهقه الالتفافات المفاجئة.',
  'A hinge where the ends of the tibia and fibula wrap around the talus, the top bone of the foot. It points the foot up and down; tipping it inward and outward happens in the joint just below. Its outer ligaments are the ones torn in a sprained ankle, the most common sports injury.':
    'مفصّلة تلتف فيها نهايتا الظنبوب والشظية حول عظم الكاحل، أعلى عظام القدم. يرفع القدم ويخفضها، أما إمالتها إلى الداخل والخارج فتحدث في المفصل الذي تحته مباشرة. أربطته الخارجية هي التي تتمزق عند التواء الكاحل، أشيع إصابات الرياضة.',

  // --- Hormones and enzymes ------------------------------------------------------------
  'Set how fast your cells use energy.': 'تحدد سرعة استخدام خلاياك للطاقة.',
  'Your thyroid gland, at the front of your neck, makes T4, which your cells switch into the more active T3. Together they set how fast your body uses energy, so they affect your heart rate, body temperature, weight and mood. Each one is built from the amino acid tyrosine and iodine, which comes mainly from iodized salt, dairy and seafood.':
    'تصنع غدتك الدرقية، في مقدمة الرقبة، هرمون T4 الذي تحوّله خلاياك إلى T3 الأكثر نشاطًا. ويحددان معًا سرعة استخدام جسمك للطاقة، فيؤثران في نبض القلب وحرارة الجسم والوزن والمزاج. ويُبنى كل منهما من الحمض الأميني التيروسين ومن اليود، الذي يأتي أساسًا من الملح المعالج باليود والألبان والمأكولات البحرية.',
  'Each thyroid hormone is built on this amino acid. Your body makes it from phenylalanine, so enough protein covers it.':
    'يُبنى كل هرمون من هرمونات الغدة الدرقية على هذا الحمض الأميني. ويصنعه جسمك من الفينيل ألانين، لذا يكفي أن تتناول ما يكفي من البروتين.',
  'If you salt your food, use iodized salt. Sea salt and the salt in most packaged foods have little or none.':
    'إذا كنت تملّح طعامك، فاستخدم الملح المعالج باليود. ملح البحر والملح في معظم الأطعمة المعلّبة فيهما قليل من اليود أو لا شيء.',
  'Fish, dairy and eggs give iodine too. Seaweed has so much that eating it every day can be too much.':
    'السمك والألبان والبيض تمنحك اليود أيضًا. أما الأعشاب البحرية ففيها منه الكثير حتى إن تناولها كل يوم قد يكون أكثر من اللازم.',
  'One or two Brazil nuts give a day’s selenium; a handful every day gives too much.':
    'حبة أو حبتان من الجوز البرازيلي تمنحانك سيلينيوم يوم كامل؛ أما حفنة كل يوم فأكثر من اللازم.',
  'Worldwide, lack of iodine is the most common cause of an underactive thyroid; where salt is iodized, it’s rare.':
    'نقص اليود هو أكثر أسباب خمول الغدة الدرقية شيوعًا في العالم؛ وهو نادر حيث يُضاف اليود إلى الملح.',
  'Cabbage, kale and soy only slow the thyroid when iodine is already low. In normal amounts they’re fine.':
    'الملفوف والكيل والصويا لا تبطئ الغدة الدرقية إلا إذا كان اليود ناقصًا أصلًا. وبالكميات العادية لا ضرر منها.',
  'Moves sugar from your blood into your cells.': 'ينقل السكر من دمك إلى خلاياك.',
  'When sugar from a meal reaches your blood, your pancreas releases insulin, which tells your muscles, liver and fat to take the sugar in, so your blood sugar comes back down. If cells stop answering it well, called insulin resistance, the pancreas has to make more and more, and type 2 diabetes can follow.':
    'عندما يصل السكر من الوجبة إلى دمك، يفرز البنكرياس الإنسولين، فيطلب من عضلاتك وكبدك ودهونك أن تأخذ السكر، فيعود سكر دمك إلى الانخفاض. وإذا توقفت الخلايا عن الاستجابة له جيدًا، وهو ما يسمى مقاومة الإنسولين، يضطر البنكرياس إلى صنع المزيد والمزيد، وقد يتبع ذلك السكري من النوع الثاني.',
  'Helps cells answer insulin. People who get little of it are more likely to develop type 2 diabetes.':
    'يساعد الخلايا على الاستجابة للإنسولين. ومن يحصلون على القليل منه أكثر عرضة للإصابة بالسكري من النوع الثاني.',
  'Pick whole grains, beans and fruit over refined carbs, and eat carbs with protein, fat or fiber, so sugar reaches your blood more slowly.':
    'اختر الحبوب الكاملة والبقوليات والفاكهة بدل الكربوهيدرات المكرّرة، وتناول الكربوهيدرات مع البروتين أو الدهون أو الألياف، ليصل السكر إلى دمك أبطأ.',
  'Fat stored around the waist makes cells answer insulin less well; losing some of it helps.':
    'الدهون المتراكمة حول الخصر تجعل الخلايا أقل استجابة للإنسولين؛ وخسارة بعضها تساعد.',
  'Insulin is a small protein, so it would be digested if swallowed. That’s why people with diabetes inject it.':
    'الإنسولين بروتين صغير، فلو ابتُلع لهُضم. ولهذا يحقنه مرضى السكري.',
  'Your stress hormones: they ready your body for action.': 'هرمونات التوتر: تهيئ جسمك للتحرك.',
  'Your adrenal glands sit on top of your kidneys. In a scare or a hard workout they release adrenaline within seconds, raising your heart rate and freeing stored fuel. Cortisol works more slowly: it peaks soon after you wake, keeps your blood sugar up between meals and calms inflammation. Stress that never lets up keeps it high, which can disturb sleep and appetite.':
    'تقع غدتاك الكظريتان فوق كليتيك. وعند الفزع أو التمرين الشاق تفرزان الأدرينالين في ثوانٍ، فيرتفع نبضك ويتحرر الوقود المخزّن. أما الكورتيزول فيعمل ببطء أكبر: يبلغ ذروته بعد الاستيقاظ بقليل، ويحافظ على سكر الدم بين الوجبات، ويهدّئ الالتهاب. والتوتر الذي لا يهدأ يبقيه مرتفعًا، وقد يخلّ ذلك بالنوم والشهية.',
  'The adrenal glands hold more vitamin C than almost any other part of the body, and use it to make noradrenaline, which becomes adrenaline.':
    'تحتوي الغدتان الكظريتان على فيتامين ج أكثر من أي جزء آخر من الجسم تقريبًا، وتستخدمانه لصنع النورأدرينالين الذي يتحول إلى أدرينالين.',
  'Adrenaline is made from this amino acid. Enough protein covers it.':
    'يُصنع الأدرينالين من هذا الحمض الأميني. ويكفي أن تتناول ما يكفي من البروتين.',
  'Needed to make cortisol and the body’s other steroid hormones.':
    'لازم لصنع الكورتيزول وبقية الهرمونات الستيرويدية في الجسم.',
  'Regular sleep keeps cortisol’s daily rhythm on time. Aim for 7 to 9 hours.':
    'النوم المنتظم يحافظ على إيقاع الكورتيزول اليومي في موعده. احرص على 7 إلى 9 ساعات.',
  'Caffeine raises cortisol for a few hours, and late in the day it can cut into your sleep.':
    'يرفع الكافيين الكورتيزول لبضع ساعات، وفي آخر النهار قد يقتطع من نومك.',
  '“Adrenal fatigue” isn’t a recognized medical condition: tests don’t show the adrenal glands wearing out from stress.':
    '«الإرهاق الكظري» ليس حالة طبية معترفًا بها: فالفحوص لا تُظهر أن الغدتين الكظريتين تُستنزفان بسبب التوتر.',
  'Help set your mood, appetite and sleep.': 'تساعد على ضبط مزاجك وشهيتك ونومك.',
  'Serotonin carries signals in the brain that affect mood, appetite and sleep, though most of it is made in the gut, where it helps move food along. At night the brain’s pineal gland turns serotonin into melatonin, the hormone that tells your body it’s time to sleep. Darkness switches melatonin on, and bright light holds it back.':
    'ينقل السيروتونين في الدماغ إشارات تؤثر في المزاج والشهية والنوم، لكن معظمه يُصنع في الأمعاء، حيث يساعد على تحريك الطعام. وفي الليل تحوّل الغدة الصنوبرية في الدماغ السيروتونين إلى ميلاتونين، الهرمون الذي يخبر جسمك أن وقت النوم قد حان. الظلام يطلق الميلاتونين، والضوء الساطع يكبحه.',
  'Both are made from this amino acid. Enough protein covers it.':
    'كلاهما يُصنع من هذا الحمض الأميني. ويكفي أن تتناول ما يكفي من البروتين.',
  'Needed by the enzyme that makes serotonin in its last step.':
    'يحتاجه الإنزيم الذي يصنع السيروتونين في خطوته الأخيرة.',
  'Get daylight in the morning, and dim screens and lights in the hour before bed, to keep melatonin on time.':
    'تعرّض لضوء النهار صباحًا، وخفّف الشاشات والأضواء في الساعة التي تسبق النوم، ليأتي الميلاتونين في موعده.',
  'Protein foods through the day give your body all the tryptophan it needs.':
    'أطعمة البروتين على مدار اليوم تمنح جسمك كل ما يحتاجه من التريبتوفان.',
  'Turkey is famous for tryptophan, but it has no more than chicken or cheese. A big meal makes you sleepy for other reasons.':
    'الديك الرومي مشهور بالتريبتوفان، لكنه لا يحتوي على أكثر مما في الدجاج أو الجبن. والوجبة الكبيرة تُشعرك بالنعاس لأسباب أخرى.',
  'Controls how much calcium you absorb.': 'يتحكم في كمية الكالسيوم التي تمتصها.',
  'Vitamin D from sunlight or food isn’t active yet. Your liver and then your kidneys turn it into calcitriol, a hormone that tells your gut to absorb calcium and phosphorus and keeps the calcium in your blood steady, for your bones, muscles and nerves.':
    'فيتامين د القادم من الشمس أو الطعام ليس نشطًا بعد. يحوّله كبدك ثم كليتاك إلى الكالسيتريول، وهو هرمون يطلب من أمعائك امتصاص الكالسيوم والفوسفور ويُبقي كالسيوم الدم مستقرًا، من أجل عظامك وعضلاتك وأعصابك.',
  'The raw material. Your skin makes it in sunlight, and a few foods have it.':
    'المادة الخام. يصنعه جلدك تحت أشعة الشمس، ويوجد في عدد قليل من الأطعمة.',
  'What the hormone helps you absorb. When too little comes in, your body takes calcium from your bones instead.':
    'ما يساعدك هذا الهرمون على امتصاصه. وحين يدخل القليل منه، يأخذ جسمك الكالسيوم من عظامك بدلًا من ذلك.',
  'Needed by the enzymes that turn vitamin D into its active form.':
    'تحتاجه الإنزيمات التي تحوّل فيتامين د إلى شكله النشط.',
  'Far from the equator, your skin makes little vitamin D in winter, so food matters more then. Ask a doctor whether you need a supplement.':
    'بعيدًا عن خط الاستواء، يصنع جلدك قليلًا من فيتامين د في الشتاء، فيصبح الطعام أهم حينها. اسأل طبيبًا إن كنت تحتاج إلى مكمّل.',
  'Oily fish, egg yolks, UV-exposed mushrooms and fortified milks are among the few foods with vitamin D.':
    'الأسماك الدهنية وصفار البيض والفطر المعرّض للأشعة فوق البنفسجية والحليب المدعّم من الأطعمة القليلة التي تحتوي على فيتامين د.',
  'It’s called a vitamin, but with enough sun your body makes all it needs, which is what makes it a hormone.':
    'يُسمّى فيتامينًا، لكن مع ما يكفي من الشمس يصنع جسمك كل ما يحتاجه منه، وهذا ما يجعله هرمونًا.',
  'Run your periods and help keep your bones strong.': 'تديران الدورة الشهرية وتساعدان على إبقاء العظام قوية.',
  'In the first half of each cycle, estrogen rises, building up the lining of the womb, and an egg is released. Progesterone then rises to ready the lining for a pregnancy. When no pregnancy starts, both fall and the lining is shed as your period. Estrogen also helps keep bones strong, which is why bone loss speeds up after menopause.':
    'في النصف الأول من كل دورة يرتفع الإستروجين فتزداد بطانة الرحم سماكة، وتخرج بويضة. ثم يرتفع البروجسترون ليهيئ البطانة للحمل. وإذا لم يحدث حمل ينخفض الاثنان وتنفصل البطانة، وهذه هي الدورة الشهرية. ويساعد الإستروجين أيضًا على إبقاء العظام قوية، ولهذا تتسارع خسارة العظام بعد انقطاع الطمث.',
  'Periods lose iron with the blood, so women who have them need 18 mg a day, more than twice what men do.':
    'يُفقد الحديد مع دم الدورة الشهرية، لذا تحتاج النساء في سن الحيض إلى 18 ملغ يوميًا، أي أكثر من ضعف ما يحتاجه الرجال.',
  'Eaten in the same meal, it helps you absorb the iron in plant foods.':
    'إذا تناولته في الوجبة نفسها، ساعدك على امتصاص الحديد من الأطعمة النباتية.',
  'Estrogen helps keep calcium in your bones. When periods stop, from menopause or from eating too little, bones lose it faster.':
    'يساعد الإستروجين على إبقاء الكالسيوم في العظام. وحين تتوقف الدورة الشهرية، بانقطاع الطمث أو بسبب قلة الأكل، تفقده العظام أسرع.',
  'Some studies find EPA and DHA, from oily fish, make period cramps a little milder.':
    'تجد بعض الدراسات أن EPA وDHA من الأسماك الدهنية يخففان آلام الدورة الشهرية قليلًا.',
  'Eat enough for the training you do. Too few calories for hard exercise can make periods irregular or stop them, and that weakens bones.':
    'كُل ما يكفي للتمرين الذي تمارسه. فقلة السعرات مع التمرين الشاق قد تجعل الدورة الشهرية غير منتظمة أو توقفها، وهذا يُضعف العظام.',
  'Heavy periods are a common cause of low iron. If you often feel tired or out of breath, ask a doctor to check it.':
    'غزارة الدورة الشهرية سبب شائع لنقص الحديد. وإذا تكرر الشعور بالتعب أو ضيق النفس، فمن المفيد أن يفحص الطبيب مستوى الحديد.',
  'Tea and coffee with a meal cut how much plant iron you absorb; have them between meals instead.':
    'الشاي والقهوة مع الوجبة يقللان امتصاص الحديد النباتي؛ اشربهما بين الوجبات.',
  'Missing periods for three months or more, when you’re not pregnant, is worth seeing a doctor about.':
    'انقطاع الدورة الشهرية ثلاثة أشهر أو أكثر دون حمل يستحق مراجعة الطبيب.',
  'Helps build muscle and bone, and drives sex drive.': 'يساعد على بناء العضلات والعظام، ويحرّك الرغبة الجنسية.',
  'Men make most of theirs in the testes; women make much smaller amounts in the ovaries and adrenal glands. It helps build muscle and bone, makes red blood cells and drives sex drive. Levels are highest in the morning and slowly fall from about age 30.':
    'يصنع الرجال معظمه في الخصيتين، وتصنع النساء كميات أقل بكثير في المبيضين والغدتين الكظريتين. ويساعد على بناء العضلات والعظام وصنع خلايا الدم الحمراء، ويحرّك الرغبة الجنسية. ويبلغ أعلى مستوياته صباحًا، وينخفض ببطء من نحو سن الثلاثين.',
  'Helps keep testosterone at normal levels; running low on zinc lowers it.':
    'يساعد على إبقاء التستوستيرون في مستواه الطبيعي؛ ونقص الزنك يخفضه.',
  'Testosterone is made from cholesterol, and very low-fat diets lower it slightly.':
    'يُصنع التستوستيرون من الكوليسترول، والأنظمة الغذائية قليلة الدهون جدًا تخفضه قليلًا.',
  'Sleep well: a week of 5-hour nights lowers it noticeably in young men.':
    'نَم جيدًا: أسبوع من ليالٍ بخمس ساعات نوم يخفضه بوضوح لدى الشباب.',
  'Extra body fat lowers it, and so do long stretches of eating far too little.':
    'الدهون الزائدة في الجسم تخفضه، وكذلك فترات طويلة من الأكل أقل بكثير من اللازم.',
  'Most supplements sold as testosterone boosters have no good evidence that they raise it.':
    'معظم المكملات التي تُباع لرفع التستوستيرون لا يوجد دليل جيد على أنها ترفعه.',
  'Break food down into pieces small enough to absorb.': 'تفكك الطعام إلى قطع صغيرة بما يكفي لامتصاصها.',
  'Amylase in your saliva and from your pancreas breaks starch into sugars, proteases from your stomach and pancreas cut protein into amino acids, and lipase splits fat. Enzymes on the lining of the small intestine finish the job, like lactase, which splits the sugar in milk.':
    'يفكك الأميليز في لعابك ومن البنكرياس النشا إلى سكريات، وتقطّع البروتيازات من المعدة والبنكرياس البروتين إلى أحماض أمينية، ويفكك الليباز الدهون. وتُكمل الإنزيمات على بطانة الأمعاء الدقيقة المهمة، مثل اللاكتاز الذي يفكك سكر الحليب.',
  'Enzymes are proteins, built from the amino acids you eat.':
    'الإنزيمات بروتينات، تُبنى من الأحماض الأمينية التي تأكلها.',
  'Several of the pancreas’s protein-cutting enzymes need zinc to work.':
    'عدة إنزيمات في البنكرياس تقطّع البروتين تحتاج الزنك لتعمل.',
  'Helps digestive enzymes work normally.': 'يساعد الإنزيمات الهاضمة على العمل بشكل طبيعي.',
  'Chewing well gives the amylase in your saliva a head start on starch.':
    'المضغ الجيد يمنح الأميليز في لعابك بداية مبكرة مع النشا.',
  'If milk upsets your stomach, yogurt and hard cheeses have far less lactose, and lactose-free milk has its lactose already split by added lactase.':
    'إذا كان الحليب يزعج معدتك، فالزبادي والأجبان الصلبة فيها لاكتوز أقل بكثير، والحليب الخالي من اللاكتوز يأتي ولاكتوزه مفكك بلاكتاز مضاف.',
  'Most adults in the world make less lactase than they did as children. It’s normal, not an allergy.':
    'معظم البالغين في العالم يصنعون لاكتاز أقل مما كانوا يصنعونه في طفولتهم. هذا طبيعي، وليس حساسية.',
  'Turn carbs, fat and protein into energy your cells can use.':
    'تحوّل الكربوهيدرات والدهون والبروتين إلى طاقة تستطيع خلاياك استخدامها.',
  'Inside every cell, chains of enzymes break down sugar, fat and amino acids step by step and store their energy as ATP, the fuel for every movement and heartbeat. Many of these enzymes only work with a B vitamin attached, and ATP itself has to be bound to magnesium to be used.':
    'داخل كل خلية، تفكك سلاسل من الإنزيمات السكر والدهون والأحماض الأمينية خطوة بخطوة وتخزّن طاقتها على شكل ATP، وقود كل حركة وكل نبضة قلب. وكثير من هذه الإنزيمات لا يعمل إلا بارتباط فيتامين من فيتامينات ب به، وATP نفسه يجب أن يرتبط بالمغنيسيوم ليُستخدم.',
  'Part of the enzymes that turn glucose into energy.': 'جزء من الإنزيمات التي تحوّل الغلوكوز إلى طاقة.',
  'Becomes FAD, a helper that passes energy along the chain.': 'يتحول إلى FAD، وهو مساعد ينقل الطاقة على طول السلسلة.',
  'Becomes NAD, a helper used in hundreds of energy reactions.':
    'يتحول إلى NAD، وهو مساعد يُستخدم في مئات من تفاعلات الطاقة.',
  'Becomes coenzyme A, which feeds carbs, fat and protein into energy-making.':
    'يتحول إلى الإنزيم المساعد A، الذي يُدخل الكربوهيدرات والدهون والبروتين في إنتاج الطاقة.',
  'ATP has to be bound to magnesium before cells can use it.':
    'يجب أن يرتبط ATP بالمغنيسيوم قبل أن تستطيع الخلايا استخدامه.',
  'Part of the enzymes in the last steps of energy-making.': 'جزء من الإنزيمات في آخر خطوات إنتاج الطاقة.',
  'B vitamins aren’t stored for long, so eat a mix of whole grains, meat, fish, eggs, dairy and legumes through the week.':
    'لا تُخزَّن فيتامينات ب طويلًا، لذا تناول خلال الأسبوع مزيجًا من الحبوب الكاملة واللحوم والأسماك والبيض والألبان والبقوليات.',
  'Extra B vitamins don’t give extra energy when you already get enough. They help only when you’re short.':
    'فيتامينات ب الإضافية لا تمنحك طاقة إضافية إذا كنت تحصل على ما يكفي منها. فهي تساعد فقط عند النقص.',
  'Clear away harmful by-products before they damage cells.': 'تزيل النواتج الضارة قبل أن تُتلف الخلايا.',
  'Making energy creates reactive molecules that can damage cells. Your own enzymes, superoxide dismutase, glutathione peroxidase and catalase, neutralize most of them, and each has a mineral at its core.':
    'ينتج عن صنع الطاقة جزيئات نشطة قد تُتلف الخلايا. وإنزيمات جسمك نفسه، سوبر أكسيد ديسموتاز والغلوتاثيون بيروكسيداز والكاتالاز، تُبطل معظمها، ولكل منها معدن في مركزه.',
  'The core of glutathione peroxidase.': 'مركز الغلوتاثيون بيروكسيداز.',
  'Part of superoxide dismutase, together with copper.': 'جزء من سوبر أكسيد ديسموتاز، مع النحاس.',
  'Part of superoxide dismutase, together with zinc.': 'جزء من سوبر أكسيد ديسموتاز، مع الزنك.',
  'The core of the superoxide dismutase inside your mitochondria.':
    'مركز سوبر أكسيد ديسموتاز داخل الميتوكوندريا في خلاياك.',
  'The core of catalase, which breaks down hydrogen peroxide.': 'مركز الكاتالاز الذي يفكك بيروكسيد الهيدروجين.',
  'Nuts, seeds, whole grains, shellfish and legumes give zinc, copper and manganese; seafood, eggs and Brazil nuts give selenium.':
    'المكسرات والبذور والحبوب الكاملة والمحار والبقوليات تمنحك الزنك والنحاس والمنغنيز؛ والمأكولات البحرية والبيض والجوز البرازيلي تمنحك السيلينيوم.',
  'High-dose antioxidant pills haven’t been shown to protect health, and in some trials they raised risks.':
    'لم يثبت أن حبوب مضادات الأكسدة بجرعات عالية تحمي الصحة، وفي بعض التجارب زادت المخاطر.',
  'Build the collagen that holds your body together.': 'تبني الكولاجين الذي يربط جسمك ببعضه.',
  'Collagen is the most common protein in your body, the rope that holds skin, tendons, ligaments, bones and blood vessels together. Enzymes twist and link its strands to make them strong, and they need vitamin C, iron and copper to do it.':
    'الكولاجين أكثر البروتينات شيوعًا في جسمك، وهو الحبل الذي يربط الجلد والأوتار والأربطة والعظام والأوعية الدموية. وتلفّ الإنزيمات خيوطه وتربطها لتصبح قوية، وتحتاج لذلك فيتامين ج والحديد والنحاس.',
  'Needed by the enzymes that strengthen collagen strands. Without it, gums bleed and wounds heal slowly, the signs of scurvy.':
    'تحتاجه الإنزيمات التي تقوّي خيوط الكولاجين. ومن دونه تنزف اللثة وتلتئم الجروح ببطء، وهي علامات الإسقربوط.',
  'Works alongside vitamin C in those same enzymes.': 'يعمل مع فيتامين ج في هذه الإنزيمات نفسها.',
  'Needed by the enzyme that links collagen and elastin fibers together.':
    'يحتاجه الإنزيم الذي يربط ألياف الكولاجين والإيلاستين ببعضها.',
  'Your body doesn’t store vitamin C, so have fruit or vegetables with it every day.':
    'لا يخزّن جسمك فيتامين ج، لذا تناول كل يوم فاكهة أو خضارًا تحتوي عليه.',
  'Collagen supplements are digested into amino acids like any other protein, and your body decides where to use them.':
    'تُهضم مكملات الكولاجين إلى أحماض أمينية مثل أي بروتين آخر، وجسمك هو الذي يقرر أين يستخدمها.',
  'Seal a cut by turning blood into a clot.': 'تسد الجرح بتحويل الدم إلى جلطة.',
  'When a blood vessel is cut, a chain of clotting enzymes switches on, each one activating the next, until threads of fibrin knit a clot. Several of these enzymes only work once vitamin K has prepared them in the liver, and calcium is needed at several steps.':
    'عندما ينقطع وعاء دموي، تنطلق سلسلة من إنزيمات التخثر، يُنشّط كل منها الذي يليه، حتى تنسج خيوط الفيبرين جلطة. وعدة من هذه الإنزيمات لا تعمل إلا بعد أن يهيئها فيتامين ك في الكبد، ويلزم الكالسيوم في عدة خطوات.',
  'Prepares several clotting enzymes so they can work.': 'يهيئ عدة إنزيمات تخثر لتتمكن من العمل.',
  'Needed at several steps of the clotting chain.': 'يلزم في عدة خطوات من سلسلة التخثر.',
  'Leafy greens like kale, spinach and collards are the richest sources of vitamin K.':
    'الخضروات الورقية مثل الكيل والسبانخ والكرنب الأخضر أغنى مصادر فيتامين ك.',
  'If you take a blood thinner like warfarin, keep the vitamin K you eat steady rather than avoiding it, and follow your doctor’s advice.':
    'إذا كنت تتناول مميّعًا للدم مثل الوارفارين، فحافظ على ثبات كمية فيتامين ك في طعامك بدل تجنبه، واتبع نصيحة طبيبك.',
  'Copy your DNA so your body can make new cells.': 'تنسخ حمضك النووي ليتمكن جسمك من صنع خلايا جديدة.',
  'Your body makes millions of new red blood cells every second and renews the lining of your gut every few days. For each new cell, enzymes copy all of its DNA. They need folate and vitamin B12 to make its building blocks, and zinc holds many of the proteins that read DNA in shape.':
    'يصنع جسمك ملايين من خلايا الدم الحمراء الجديدة كل ثانية، ويجدد بطانة أمعائك كل بضعة أيام. ولكل خلية جديدة تنسخ الإنزيمات حمضها النووي كاملًا. وتحتاج الفولات وفيتامين ب12 لصنع لبناته، ويحافظ الزنك على شكل كثير من البروتينات التي تقرأ الحمض النووي.',
  'Needed to make the building blocks of DNA.': 'لازم لصنع لبنات الحمض النووي.',
  'Works with folate. Without it, folate gets stuck in a form cells can’t use.':
    'يعمل مع الفولات. ومن دونه يعلق الفولات في شكل لا تستطيع الخلايا استخدامه.',
  'Holds many of the proteins that read and copy DNA in shape.':
    'يحافظ على شكل كثير من البروتينات التي تقرأ الحمض النووي وتنسخه.',
  'If you could become pregnant, folate matters most before you know you are. Leafy greens, beans and fortified grains help, and doctors advise a supplement when planning a pregnancy.':
    'إذا كان الحمل ممكنًا، فالفولات أهم ما يكون قبل اكتشاف الحمل. الخضروات الورقية والبقوليات والحبوب المدعّمة تساعد، ويوصي الأطباء بمكمّل عند التخطيط للحمل.',
  'Vegans need vitamin B12 from fortified foods or a supplement, as plants don’t make it.':
    'يحتاج النباتيون الصرف إلى فيتامين ب12 من أطعمة مدعّمة أو مكمّل، لأن النباتات لا تصنعه.',
  'Low folate or B12 makes red blood cells large and few, a kind of anemia that leaves you tired.':
    'نقص الفولات أو فيتامين ب12 يجعل خلايا الدم الحمراء كبيرة وقليلة، وهو نوع من فقر الدم يسبب التعب.',
  'Protein and training build muscle; insulin mainly slows muscle breakdown, and a little above its fasting level is enough. Adding sugar to about 25 g of protein after lifting builds no extra muscle.':
    'البروتين والتمرين يبنيان العضلات؛ أما الإنسولين فيبطئ تكسّر العضلات أساسًا، ويكفيه أن يكون أعلى قليلًا من مستواه على الريق. وإضافة السكر إلى نحو 25 غ من البروتين بعد تمرين القوة لا تبني عضلات إضافية.',
  'Carbs after training refill your muscles’ glycogen, which matters most if you train again within a day or do long, hard sessions.':
    'الكربوهيدرات بعد التمرين تعيد ملء غليكوجين عضلاتك، وهذا أهم ما يكون إذا كنت ستتمرن مجددًا خلال يوم أو تؤدي حصصًا طويلة وشاقة.',
  'Working muscles take in sugar even without insulin, and a session leaves them more sensitive to it for a day or two. More muscle also gives sugar more room to go.':
    'العضلات النشطة تأخذ السكر حتى دون إنسولين، والحصة الواحدة تجعلها أكثر استجابة له ليوم أو يومين. والمزيد من العضلات يمنح السكر مكانًا أكبر يذهب إليه.',
  '“Insulin makes you fat” is overstated: with calories and protein matched, low-carb diets don’t lose more fat than higher-carb ones. Total calories decide fat gain.':
    '«الإنسولين يسبب السمنة» مبالغة: عند تساوي السعرات والبروتين، لا تُفقد الأنظمة قليلة الكربوهيدرات دهونًا أكثر من الأنظمة الأغنى بها. فالسعرات الكلية هي التي تحدد زيادة الدهون.',
  'Injecting insulin to build muscle is dangerous: blood sugar can fall low enough to cause seizures, coma or death. It’s also banned in sport.':
    'حقن الإنسولين لبناء العضلات خطير: فقد ينخفض سكر الدم إلى حد يسبب نوبات تشنج أو غيبوبة أو الوفاة. كما أنه محظور في الرياضة.',
  'The cortisol rise in a hard workout is normal and brief. Studies find it doesn’t slow muscle growth; recovering between sessions is what matters.':
    'ارتفاع الكورتيزول في التمرين الشاق طبيعي وقصير. وتجد الدراسات أنه لا يبطئ نمو العضلات؛ فالمهم هو التعافي بين الحصص.',
  'In long, hard sessions of over an hour, carbs during the session blunt the cortisol rise and help keep your performance up.':
    'في الحصص الطويلة والشاقة التي تزيد على ساعة، تناول الكربوهيدرات أثناء الحصة يخفف ارتفاع الكورتيزول ويساعد على الحفاظ على أدائك.',
  'Weeks of hard training with too little sleep, food or rest can leave you run down, with poor sleep, low mood and falling performance. A few easier days usually set it right.':
    'أسابيع من التمرين الشاق مع قلة النوم أو الطعام أو الراحة قد تنهكك، فيسوء نومك ويهبط مزاجك ويتراجع أداؤك. وبضعة أيام أخف عادة ما تعيد الأمور إلى نصابها.',
  'Lifting raises testosterone for less than an hour, and studies find that short rise doesn’t predict who gains more muscle. Training that gets harder over time and enough protein do.':
    'تمرين القوة يرفع التستوستيرون لأقل من ساعة، وتجد الدراسات أن هذا الارتفاع القصير لا يتنبأ بمن يكسب عضلات أكثر. ما يفعل ذلك هو تمرين يزداد صعوبة مع الوقت وما يكفي من البروتين.',
  'Women have far less testosterone, yet in the same programs they gain muscle at a similar rate to men, relative to their starting size.':
    'لدى النساء تستوستيرون أقل بكثير، لكنهن في البرامج نفسها يكسبن العضلات بمعدل قريب من الرجال، نسبةً إلى حجمهن في البداية.',
  'Anabolic steroids push it far above normal. They can cause infertility, heart damage and mood swings, and can shut down your own production for months or for good.':
    'الستيرويدات البنائية ترفعه إلى ما فوق الطبيعي بكثير. وقد تسبب العقم وضرر القلب وتقلبات المزاج، وقد توقف إنتاج جسمك له لأشهر أو إلى الأبد.',
  // --- Nutrients: water, starch, the two fibers, retinol, biotin, iodine, fluoride, chromium, lycopene, caffeine, oxalate, phytate
  'More than half of your body. Food gives about a fifth of the water you need.':
    'أكثر من نصف جسمك. يمنحك الطعام حوالي خُمس الماء الذي تحتاجه.',
  'Water carries nutrients to your cells and waste away, cushions your joints, and keeps you cool through sweat. You lose some all day through breath, sweat and urine, so it has to be topped up. Fruit, vegetables, soups and dairy are mostly water and count toward it.':
    'ينقل الماء العناصر الغذائية إلى خلاياك ويحمل الفضلات بعيدًا، ويحمي مفاصلك، ويبرّدك بالعرق. تفقد بعضه طوال اليوم بالتنفّس والعرق والبول، لذا يجب تعويضه. الفواكه والخضروات والحساء ومنتجات الألبان معظمها ماء وتُحسب أيضًا.',
  'Drink more on hot days and when you exercise: about 0.5 to 1 L for each hour of hard training.':
    'اشرب أكثر في الأيام الحارة وعند التمرين: حوالي 0.5 إلى 1 لتر لكل ساعة من التمرين الشاق.',
  'Pale yellow urine is a simple sign you’re drinking enough.':
    'البول الأصفر الفاتح علامة بسيطة على أنك تشرب ما يكفي.',
  'Cucumber, lettuce, watermelon, tomatoes and oranges are over 90% water.':
    'الخيار والخس والبطيخ والطماطم والبرتقال فيها أكثر من 90% ماء.',
  'Food gives about 20% of the water most people take in; drinks give the rest.':
    'يمنح الطعام حوالي 20% من الماء الذي يتناوله معظم الناس؛ والمشروبات تمنح الباقي.',
  'Feeling thirsty, tired or having a headache can be early signs of too little water.':
    'العطش أو التعب أو الصداع قد تكون علامات مبكرة على قلة الماء.',
  'Drinking very large amounts quickly can dilute the sodium in your blood, which is dangerous. It mostly happens in long endurance events.':
    'شرب كميات كبيرة جدًا بسرعة قد يخفّف الصوديوم في الدم، وهذا خطير. يحدث غالبًا في سباقات التحمّل الطويلة.',
  'The main carbohydrate in grains, potatoes, beans and bananas, and a steady source of energy.':
    'الكربوهيدرات الأساسية في الحبوب والبطاطس والبقوليات والموز، ومصدر طاقة ثابت.',
  'Starch is how plants store energy: long chains of glucose that your gut breaks back down into glucose. Whole grains, beans and potatoes with their skins bring it with fiber, so it’s absorbed more slowly than sugar. Some starch, called resistant starch, escapes digestion and feeds your gut bacteria like fiber does.':
    'النشا هو طريقة النباتات في تخزين الطاقة: سلاسل طويلة من الجلوكوز تفكّكها أمعاؤك إلى جلوكوز من جديد. الحبوب الكاملة والبقوليات والبطاطس بقشرها تأتي به مع الألياف، فيُمتص أبطأ من السكر. وبعضه، ويُسمّى النشا المقاوم، يفلت من الهضم ويغذّي بكتيريا أمعائك كما تفعل الألياف.',
  'Cooked and cooled rice, potatoes and pasta have more resistant starch, which raises blood sugar less.':
    'الأرز والبطاطس والمعكرونة المطبوخة ثم المبرّدة فيها نشا مقاوم أكثر، يرفع سكر الدم أقل.',
  'Before and after training, starchy foods refill the glycogen your muscles burn.':
    'قبل التمرين وبعده، تعيد الأطعمة النشوية ملء الجليكوجين الذي تحرقه عضلاتك.',
  'USDA measures starch for only some foods; for the others the app works it out as the carbohydrates minus the sugars and fiber.':
    'تقيس وزارة الزراعة الأمريكية النشا لبعض الأطعمة فقط؛ وللباقي يحسبه التطبيق على أنه الكربوهيدرات ناقص السكريات والألياف.',
  'Fiber that dissolves into a gel, slowing digestion and lowering cholesterol.':
    'ألياف تذوب فتصير هلامًا، تُبطئ الهضم وتخفض الكوليسترول.',
  'Soluble fiber soaks up water in your gut and turns into a gel. It slows how fast sugar reaches your blood, keeps you full longer, and carries cholesterol-rich bile out, which lowers LDL cholesterol. Your gut bacteria ferment it into compounds that feed the cells of your colon.':
    'تمتص الألياف القابلة للذوبان الماء في أمعائك وتتحوّل إلى هلام. تُبطئ وصول السكر إلى دمك، وتُبقيك شبعان أطول، وتحمل معها العصارة الصفراوية الغنية بالكوليسترول، فتخفض الكوليسترول الضار LDL. وتخمّرها بكتيريا أمعائك إلى مركّبات تغذّي خلايا القولون.',
  'Oats, barley, beans, lentils, apples, citrus and flaxseed are rich in it.':
    'الشوفان والشعير والفاصوليا والعدس والتفاح والحمضيات وبذور الكتان غنية بها.',
  'The beta-glucan in oats and barley is the soluble fiber behind their heart-health claims: about 3 g a day lowers cholesterol.':
    'البيتا جلوكان في الشوفان والشعير هو الألياف القابلة للذوبان وراء فوائدهما للقلب: حوالي 3 غ يوميًا تخفض الكوليسترول.',
  'Fiber that doesn’t dissolve. It adds bulk and keeps things moving through your gut.':
    'ألياف لا تذوب. تزيد الحجم وتُبقي الأمور تتحرّك في أمعائك.',
  'Insoluble fiber passes through your gut mostly whole, holding water and adding bulk, so food moves along and you stay regular. It’s in wheat bran, whole grains, nuts, seeds and the skins of fruit and vegetables.':
    'تمرّ الألياف غير القابلة للذوبان عبر أمعائك شبه كاملة، تمسك الماء وتزيد الحجم، فيتقدّم الطعام وتبقى منتظمًا. تجدها في نخالة القمح والحبوب الكاملة والمكسرات والبذور وقشور الفواكه والخضروات.',
  'Drink enough water as you eat more fiber, or it can make you constipated.':
    'اشرب ما يكفي من الماء حين تأكل أليافًا أكثر، وإلا قد تسبّب لك الإمساك.',
  'Most foods have both kinds; about two thirds to three quarters of the fiber in a typical diet is insoluble.':
    'معظم الأطعمة فيها النوعان؛ وحوالي ثلثي إلى ثلاثة أرباع الألياف في النظام الغذائي المعتاد غير قابلة للذوبان.',
  'The form of vitamin A that can build up to harmful levels. Liver is by far the richest source.':
    'شكل فيتامين A الذي قد يتراكم إلى مستويات ضارة. الكبد أغنى مصادره بفارق كبير.',
  'Retinol is vitamin A as animal foods and supplements carry it, ready for your body to use. Unlike beta-carotene from plants, your body can’t slow down how much it takes in, so too much builds up in the liver. It counts toward your vitamin A, and it’s the part the upper limit is about.':
    'الريتينول هو فيتامين A كما تحمله الأطعمة الحيوانية والمكمّلات، جاهزًا ليستخدمه جسمك. وبخلاف البيتا كاروتين من النباتات، لا يستطيع جسمك إبطاء ما يمتصه منه، فيتراكم الزائد في الكبد. يُحسب ضمن فيتامين A لديك، وهو الجزء الذي يخصّه الحدّ الأعلى.',
  'A single serving of beef or chicken liver can pass the daily upper limit. Once a week is plenty.':
    'حصة واحدة من كبد البقر أو الدجاج قد تتجاوز الحدّ الأعلى لليوم. مرة في الأسبوع تكفي وتزيد.',
  'If you take a multivitamin, check how much of its vitamin A is retinol (or retinyl) and how much is beta-carotene.':
    'إن كنت تتناول فيتامينات متعددة، فانظر كم من فيتامين A فيها ريتينول (أو ريتينيل) وكم منه بيتا كاروتين.',
  'The adult upper limit is 3,000 µg a day. Too much over time can harm the liver and bones and cause headaches and blurred vision.':
    'الحدّ الأعلى للبالغين 3,000 مكغ يوميًا. الإفراط مع الوقت قد يضرّ الكبد والعظام ويسبّب الصداع وتشوّش الرؤية.',
  'During pregnancy, too much retinol can harm the baby, so liver and high-dose supplements are best avoided.':
    'أثناء الحمل، قد يضرّ الإفراط في الريتينول بالجنين، لذا يُفضّل تجنّب الكبد والمكمّلات عالية الجرعة.',
  'Beta-carotene from plants has no upper limit from food.':
    'البيتا كاروتين من النباتات ليس له حدّ أعلى من الطعام.',
  'Helps turn fat, carbs and protein into energy, and supports hair, skin and nails.':
    'يساعد على تحويل الدهون والكربوهيدرات والبروتين إلى طاقة، ويدعم الشعر والجلد والأظافر.',
  'Biotin helps the enzymes that break down fat, carbohydrates and protein for energy, and the ones that build fatty acids. Your gut bacteria make some too, so a true shortage is rare.':
    'يساعد البيوتين الإنزيمات التي تفكّك الدهون والكربوهيدرات والبروتين للطاقة، والتي تبني الأحماض الدهنية. وتصنع بكتيريا أمعائك بعضه أيضًا، لذا النقص الحقيقي نادر.',
  'Eggs, liver, salmon, seeds and nuts are good sources.':
    'البيض والكبد والسلمون والبذور والمكسرات مصادر جيدة.',
  'Raw egg white holds a protein (avidin) that locks biotin away; cooking the egg breaks it down.':
    'بياض البيض النيء فيه بروتين (الأفيدين) يحبس البيوتين؛ وطهي البيض يفكّكه.',
  'High-dose biotin supplements can throw off some blood tests, including thyroid and heart tests. Tell your doctor if you take them.':
    'مكمّلات البيوتين عالية الجرعة قد تُربك بعض تحاليل الدم، ومنها تحاليل الغدة الدرقية والقلب. أخبر طبيبك إن كنت تتناولها.',
  'There’s no upper limit: extra biotin leaves in urine.':
    'لا يوجد حدّ أعلى: البيوتين الزائد يخرج مع البول.',
  'Needed to make thyroid hormones, which set how fast your body uses energy.':
    'ضروري لصنع هرمونات الغدة الدرقية، التي تحدّد سرعة استخدام جسمك للطاقة.',
  'Your thyroid gland uses iodine to make the hormones that control your metabolism, and that a baby’s brain and bones need to grow. How much a food has depends a lot on the soil, the sea and the animal feed it came from.':
    'تستخدم غدتك الدرقية اليود لصنع الهرمونات التي تتحكّم في أيضك، والتي يحتاجها دماغ الرضيع وعظامه لينمو. وكميته في الطعام تعتمد كثيرًا على التربة والبحر وعلف الحيوانات التي جاء منها.',
  'Fish, seaweed, dairy and eggs are the main sources, and iodized salt if you use it.':
    'السمك والأعشاب البحرية ومنتجات الألبان والبيض هي المصادر الرئيسية، والملح المعالج باليود إن كنت تستخدمه.',
  'Sea salt, kosher salt and most salt in packaged food aren’t iodized.':
    'ملح البحر وملح الكوشر ومعظم الملح في الأطعمة المعلّبة غير معالج باليود.',
  'Seaweed, kelp especially, can have very large amounts: a little goes a long way.':
    'الأعشاب البحرية، وخاصة الكلب، قد تحتوي على كميات كبيرة جدًا: القليل منها يكفي.',
  'The adult upper limit is 1,100 µg a day. Too much, like too little, can upset the thyroid.':
    'الحدّ الأعلى للبالغين 1,100 مكغ يوميًا. الإفراط، كالنقص، قد يُخلّ بالغدة الدرقية.',
  'Pregnancy and breastfeeding raise the need to 220–290 µg a day.':
    'الحمل والرضاعة يرفعان الحاجة إلى 220–290 مكغ يوميًا.',
  'Hardens tooth enamel and helps protect teeth from decay.':
    'يقوّي مينا الأسنان ويساعد على حمايتها من التسوّس.',
  'Fluoride becomes part of your teeth and bones and makes tooth enamel harder for acids to wear away. Most comes from fluoridated tap water, tea and toothpaste rather than food.':
    'يصبح الفلورايد جزءًا من أسنانك وعظامك ويجعل المينا أصلب أمام الأحماض. ومعظمه يأتي من ماء الصنبور المفلور والشاي ومعجون الأسنان أكثر من الطعام.',
  'Tea is one of the richest food sources.':
    'الشاي من أغنى مصادره في الطعام.',
  'Fluoride toothpaste works best spat out, not rinsed away, so some stays on your teeth.':
    'معجون الأسنان بالفلورايد يعمل أفضل حين تبصقه دون مضمضة، ليبقى بعضه على أسنانك.',
  'The adult upper limit is 10 mg a day. In children, too much while teeth are forming can leave white marks on them.':
    'الحدّ الأعلى للبالغين 10 ملغ يوميًا. وعند الأطفال، قد يترك الإفراط أثناء تكوّن الأسنان بقعًا بيضاء عليها.',
  'USDA has fluoride for only some foods, mostly drinks, so a day’s total here is a minimum.':
    'لدى وزارة الزراعة الأمريكية الفلورايد لبعض الأطعمة فقط، ومعظمها مشروبات، لذا مجموع اليوم هنا هو حدّ أدنى.',
  'Helps insulin move sugar from your blood into your cells.':
    'يساعد الإنسولين على نقل السكر من دمك إلى خلاياك.',
  'Chromium helps insulin do its work, moving sugar from your blood into your cells. It’s needed in tiny amounts, and how much a food has varies a lot with where it was grown and how it was made.':
    'يساعد الكروم الإنسولين في عمله: نقل السكر من دمك إلى خلاياك. يُحتاج إليه بكميات ضئيلة، وكميته في الطعام تختلف كثيرًا بحسب مكان زراعته وطريقة صنعه.',
  'Broccoli, whole grains, meat and grape juice are among the better sources.':
    'البروكلي والحبوب الكاملة واللحوم وعصير العنب من أفضل مصادره.',
  'A shortage is very rare in people who eat a varied diet.':
    'النقص نادر جدًا عند من يأكل طعامًا متنوعًا.',
  'Few foods have been measured for chromium, so these amounts are rough estimates for the ones that have.':
    'قليل من الأطعمة قيس فيها الكروم، لذا هذه الكميات تقديرات تقريبية لما قيس منها.',
  'A red plant pigment and antioxidant, richest in cooked tomatoes.':
    'صبغة نباتية حمراء ومضاد للأكسدة، أغنى ما تكون في الطماطم المطبوخة.',
  'Lycopene is the carotenoid that colours tomatoes, watermelon, pink grapefruit and guava red. It’s an antioxidant, and diets rich in it are linked with healthier hearts and a lower risk of some cancers. Unlike beta-carotene, your body doesn’t turn it into vitamin A.':
    'الليكوبين هو الكاروتينويد الذي يلوّن الطماطم والبطيخ والجريب فروت الوردي والجوافة بالأحمر. وهو مضاد للأكسدة، وترتبط الأنظمة الغنية به بقلوب أصحّ وخطر أقل لبعض السرطانات. وبخلاف البيتا كاروتين، لا يحوّله جسمك إلى فيتامين A.',
  'Cooking tomatoes and eating them with a little oil makes far more of their lycopene available: tomato paste and sauce beat raw tomatoes.':
    'طهي الطماطم وأكلها مع قليل من الزيت يجعل الكثير من الليكوبين متاحًا: معجون الطماطم وصلصتها يتفوّقان على الطماطم النيئة.',
  'Tomato paste has many times the lycopene of fresh tomatoes, gram for gram.':
    'معجون الطماطم فيه أضعاف ليكوبين الطماطم الطازجة، غرامًا بغرام.',
  'Lycopene dissolves in fat. A little olive oil with tomatoes helps you absorb much more of it.':
    'يذوب الليكوبين في الدهون. قليل من زيت الزيتون مع الطماطم يساعدك على امتصاص الكثير منه.',
  'A stimulant in coffee, tea, cola and chocolate that wakes you up and can help training.':
    'منبّه في القهوة والشاي والكولا والشوكولاتة يوقظك وقد يساعد في التمرين.',
  'Caffeine blocks the brain signal that builds tiredness through the day, so you feel more alert. Before exercise it can help you go a little harder and longer. Too much brings jitters, a racing heart, an upset stomach and poor sleep.':
    'يحجب الكافيين إشارة الدماغ التي تراكم التعب خلال اليوم، فتشعر بيقظة أكبر. وقبل التمرين قد يساعدك على بذل جهد أكبر قليلًا ولمدة أطول. والإفراط يجلب الارتعاش وتسارع القلب واضطراب المعدة وسوء النوم.',
  'Its effect lasts hours: stopping 8 hours before bed protects your sleep.':
    'يدوم أثره ساعات: التوقّف قبل النوم بـ8 ساعات يحمي نومك.',
  'About 3 mg per kg of body weight an hour before training is the amount studies use to improve performance.':
    'حوالي 3 ملغ لكل كغ من وزن الجسم قبل التمرين بساعة هي الكمية التي تستخدمها الدراسات لتحسين الأداء.',
  'A cup of brewed coffee has about 95 mg; black tea about 47 mg; a can of cola about 34 mg.':
    'كوب القهوة المقطّرة فيه حوالي 95 ملغ؛ والشاي الأسود حوالي 47 ملغ؛ وعلبة الكولا حوالي 34 ملغ.',
  'Over 400 mg a day raises the risk of side effects; very large doses (over 1,200 mg at once) can be dangerous.':
    'أكثر من 400 ملغ يوميًا يرفع خطر الآثار الجانبية؛ والجرعات الكبيرة جدًا (أكثر من 1,200 ملغ دفعة واحدة) قد تكون خطيرة.',
  'A natural compound in some plants that blocks calcium and can form kidney stones.':
    'مركّب طبيعي في بعض النباتات يحجب الكالسيوم وقد يكوّن حصى الكلى.',
  'Oxalate binds calcium (and some iron and magnesium) in your gut, so less of them is absorbed. What gets into your blood leaves through the kidneys, where in some people it joins calcium to form the most common kind of kidney stone. Spinach, rhubarb, beet greens, almonds and cocoa are the biggest sources.':
    'ترتبط الأوكسالات بالكالسيوم (وبعض الحديد والمغنيسيوم) في أمعائك، فيُمتص منها أقل. وما يصل إلى دمك يخرج عبر الكليتين، حيث يتّحد عند بعض الناس مع الكالسيوم ليكوّن أشيع أنواع حصى الكلى. السبانخ والراوند وأوراق الشمندر واللوز والكاكاو أكبر مصادرها.',
  'Boiling high-oxalate greens and throwing the water away removes a large part of it.':
    'سلق الخضار الورقية الغنية بالأوكسالات والتخلّص من الماء يزيل جزءًا كبيرًا منها.',
  'Eating calcium-rich food in the same meal binds oxalate in the gut, so less reaches the kidneys.':
    'تناول طعام غني بالكالسيوم في الوجبة نفسها يربط الأوكسالات في الأمعاء، فيصل أقل إلى الكليتين.',
  'Drinking plenty of water dilutes it in your urine.':
    'شرب الكثير من الماء يخفّفها في البول.',
  'Most people eat 100–250 mg a day without trouble. People who form kidney stones are often advised to stay under 100 mg, or even 50 mg.':
    'معظم الناس يأكلون 100–250 ملغ يوميًا دون مشكلة. ومن تتكوّن لديهم حصى الكلى يُنصحون غالبًا بالبقاء تحت 100 ملغ، أو حتى 50 ملغ.',
  'Very large amounts, such as big daily servings of spinach juice or rhubarb leaves, can harm the kidneys.':
    'الكميات الكبيرة جدًا، مثل حصص يومية كبيرة من عصير السبانخ أو أوراق الراوند، قد تضرّ الكليتين.',
  'Amounts here are estimates: oxalate varies a lot with the plant’s variety and how it’s cooked.':
    'الكميات هنا تقديرات: تختلف الأوكسالات كثيرًا بحسب صنف النبات وطريقة طهيه.',
  'The phosphorus store of seeds, grains and beans. It holds on to iron, zinc and calcium.':
    'مخزن الفوسفور في البذور والحبوب والبقوليات. يمسك بالحديد والزنك والكالسيوم.',
  'Phytate is how seeds, nuts, grains and beans store phosphorus. In your gut it binds iron, zinc and calcium so you absorb less of them from the same meal. It’s also an antioxidant, and foods rich in it are generally healthy, so it’s about balance rather than avoiding them.':
    'الفيتات هي طريقة البذور والمكسرات والحبوب والبقوليات في تخزين الفوسفور. وفي أمعائك ترتبط بالحديد والزنك والكالسيوم فتمتص منها أقل من الوجبة نفسها. وهي أيضًا مضاد للأكسدة، والأطعمة الغنية بها صحية عمومًا، فالأمر توازن لا تجنّب.',
  'Soaking, sprouting, fermenting and sourdough baking break much of it down.':
    'النقع والإنبات والتخمير والخبز بالعجين المخمّر تفكّك الكثير منها.',
  'Vitamin C in the same meal (citrus, peppers, tomatoes) helps you absorb iron despite phytate.':
    'فيتامين C في الوجبة نفسها (الحمضيات والفلفل والطماطم) يساعدك على امتصاص الحديد رغم الفيتات.',
  'Eat meat, fish or eggs with grains and beans if you can: they help iron and zinc get absorbed.':
    'كُل اللحم أو السمك أو البيض مع الحبوب والبقوليات إن استطعت: فهي تساعد على امتصاص الحديد والزنك.',
  'Western diets have about 250–800 mg a day; vegetarian and vegan diets often 1,000–2,000 mg.':
    'الأنظمة الغذائية الغربية فيها حوالي 250–800 ملغ يوميًا؛ والنباتية والنباتية الصرفة غالبًا 1,000–2,000 ملغ.',
  'Large amounts every day, with little meat, can lead to low iron and zinc over time.':
    'الكميات الكبيرة كل يوم، مع قلة اللحم، قد تؤدي مع الوقت إلى نقص الحديد والزنك.',
  'Amounts here are estimates: phytate varies with the crop and drops a lot with soaking and cooking.':
    'الكميات هنا تقديرات: تختلف الفيتات بحسب المحصول وتنخفض كثيرًا بالنقع والطهي.',
  'An almond-sized region at the base of the brain that links your nerves to your hormones. It senses your temperature, hunger, thirst and the hormones in your blood, tells the pituitary gland below it what to release, and keeps your body clock.':
    'منطقة بحجم حبة اللوز في قاعدة الدماغ تربط أعصابك بهرموناتك. تستشعر حرارتك وجوعك وعطشك والهرمونات في دمك، وتخبر الغدة النخامية تحتها بما تفرزه، وتضبط ساعة جسمك.',
  'The hypothalamus senses when you’re short of water and makes you thirsty.':
    'يشعر الوطاء حين ينقصك الماء فيجعلك عطشان.',
  'A pea-sized gland hanging below the brain, in a pocket of bone behind the nose. Its front lobe makes growth hormone and the hormones that tell the thyroid, adrenal glands, ovaries and testes what to do; its back lobe releases hormones that save water and start labor and breastfeeding. Most growth hormone is released in deep sleep.':
    'غدة بحجم حبة البازلاء تتدلى تحت الدماغ في تجويف عظمي خلف الأنف. يصنع فصها الأمامي هرمون النمو والهرمونات التي توجّه الغدة الدرقية والكظرية والمبيضين والخصيتين، ويفرز فصها الخلفي هرمونات توفّر الماء وتبدأ الولادة والرضاعة. ويُفرَز معظم هرمون النمو في النوم العميق.',
  'Growth hormone and the pituitary’s other messengers are proteins, built from the amino acids in your food.':
    'هرمون النمو وسائر رسائل الغدة النخامية بروتينات تُبنى من الأحماض الأمينية في طعامك.',
  'A tiny pine-cone-shaped gland deep in the middle of the brain. When it gets dark, it turns serotonin into melatonin, which tells your body it’s night and helps you fall asleep. Bright screens late in the evening can hold it back.':
    'غدة صغيرة جدًا على شكل كوز الصنوبر في وسط الدماغ. حين يحلّ الظلام تحوّل السيروتونين إلى ميلاتونين، الذي يخبر جسمك أن الوقت ليل ويساعدك على النوم. وقد تؤخّرها الشاشات الساطعة في آخر المساء.',
  'Melatonin is made from this amino acid, by way of serotonin. Enough protein covers it.':
    'يُصنع الميلاتونين من هذا الحمض الأميني عبر السيروتونين. ويكفي البروتين الكافي لتغطيته.',
  'Needed to turn tryptophan into serotonin, which becomes melatonin.':
    'لازم لتحويل التريبتوفان إلى سيروتونين، الذي يصير ميلاتونين.',
  'Caffeine late in the day can delay sleep, even when you don’t feel it.':
    'الكافيين في آخر النهار قد يؤخر النوم حتى لو لم تشعر به.',
  'Four glands the size of a grain of rice on the back of the thyroid. When the calcium in your blood drops, they release parathyroid hormone, which draws calcium from bone, has the kidneys keep more of it, and has them activate vitamin D so you absorb more from food.':
    'أربع غدد بحجم حبة الأرز خلف الغدة الدرقية. حين ينخفض الكالسيوم في دمك تفرز هرمون الغدة جار الدرقية، الذي يسحب الكالسيوم من العظام ويجعل الكليتين تحتفظان بالمزيد منه وتنشّطان فيتامين د لتمتص المزيد من الطعام.',
  'Getting enough from food means the glands don’t have to draw calcium out of your bones.':
    'الحصول على ما يكفي من الطعام يعني ألا تضطر الغدد إلى سحب الكالسيوم من عظامك.',
  'Works with parathyroid hormone to keep your blood calcium steady.':
    'يعمل مع هرمون الغدة جار الدرقية لإبقاء الكالسيوم في دمك ثابتًا.',
  'Needed to release parathyroid hormone, and for it to work.':
    'لازم لإفراز هرمون الغدة جار الدرقية ولعمله.',
  'Two small glands, one on top of each kidney. Their outer layer makes cortisol, which keeps your blood sugar up and helps you handle stress, and aldosterone, which balances salt and water. Their core makes adrenaline, the fast fight-or-flight hormone.':
    'غدتان صغيرتان، واحدة فوق كل كلية. تصنع طبقتهما الخارجية الكورتيزول، الذي يُبقي سكر الدم مرتفعًا ويساعدك على مواجهة التوتر، والألدوستيرون الذي يوازن الملح والماء. ويصنع لبّهما الأدرينالين، هرمون الكرّ أو الفرّ السريع.',
  'A bundle of muscles covered in thousands of taste buds that sense sweet, salty, sour, bitter and umami. It moves food around as you chew, shapes it into a ball to swallow, and shapes the sounds of speech.':
    'حزمة من العضلات تغطيها آلاف براعم التذوق التي تميّز الحلو والمالح والحامض والمر والأومامي. يحرّك الطعام أثناء المضغ، ويشكّله كتلة للبلع، ويشكّل أصوات الكلام.',
  'Low levels can dull your sense of taste.':
    'انخفاضه قد يُضعف حاسة التذوق.',
  'Running low can make the tongue sore and swollen.':
    'نقصه قد يجعل اللسان مؤلمًا ومتورمًا.',
  'Running low can make the tongue red, smooth and sore.':
    'نقصه قد يجعل اللسان أحمر وأملس ومؤلمًا.',
  'Low iron can make the tongue pale, smooth and sore.':
    'نقص الحديد قد يجعل اللسان شاحبًا وأملس ومؤلمًا.',
  'Three pairs of glands, in front of the ears, under the jaw and under the tongue, make half a liter to a liter and a half of saliva a day. It moistens food so you can swallow, starts digesting starch with the enzyme amylase, and washes acid off your teeth.':
    'ثلاثة أزواج من الغدد، أمام الأذنين وتحت الفك وتحت اللسان، تصنع من نصف لتر إلى لتر ونصف من اللعاب يوميًا. يرطّب الطعام لتستطيع بلعه، ويبدأ هضم النشا بإنزيم الأميليز، ويغسل الحمض عن أسنانك.',
  'Saliva is almost all water; when you’re short of it, your mouth goes dry.':
    'اللعاب كله تقريبًا ماء؛ وحين ينقصك الماء يجفّ فمك.',
  'Sugar feeds the mouth bacteria that make acid, which saliva then has to wash away.':
    'السكر يغذّي بكتيريا الفم التي تصنع الحمض، فيضطر اللعاب إلى غسله.',
  'Two fist-sized, bean-shaped organs against your back, under the lowest ribs. About a million tiny filters in each clean your blood and balance its water, salt and acidity. The kidneys also make the active form of vitamin D, and a hormone that tells your bone marrow to make red blood cells.':
    'عضوان بحجم القبضة على شكل حبة الفاصوليا عند ظهرك، تحت الأضلاع السفلى. نحو مليون مرشح دقيق في كل منهما ينقّي دمك ويوازن ماءه وملحه وحموضته. وتصنع الكليتان أيضًا الشكل النشط من فيتامين د، وهرمونًا يطلب من نخاع العظم صنع خلايا الدم الحمراء.',
  'Two thin muscular tubes, 25 to 30 cm long, that squeeze urine down from the kidneys to the bladder in small waves. A kidney stone stuck in one causes the sharp, coming-and-going pain of renal colic.':
    'أنبوبان عضليان رفيعان بطول 25 إلى 30 سم يدفعان البول من الكليتين إلى المثانة في موجات صغيرة. والحصاة العالقة في أحدهما تسبب ألم المغص الكلوي الحاد الذي يأتي ويذهب.',
  'Keeps urine flowing and dilute, so small crystals wash through instead of growing into stones.':
    'يُبقي البول جاريًا ومخففًا، فتخرج البلورات الصغيرة بدل أن تكبر وتصير حصى.',
  'Most kidney stones are calcium oxalate. If you’ve had them, go easy on high-oxalate foods like spinach, rhubarb and nuts.':
    'معظم حصى الكلى من أكسالات الكالسيوم. إن أصابتك من قبل، فخفّف من الأطعمة الغنية بالأكسالات مثل السبانخ والراوند والمكسرات.',
  'A stretchy muscular bag low in the pelvis that usually holds up to 400 to 600 ml of urine. Nerves in its wall tell you when it’s filling, and it squeezes to empty through the urethra.':
    'كيس عضلي مرن في أسفل الحوض يتسع عادة لما يصل إلى 400–600 مل من البول. تخبرك الأعصاب في جداره حين يمتلئ، وينقبض ليفرغ عبر الإحليل.',
  'Drinking enough flushes the bladder often, which may help prevent infections.':
    'شرب ما يكفي يغسل المثانة كثيرًا، وقد يساعد ذلك على الوقاية من الالتهابات.',
  'Can irritate the bladder and make you need to go more often.':
    'قد يهيّج المثانة ويجعلك تحتاج إلى دخول الحمام أكثر.',
  'Two oval glands in the scrotum, kept a few degrees cooler than the body, as sperm need. Coiled tubes inside make millions of sperm a day, which mature in the epididymis on the back of each testis, and the cells between the tubes make testosterone.':
    'غدتان بيضاويتان في كيس الصفن، أبرد من الجسم ببضع درجات كما تحتاج الحيوانات المنوية. تصنع الأنابيب الملتفة داخلهما ملايين الحيوانات المنوية يوميًا، تنضج في البربخ خلف كل خصية، وتصنع الخلايا بين الأنابيب التستوستيرون.',
  'Supports normal fertility, and helps keep testosterone at normal levels.':
    'يدعم الخصوبة الطبيعية، ويساعد على إبقاء التستوستيرون عند مستوياته الطبيعية.',
  'Needed to make healthy sperm.':
    'لازم لصنع حيوانات منوية سليمة.',
  'A muscular tube, 30 to 45 cm long, that carries sperm from each testis up through the groin, over the bladder and down to the prostate. Its strong squeezes push the sperm along; a vasectomy cuts it.':
    'أنبوب عضلي بطول 30 إلى 45 سم يحمل الحيوانات المنوية من كل خصية عبر أعلى الفخذ، فوق المثانة ونزولًا إلى البروستاتا. تدفعها انقباضاته القوية، وقطعُه هو عملية قطع القناة الدافقة.',
  'Two coiled glands behind the bladder that make most of the fluid in semen. It’s rich in fructose, the sugar that fuels the sperm as they swim.':
    'غدتان ملتفتان خلف المثانة تصنعان معظم سائل المني. وهو غني بالفركتوز، السكر الذي يمدّ الحيوانات المنوية بالطاقة وهي تسبح.',
  'A walnut-sized gland just under the bladder, wrapped around the urethra. It adds a thin fluid to semen that helps sperm move. It often grows after 50, which can squeeze the urethra and make it harder to pee.':
    'غدة بحجم حبة الجوز تحت المثانة مباشرة، تلتف حول الإحليل. تضيف إلى المني سائلًا خفيفًا يساعد الحيوانات المنوية على الحركة. وكثيرًا ما تكبر بعد الخمسين، فتضغط على الإحليل وتصعّب التبول.',
  'The prostate holds more zinc than almost any other tissue, and puts it into semen.':
    'تحتوي البروستاتا من الزنك أكثر من أي نسيج آخر تقريبًا، وتضيفه إلى المني.',
  'Two almond-sized glands on either side of the uterus. A girl is born with all her eggs, and from puberty usually one ripens and is released each month. The ovaries make estrogen and progesterone, which run the menstrual cycle and help keep bones strong until menopause, when they slow down.':
    'غدتان بحجم حبة اللوز على جانبي الرحم. تولد الفتاة ومعها كل بويضاتها، ومن البلوغ تنضج عادة بويضة كل شهر وتنطلق. يصنع المبيضان الإستروجين والبروجسترون، اللذين يديران الدورة الشهرية ويساعدان على إبقاء العظام قوية حتى انقطاع الطمث، حين يتباطآن.',
  'Supports normal fertility and reproduction.':
    'يدعم الخصوبة والإنجاب الطبيعيين.',
  'Replaces the iron lost in monthly periods.':
    'يعوّض الحديد المفقود مع الدورة الشهرية.',
  'Getting enough before and early in pregnancy helps the baby’s spine and brain form normally.':
    'الحصول على ما يكفي منه قبل الحمل وفي بدايته يساعد العمود الفقري والدماغ لدى الجنين على التكوّن بشكل طبيعي.',
  'Two thin tubes, about 10 cm long, from the top of the uterus out to the ovaries. Their fringed ends sweep up each egg as it’s released; it’s usually fertilized inside the tube, then tiny hairs carry it to the uterus.':
    'أنبوبان رفيعان بطول نحو 10 سم من أعلى الرحم إلى المبيضين. تلتقط أطرافهما المهدّبة كل بويضة عند انطلاقها، وعادة ما تُخصَّب داخل القناة، ثم تحملها شعيرات دقيقة إلى الرحم.',
  'A hollow, pear-sized muscle in the pelvis. Each month its lining thickens to receive a fertilized egg and, if none arrives, is shed as a period. In pregnancy it stretches to hold a full-term baby, and its strong muscle pushes the baby out. Its narrow lower end is the cervix.':
    'عضلة مجوّفة بحجم حبة الكمثرى في الحوض. كل شهر تتثخن بطانتها لاستقبال بويضة مخصّبة، فإن لم تصل بويضة انسلخت مع الدورة. وفي الحمل يتمدد حتى يتسع لجنين مكتمل، وتدفع عضلته القوية الطفل إلى الخارج. وطرفه السفلي الضيق هو عنق الرحم.',
  'Replaces the iron lost in monthly periods; heavy periods are a common cause of low iron.':
    'يعوّض الحديد المفقود مع الدورة الشهرية؛ والدورات الغزيرة سبب شائع لنقص الحديد.',
  'Small glands in your head, neck and belly release hormones into your blood: messengers that steer your energy, stress response, sleep, growth and blood calcium.':
    'غدد صغيرة في الرأس والرقبة والبطن تفرز الهرمونات في دمك: رسائل توجّه طاقتك واستجابتك للتوتر ونومك ونموك والكالسيوم في دمك.',
  'Your two kidneys filter all of your blood dozens of times a day, keeping what you need and sending waste, extra water and salt out as urine.':
    'تنقّي كليتاك دمك كله عشرات المرات في اليوم، فتحتفظان بما تحتاجه وتُخرجان الفضلات والماء والملح الزائدين في البول.',
  'If you have kidney disease, your doctor may ask you to limit protein, potassium or phosphorus. Follow their advice over these general tips.':
    'إن كان لديك مرض في الكلى، فقد يطلب منك طبيبك الحد من البروتين أو البوتاسيوم أو الفوسفور. اتبع نصيحته قبل هذه النصائح العامة.',
  'Keeps urine dilute, so minerals are less likely to form stones.':
    'يُبقي البول مخففًا، فتقل فرصة تكوّن الحصى من المعادن.',
  'Fruit and vegetables rich in it help keep blood pressure down, which protects the kidneys’ tiny filters.':
    'الفواكه والخضروات الغنية به تساعد على إبقاء ضغط الدم منخفضًا، مما يحمي مرشحات الكلى الدقيقة.',
  'Calcium in a meal binds oxalate in the gut, so less of it reaches the kidneys to form stones.':
    'الكالسيوم في الوجبة يرتبط بالأكسالات في الأمعاء، فيصل منها أقل إلى الكليتين لتكوين الحصى.',
  'Too much raises blood pressure and puts more calcium into the urine, both hard on the kidneys.':
    'الإفراط فيه يرفع ضغط الدم ويزيد الكالسيوم في البول، وكلاهما يرهق الكليتين.',
  'The ovaries or testes make eggs or sperm, and the sex hormones that shape the body from puberty on. The body shows the organs of the sex picked in the settings.':
    'يصنع المبيضان أو الخصيتان البويضات أو الحيوانات المنوية، والهرمونات الجنسية التي تشكّل الجسم منذ البلوغ. يعرض الجسم أعضاء الجنس المختار في الإعدادات.',
  'A muscular canal about 8 cm long, from the cervix at the bottom of the uterus to the outside of the body, lying between the bladder and the rectum. Its walls stretch greatly in childbirth, and helpful bacteria in it keep it slightly acidic, which keeps harmful germs out.':
    'قناة عضلية بطول نحو 8 سم، من عنق الرحم في أسفل الرحم إلى خارج الجسم، بين المثانة والمستقيم. تتمدد جدرانها كثيرًا أثناء الولادة، وتُبقيها البكتيريا النافعة فيها حمضية قليلًا، مما يُبعد الجراثيم الضارة.',
  'Helps keep the body’s moist linings, this one included, healthy.':
    'يساعد على إبقاء الأغشية المخاطية في الجسم سليمة، ومنها هذا الغشاء.',
  'Also helps keep the body’s linings healthy.':
    'يساعد أيضًا على إبقاء الأغشية المخاطية في الجسم سليمة.',
};
