// Arabic for the app's interface, keyed by the English text. Names of muscles, organs, bones,
// exercises and foods aren't here: they stay in English. Placeholders like {n} are filled in
// by t(); keep them as they are. `npm run check:translations` lists any text still missing.
//
// Imported by scripts/check-translations.ts too, so this file must not import anything.

export const UI: Record<string, string> = {
  'Missing something? Tell us.': 'ينقصك شيء؟ أخبرنا.',
  'A food or exercise you’d like to see, an idea, or something that looks wrong. We read every message.': 'طعام أو تمرين تود رؤيته، أو فكرة، أو شيء يبدو خاطئًا. نقرأ كل رسالة.',
  'With your purchase code:': 'مع رمز الشراء:',
  'With your purchase codes:': 'مع رموز الشراء:',
  'You can send it later from your profile.': 'يمكنك إرساله لاحقًا من ملفك الشخصي.',
  'Find any exercise by its name, or open Filters to pick a muscle and your equipment.': 'ابحث عن أي تمرين باسمه، أو افتح الفلاتر لاختيار عضلة ومعداتك.',
  'Last time': 'آخر مرة',
  'mi': 'mi',
  'km': 'km',
  'Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.': 'اضغط هنا لإدخال بياناتك: الجنس والعمر والطول والوزن. يستخدمها الجسم ثلاثي الأبعاد والحاسبة والسعرات التي تحرقها.',
  'Fill in your details': 'أدخل بياناتك',
  'Your sex, age, height and weight. The 3D body then shows your sex, and the calculator, the calories you burn and the charts use your numbers. You can change them here or in the calculator any time.': 'جنسك وعمرك وطولك ووزنك. يظهر الجسم ثلاثي الأبعاد بجنسك، وتستخدم الحاسبة والسعرات التي تحرقها والرسوم البيانية أرقامك. يمكنك تغييرها هنا أو في الحاسبة في أي وقت.',
  'Your notifications': 'إشعاراتك',
  'Which reminders are on. Tap one to turn it on or off.': 'التذكيرات المفعّلة. اضغط على أحدها لتشغيله أو إيقافه.',
  'Help and contact': 'المساعدة والتواصل',
  'See the tutorial again, save your journal to a file, or write to us.': 'شاهد الدليل مرة أخرى، أو احفظ سجلك في ملف، أو راسلنا.',
  'Filters ({n})': 'الفلاتر ({n})',
  'Muscle': 'العضلة',
  '{m} min {s} s': '{m} د {s} ث',
  'Speed': 'السرعة',
  'Speed in {unit}': 'السرعة بـ{unit}',
  'Between {min} and {max} {unit}.': 'بين {min} و{max} {unit}.',
  's': 'ث',
  '{distance} in {time}: about {kcal} kcal burned': '{distance} في {time}: حرق نحو {kcal} سعرة',
  'Distance': 'المسافة',
  'Notifications': 'الإشعارات',
  'On this phone': 'على هذا الهاتف',
  'Turned off in the phone’s settings': 'مُوقفة من إعدادات الهاتف',
  'Allowed': 'مسموح',
  'Not allowed': 'غير مسموح',
  'About': 'حول التطبيق',
  'Your journal file': 'ملف سجلك',
  'Save it to a file, or read one back': 'احفظه في ملف أو اقرأ ملفًا',
  'Goal weight': 'الوزن المستهدف',
  'Goal {weight}': 'الهدف {weight}',
  '{drunk} from drinks · {food} from food':
    '{drunk} من المشروبات · {food} من الطعام',
  'Set from the needs calculator: all the water you need a day, from drinks and food together. Change it here to set your own.':
    'محسوب من حاسبة المغذيات: كل الماء الذي تحتاجه يوميًا، من المشروبات والطعام معًا. غيّره هنا لتحدد هدفك الخاص.',
  'See what’s in {food}':
    'اعرض ما في {food}',
  'See its vitamins, minerals and more':
    'اعرض فيتاميناته ومعادنه والمزيد',
  'Pull-up bar, bench & other':
    'عقلة ومقعد وغيرها',
  'Chloride':
    'الكلوريد',
  'Full body on 2 days; on more, push, pull and legs, with one leg day a week':
    'الجسم كله في يومين؛ وفي أكثر من ذلك، دفع وسحب وأرجل، مع يوم واحد للأرجل في الأسبوع',
  'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.':
    'لا تقيسه وزارة الزراعة الأمريكية، لذا تُحسب كمية كل طعام من الصوديوم فيه: فكل الكلوريد تقريبًا في الطعام يأتي مع الصوديوم، على شكل ملح. الأطعمة التي فيها كلوريد خاص بها، مثل الطماطم والكرفس والزيتون، قد يكون فيها أكثر قليلًا.',
  // --- Home -------------------------------------------------------------------------
  'Body Anatomy': 'تشريح الجسم',
  'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.':
    'استكشف العضلات والأعضاء والعظام بشكل ثلاثي الأبعاد. اختر العضلات لتحصل على تمارينها، أو الأعضاء لترى العناصر الغذائية التي تحتاجها.',
  Exercises: 'التمارين',
  'Themes & badges': 'السمات والشارات',
  '{n} of {total} themes unlocked': '{n} من {total} سمة مفتوحة',
  // The main menu as plates, and the tabs along the bottom.
  Anatomy: 'التشريح',
  Home: 'الرئيسية',
  'The tabs': 'علامات التبويب',
  'These tabs take you to each part of the app from anywhere, and Home brings you back here.': 'تنقلك علامات التبويب هذه إلى كل جزء من التطبيق من أي مكان، وتعيدك «الرئيسية» إلى هنا.',
  Language: 'اللغة',
  'Names of exercises, muscles, bones and aches': 'أسماء التمارين والعضلات والعظام والآلام',
  'Keep in English': 'إبقاؤها بالإنجليزية',
  'Follow the language': 'اتباع اللغة',
  'Descriptions, exercise instructions and food names are translated either way.':
    'الأوصاف وتعليمات التمارين وأسماء الأطعمة بالعربية في الحالتين.',
  Done: 'تم',

  // --- Exercises ---------------------------------------------------------------------
  'Search {things}': 'ابحث في {things}',
  'Search exercises': 'ابحث عن تمرين',
  'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.':
    'ابحث عن تمرين في الأعلى، أو اختر منطقة لترى أفضل تمارينها، ثم ضيّق الاختيار إلى مجموعة عضلية أو عضلة واحدة.',
  'No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.':
    'لا توجد تمارين تطابق «{query}». أسماء التمارين بالإنجليزية، جرّب كلمة بسيطة مثل «curl» أو «squat».',
  Muscles: 'العضلات',
  'Muscle group': 'مجموعة عضلية',
  'Muscle groups': 'المجموعات العضلية',
  All: 'الكل',
  'Muscles of the {group}': 'عضلات {group}',
  'Unknown training area.': 'منطقة تمرين غير معروفة.',
  Chest: 'الصدر',
  Back: 'الظهر',
  Shoulders: 'الكتفان',
  Arms: 'الذراعان',
  Abs: 'البطن',
  'Glutes & hips': 'الأرداف والوركان',
  Legs: 'الساقان',
  Neck: 'الرقبة',
  Equipment: 'المعدات',
  Type: 'النوع',
  Level: 'المستوى',
  'No equipment': 'بدون معدات',
  Dumbbells: 'دمبلز',
  Kettlebells: 'كيتل بل',
  Other: 'أخرى',
  'Cable machine': 'جهاز الكابل',
  'Resistance bands': 'أشرطة مقاومة',
  'Medicine ball': 'كرة طبية',
  'Foam roller': 'أسطوانة إسفنجية',
  Strength: 'قوة',
  Stretching: 'إطالة',
  Calisthenics: 'كاليسثنكس',
  Flexibility: 'مرونة',
  'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.':
    'الكاليسثنكس تدريب قوة بوزن جسمك، على الأرض أو على عقلة أو حلقات أو متوازي. ويتدرّج من الضغط والعقلة إلى مهارات مثل الوقوف على اليدين والمسل أب والفرونت ليفر والبلانش: يعرض تبويب «التقدّم» في كل تمرين الخطوات.',
  'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.':
    'تمارين المرونة: إطالات وتمارين حركة للمفاصل وقوة في نهاية مدى حركتك. تمدّد وجسمك دافئ، وادخل في الإطالة ببطء ولا تصل إلى الألم، وامسك كل إطالة 30–60 ثانية في معظم الأيام. يعرض تبويب «التقدّم» الخطوات نحو الانقسام (السبليت) والجسر.',
  Cardio: 'كارديو',
  Powerlifting: 'رفع أثقال القوة',
  'Olympic lifting': 'رفع أثقال أولمبي',
  Beginner: 'مبتدئ',
  Intermediate: 'متوسط',
  Advanced: 'متقدم',
  '{n} best for this muscle': '{n} الأفضل لهذه العضلة',
  '{n} best for your picks': '{n} الأفضل لاختياراتك',
  'Reset filters': 'إعادة ضبط الفلاتر',
  'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'تأتي أولًا أفضل الاختيارات، وهي أكثر التمارين فاعلية لما اخترته. ثم التمارين التي تستهدف عضلاتك تحديدًا، ثم بقية تمارين المجموعة، وتمارين الإطالة في الأخير.',
  'First come exercises that especially target your muscles, then the rest of the group, with stretches last.':
    'تأتي أولًا التمارين التي تستهدف عضلاتك تحديدًا، ثم بقية تمارين المجموعة، وتمارين الإطالة في الأخير.',
  'No exercises match these filters. Try removing one.': 'لا توجد تمارين تطابق هذه الفلاتر. جرّب إزالة أحدها.',
  'Top pick': 'الأفضل',

  // --- One exercise -------------------------------------------------------------------
  'This exercise could not be found.': 'تعذّر العثور على هذا التمرين.',
  Movement: 'الحركة',
  'Compound (several joints)': 'مركّبة (عدة مفاصل)',
  'Isolation (one joint)': 'معزولة (مفصل واحد)',
  'How to': 'الطريقة',
  Progress: 'التقدّم',
  'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.':
    'ابدأ بوزن خفيف وركّز على الأداء الصحيح. توقّف إذا شعرت بألم حاد، واستشر طبيبًا أو أخصائي علاج طبيعي إذا كانت لديك إصابة أو حالة صحية.',
  'From wger.de · by {author}': 'من wger.de · بقلم {author}',
  'Especially targets': 'يستهدف تحديدًا',
  'Main muscles': 'العضلات الأساسية',
  'Also works': 'يعمل أيضًا على',
  'How to do it': 'طريقة الأداء',
  Variations: 'أشكال أخرى',
  'Explosive versions': 'نسخ انفجارية',
  'Once the regular version is easy, these build power. Land softly.':
    'عندما تصبح النسخة العادية سهلة، تبني هذه النسخ القوة الانفجارية. اهبط بلطف.',
  'Ways to make it harder': 'طرق لجعله أصعب',
  'Progression: {name}': 'التدرّج: {name}',
  Easier: 'أسهل',
  Harder: 'أصعب',
  'Start position': 'وضع البداية',
  'End position': 'وضع النهاية',
  'You are here': 'أنت هنا',

  // --- Foods and nutrients -------------------------------------------------------------
  'Search foods': 'ابحث عن طعام',
  'Search for a food above, or pick a nutrient to see the foods richest in it.':
    'ابحث عن طعام في الأعلى، أو اختر عنصرًا غذائيًا لترى أغنى الأطعمة به.',
  'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.':
    'الكميات اليومية هي القيم اليومية للبالغين حسب إدارة الغذاء والدواء الأمريكية. معلومات عامة، وليست نصيحة طبية.',
  'No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.':
    'لا توجد أطعمة تطابق «{query}». أسماء الأطعمة بالإنجليزية، جرّب كلمة بسيطة مثل «bean» أو «cheese».',
  Nutrients: 'العناصر الغذائية',
  'Your needs: {kcal} kcal a day': 'احتياجك: {kcal} سعرة في اليوم',
  'Adjust to your body’s needs': 'اضبطها على احتياجات جسمك',
  'Protein {protein} g · Carbs {carbs} g · Fat {fat} g': 'بروتين {protein} غ · كربوهيدرات {carbs} غ · دهون {fat} غ',
  'Work out how much protein, carbs and fat you need each day.':
    'احسب ما تحتاجه يوميًا من البروتين والكربوهيدرات والدهون.',
  'For you {amount}': 'لك {amount}',
  'Limit {amount}': 'الحد {amount}',
  'Daily {amount}': 'يوميًا {amount}',
  'Keep low': 'قلّل منه',
  'This food could not be found.': 'تعذّر العثور على هذا الطعام.',
  'Per serving': 'لكل حصة',
  'Per 100 g': 'لكل 100 غ',
  'per 100 g': 'لكل 100 غ',
  '{percent} of your {kcal} kcal a day': '{percent} من {kcal} سعرة تحتاجها يوميًا',
  Macronutrients: 'المغذيات الكبرى',
  Vitamins: 'الفيتامينات',
  Minerals: 'المعادن',
  'Protein, carbs, fat and fiber: % of your own daily needs': 'البروتين والكربوهيدرات والدهون والألياف: النسبة من احتياجك اليومي',
  '% of the standard Daily Value': 'النسبة من القيمة اليومية القياسية',
  Adjust: 'تعديل',
  'Use your needs': 'استخدم احتياجك',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.':
    'النسبة = الحصة من يوم كامل: من احتياجك الذي حسبته حاسبة المغذيات للبروتين والكربوهيدرات والدهون والألياف، ومن القيمة اليومية لبقية العناصر.',
  '% = share of the Daily Value.': 'النسبة = الحصة من القيمة اليومية.',
  'Complete protein.': 'بروتين كامل.',
  'Its protein has every essential amino acid in the amounts your body needs.':
    'يحتوي بروتينه على جميع الأحماض الأمينية الأساسية بالكميات التي يحتاجها جسمك.',
  'Nearly complete protein.': 'بروتين شبه كامل.',
  'Lowest in {amino}:': 'الأقل فيه {amino}:',
  '{percent} of what you need per gram of protein.': '{percent} مما تحتاجه لكل غرام من البروتين.',
  'Pair it with foods rich in {amino}.': 'تناوله مع أطعمة غنية بـ{amino}.',
  'Unknown nutrient.': 'عنصر غذائي غير معروف.',
  'Your daily need: {amount}.': 'احتياجك اليومي: {amount}.',
  'From the needs calculator; percentages below are of this amount.': 'من حاسبة المغذيات؛ النسب أدناه من هذه الكمية.',
  'Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.':
    'الحد اليومي: {amount}. هذه أعلى الأطعمة فيه؛ والنسب من هذا الحد.',
  'Keep it as low as you can. These are the foods highest in it.': 'قلّل منه قدر الإمكان. هذه أعلى الأطعمة فيه.',
  'Daily Value: {amount}. Percentages below are of this amount.': 'القيمة اليومية: {amount}. النسب أدناه من هذه الكمية.',
  'There is no official Daily Value for this nutrient.': 'لا توجد قيمة يومية رسمية لهذا العنصر.',
  Pescatarian: 'نباتي مع السمك',
  Vegetarian: 'نباتي',
  Vegan: 'نباتي صرف',
  'Contains meat': 'يحتوي على لحوم',
  '{foods}, highest first': '{foods}، الأعلى أولًا',
  '{foods}, richest first': '{foods}، الأغنى أولًا',
  'Source: USDA FoodData Central. General information, not medical advice.':
    'المصدر: USDA FoodData Central. معلومات عامة، وليست نصيحة طبية.',
  'What it does': 'ما وظيفته',
  Tips: 'نصائح',
  'Good to know': 'معلومة مفيدة',
  'Show less': 'عرض أقل',
  'Show more': 'عرض المزيد',
  'of limit': 'من الحد',
  'of your need': 'من احتياجك',
  DV: 'من القيمة اليومية',
  Vegetables: 'خضروات',
  Fruits: 'فواكه',
  'Beans & legumes': 'فول وبقوليات',
  'Nuts & seeds': 'مكسرات وبذور',
  Grains: 'حبوب',
  'Dairy & eggs': 'ألبان وبيض',
  Meat: 'لحوم',
  Poultry: 'دواجن',
  'Fish & seafood': 'أسماك ومأكولات بحرية',
  'Herbs & spices': 'أعشاب وبهارات',
  'Fats & oils': 'دهون وزيوت',
  'Snacks & sweets': 'وجبات خفيفة وحلويات',
  'Meals & fast food': 'وجبات جاهزة وسريعة',
  Drinks: 'مشروبات',
  'Sauces & condiments': 'صلصات وتوابل',

  // Affordable and popular filters, and what to avoid in the same meal
  Cheap: 'رخيص',
  Moderate: 'متوسط السعر',
  Pricey: 'غالٍ',
  Affordability: 'السعر المناسب',
  'Per 100 kcal':
    'لكل 100 سعرة',
  'per 100 kcal':
    'لكل 100 سعرة',
  'Less salt, sugar & fat':
    'ملح وسكر ودهون أقل',
  'Only foods not high in salt, sugar or saturated fat':
    'الأطعمة غير المرتفعة في الملح أو السكر أو الدهون المشبعة فقط',
  'Complete protein':
    'بروتين كامل',
  'Only foods whose protein is complete':
    'الأطعمة ذات البروتين الكامل فقط',
  'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).':
    '«ملح وسكر ودهون أقل» يستبعد الأطعمة التي تصنّفها ملصقات الأغذية البريطانية مرتفعة في أيٍّ منها: أكثر من 1.5 غ ملح أو 22.5 غ سكريات أو 5 غ دهون مشبعة لكل 100 غ (ونصف ذلك للمشروبات).',
  'Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.':
    '«لكل 100 سعرة» يبيّن الأطعمة التي تعطي أكثر مقابل سعراتها؛ وتُستبعد الأطعمة شبه الخالية من السعرات، مثل القهوة السوداء.',
  Popular: 'شائع',
  'Popular for': 'شائع للحصول على',
  'Popular for: {nutrients}': 'شائع للحصول على {nutrients}',
  'Only foods that usually cost little': 'الأطعمة التي تكون تكلفتها قليلة عادةً فقط',
  'Only the foods people most often eat for this nutrient':
    'الأطعمة التي يتناولها الناس غالبًا للحصول على هذا العنصر الغذائي فقط',
  'No foods match these filters. Try turning one off or picking another diet.':
    'لا توجد أطعمة تطابق هذه الخيارات. جرّب إلغاء أحدها أو اختيار نظام غذائي آخر.',
  'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.':
    'الأطعمة ذات السعر المناسب تكون تكلفة حصتها قليلة عادةً مقارنةً بالأطعمة الأخرى، وتختلف الأسعار حسب البلد والموسم. الأطعمة الشائعة هي التي يتناولها الناس غالبًا للحصول على هذا العنصر الغذائي.',
  'Avoid in the same meal': 'تجنّبه في الوجبة نفسها',
  'You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.':
    'لا داعي للتخلي عنها. فقط تناولها في وقت آخر عندما يهمك هذا العنصر الغذائي.',

  // --- Nutrient sections and names ------------------------------------------------------
  'The nutrients you need in grams: your energy and building blocks.':
    'العناصر التي تحتاجها بالغرامات: مصدر طاقتك ولبنات بناء جسمك.',
  'Needed in small amounts. Your body can’t make most of them.': 'يحتاجها الجسم بكميات صغيرة، ولا يستطيع صنع معظمها.',
  'Build bones and blood, and keep nerves, muscles and fluids in balance.':
    'تبني العظام والدم، وتحافظ على توازن الأعصاب والعضلات والسوائل.',
  'Essential amino acids': 'الأحماض الأمينية الأساسية',
  Protein: 'البروتين',
  Carbohydrates: 'الكربوهيدرات',
  Fiber: 'الألياف',
  Sugars: 'السكريات',
  'Added: under 50 g': 'المضافة: أقل من 50 غ',
  Fat: 'الدهون',
  'Total fat': 'إجمالي الدهون',
  'Vitamin A (All forms)': 'فيتامين أ (جميع الأشكال)',
  'Vitamin B1 (Thiamin)': 'فيتامين ب1 (الثيامين)',
  'Vitamin B2 (Riboflavin)': 'فيتامين ب2 (الريبوفلافين)',
  'Vitamin B3 (Niacin)': 'فيتامين ب3 (النياسين)',
  'Vitamin B5 (Pantothenic acid)': 'فيتامين ب5 (حمض البانتوثينيك)',
  'Vitamin B6 (Pyridoxine)': 'فيتامين ب6 (البيريدوكسين)',
  'Vitamin B9 (Folate)': 'فيتامين ب9 (الفولات)',
  'Folic acid in supplements and fortified foods': 'حمض الفوليك في المكملات والأطعمة المدعّمة',
  'Vitamin B12 (Cobalamin)': 'فيتامين ب12 (الكوبالامين)',
  'Vitamin C (Ascorbic acid)': 'فيتامين ج (حمض الأسكوربيك)',
  'Vitamin D (Calciferol)': 'فيتامين د (الكالسيفيرول)',
  'Vitamin E (Tocopherol)': 'فيتامين هـ (التوكوفيرول)',
  'Vitamin K (Phylloquinone)': 'فيتامين ك (الفيلوكينون)',
  Choline: 'الكولين',
  'Grouped with the B vitamins': 'يُصنَّف مع فيتامينات ب',
  Calcium: 'الكالسيوم',
  Phosphorus: 'الفوسفور',
  Magnesium: 'المغنيسيوم',
  Potassium: 'البوتاسيوم',
  Sodium: 'الصوديوم',
  Iron: 'الحديد',
  Zinc: 'الزنك',
  Copper: 'النحاس',
  Manganese: 'المنغنيز',
  Selenium: 'السيلينيوم',
  'Saturated fat': 'الدهون المشبعة',
  'Monounsaturated fat': 'الدهون الأحادية غير المشبعة',
  'Polyunsaturated fat': 'الدهون المتعددة غير المشبعة',
  'Trans fat': 'الدهون المتحولة',
  Cholesterol: 'الكوليسترول',
  'Omega-3 ALA (Alpha-linolenic acid)': 'أوميغا 3 ALA (حمض ألفا لينولينيك)',
  'The plant omega-3': 'أوميغا 3 النباتي',
  'About 1.1–1.6 g': 'نحو 1.1–1.6 غ',
  'Omega-3 EPA + DHA': 'أوميغا 3 EPA + DHA',
  'The fish omega-3s': 'أوميغا 3 من الأسماك',
  'About 250–500 mg': 'نحو 250–500 ملغ',
  'Omega-6 (Linoleic acid)': 'أوميغا 6 (حمض اللينوليك)',
  'About 12–17 g': 'نحو 12–17 غ',
  Histidine: 'الهيستيدين',
  Isoleucine: 'الآيزوليوسين',
  'Branched-chain amino acid (BCAA)': 'حمض أميني متفرع السلسلة (BCAA)',
  Leucine: 'الليوسين',
  Lysine: 'الليسين',
  Methionine: 'الميثيونين',
  Phenylalanine: 'الفينيل ألانين',
  Threonine: 'الثريونين',
  Tryptophan: 'التريبتوفان',
  Valine: 'الفالين',
  Alanine: 'الألانين',
  Arginine: 'الأرجينين',
  'Aspartic acid': 'حمض الأسبارتيك',
  Cystine: 'السيستين',
  'Glutamic acid': 'حمض الغلوتاميك',
  Glycine: 'الغلايسين',
  Proline: 'البرولين',
  Serine: 'السيرين',
  Tyrosine: 'التيروسين',
  g: 'غ',
  mg: 'ملغ',
  'µg': 'مكغ',
  kcal: 'سعرة',

  // --- Hormones and enzymes ------------------------------------------------------------
  'For your training': 'من أجل تمرينك',
  'Nothing found here.': 'لا يوجد شيء هنا.',
  'General information, not medical advice.': 'معلومات عامة، وليست نصيحة طبية.',
  'Hormones & enzymes': 'الهرمونات والإنزيمات',
  Hormones: 'الهرمونات',
  'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.':
    'رسائل كيميائية ترسلها غددك عبر الدم. لا يرفع الطعام المستويات السليمة أكثر، لكن نقص أحد العناصر الغذائية قد يخفضها.',
  Enzymes: 'الإنزيمات',
  'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.':
    'بروتينات تدير كيمياء جسمك. كثير منها لا يعمل إلا بارتباط فيتامين أو معدن به.',
  'Thyroid hormones': 'هرمونات الغدة الدرقية',
  'T4 and T3, made by the thyroid gland': 'T4 وT3، تصنعهما الغدة الدرقية',
  Insulin: 'الإنسولين',
  'Made by the pancreas': 'يصنعه البنكرياس',
  'Cortisol and adrenaline': 'الكورتيزول والأدرينالين',
  'Made by the adrenal glands': 'تصنعهما الغدتان الكظريتان',
  'Serotonin and melatonin': 'السيروتونين والميلاتونين',
  'Made in the gut, the brain and the pineal gland': 'يُصنعان في الأمعاء والدماغ والغدة الصنوبرية',
  'Vitamin D hormone': 'هرمون فيتامين د',
  'Calcitriol, made by the skin, liver and kidneys': 'الكالسيتريول، يصنعه الجلد والكبد والكليتان',
  'Estrogen and progesterone': 'الإستروجين والبروجسترون',
  'Made by the ovaries, and a little by the testes': 'تصنعهما المبايض، وقليلًا الخصيتان',
  Testosterone: 'التستوستيرون',
  'Made by the testes, and a little by the ovaries': 'تصنعه الخصيتان، ويصنع المبيضان قليلًا منه',
  'Digestive enzymes': 'الإنزيمات الهاضمة',
  'From the mouth, stomach, pancreas and gut': 'من الفم والمعدة والبنكرياس والأمعاء',
  'Energy-making enzymes': 'إنزيمات إنتاج الطاقة',
  'In every cell': 'في كل خلية',
  'Antioxidant enzymes': 'الإنزيمات المضادة للأكسدة',
  'Collagen-making enzymes': 'إنزيمات صنع الكولاجين',
  'In skin, tendons, bones and blood vessels': 'في الجلد والأوتار والعظام والأوعية الدموية',
  'Clotting enzymes': 'إنزيمات تخثر الدم',
  'Made in the liver, working in the blood': 'تُصنع في الكبد وتعمل في الدم',
  'DNA-copying enzymes': 'إنزيمات نسخ الحمض النووي',
  'In every growing cell': 'في كل خلية تنمو',

  // --- Macro calculator ------------------------------------------------------------------
  'Daily needs calculator': 'حاسبة المغذيات',
  'Adjust the macronutrients to your body. Fill in your details for an estimate of what you need each day.':
    'اضبط المغذيات الكبرى على جسمك. أدخل بياناتك لتحصل على تقدير لما تحتاجه كل يوم.',
  'Your details': 'بياناتك',
  Units: 'الوحدات',
  'Ounces in a serving': 'أونصات في الحصة',
  'How much?': 'كم؟',
  '{kcal} kcal in {amount}': '{kcal} سعرة في {amount}',
  'Every amount below is for {amount}.': 'كل الكميات أدناه لـ {amount}.',
  '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.': '% = نسبة من اليوم: من احتياجاتك الخاصة من حاسبة المغذيات الكبرى للبروتين والكربوهيدرات والدهون والألياف، ومما يحتاجه عمرك وجنسك للباقي.',
  '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.': '% = نسبة من اليوم: مما يحتاجه عمرك وجنسك، ومن القيمة اليومية للبروتين والكربوهيدرات والدهون والألياف.',
  'Vitamins and minerals: the US Dietary Reference Intakes for your age and sex (the RDA, or the Adequate Intake where there is none). Essential amino acids: the WHO’s needs per kg of body weight.': 'الفيتامينات والمعادن: المدخولات الغذائية المرجعية الأمريكية لعمرك وجنسك (الكمية الموصى بها، أو الكمية الكافية حيث لا توجد). الأحماض الأمينية الأساسية: احتياجات منظمة الصحة العالمية لكل كغ من وزن الجسم.',
  'ft · in': 'قدم · بوصة',
  'What you need each day for your age and sex. The food tracker and the food pages measure against these.': 'ما تحتاجه كل يوم لعمرك وجنسك. متتبع الطعام وصفحات الأطعمة تقيس بالنسبة لها.',
  'Fill in your sex and age to see what you need each day. Until then, these are the standard Daily Values.': 'أدخل جنسك وعمرك لترى ما تحتاجه كل يوم. حتى ذلك الحين، هذه هي القيم اليومية القياسية.',
  'Fill in your age to see exactly what you need each day. Until then, these are for an adult of 31 to 50.': 'أدخل عمرك لترى بالضبط ما تحتاجه كل يوم. حتى ذلك الحين، هذه القيم لبالغ من 31 إلى 50 عامًا.',
  'Set your sex to see exactly what you need each day. Until then, each is the larger of the needs of men and women.': 'حدد جنسك لترى بالضبط ما تحتاجه كل يوم. حتى ذلك الحين، كل قيمة هي الأكبر بين احتياجات الرجال والنساء.',
  'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.': 'النسب هي مما يحتاجه عمرك وجنسك كل يوم (المدخولات الغذائية المرجعية الأمريكية). معلومات عامة، وليست نصيحة طبية.',
  'Settings': 'الإعدادات',
  'The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.': 'الوحدات التي يستخدمها التطبيق كله: في اليوميات ومتتبع الطعام وصفحات الأطعمة والحاسبة.',
  'Tracker': 'المتتبّع',
  'Seconds': 'ثوانٍ',
  'Seconds for {exercise}': 'الثواني لتمرين {exercise}',
  'Weight for {exercise} in {unit}': 'الوزن لتمرين {exercise} بـ{unit}',
  'Tap again to remove': 'انقر مرة أخرى للإزالة',
  'Go back': 'رجوع',
  '{n} s': '{n} ث',
  'Set {n}, seconds': 'المجموعة {n}، بالثواني',
  'All sets done': 'كل المجموعات تمّت',
  'Bring back 1 removed exercise': 'إعادة تمرين محذوف واحد',
  'Bring back {n} removed exercises': 'إعادة {n} تمارين محذوفة',
  'Remove exercise': 'إزالة التمرين',
  '1 day logged': 'يوم واحد مسجّل',
  '{n} days logged': '{n} أيام مسجّلة',
  'Body weight': 'وزن الجسم',
  Sex: 'الجنس',
  Female: 'أنثى',
  Male: 'ذكر',
  Age: 'العمر',
  years: 'سنة',
  'This calculator is for ages {min} to {max}.': 'هذه الحاسبة للأعمار من {min} إلى {max} سنة.',
  'You’re still growing, so these calories keep your weight steady: eating less to lose weight isn’t advised at your age without a doctor.': 'ما زلت في مرحلة النمو، لذا تحافظ هذه السعرات على ثبات وزنك: لا يُنصح في عمرك بتقليل الأكل لخسارة الوزن دون استشارة طبيب.',
  'Worked out with the formula for teenagers, which allows for growing.': 'محسوبة بمعادلة المراهقين التي تراعي النمو.',
  Height: 'الطول',
  Weight: 'الوزن',
  'Between {min} and {max}.': 'بين {min} و{max}.',
  'Between {min} and {max} cm.': 'بين {min} و{max} سم.',
  'Between {min} and {max} lb.': 'بين {min} و{max} رطل.',
  'Between {min} and {max} kg.': 'بين {min} و{max} كغ.',
  '{feet} ft {inches} in': '{feet} قدم و{inches} إنش',
  ft: 'قدم',
  in: 'إنش',
  cm: 'سم',
  lb: 'رطل',
  kg: 'كغ',
  '{label} in {unit}': '{label} بوحدة {unit}',
  'How active are you?': 'ما مدى نشاطك؟',
  'Mostly sitting': 'جلوس معظم الوقت',
  'Desk job, little or no exercise': 'عمل مكتبي، مع تمارين قليلة أو بدونها',
  'Lightly active': 'نشاط خفيف',
  'Exercise 1–3 days a week, or on your feet a lot': 'تمارين 1–3 أيام في الأسبوع، أو الوقوف كثيرًا',
  Active: 'نشيط',
  'Exercise 3–5 days a week': 'تمارين 3–5 أيام في الأسبوع',
  'Very active': 'نشيط جدًا',
  'Hard exercise 6–7 days a week': 'تمارين شاقة 6–7 أيام في الأسبوع',
  Athlete: 'رياضي',
  'Training twice a day, or a physical job plus exercise': 'تدريب مرتين يوميًا، أو عمل بدني مع التمارين',
  'Your goal': 'هدفك',
  'Lose fat': 'خسارة الدهون',
  Maintain: 'الحفاظ على الوزن',
  'Build muscle': 'بناء العضلات',
  'How it’s worked out': 'طريقة الحساب',
  'Protein: 1.0–1.8 g per kg of body weight, more the more active you are, and at least 1.6 g while losing fat or building muscle. Fat: about 30% of the calories. Carbohydrates: the rest. Fiber: 14 g per 1,000 kcal.':
    'البروتين: 1.0–1.8 غ لكل كغ من وزن الجسم، ويزيد كلما زاد نشاطك، و1.6 غ على الأقل عند خسارة الدهون أو بناء العضلات. الدهون: نحو 30% من السعرات. الكربوهيدرات: الباقي. الألياف: 14 غ لكل 1,000 سعرة.',
  'These are estimates for healthy adults. If your weight doesn’t change the way you expect over 2–3 weeks, adjust by about 200 kcal. Not medical advice: if you’re pregnant, breastfeeding or have a health condition, ask a doctor or dietitian.':
    'هذه تقديرات للبالغين الأصحاء. إذا لم يتغير وزنك كما تتوقع خلال 2–3 أسابيع، فعدّل بنحو 200 سعرة. ليست نصيحة طبية: إن كنتِ حاملًا أو مرضعًا أو لديك حالة صحية، فاستشر طبيبًا أو أخصائي تغذية.',
  'Your daily needs': 'احتياجك اليومي',
  'Fill in your details above to see the calories, protein, carbs, fat and fiber you need each day.':
    'أدخل بياناتك أعلاه لترى ما تحتاجه يوميًا من السعرات والبروتين والكربوهيدرات والدهون والألياف.',
  'Keeps your weight steady.': 'يحافظ على ثبات وزنك.',
  'Your body needs this much just to stay the same weight, so eating less isn’t advised without a doctor.':
    'يحتاج جسمك هذه الكمية فقط ليحافظ على وزنه، لذا لا يُنصح بتناول أقل منها دون استشارة طبيب.',
  'kcal a day': 'سعرة في اليوم',
  'Your weight is already under the healthy range for your height. Losing more isn’t advised: talk to a doctor.':
    'وزنك أقل بالفعل من النطاق الصحي لطولك. لا يُنصح بخسارة المزيد: تحدّث مع طبيب.',
  'Shows the foods richest in {nutrient}': 'يعرض أغنى الأطعمة بـ{nutrient}',
  'For digestion and feeling full': 'للهضم والشعور بالشبع',
  '{perKg} g per kg · {share}% of calories': '{perKg} غ لكل كغ · {share}% من السعرات',
  '{share}% of calories': '{share}% من السعرات',

  // --- Saved ----------------------------------------------------------------------------
  Saved: 'المحفوظات',
  Foods: 'الأطعمة',
  'Remove {name} from saved': 'إزالة {name} من المحفوظات',
  'No saved exercises yet': 'لا توجد تمارين محفوظة بعد',
  'No saved foods yet': 'لا توجد أطعمة محفوظة بعد',
  'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.':
    'اضغط على علامة الحفظ أعلى أي تمرين لتحتفظ به هنا. تبقى المحفوظات على هذا الهاتف وتعمل دون إنترنت.',
  'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.':
    'اضغط على علامة الحفظ أعلى أي طعام لتحتفظ به هنا. تبقى المحفوظات على هذا الهاتف وتعمل دون إنترنت.',
  'Remove from saved': 'إزالة من المحفوظات',
  Save: 'حفظ',

  // --- Themes, badges and tips --------------------------------------------------------------
  Themes: 'السمات',
  'Supporter badges': 'شارات الداعمين',
  'Every theme, including Dark': 'كل السمات، ومنها الداكنة',
  'No pop-ups asking to share or watch an ad': 'لا مزيد من طلبات المشاركة أو مشاهدة الإعلانات',
  'A gold badge on the home screen': 'شارة ذهبية في الشاشة الرئيسية',
  'Everything in Gold': 'كل ما في الذهبية',
  'Your name in the app’s credits': 'اسمك في قائمة الشكر داخل التطبيق',
  'A diamond badge on the home screen': 'شارة ماسية في الشاشة الرئيسية',
  'Badges and tips work in the app from Google Play.': 'الشارات والإكراميات تعمل في نسخة التطبيق من Google Play.',
  'Light or Dark, following your phone': 'فاتحة أو داكنة، حسب هاتفك',
  'Follows your phone · comes with Dark': 'تتبع هاتفك · تُفتح مع الداكنة',
  Free: 'مجانية',
  Unlocked: 'مفتوحة',
  '{videos} more': 'بقي {videos}',
  'Unlocks after {videos}': 'تُفتح بعد {videos}',
  'Watch a video': 'شاهد مقطعًا',
  'Loading a video…': 'جارٍ تحميل مقطع…',
  'No video right now · Try again': 'لا يوجد مقطع الآن · حاول مجددًا',
  'Videos work in the app from Google Play': 'المقاطع تعمل في نسخة التطبيق من Google Play',
  'Watch a video to unlock {theme}': 'شاهد مقطعًا لفتح سمة {theme}',
  'Watch {videos} to unlock {theme}': 'شاهد {videos} لفتح سمة {theme}',
  'Each short video you watch to the end counts, and you get this theme permanently.':
    'كل مقطع قصير تشاهده حتى النهاية يُحتسب، وتحصل على هذه السمة بشكل دائم.',
  '{watched} of {videos}': '{watched} من {videos}',
  'Test: count a video as watched': 'اختبار: احتساب مقطع كأنه شوهد',
  'You have this badge': 'لديك هذه الشارة',
  'Included in Diamond': 'مضمّنة في الماسية',
  'Get it for {price}': 'احصل عليها بـ{price}',
  'Gold supporter': 'داعم ذهبي',
  'Diamond supporter': 'داعم ماسي',
  'Tip jar': 'صندوق الإكرامية',
  'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.':
    'اختر أي مبلغ. الإكراميات تتراكم: عند {gold} إجمالًا تحصل على كل ما في الذهبية، وعند {diamond} على كل ما في الماسية، دون الشارات.',
  'Tip {price}': 'أكرِم بـ{price}',
  'You’ve tipped {amount} in total. Thank you!': 'قدّمت {amount} إجمالًا. شكرًا لك!',
  'Your name in the credits': 'اسمك في قائمة الشكر',
  'Thank you!': 'شكرًا لك!',
  'Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.':
    'يمكن الآن أن يظهر اسمك في قائمة الشكر في التطبيق. اكتب الاسم الذي تريد ظهوره، ثم أرسل البريد الذي سيُفتح.',
  'Or email it yourself to:': 'أو أرسله بنفسك بالبريد إلى:',
  Later: 'لاحقًا',
  'Type the name you’d like shown, then send the email that opens. It’s added with the next update.':
    'اكتب الاسم الذي تريد ظهوره، ثم أرسل البريد الذي سيُفتح. سيُضاف في التحديث القادم.',
  'Name or nickname': 'الاسم أو اللقب',
  Send: 'إرسال',
  '“{name}” is in the credits from the next update.': '«{name}» في قائمة الشكر بدءًا من التحديث القادم.',
  Change: 'تغيير',
  'The purchase did not go through.': 'لم تكتمل عملية الشراء.',
  'Google Play is not available': 'Google Play غير متاح',
  Light: 'فاتحة',
  Blue: 'زرقاء',
  Dark: 'داكنة',
  Automatic: 'تلقائية',
  Forest: 'الغابة',
  Rose: 'الورد',
  Sunset: 'الغروب',
  Ocean: 'المحيط',
  Sakura: 'ساكورا',
  Mocha: 'موكا',
  Aurora: 'الشفق القطبي',
  'Neon Black': 'نيون أسود',
  White: 'بيضاء',
  Black: 'سوداء',

  // --- About and credits --------------------------------------------------------------------
  'About & credits': 'حول التطبيق والمصادر',
  'Free, offline, no account': 'مجاني، دون إنترنت، دون حساب',
  'Not medical advice': 'ليست نصيحة طبية',
  'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.':
    'يقدّم هذا التطبيق معلومات عامة عن اللياقة والتغذية، ولا يمكنه تشخيص أي شيء أو علاجه. إذا كنت تظن أن لديك نقصًا أو إصابة أو حالة صحية، فتحدّث مع طبيب أو أخصائي تغذية أو علاج طبيعي. الحصول على كمية من عنصر غذائي أكثر من حاجتك لا يضيف فائدة، وبعضها قد يضر بكميات كبيرة.',
  'Sources & credits': 'المصادر والشكر',
  'Names of Diamond supporters': 'أسماء الداعمين الماسيين',
  'No names yet. A Diamond badge puts yours here in the next update.':
    'لا أسماء بعد. شارة الداعم الماسي تضع اسمك هنا في التحديث التالي.',
  'Nutrient amounts and serving sizes.': 'كميات العناصر الغذائية وأحجام الحصص.',
  'Public domain (CC0 1.0)': 'ملكية عامة (CC0 1.0)',
  'Exercise names, muscles, equipment and instructions.': 'أسماء التمارين وعضلاتها ومعداتها وتعليماتها.',
  'Public domain (Unlicense)': 'ملكية عامة (Unlicense)',
  'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.':
    'مزيد من التمارين وتعليماتها. يظهر مؤلف كل تمرين وترخيصه في صفحته، ونسخنا المعدّلة منشورة بالتراخيص نفسها.',
  'CC BY-SA 3.0, CC BY-SA 4.0 and CC0': 'CC BY-SA 3.0 وCC BY-SA 4.0 وCC0',
  'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.':
    'الجسم ثلاثي الأبعاد وصور المجموعات العضلية المأخوذة منه. اخترنا مجسماته ودمجناها وبسّطناها، ونموذجنا المعدّل وصورنا منشورة بالترخيص نفسه.',
  'CC BY-SA 4.0': 'CC BY-SA 4.0',
  'The anatomy data Z-Anatomy is built on.': 'بيانات التشريح التي بُني عليها Z-Anatomy.',
  'CC BY 4.0': 'CC BY 4.0',
  '3D rendering and the app framework.': 'العرض ثلاثي الأبعاد وإطار عمل التطبيق.',
  MIT: 'MIT',

  // --- Share prompt and small buttons -----------------------------------------------------
  '{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.':
    'يعرض {name} أفضل التمارين لأي عضلة وأغنى الأطعمة بأي عنصر غذائي. مجاني ويعمل دون إنترنت.',
  'Finding this useful?': 'هل وجدته مفيدًا؟',
  'Share the app with someone who’d like it too.': 'شارك التطبيق مع شخص قد يعجبه أيضًا.',
  'Watch an ad': 'شاهد إعلانًا',
  'Like what you’re reading?': 'هل يعجبك ما تقرأ؟',
  'Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.':
    'شاهد إعلانًا قصيرًا واحصل على بطاقة لا تملكها بعد، فيها معلومة مفيدة أو نصيحة أو فحص لخرافة.',
  'What’s in {food}?': 'ماذا يوجد في {food}؟',
  'See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:':
    'شاهد كل الفيتامينات والمعادن في الحصة، وكم تغطي من احتياجك اليومي، في {name}. مجاني على Google Play:',
  'Which foods have the most {nutrient}?': 'ما الأطعمة الأغنى بـ{nutrient}؟',
  'See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:':
    'شاهد الأطعمة مرتبة، مع ما يفعله في جسمك، في {name}. مجاني على Google Play:',
  'Try this exercise: {exercise}': 'جرّب هذا التمرين: {exercise}',
  'See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:':
    'شاهد طريقة أدائه خطوة بخطوة، وكيف تجعله أصعب كلما ازدادت قوتك، في {name}. مجاني على Google Play:',
  Share: 'مشاركة',
  Close: 'إغلاق',
  'Clear search': 'مسح البحث',
  Clear: 'مسح',

  // --- 3D body --------------------------------------------------------------------------------
  Organs: 'الأعضاء',
  Bones: 'العظام',
  'view::Front': 'الأمام',
  'view::Back': 'الخلف',
  'view::Left': 'اليسار',
  'view::Right': 'اليمين',
  'Reset everything': 'إعادة ضبط كل شيء',
  'Turn the body': 'تدوير الجسم',
  'Show only the body': 'إظهار الجسم فقط',
  'Show the buttons': 'إظهار الأزرار',
  Undo: 'تراجع',
  Redo: 'إعادة',
  Layers: 'الطبقات',
  'Put a muscle layer back': 'إعادة طبقة من العضلات',
  'Peel a muscle layer away': 'إزالة طبقة من العضلات',
  '{shown} of {total} muscle layers showing': 'تظهر {shown} من {total} طبقات من العضلات',
  Isolate: 'عزل',
  Hide: 'إخفاء',
  'Isolate part': 'عزل الجزء',
  'Hide part': 'إخفاء الجزء',
  'Show all': 'إظهار الكل',
  'Show hidden ({count})': 'إظهار المخفي ({count})',
  'Isolate group': 'عزل المجموعة',
  'Hide group': 'إخفاء المجموعة',
  'Show group': 'إظهار المجموعة',
  'Isolate area': 'عزل المنطقة',
  'Hide area': 'إخفاء المنطقة',
  'Show area': 'إظهار المنطقة',
  'Hide the list': 'إخفاء القائمة',
  'Show the list': 'إظهار القائمة',
  '{name}: back to all muscle groups': '{name}: الرجوع إلى كل المجموعات العضلية',
  'Deselect all': 'إلغاء تحديد الكل',
  'Select all': 'تحديد الكل',
  'No muscles picked yet': 'لم تختر أي عضلة بعد',
  'Pick a group, then its muscles': 'اختر مجموعة، ثم عضلاتها',
  'Show exercises': 'عرض التمارين',
  '{name}: back to the whole body': '{name}: الرجوع إلى الجسم كاملًا',
  'Body areas': 'مناطق الجسم',
  'Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.':
    'اضغط على عضو في الجسم، أو اختر منطقة، لترى وظيفته والعناصر الغذائية التي يعتمد عليها.',
  'What it needs': 'ما يحتاجه',
  'Bones & teeth': 'العظام والأسنان',
  'Brain & nerves': 'الدماغ والأعصاب',
  Eyes: 'العينان',
  'Heart & blood vessels': 'القلب والأوعية الدموية',
  Lungs: 'الرئتان',
  Liver: 'الكبد',
  'Stomach & gut': 'المعدة والأمعاء',
  'Hormone glands': 'الغدد الهرمونية',
  'Kidneys & bladder': 'الكلى والمثانة',
  'Reproductive organs': 'الأعضاء التناسلية',
  'Immune system': 'جهاز المناعة',
  Skin: 'الجلد',
  Blood: 'الدم',
  'Energy & tiredness': 'الطاقة والتعب',
  'Aches & pains': 'الآلام والأوجاع',
  'Bones & joints': 'العظام والمفاصل',
  Joints: 'المفاصل',
  'Aches and pains: {area}': 'الآلام والأوجاع: {area}',
  'Tap a bone on the skeleton, or pick a bone or joint above, to see what it is.':
    'اضغط على عظمة في الهيكل العظمي، أو اختر عظمة أو مفصلًا من الأعلى، لتعرف ما هي.',
  '{name}: back to all areas': '{name}: الرجوع إلى كل المناطق',
  'Pick where it hurts, or tap the skeleton near it. The same joint can hurt for different reasons depending on exactly where: each area shows its sore spots, and what pain in each one usually means.':
    'اختر مكان الألم، أو اضغط على الهيكل العظمي بالقرب منه. قد يؤلم المفصل نفسه لأسباب مختلفة حسب الموضع بالضبط: تعرض كل منطقة نقاط الألم فيها، وما يعنيه الألم في كل منها عادةً.',
  'Tap a dot on the body, or pick a spot above, to see what pain there usually means.':
    'اضغط على نقطة في الجسم، أو اختر موضعًا من الأعلى، لترى ما يعنيه الألم هناك عادةً.',
  'Also known as {names}': 'يُعرف أيضًا باسم {names}',
  'How it feels:': 'كيف يبدو:',
  'What it means:': 'ماذا يعني:',
  'When to see a doctor': 'متى تراجع الطبيب',
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.':
    'أسباب شائعة لمناقشتها مع طبيب أو أخصائي علاج طبيعي، وليست تشخيصًا. راجع أحدهما إذا كان الألم شديدًا، أو استمر أكثر من بضعة أسابيع، أو منعك من أنشطتك اليومية.',

  // Aches and pains: areas, then their spots.
  Jaw: 'الفك',
  'In front of the ear': 'أمام الأذن',
  'Cheek and temples': 'الخد والصدغان',
  'One spot, throbbing': 'نقطة واحدة، نابض',
  'Back of the neck': 'خلف الرقبة',
  'One side, can’t turn': 'جانب واحد، يصعب الالتفات',
  'Down the arm': 'ينزل إلى الذراع',
  'Base of the skull': 'قاعدة الجمجمة',
  Shoulder: 'الكتف',
  'Outer shoulder': 'الكتف من الخارج',
  'Top of the shoulder': 'أعلى الكتف',
  'Front of the shoulder': 'مقدمة الكتف',
  'Deep and stiff': 'عميق ومتيبّس',
  'Slips out': 'ينزلق من مكانه',
  Collarbone: 'الترقوة',
  'Shoulder blade': 'لوح الكتف',
  Elbow: 'المرفق',
  'Outer elbow': 'المرفق من الخارج',
  'Inner elbow': 'المرفق من الداخل',
  'Point of the elbow': 'طرف المرفق',
  'Front of the elbow': 'مقدمة المرفق',
  'Wrist & hand': 'الرسغ واليد',
  'Thumb side': 'جهة الإبهام',
  'Palm side, tingling': 'جهة الكف، مع تنميل',
  'Little-finger side': 'جهة الخنصر',
  'Back of the wrist': 'ظهر الرسغ',
  Fingers: 'الأصابع',
  'Upper back & chest': 'أعلى الظهر والصدر',
  'Between the shoulder blades': 'بين لوحي الكتف',
  'Along a rib': 'على امتداد ضلع',
  'Beside the breastbone': 'بجانب عظمة القص',
  'Sudden, older adults': 'مفاجئ، لدى كبار السن',
  'Lower back': 'أسفل الظهر',
  'Across the low back': 'على عرض أسفل الظهر',
  'Down the leg': 'ينزل إلى الساق',
  'One side, at the dimple': 'جانب واحد، عند الغمازة',
  'Legs, when walking': 'الساقان، عند المشي',
  'Stiff in the morning': 'متيبّس صباحًا',
  'Arching back hurts': 'يؤلم عند تقويس الظهر',
  Tailbone: 'عظمة العصعص',
  'Hip & groin': 'الورك والأربية',
  'Outer hip': 'الورك من الخارج',
  'Groin, deep': 'الأربية، عميق',
  'Inner groin, sport': 'داخل الأربية، رياضي',
  'Front, snapping': 'من الأمام، مع طقطقة',
  'Deep in the buttock': 'عميق في الأرداف',
  Thigh: 'الفخذ',
  'Back of the thigh': 'خلف الفخذ',
  'Front of the thigh': 'مقدمة الفخذ',
  'Outer thigh, burning': 'الفخذ من الخارج، مع حرقة',
  'Deep in the bone': 'عميق في العظم',
  Knee: 'الركبة',
  'Around the kneecap': 'حول صابونة الركبة',
  'Below the kneecap': 'أسفل صابونة الركبة',
  'Inner side': 'الجهة الداخلية',
  'Inner, below the joint': 'من الداخل، أسفل المفصل',
  'Outer side': 'الجهة الخارجية',
  'Back of the knee': 'خلف الركبة',
  'Gives way': 'تخذلك فجأة',
  'The whole knee': 'الركبة كلها',
  'Shin & calf': 'القصبة وربلة الساق',
  'Inner edge of the shin': 'الحافة الداخلية للقصبة',
  'One spot on the bone': 'نقطة واحدة على العظم',
  'Tight during exercise': 'شدّ أثناء التمرين',
  Calf: 'ربلة الساق',
  'Outer lower leg': 'أسفل الساق من الخارج',
  Ankle: 'الكاحل',
  'Outer ankle': 'الكاحل من الخارج',
  'Behind the outer bone': 'خلف العظمة الخارجية',
  'Inner ankle': 'الكاحل من الداخل',
  'Achilles tendon': 'وتر أخيل',
  'Front of the ankle': 'مقدمة الكاحل',
  'Deep, after a sprain': 'عميق، بعد التواء',
  'Foot & heel': 'القدم والكعب',
  'Under the heel': 'أسفل الكعب',
  'Back of the heel': 'خلف الكعب',
  'Ball of the foot': 'مقدمة باطن القدم',
  'Top of the foot': 'ظهر القدم',
  'Big toe joint': 'مفصل إصبع القدم الكبير',
  // Collectible cards
  Collection: 'المجموعة',
  '{found} of {cards} found': 'وجدتَ {found} من {cards}',
  '{found} of {total}': '{found} من {total}',
  'How cards work': 'كيف تعمل البطاقات',
  'Today’s free card': 'بطاقة اليوم المجانية',
  '{category}, card {n}, {kind}, not found yet': '{category}، البطاقة {n}، {kind}، لم يُعثر عليها بعد',
  'Not found yet': 'لم يُعثر عليها بعد',
  '{category}, card {n}, {kind}': '{category}، البطاقة {n}، {kind}',
  New: 'جديدة',
  'Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.':
    'افتح سمات الألوان، ومنها السمة الداكنة، واجمع البطاقات بمشاهدة مقاطع قصيرة. أو احصل على شارة داعم.',
  'Free card ready': 'بطاقة مجانية جاهزة',
  'New card': 'بطاقة جديدة',
  'Theme unlocked: {theme}': 'فُتحت سمة {theme}',
  '+1 toward {theme}': '+1 نحو سمة {theme}',
  'Watch a video for a new card': 'شاهد مقطعًا لتحصل على بطاقة جديدة',
  'Each video you watch to the end gives you 1 card you don’t have yet, picked at random.':
    'كل مقطع تشاهده حتى النهاية يمنحك بطاقة واحدة لا تملكها بعد، تُختار عشوائيًا.',
  'Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.':
    'كل مقطع تشاهده حتى النهاية يُحتسب نحو سمة {theme} ويمنحك بطاقة واحدة لا تملكها بعد، تُختار عشوائيًا.',
  'Source: {source}': 'المصدر: {source}',
  'Collect more cards like this in {name}. It’s free on Google Play:':
    'اجمع المزيد من البطاقات مثل هذه في {name}. التطبيق مجاني على Google Play:',
  'No. {n}': 'رقم {n}',
  'Read more: {page}': 'اقرأ المزيد: {page}',
  'View collection': 'عرض المجموعة',
  'You’ve found every card. New cards arrive with updates.': 'وجدتَ كل البطاقات. تصل بطاقات جديدة مع التحديثات.',
  'Open the collection': 'افتح المجموعة',
  'Ready to open, no video needed.': 'جاهزة للفتح، دون الحاجة إلى مقطع.',
  'Next free card': 'البطاقة المجانية التالية',
  'You’ve opened today’s card. A new one is ready every day at midnight.':
    'فتحتَ بطاقة اليوم. تجهز بطاقة جديدة كل يوم عند منتصف الليل.',
  'Next free card in {time}': 'البطاقة المجانية التالية بعد {time}',
  'Open today’s free card': 'افتح بطاقة اليوم المجانية',
  Open: 'افتح',
  'Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.':
    'كل مقطع تشاهده حتى النهاية يمنحك بطاقة واحدة لا تملكها بعد. لكل بطاقة لا تملكها الفرصة نفسها.',
  'A card is given only once the whole video has played. You never get a card twice.':
    'لا تُمنح البطاقة إلا بعد عرض المقطع كاملًا. ولن تحصل على البطاقة نفسها مرتين أبدًا.',
  'Once a day you can open a free card with no video. A new one is ready every day at midnight.':
    'يمكنك مرة واحدة في اليوم فتح بطاقة مجانية دون مقطع. تجهز بطاقة جديدة كل يوم عند منتصف الليل.',
  'Cards you haven’t found show their number, kind and title; their text shows once you find them.':
    'تُظهر البطاقات التي لم تجدها بعد رقمها ونوعها وعنوانها، ويظهر نصها عندما تجدها.',
  'Cards you haven’t found show only their number and kind until you find them.':
    'تُظهر البطاقات التي لم تجدها بعد رقمها ونوعها فقط حتى تجدها.',
  'Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.':
    'تُحفظ بطاقاتك على هذا الهاتف فقط. ويؤدي مسح بيانات التطبيق أو إلغاء تثبيته إلى حذفها.',
  'All {cards}, by category': '{cards} حسب الفئة',
  'By kind': 'حسب النوع',
  'A fact is something surprising, a tip is something to try, and a myth check tests a common belief.':
    'المعلومة شيء مدهش، والنصيحة شيء تجرّبه، وفحص الخرافة يختبر اعتقادًا شائعًا.',
  'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.':
    'كل ما في هذا التطبيق يعمل دون اتصال بالإنترنت ودون تسجيل، وما تحفظه يبقى على هذا الهاتف. تُفتح سمات الألوان عند مشاهدة مقاطع قصيرة، أو كلها دفعة واحدة بشارة داعم. ويمنحك كل مقطع أيضًا بطاقة فيها معلومات ونصائح إضافية، وهناك بطاقة مجانية كل يوم. لا شيء آخر مقفل.',
  'Training & recovery': 'التدريب والتعافي',
  Fact: 'معلومة',
  Tip: 'نصيحة',
  'Myth check': 'فحص خرافة',
  // --- Tutorial ----------------------------------------------------------------------
  '{n} of {total}': '{n} من {total}',
  Skip: 'تخطي',
  Next: 'التالي',
  'Choose your language': 'اختر لغتك',
  'Tap here to pick the language of the app.': 'اضغط هنا لاختيار لغة التطبيق.',
  'Pick the language for the whole app. You can change it here any time.':
    'اختر لغة التطبيق كله. يمكنك تغييرها من هنا في أي وقت.',
  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.':
    'اختر أي لغة غير الإنجليزية، ويمكنك أيضًا أن تختار هل تتبعها أسماء العضلات والعظام والتمارين أم تبقى بالإنجليزية.',
  'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.':
    'أبقِ هذه الأسماء بالإنجليزية كما يعرفها معظم المدربين والأطباء، أو اجعلها تتبع اللغة. والأمثلة تحت كل خيار توضح الفرق.',
  'Show the tutorial again': 'عرض الشرح مرة أخرى',
  'Ad privacy settings': 'إعدادات خصوصية الإعلانات',
  'Turn it, zoom in': 'دوّره وكبّره',
  'A real 3D body. Try it now: turn it around, zoom in on a part, and move it.':
    'جسم حقيقي ثلاثي الأبعاد. جرّبه الآن: دوّره، وكبّر جزءًا منه، وحرّكه.',
  'Drag to turn': 'اسحب للتدوير',
  'Pinch to zoom': 'اقرص للتكبير',
  'Two fingers to move': 'إصبعان للتحريك',
  'Turn, undo, reset': 'تدوير، تراجع، إعادة ضبط',
  'Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.':
    'وجّه الجسم إلى الأمام أو الخلف أو أحد الجانبين. تراجع عن كل خطوة أو أعدها، أو أعد ضبط كل شيء لتبدأ من جديد.',
  'Muscles, organs, bones': 'العضلات والأعضاء والعظام',
  'Switch between the three layers of the body here.': 'بدّل من هنا بين طبقات الجسم الثلاث.',
  'Pick muscles': 'اختر العضلات',
  'Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.':
    'اختر مجموعة عضلية، ثم العضلات التي تريد تمرينها بالتحديد: اضغط عليها في الجسم، أو اخترها من هذه الأزرار.',
  'Get the best exercises': 'احصل على أفضل التمارين',
  'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.':
    'ثم اضغط «عرض التمارين». تظهر أولًا التمارين التي تعمل على اختياراتك أكثر من غيرها، والتمارين «الأفضل» المعلَّمة بنجمة هي الأكثر فاعلية. ويمكنك تصفيتها حسب المعدات والنوع والمستوى.',
  'Organs and their nutrients': 'الأعضاء وعناصرها الغذائية',
  'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.':
    'اضغط على عضو، أو اختر منطقة من الجسم هنا، لترى وظيفته والعناصر الغذائية التي يعتمد عليها. وكل عنصر غذائي يقودك إلى أغنى الأطعمة به.',
  'Bones and joints': 'العظام والمفاصل',
  'Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.':
    'تعلّم اسم كل عظمة ومفصل: اضغط على أحدها في الهيكل العظمي، أو اختره من هذه الأزرار، لترى ما هو.',
  'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.':
    'بدّل من هنا لتجد موضع الألم. اختر منطقة، ثم النقطة المؤلمة، لترى أسماء أسبابها المحتملة، وكيف يكون الإحساس بكل منها، ومتى تراجع الطبيب.',
  Search: 'بحث',
  'Start from an area': 'ابدأ من منطقة',
  'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.':
    'أو اختر منطقة من الجسم. تظهر أفضل تمارينها أولًا؛ ضيّق الاختيار إلى مجموعة عضلية أو عضلة واحدة، وصفِّها حسب المعدات والنوع والمستوى.',
  'Find any food by its name to see the nutrients in it, or a nutrient to see its foods.':
    'ابحث عن أي طعام باسمه لترى العناصر الغذائية فيه، أو عن عنصر غذائي لترى أطعمته.',
  'Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.':
    'أدخل بيانات جسمك وهدفك مرة واحدة، فيحسب التطبيق ما تحتاجه يوميًا من السعرات والبروتين والكربوهيدرات والدهون.',
  'Pick a nutrient': 'اختر عنصرًا غذائيًا',
  'Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.':
    'يعرض كل عنصر غذائي وظيفته، والكمية التي تحتاجها يوميًا، وأغنى الأطعمة به مرتبة حسب حصة واقعية.',
  'Color themes': 'سمات الألوان',
  'Tap a locked theme to try its colors here.': 'اضغط على سمة مقفلة لتجربة ألوانها هنا.',
  'You’re trying {theme}. It goes back to {current} when you leave this screen.': 'أنت تجرّب {theme}. يعود التطبيق إلى {current} عند مغادرة هذه الشاشة.',
  Stop: 'إيقاف',
  // A theme as a card: all of it, or its colours, background or icon on their own.
  'Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.':
    'اضغط على سمة لاستخدام ألوانها وخلفيتها، أو امزج بين السمات بالأزرار بجانبها: الألوان أو الخلفية أو أيقونة التطبيق. لا تتغير أيقونة التطبيق إلا عندما تختار واحدة.',
  'Colors: {theme}': 'الألوان: {theme}',
  'Background: {theme}': 'الخلفية: {theme}',
  'Icon: {theme}': 'الأيقونة: {theme}',
  'You’re trying the {theme} background. It goes back when you leave this screen.': 'أنت تجرّب خلفية {theme}. تعود الخلفية السابقة عند مغادرة هذه الشاشة.',
  'Contact us': 'تواصل معنا',
  'Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.': 'أسئلة أو أفكار، أو شيء يبدو خطأً في التطبيق؟ راسلنا: نقرأ كل رسالة.',
  'Email us': 'راسلنا بالبريد',
  'Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.':
    'السمة الفاتحة مجانية، وكل سمة أخرى تُفتح نهائيًا بعد بضعة مقاطع قصيرة. اضغط على سمة مفتوحة لاستخدامها.',
  'Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.':
    'شاهد مقطعًا متى شئت. كل مقطع يُحسب للسمة التالية ويمنحك بطاقة ليست لديك بعد.',
  'Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.':
    'بطاقاتك من المعلومات والنصائح وفحوص الخرافات. افتح واحدة مجانية كل يوم، واقرأ ما وجدته منها في مجموعتك.',
  'Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.':
    'أو احصل على شارة لتفتح كل السمات دفعة واحدة وتتوقف طلبات المشاركة ومشاهدة الإعلانات.',
  'Mix muscle groups': 'اجمع بين المجموعات',
  'Pick muscles from as many groups as you like, like the chest and triceps here: each group’s chip counts its picks. Exercises that train more of them together rank higher.':
    'اختر عضلات من أي عدد من المجموعات، مثل الصدر وثلاثية الرؤوس هنا: يعرض زر كل مجموعة عدد ما اخترته منها. والتمارين التي تدرّب أكثرها معًا تأتي أعلى.',
  'How to and Progress': 'الطريقة والتقدّم',
  'How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.':
    'تعرض «الطريقة» العضلات التي يعمل عليها التمرين وكيف تؤديه خطوة بخطوة، ويعرض «التقدّم» كيف تواصل التحسّن فيه.',
  'Your progress': 'تقدّمك',
  'Done once so far. Log it again to see it change.': 'سُجّل مرة واحدة حتى الآن. سجّله مرة أخرى لترى التغيّر.',
  'Heaviest up {amount} since {date}': 'الأثقل زاد {amount} منذ {date}',
  'Heaviest down {amount} since {date}': 'الأثقل نقص {amount} منذ {date}',
  'The same as on {date}': 'كما كان في {date}',
  'Longest hold up {n} s since {date}': 'أطول ثبات زاد {n} ث منذ {date}',
  'Longest hold down {n} s since {date}': 'أطول ثبات نقص {n} ث منذ {date}',
  'Most reps up {n} since {date}': 'أكثر التكرارات زاد {n} منذ {date}',
  'Most reps down {n} since {date}': 'أكثر التكرارات نقص {n} منذ {date}',
  'Heaviest set, {unit}': 'أثقل مجموعة، {unit}',
  'Longest hold, seconds': 'أطول ثبات، بالثواني',
  'Most reps in a set': 'أكثر التكرارات في مجموعة',
  'Progress chart: {exercise}': 'مخطط التقدّم: {exercise}',
  'Earlier times': 'مرات أقدم',
  'Later times': 'مرات أحدث',
  'All {n} times': 'كل المرات ({n})',
  'Tick a set to start its chart.': 'سجّل مجموعة ليبدأ مخططه.',
  'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.':
    'حين يصبح سهلًا، انظر هنا: نسخ أصعب تنتقل إليها خطوة بخطوة إن وُجدت، وطرق أخرى لجعله أصعب.',
  'What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.':
    'ما يفعله هذا العنصر الغذائي في جسمك. اضغط «عرض المزيد» لنصائح تساعدك على الحصول على ما يكفي منه، ومعلومات تستحق المعرفة.',
  'Your diet': 'نظامك الغذائي',
  'Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.':
    'نباتي أو نباتي صرف أو نباتي مع السمك؟ اختر نظامك الغذائي فلا تظهر إلا الأطعمة التي تناسبه.',
  'How foods are compared': 'كيف تُقارن الأطعمة',
  'Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.':
    'رتّب الأطعمة حسب حصة معتادة، أو لكل 100 غ، أو لكل 100 سعرة لتجد ما يعطي أكثر مقابل سعراته.',
  Filters: 'التصفية',
  'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.':
    'ضيّق القائمة إلى أطعمة رخيصة عادةً، أو الأكثر تناولًا لهذا العنصر، أو التي لا تحتوي على الكثير من الملح أو السكر أو الدهون المشبعة. اضغط على المرشّح مرة أخرى لإلغائه.',
  'The richest foods first': 'الأغنى أولًا',
  'Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.':
    'تأتي الأطعمة مرتبة، الأغنى أولًا، مع ما يقدّمه كل منها من حاجتك اليومية. اضغط على أي منها لترى كل ما فيه.',
  'Your equipment': 'معداتك',
  'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.':
    'اختر المعدات التي لديك، مثل الدمبلز هنا، فتبقى التمارين التي يمكنك أداؤها بها فقط. يمكنك اختيار أكثر من واحدة.',
  'The kind of training': 'نوع التدريب',
  'Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.':
    'ثم نوع التدريب الذي تريده: قوة، أو كاليسثنكس، أو إطالة، أو مرونة، أو كارديو.',
  'Your level': 'مستواك',
  'And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.':
    'ثم مستواك. هنا تبقى تمارين القوة للمبتدئين بالدمبلز، والأفضل أولًا. اضغط على الزر مرة أخرى لإلغائه.',
  'Open an exercise': 'افتح تمرينًا',
  'Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.':
    'اضغط على أي تمرين لترى كيف تؤديه خطوة بخطوة. ويعرض تبويب «التقدّم» كيف تجعله أصعب كلما ازددت قوة.',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Today': 'اليوم',
  'Nutrients & foods': 'العناصر الغذائية والأطعمة',
  'Train': 'التمرين',
  'Eat': 'الأكل',
  'Journal': 'السجل',
  'Your week of sessions, tailored to you, and the best exercises for any muscle.': 'أسبوعك من الحصص، مصمم لك، وأفضل التمارين لكل عضلة.',
  'Log your meals and see what each food did for your body, nutrient by nutrient.': 'سجّل وجباتك وشاهد ما فعله كل طعام لجسمك، عنصرًا بعنصر.',
  'Each day’s workout, weights and progress, and its food, in a calendar.': 'تمرين كل يوم وأوزانه وتقدمه، وطعامه، في تقويم.',
  'Month': 'الشهر',
  'List': 'القائمة',
  'Your plan': 'خطتك',
  'All exercises': 'كل التمارين',
  'No foods match “{query}”. Try a simpler word, like “egg” or “rice”.': 'لا توجد أطعمة تطابق «{query}». جرّب كلمة أبسط، مثل «بيض» أو «أرز».',
  'Your meals': 'وجباتك',
  'Saved foods': 'الأطعمة المحفوظة',
  'Eaten before': 'أكلتها من قبل',
  'Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.': 'ابحث عن طعام في الأعلى. ما تأكله وما تحفظه ووجباتك المحفوظة يظهر هنا، جاهزًا للإضافة.',
  'Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.': 'نصيحة: سجّل وجبة تأكلها كثيرًا، ثم اضغط «احفظ كوجبة» أسفلها لتضيفها كلها مرة واحدة في المرة القادمة.',
  '{kcal} kcal': '{kcal} سعرة',
  'Add {amount}': 'أضف {amount}',
  'Tap again to delete this meal': 'اضغط مرة أخرى لحذف هذه الوجبة',
  'Delete this meal': 'احذف هذه الوجبة',
  'Saved exercises': 'التمارين المحفوظة',
  'Search for an exercise above. Exercises you save show here.': 'ابحث عن تمرين في الأعلى. التمارين التي تحفظها تظهر هنا.',
  'Add {exercise}': 'أضف {exercise}',
  'Name': 'الاسم',
  'Session name': 'اسم الحصة',
  'Day': 'اليوم',
  'No day': 'بلا يوم',
  'A day another session has moves that one off it.': 'إذا اخترت يومًا فيه حصة أخرى، تُنقل تلك الحصة منه.',
  'Move up': 'إلى الأعلى',
  'Move down': 'إلى الأسفل',
  'Remove': 'إزالة',
  'Sets': 'المجموعات',
  'Fewer sets': 'مجموعات أقل',
  'More sets': 'مجموعات أكثر',
  'Reps': 'التكرارات',
  'Reps for {exercise}': 'تكرارات {exercise}',
  'Add an exercise': 'أضف تمرينًا',
  'Tap again to delete this session': 'اضغط مرة أخرى لحذف هذه الحصة',
  'Delete this session': 'احذف هذه الحصة',
  'How do you like to train?': 'كيف تحب أن تتمرن؟',
  'What’s your goal?': 'ما هدفك؟',
  'Your experience': 'خبرتك',
  'Days and time': 'الأيام والوقت',
  'Days a week': 'أيام في الأسبوع',
  'Minutes a session': 'دقائق في الحصة',
  'Muscles to focus on': 'عضلات تركّز عليها',
  'Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.': 'اختياري. تنال نصيبًا أكبر من مجموعات الأسبوع، في يومين أسبوعيًا على الأقل، وتأتي تمارينها أولًا.',
  'Areas to go easy on': 'مناطق تريد إراحتها',
  'Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.': 'اختياري. تُستبعد التمارين التي تجهدها أكثر. إن كان هناك ألم، استشر طبيبًا أو أخصائي علاج طبيعي أولًا.',
  'Update my plan': 'حدّث خطتي',
  'Make my plan': 'أنشئ خطتي',
  'Pick a goal and your experience first.': 'اختر هدفًا وخبرتك أولًا.',
  'This makes your sessions again from these answers, replacing your changes.': 'هذا يعيد إنشاء حصصك من هذه الإجابات ويستبدل تعديلاتك.',
  'Tailor your plan': 'صمّم خطتك',
  'Add food': 'أضف طعامًا',
  'Edit session': 'عدّل الحصة',
  'oz': 'أونصة',
  'Servings': 'حصص',
  'Grams': 'غرامات',
  'Ounces': 'أونصات',
  'Less': 'أقل',
  'Amount': 'الكمية',
  'servings': 'حصص',
  'More': 'أكثر',
  'A serving is {serving}.': 'الحصة الواحدة هي {serving}.',
  'About {n} servings.': 'نحو {n} حصص.',
  'Yesterday': 'أمس',
  'Day before': 'اليوم السابق',
  'Day after': 'اليوم التالي',
  'Shares are of the FDA Daily Values for adults. General information, not medical advice.': 'النسب من القيم اليومية لإدارة الغذاء والدواء الأمريكية للبالغين. معلومات عامة، وليست نصيحة طبية.',
  'Saved as a meal': 'حُفظت كوجبة',
  'Save as a meal': 'احفظ كوجبة',
  'Name this meal': 'سمِّ هذه الوجبة',
  'Cancel': 'إلغاء',
  'Calories': 'السعرات',
  'Carbs': 'الكربوهيدرات',
  'Set your daily needs to see how far along you are': 'حدّد احتياجك اليومي لترى كم وصلت',
  '{n} of {total} met': '{n} من {total} مكتملة',
  'Everything in it': 'كل ما فيه',
  'What it fed': 'ما الذي غذّاه',
  'From {foods}.': 'من {foods}.',
  'Show fewer': 'عرض أقل',
  'Show all {n}': 'عرض الكل ({n})',
  'Save your journal': 'احفظ سجلك',
  'Saved {n} days to {file}.': 'حُفظت {n} أيام في {file}.',
  'This phone can’t share files.': 'هذا الهاتف لا يستطيع مشاركة الملفات.',
  'The file couldn’t be saved. Try again.': 'تعذّر حفظ الملف. حاول مرة أخرى.',
  'This file is from a newer version of Body Atlas. Update the app, then read it again.': 'هذا الملف من إصدار أحدث من Body Atlas. حدّث التطبيق، ثم افتحه مرة أخرى.',
  'That file isn’t a Body Atlas journal.': 'هذا الملف ليس سجلًا من Body Atlas.',
  'Added {added} days and updated {replaced}. {kept} were already up to date.': 'أُضيفت {added} أيام وحُدّثت {replaced}. وكانت {kept} محدّثة من قبل.',
  'Added {n} saved meals.': 'أُضيفت {n} وجبات محفوظة.',
  'Your training plan came over too.': 'وانتقلت خطة تمرينك أيضًا.',
  'The file couldn’t be read. Try again.': 'تعذّرت قراءة الملف. حاول مرة أخرى.',
  'Your journal stays on this phone': 'سجلك يبقى على هذا الهاتف',
  '1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.': 'يوم واحد محفوظ هنا، بلا حساب. نسخة هاتفك الاحتياطية تنقله إلى هاتف جديد؛ أو احفظه في ملف وافتحه على أي هاتف.',
  '{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.': '{n} أيام محفوظة هنا، بلا حساب. نسخة هاتفك الاحتياطية تنقلها إلى هاتف جديد؛ أو احفظها في ملف وافتحه على أي هاتف.',
  'Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.': 'لم يُسجَّل شيء بعد. ما تسجّله يُحفظ هنا، بلا حساب، ويمكن حفظه في ملف لهاتف آخر.',
  'Save to a file': 'احفظ في ملف',
  'Read a file': 'افتح ملفًا',
  'Test: fill with sample days': 'اختبار: املأ بأيام نموذجية',
  'This week': 'هذا الأسبوع',
  'Last week': 'الأسبوع الماضي',
  'Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.': 'لم يُسجَّل شيء بعد. سجّل تمرينًا من التمرين، أو ما تأكله من الأكل، وسيظهر كل يوم هنا.',
  '1 exercise': 'تمرين واحد',
  '{n} exercises': '{n} تمارين',
  'Rest day': 'يوم راحة',
  '{g} g protein': '{g} غ بروتين',
  'No food logged': 'لا طعام مسجل',
  'Body weight in {unit}': 'وزن الجسم بـ{unit}',
  'Planned: {list}': 'المخطط: {list}',
  'Rest day. Nothing planned.': 'يوم راحة. لا شيء مخطط.',
  'Skipped. The plan moved on a day.': 'تم التخطي. تقدّمت الخطة يومًا.',
  'This session and the rest of your plan moved one day later.': 'تأخّرت هذه الحصة وبقية خطتك يومًا واحدًا.',
  'Missed it? Skip the day and this session, with the rest of your plan, moves one day later.': 'فاتتك؟ تخطَّ اليوم فتتأخر هذه الحصة وبقية خطتك يومًا واحدًا.',
  'Undo skip': 'تراجع عن التخطي',
  'Skip this day': 'تخطَّ هذا اليوم',
  '{weight} × {reps}': '{weight} × {reps}',
  '{reps} reps': '{reps} تكرار',
  'First time': 'أول مرة',
  '{n} reps': '{n} تكرار',
  'Same': 'كما هو',
  'Food': 'الطعام',
  '{g} g carbs': '{g} غ كربوهيدرات',
  '{g} g fat': '{g} غ دهون',
  'Nothing logged': 'لا شيء مسجّل',
  'Nothing logged this day.': 'لا شيء مسجل في هذا اليوم.',
  'Previous month': 'الشهر السابق',
  'Next month': 'الشهر التالي',
  'Food logged': 'طعام مسجل',
  'Notes': 'ملاحظات',
  'Note': 'ملاحظة',
  'No notes for this day.': 'لا توجد ملاحظات لهذا اليوم.',
  'How did the day go? How you slept, how you felt, anything to remember.': 'كيف كان يومك؟ كيف نمت، وكيف شعرت، وأي شيء تريد تذكّره.',
  'Note for the day': 'ملاحظة اليوم',
  'The day’s notes': 'ملاحظات اليوم',
  'Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.': 'افتح «ملاحظات» لتكتب أي شيء عن اليوم: كيف نمت، وكيف شعرت، وما الذي ستغيّره في المرة القادمة. اليوم الذي فيه ملاحظة تظهر عليه ورقة صغيرة في التقويم.',
  'Workout': 'تمرين',
  '1 workout': 'تمرين واحد',
  '{n} workouts': '{n} تمارين',
  '{kcal} kcal a day on average': '{kcal} سعرة يوميًا في المتوسط',
  'Last time: {sets}': 'المرة الماضية: {sets}',
  'First time: pick a weight you can lift with good form.': 'أول مرة: اختر وزنًا تستطيع رفعه بأداء صحيح.',
  'Set': 'مجموعة',
  'Set {n}, weight in {unit}': 'المجموعة {n}، الوزن بـ{unit}',
  'Set {n}, reps': 'المجموعة {n}، التكرارات',
  'Set {n} done': 'المجموعة {n} تمت',
  'Add a set': 'أضف مجموعة',
  'Remove a set': 'احذف مجموعة',
  'Add an exercise to this day': 'أضف تمرينًا لهذا اليوم',
  'Plan check': 'فحص الخطة',
  '{n} of {total} look good': '{n} من {total} جيدة',
  'Each muscle, in a week': 'كل عضلة، في أسبوع',
  '{n} sets a week on {days} days': '{n} مجموعة أسبوعيًا في {days} أيام',
  'Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.': 'المجموعات في الأسبوع، وتُحسب العضلة المساعدة نصفًا، والأيام التي تُمرَّن فيها (×). الجزء المظلل من 10 إلى 20 مجموعة، حيث تنمو العضلات أفضل.',
  'Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.': 'مبني على: عدد المجموعات الأسبوعية لكل عضلة (شونفيلد وآخرون، 2017)، وتمرين كل عضلة مرتين أسبوعيًا (شونفيلد وآخرون، 2016)، ونحو 48 ساعة من الاستشفاء (الكلية الأمريكية للطب الرياضي)، والتوازن بين الدفع والسحب، وعضلات الفخذ الأمامية والخلفية. إرشادات للبالغين الأصحاء، وليست نصيحة طبية.',
  'Your goal and experience': 'هدفك وخبرتك',
  'Build muscle, get stronger, lose fat or stay fit.': 'بناء العضلات، أو زيادة القوة، أو خسارة الدهون، أو الحفاظ على اللياقة.',
  'How many days a week you can train, and for how long.': 'كم يومًا في الأسبوع تستطيع التمرن، ولكم من الوقت.',
  'The ones you want to grow first.': 'العضلات التي تريد تنميتها أولًا.',
  'Sore knees, a stiff lower back… their heaviest exercises are left out.': 'ركبتان تؤلمانك، أو أسفل ظهر متيبّس… تُستبعد أثقل تمارينها.',
  'A plan made for you': 'خطة مصممة لك',
  'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.': 'أجب عن بضعة أسئلة واحصل على أسبوع من الحصص، لكل منها تمارينها ومجموعاتها وتكراراتها. ثم غيّر ما تشاء: كل حصة وتمرين ومجموعة ويوم ملكك لتعدّله.',
  'Tailor my plan': 'صمّم خطتي',
  'Build my own from scratch': 'أنشئ خطتي من الصفر',
  '1 session a week': 'حصة واحدة أسبوعيًا',
  '{n} sessions a week': '{n} حصص أسبوعيًا',
  'Answer the questions again': 'أجب عن الأسئلة مرة أخرى',
  'Change {session}': 'غيّر {session}',
  'Edit': 'تعديل',
  '{sets} rounds of {reps}': '{sets} جولات من {reps}',
  '{sets} sets × {reps} reps': '{sets} مجموعات × {reps} تكرار',
  'No exercises yet. Tap Edit to add some.': 'لا تمارين بعد. اضغط تعديل لتضيف بعضها.',
  'It shows in your Journal on its day, ready for your weights.': 'تظهر في سجلك في يومها، جاهزة لأوزانك.',
  'See it in your Journal': 'شاهدها في سجلك',
  'Log today’s workout': 'سجّل تمرين اليوم',
  'Log it in your Journal': 'سجّلها في سجلك',
  'Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.': 'العضلات تُبنى بين الحصص، لا أثناءها. نزهة أو بعض الإطالة تكفي اليوم.',
  'Add a session on {day}': 'أضف حصة يوم {day}',
  'Your sessions': 'حصصك',
  'Not on a day': 'بلا يوم',
  'New session': 'حصة جديدة',
  'Sample days': 'أيام نموذجية',
  'Weights': 'الأوزان',
  'Barbells, dumbbells, cables and machines': 'البار والدمبلز والكابلات والأجهزة',
  'Your own body weight: floor, bar and dips': 'وزن جسمك: الأرض والعقلة والمتوازي',
  'Squat, bench press and deadlift, heavy': 'القرفصاء وضغط البنش والرفعة الميتة، بأوزان ثقيلة',
  'Conditioning': 'اللياقة القلبية',
  'Jumps, sprints and circuits for fitness': 'قفزات وعدو سريع ودوائر للياقة',
  'Mobility & stretching': 'المرونة والإطالة',
  'Flexibility, joints and recovery': 'المرونة والمفاصل والاستشفاء',
  'Moderate weights, 8 to 12 reps': 'أوزان متوسطة، من 8 إلى 12 تكرارًا',
  'Get stronger': 'زيادة القوة',
  'Heavy weights, 4 to 6 reps': 'أوزان ثقيلة، من 4 إلى 6 تكرارات',
  'Lighter weights, 12 to 15 reps, short rests': 'أوزان أخف، من 12 إلى 15 تكرارًا، وراحة قصيرة',
  'Stay fit': 'الحفاظ على اللياقة',
  'A bit of everything, 10 reps': 'قليل من كل شيء، 10 تكرارات',
  'Full gym': 'صالة كاملة',
  'Pull-up bar': 'عقلة',
  'Dip bars': 'متوازي الغطس',
  'Gymnastic rings': 'حلقات الجمباز',
  'Core': 'الجذع',
  'Glutes': 'الأرداف',
  'Elbows': 'المرفقان',
  'Wrists': 'الرسغان',
  'Knees': 'الركبتان',
  'Push': 'دفع',
  'Chest, shoulders, triceps': 'الصدر، الكتفان، العضلة ثلاثية الرؤوس',
  'Pull': 'سحب',
  'Back, biceps, rear shoulders': 'الظهر، العضلة ذات الرأسين، خلف الكتفين',
  'Thighs, glutes, calves': 'الفخذان، الأرداف، السمانتان',
  'Upper body': 'الجزء العلوي',
  'Chest, back, shoulders, arms': 'الصدر، الظهر، الكتفان، الذراعان',
  'Lower body': 'الجزء السفلي',
  'Thighs, glutes, core': 'الفخذان، الأرداف، الجذع',
  'Full body A': 'الجسم كاملًا أ',
  'Every major muscle': 'كل العضلات الكبيرة',
  'Full body B': 'الجسم كاملًا ب',
  'Back, biceps, core': 'الظهر، العضلة ذات الرأسين، الجذع',
  'Squat day': 'يوم القرفصاء',
  'Squat, legs, core': 'القرفصاء، الساقان، الجذع',
  'Bench day': 'يوم البنش',
  'Bench press, chest, triceps': 'ضغط البنش، الصدر، العضلة ثلاثية الرؤوس',
  'Deadlift day': 'يوم الرفعة الميتة',
  'Deadlift, back, hamstrings': 'الرفعة الميتة، الظهر، أوتار الركبة',
  'Bench & squat volume': 'حجم البنش والقرفصاء',
  'Bench press and squat, lighter': 'ضغط البنش والقرفصاء، أخف',
  'Circuit A': 'دائرة أ',
  'Whole body, heart and lungs': 'الجسم كله، القلب والرئتان',
  'Circuit B': 'دائرة ب',
  'Legs, power, heart and lungs': 'الساقان، القوة الانفجارية، القلب والرئتان',
  'Steady cardio': 'كارديو هادئ',
  'Heart and lungs, easy pace': 'القلب والرئتان، بإيقاع سهل',
  'Hips & legs': 'الوركان والساقان',
  'Hips, hamstrings, quads, calves': 'الوركان، أوتار الركبة، الفخذ الأمامي، السمانتان',
  'Back & spine': 'الظهر والعمود الفقري',
  'Spine, lower and middle back': 'العمود الفقري، أسفل الظهر ووسطه',
  'Shoulders & chest': 'الكتفان والصدر',
  'Shoulders, chest, arms': 'الكتفان، الصدر، الذراعان',
  'Full flow': 'سلسلة كاملة',
  'Every joint, gently': 'كل المفاصل، بلطف',
  'Upper body B': 'الجزء العلوي ب',
  'Push B': 'دفع ب',
  'Pull B': 'سحب ب',
  'Traps': 'شبه المنحرفة',
  'Biceps': 'ذات الرأسين',
  'Triceps': 'ثلاثية الرؤوس',
  'Forearms': 'الساعدان',
  'Quads': 'الفخذ الأمامي',
  'Hamstrings': 'أوتار الركبة',
  'Calves': 'السمانتان',
  'No sessions on a day': 'لا حصة في أي يوم',
  'Put at least one session on a day of the week to start.': 'ضع حصة واحدة على الأقل في يوم من الأسبوع لتبدأ.',
  'No rest day': 'لا يوم راحة',
  'Every day has a session. Muscles are rebuilt on rest days; keep at least one.': 'كل يوم فيه حصة. العضلات تُبنى في أيام الراحة؛ أبقِ يومًا واحدًا على الأقل.',
  'Rest days': 'أيام الراحة',
  '{n} rest days a week give your muscles time to rebuild.': '{n} أيام راحة في الأسبوع تمنح عضلاتك وقتًا لتُبنى.',
  'Sessions run long': 'الحصص طويلة',
  '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.': '{sessions} تستغرق نحو {min} دقيقة، أكثر من {max} دقيقة لديك. احذف مجموعة أو تمرينًا.',
  'Fits your time': 'تناسب وقتك',
  'Each session takes about {max} minutes or less, warm-up included.': 'كل حصة تستغرق نحو {max} دقيقة أو أقل، مع الإحماء.',
  'Some muscles get little work': 'بعض العضلات تعمل قليلًا',
  '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.': '{muscles} تأخذ أقل من {n} مجموعات أسبوعيًا. نحو 10 إلى 20 مجموعة قوية أسبوعيًا تنمّي العضلة أفضل.',
  'Enough sets': 'مجموعات كافية',
  'Every big muscle gets at least {n} hard sets a week.': 'كل عضلة كبيرة تأخذ {n} مجموعات قوية أسبوعيًا على الأقل.',
  'A lot for some muscles': 'كثير على بعض العضلات',
  '{muscles} get over 25 sets a week, more than most people recover from.': '{muscles} تأخذ أكثر من 25 مجموعة أسبوعيًا، أكثر مما يستشفي منه معظم الناس.',
  'Once a week': 'مرة في الأسبوع',
  '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.': '{muscles} تُمرَّن في يوم واحد فقط. توزيع مجموعاتها على يومين أسبوعيًا يعمل غالبًا أفضل.',
  'Twice a week': 'مرتان في الأسبوع',
  'Every big muscle is trained on at least two days.': 'كل عضلة كبيرة تُمرَّن في يومين على الأقل.',
  'More pushing than pulling': 'دفع أكثر من السحب',
  'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.': 'أضف تمارين تجديف أو عقلة: ظهر يواكب الصدر أريح للكتفين.',
  'More pulling than pushing': 'سحب أكثر من الدفع',
  'Add a press or push-ups to keep chest and back in balance.': 'أضف ضغطًا أو تمارين ضغط ليتوازن الصدر والظهر.',
  'Push and pull balanced': 'الدفع والسحب متوازنان',
  'Chest and back work are close, which is easy on the shoulders.': 'عمل الصدر والظهر متقارب، وهذا أريح للكتفين.',
  'Quads outwork hamstrings': 'الفخذ الأمامي يعمل أكثر من الخلفي',
  'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.': 'أضف تمرين ثني ورك أو كيرل (الرفعة الرومانية، ثني الساقين): أوتار ركبة قوية تحمي الركبتين.',
  'Legs balanced': 'الساقان متوازنتان',
  'Front and back of the thighs get comparable work.': 'مقدمة الفخذين وخلفهما تأخذان عملًا متقاربًا.',
  'Little recovery': 'استشفاء قليل',
  '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.': '{pairs}: العضلات نفسها تُمرَّن بقوة يومين متتاليين. امنحها نحو 48 ساعة.',
  'Time to recover': 'وقت للاستشفاء',
  'No muscle is trained hard two days in a row.': 'لا عضلة تُمرَّن بقوة يومين متتاليين.',
  'Breakfast': 'الفطور',
  'Lunch': 'الغداء',
  'Dinner': 'العشاء',
  'Snacks': 'الوجبات الخفيفة',
  // --- Train, Eat and Journal --------------------------------------------------------
  'Your foods': 'أطعمتك',
  'Make “{name}” a food of your own': 'أنشئ «{name}» كطعام خاص بك',
  'Make a food of your own': 'أنشئ طعامًا خاصًا بك',
  'For example, Grandma’s lentil soup': 'مثلًا: شوربة عدس الجدة',
  'A serving': 'حصة واحدة',
  'What a serving is': 'ما هي الحصة',
  'Grams in a serving': 'غرامات في الحصة',
  'Values, as on the label': 'القيم، كما على الملصق',
  'Leave a box empty if you don’t know it; it counts as unknown, not zero.': 'اترك الخانة فارغة إن لم تكن تعرفها؛ فهي تُحسب مجهولة، لا صفرًا.',
  '{n} filled in': '{n} مُعبّأة',
  'Tap again to delete this food': 'اضغط مرة أخرى لحذف هذا الطعام',
  'Delete this food': 'احذف هذا الطعام',
  'Save changes': 'احفظ التغييرات',
  'Save this food': 'احفظ هذا الطعام',
  'Your own food': 'طعامك الخاص',
  'No pop-ups, no nagging': 'بلا نوافذ منبثقة ولا إلحاح',
  'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.': 'لا إشعارات مفاجئة، ولا أذونات غير مرغوبة، ولا نوافذ منبثقة مزعجة. التطبيق لا يطلب أبدًا الكاميرا أو الموقع أو جهات الاتصال أو الملفات. التذكيرات متاحة إن أردتها: لا يطلب إرسال الإشعارات إلا عندما تشغّل تذكيرًا، ثم لا يرسل سوى التذكيرات التي ضبطتها.',
  'Missing something? Tell us': 'ينقصك شيء؟ أخبرنا',
  'A food or exercise you’d like to see, or an idea to make the app better. We read every message.': 'طعام أو تمرين تودّ أن تراه، أو فكرة تجعل التطبيق أفضل. نقرأ كل رسالة.',
  'Switch here for the hormones and enzymes your organs make. Pick one, like insulin, and the body points at the organ that makes it, with the nutrients it needs.': 'بدّل من هنا إلى الهرمونات والإنزيمات التي تصنعها أعضاؤك. اختر واحدًا، مثل الإنسولين، فيشير الجسم إلى العضو الذي يصنعه، مع العناصر الغذائية التي يحتاجها.',
  'Pick one to see where on the body it’s made, what it does, and the nutrients it needs. You can also tap an organ, like the pancreas or the thyroid.': 'اختر واحدًا لترى أين يُصنع في الجسم، وماذا يفعل، والعناصر الغذائية التي يحتاجها. يمكنك أيضًا لمس عضو، مثل البنكرياس أو الغدة الدرقية.',
  'Pick a hormone or enzyme to share it': 'اختر هرمونًا أو إنزيمًا لمشاركته',
  'Lit up on the body: {parts}': 'مضاء على الجسم: {parts}',
  'Lit up on the body: the skin': 'مضاء على الجسم: الجلد',
  'Made in every cell, so there’s no one place on the body to point at.': 'يُصنع في كل خلية، فلا يوجد مكان واحد في الجسم للإشارة إليه.',
  'The glands that make it aren’t part of this 3D body.': 'الغدد التي تصنعه ليست جزءًا من هذا الجسم ثلاثي الأبعاد.',
  'about {kcal} kcal burned': 'حوالي {kcal} سعرة محروقة',
  'Supporter': 'داعم',
  'Diamond': 'ماسي',
  'Gold': 'ذهبي',
  'You’re a Diamond supporter!': 'أصبحت داعمًا ماسيًا!',
  'Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.': 'شكرًا لأنك تُبقي Body Atlas مجانيًا. كل السمات صارت لك، واسمك سيُضاف إلى صفحة الشكر.',
  'You’re a Gold supporter!': 'أصبحت داعمًا ذهبيًا!',
  'Thank you for keeping Body Atlas free. Every theme is yours.': 'شكرًا لأنك تُبقي Body Atlas مجانيًا. كل السمات صارت لك.',
  'Men': 'للرجال',
  'No data': 'لا توجد بيانات',
  'Other amino acids': 'أحماض أمينية أخرى',
  'Per 3.5 oz': 'لكل 3.5 أونصة',
  'per 3.5 oz': 'لكل 3.5 أونصة',
  'Who’s the plan for?': 'لمن هذه الخطة؟',
  'A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.': 'خطة النساء تخصص جزءًا أكبر من الأسبوع للأرداف والوركين والساقين، مع راحة أقل قليلًا بين المجموعات، وتبقى تمرّن الظهر والكتفين والذراعين.',
  'Women': 'للنساء',
  'Glutes & hamstrings': 'الأرداف وأوتار الركبة',
  'Glutes & hamstrings B': 'الأرداف وأوتار الركبة B',
  'Glutes, hamstrings, hips': 'الأرداف وأوتار الركبة والوركان',
  'Legs & glutes': 'الساقان والأرداف',
  'Legs & glutes B': 'الساقان والأرداف B',
  'Back, shoulders, arms, chest': 'الظهر والكتفان والذراعان والصدر',
  'Glutes, legs, back, shoulders': 'الأرداف والساقان والظهر والكتفان',
  'Glutes, legs, chest, back': 'الأرداف والساقان والصدر والظهر',
  'Pick where it hurts to share it': 'اختر موضع الألم لمشاركته',
  'See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:': 'شاهد موضع الألم على جسم ثلاثي الأبعاد، وما يعنيه كل موضع مؤلم عادةً، ومتى تراجع الطبيب، في {name}. مجاني على Google Play:',
  '{n} over the limit': '{n} فوق الحد',
  'All under the limit': 'الكل تحت الحد',
  'of at most': 'من حد أقصى',
  'as little as you can': 'أقل ما يمكن',
  'Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.': 'الاحتياج لكل كغ من وزن الجسم (منظمة الصحة العالمية)، بوزنك في حاسبة المغذيات أو 70 كغ.',
  'Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.': 'السكريات هي كل السكريات في الطعام؛ وحد 50 غ للسكر المضاف، لذا هو إرشادي فقط.',
  'Edit this food': 'عدّل هذا الطعام',
  '{session}, not logged yet': '{session}، لم تُسجَّل بعد',
  'Training': 'التمرين',
  'Nothing planned. Pick a session from your plan, or add an exercise.': 'لا شيء مخطط. اختر حصة من خطتك، أو أضف تمرينًا.',
  'Use another session from your plan': 'استخدم حصة أخرى من خطتك',
  'Use a session from your plan': 'استخدم حصة من خطتك',
  'Workout reminders': 'تذكيرات التمرين',
  'On your training days at {time}.': 'في أيام تمرينك الساعة {time}.',
  'Want a reminder on the days you train?': 'هل تريد تذكيرًا في الأيام التي تتمرن فيها؟',
  'Remind me at': 'ذكّرني الساعة',
  'Earlier': 'أبكر',
  'Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.': 'بعد ذلك، يسألك هاتفك إن كان يُسمح لـ Body Atlas بإرسال الإشعارات. تبقى على هذا الهاتف ولا تقول إلا إن وقت التمرين حان.',
  'Notifications are off for Body Atlas. Turn them on in your phone’s settings.': 'إشعارات Body Atlas متوقفة. شغّلها من إعدادات هاتفك.',
  'Save the time': 'احفظ الوقت',
  'Turn on reminders': 'شغّل التذكيرات',
  'Change the time': 'غيّر الوقت',
  'Remind me': 'ذكّرني',
  'Turn off': 'أوقف',
  'Time to train: {session}': 'حان وقت التمرين: {session}',
  '{n} exercises today. Your sets are ready in your Journal.': '{n} تمارين اليوم. مجموعاتك جاهزة في سجلك.',
  // The day measured on a nutrient's page, and sharing a part of the body.
  'Eaten today': 'ما أكلته اليوم',
  'Eaten yesterday': 'ما أكلته أمس',
  'Eaten that day': 'ما أكلته في ذلك اليوم',
  'Water you drank': 'الماء الذي شربته',
  'Nothing logged with it that day.': 'لم يُسجَّل في ذلك اليوم شيء فيه هذا.',
  'Keep under, a day': 'لا تتجاوزه يوميًا',
  'The most to have, a day': 'الحد الأقصى يوميًا',
  'Enough for you, a day': 'ما يكفيك يوميًا',
  'enough': 'يكفي',
  'keep under': 'لا تتجاوز',
  'the most': 'الأقصى',
  'Health guidelines advise staying under this each day. Past it, the bar turns red.': 'تنصح الإرشادات الصحية بالبقاء دون هذا كل يوم. وبعده يصبح الشريط أحمر.',
  'This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.': 'هذا أقصى ما هو آمن يوميًا من المكملات والأطعمة المدعّمة. الطعام العادي آمن، لذا لا تُحتسب إلا أطعمتك الخاصة، مثل الفيتامينات المتعددة.',
  'Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.': 'لا يُحتسب في الحد الأقصى اليومي إلا الريتينول: فيتامين أ الجاهز في الأطعمة الحيوانية والمكملات. ولا يُحتسب البيتا كاروتين من النباتات.',
  'This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.': 'هذا أقصى ما هو آمن يوميًا لمعظم الناس، من الطعام والمكملات معًا. أي كمية من الكافي حتى هذا الحد لا بأس بها.',
  'No safe maximum a day has been set for it.': 'لم يُحدَّد له حد أقصى آمن يوميًا.',
  'See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:': 'شاهده على جسم ثلاثي الأبعاد، مع أفضل التمارين له، في {name}. مجاني على Google Play:',
  'See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:': 'شاهده على جسم ثلاثي الأبعاد، مع العناصر الغذائية التي يعتمد عليها، في {name}. مجاني على Google Play:',
  'See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:': 'شاهده على جسم ثلاثي الأبعاد، مع اسم كل عظمة ومفصل، في {name}. مجاني على Google Play:',
  'Pick an organ or an area to share it': 'اختر عضوًا أو منطقة لمشاركته',
  'Pick a bone or joint to share it': 'اختر عظمة أو مفصلًا لمشاركته',
  'Tips and facts': 'نصائح وحقائق',
  // --- Tours of Train, Eat and Journal; water, supplements, estimates and the plan’s splits
  'Tracker, or every food':
    'المتتبّع، أو كل الأطعمة',
  'Month, or list':
    'الشهر، أو القائمة',
  'Your plan, or every exercise':
    'خطتك، أو كل التمارين',
  'Your week':
    'أسبوعك',
  'Nothing in {meal} yet.':
    'لا شيء في {meal} بعد.',
  'Already in {meal}:':
    'موجود في {meal}:',
  'Take {food} off {meal}':
    'أزل {food} من {meal}',
  'Take a multivitamin? Add it here once, with the amounts on its label, and log it each day so its vitamins and minerals count.':
    'تتناول فيتامينات متعددة؟ أضفها هنا مرة واحدة، بالكميات المكتوبة على ملصقها، وسجّلها كل يوم لتُحسب فيتاميناتها ومعادنها.',
  'Multivitamin':
    'فيتامينات متعددة',
  '1 tablet':
    'قرص واحد',
  'Set up a multivitamin':
    'أضف الفيتامينات المتعددة',
  'See what it needs and the foods richest in it in {name}. It’s free on Google Play:':
    'اعرف ما يحتاجه والأطعمة الأغنى به في {name}. مجاني على Google Play:',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.':
    'النسب الرمادية من حدّ يومي، للعناصر التي يُفضّل الإقلال منها؛ والعلامة الحمراء هي أقصى ما هو آمن في اليوم، ويحمرّ الشريط عندها. المصدر: USDA FoodData Central (الطعام رقم {id})؛ والكميات المعلّمة بتقدير مأخوذة من جداول منشورة.',
  'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.':
    'النسب الرمادية من حدّ يومي، للعناصر التي يُفضّل الإقلال منها؛ والعلامة الحمراء هي أقصى ما هو آمن في اليوم، ويحمرّ الشريط عندها. المصدر: محسوبة من وصفة نموذجية من أطعمة USDA FoodData Central، لذا تختلف نسخ البيت والمطاعم.',
  'estimate':
    'تقدير',
  'USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.':
    'لا تقيسه وزارة الزراعة الأمريكية، فالكميات تقديرات من {source}، للأطعمة التي يشملها.',
  'Secs':
    'ث',
  'Body':
    'الجسم',
  'How to split the week':
    'كيف تقسّم الأسبوع',
  'Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.':
    'اختر كل ما لديك. التمارين التي لا تستطيع أداءها تُستبدل بأخرى تمرّن العضلات نفسها.',
  'What your organs make to run the body, and the nutrients each one needs.':
    'ما تصنعه أعضاؤك ليعمل الجسم، والعناصر الغذائية التي يحتاجها كل منها.',
  '{n} past the upper limit':
    '{n} فوق الحدّ الأعلى',
  'est.':
    'تقدير',
  'supplement limit {amount}':
    'حدّ المكمّلات {amount}',
  'limit {amount}':
    'الحدّ {amount}',
  'A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.':
    'العلامة الحمراء على الشريط هي أقصى ما هو آمن في اليوم؛ ويحمرّ الشريط حين تصل إليها.',
  'Amounts marked est. are estimates from published tables, for the foods they cover.':
    'الكميات المعلّمة بتقدير هي تقديرات من جداول منشورة، للأطعمة التي تشملها.',
  'Water':
    'الماء',
  'Add {amount} of water':
    'أضف {amount} من الماء',
  'Add your amount, {amount} of water':
    'أضف كميتك، {amount} من الماء',
  'Long press to change it':
    'اضغط مطولًا لتغييرها',
  'Take off {amount}':
    'أزل {amount}',
  'Water goal and reminders':
    'هدف الماء والتذكيرات',
  'Remind me to drink through the day':
    'ذكّرني بالشرب خلال اليوم',
  'Next reminder at {time}':
    'التذكير التالي الساعة {time}',
  'Next reminder tomorrow at {time}':
    'التذكير التالي غدًا الساعة {time}',
  'Daily goal':
    'الهدف اليومي',
  'Your amount':
    'كميتك',
  'Reminders':
    'التذكيرات',
  'On':
    'مفعّلة',
  'Turn on':
    'فعّل',
  '{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.':
    '{n} في اليوم، من {from} إلى {to}، حوالي {amount} في كل مرة. اضغط «أضف» على أحدها لتحسبه.',
  'First':
    'الأول',
  'Last':
    'الأخير',
  'How many':
    'كم مرة',
  'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.':
    'الكميات اليومية هي ما يحتاجه عمرك وجنسك (المدخول الغذائي المرجعي الأمريكي)، وكمياتك أنت من حاسبة المغذيات الكبرى. معلومات عامة، وليست نصيحة طبية.',
  '{amount} water':
    '{amount} ماء',
  'Everything you have, from a full gym to nothing at all, and how to split the week.':
    'كل ما لديك، من صالة رياضية كاملة إلى لا شيء على الإطلاق، وكيف تقسّم الأسبوع.',
  'Water reminders':
    'تذكيرات الماء',
  'Time for some water':
    'حان وقت شرب الماء',
  'About {amount} now keeps you on track for {goal} today.':
    'حوالي {amount} الآن يبقيك على الطريق نحو {goal} اليوم.',
  'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.':
    'ممّ تتكوّن الكربوهيدرات: النشا والسكريات للطاقة، والألياف التي تتغذّى عليها أمعاؤك.',
  'Fats':
    'الدهون',
  'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.':
    'أنواع الدهون في الطعام. لا يستطيع جسمك صنع حمض ALA ولا حمض اللينوليك، ويصنع القليل فقط من EPA وDHA، لذا تأتي من الطعام؛ والأفضل الإقلال من الدهون المشبعة والمتحوّلة.',
  'Water, caffeine & more':
    'الماء والكافيين وغيرها',
  'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.':
    'الماء، وما تجلبه المشروبات والنباتات غير العناصر الغذائية: الكافيين، والأوكسالات والفيتات اللتان تمسكان بالمعادن.',
  'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.':
    'معظم الناس يحصلون على أكثر من كفايتهم منها، وبعضها يعيق عناصر أخرى أو يضرّ بكميات كبيرة. استخدم القوائم لتعرف أكبر المصادر.',
  'About 2.7 L a day for women and 3.7 L for men, from drinks and food together':
    'حوالي 2.7 لتر يوميًا للنساء و3.7 لتر للرجال، من المشروبات والطعام معًا',
  'Starch':
    'النشا',
  'Long chains of glucose':
    'سلاسل طويلة من الجلوكوز',
  'No set amount: it’s most of the carbohydrate in grains, potatoes and beans':
    'لا كمية محددة: هو معظم الكربوهيدرات في الحبوب والبطاطس والبقوليات',
  'Soluble fiber':
    'الألياف القابلة للذوبان',
  'The kind that forms a gel':
    'النوع الذي يكوّن هلامًا',
  'No set amount. About 5–10 g a day helps lower LDL cholesterol':
    'لا كمية محددة. حوالي 5–10 غ يوميًا تساعد على خفض الكوليسترول الضار LDL',
  'Insoluble fiber':
    'الألياف غير القابلة للذوبان',
  'The kind that adds bulk':
    'النوع الذي يزيد الحجم',
  'No set amount: most fiber is this kind':
    'لا كمية محددة: معظم الألياف من هذا النوع',
  'Retinol (Preformed vitamin A)':
    'الريتينول (فيتامين A الجاهز)',
  'The ready-made vitamin A in animal foods':
    'فيتامين A الجاهز في الأطعمة الحيوانية',
  'Stay under 3,000 µg a day (the adult upper limit)':
    'ابقَ تحت 3,000 مكغ يوميًا (الحدّ الأعلى للبالغين)',
  'Vitamin B7 (Biotin)':
    'فيتامين B7 (البيوتين)',
  'Iodine':
    'اليود',
  'Fluoride':
    'الفلورايد',
  'About 3 mg a day for women and 4 mg for men':
    'حوالي 3 ملغ يوميًا للنساء و4 ملغ للرجال',
  'Chromium':
    'الكروم',
  'Lycopene':
    'الليكوبين',
  'The red in tomatoes':
    'الأحمر في الطماطم',
  'No set amount. Studies link around 10 mg a day or more with health benefits':
    'لا كمية محددة. تربط الدراسات حوالي 10 ملغ يوميًا أو أكثر بفوائد صحية',
  'Caffeine':
    'الكافيين',
  'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy':
    'حتى 400 ملغ يوميًا آمن لمعظم البالغين الأصحاء (FDA)؛ و200 ملغ أثناء الحمل',
  'Oxalate':
    'الأوكسالات',
  'Oxalic acid':
    'حمض الأكساليك',
  'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)':
    'ابقَ تحت حوالي 200 ملغ يوميًا، و100 ملغ إن أُصبت بحصى الكلى من قبل (إرشاد، وليس حدًّا رسميًا)',
  'Phytate':
    'الفيتات',
  'Phytic acid':
    'حمض الفيتيك',
  'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)':
    'ابقَ تحت حوالي 1,500 ملغ يوميًا إن كنت تعتمد على النباتات للحديد والزنك (إرشاد، وليس حدًّا رسميًا)',
  'Made from methionine':
    'يُصنع من الميثيونين',
  'Made from phenylalanine':
    'يُصنع من الفينيل ألانين',
  'Barbell & plates':
    'بار وأقراص',
  'Weight machines':
    'أجهزة الأوزان',
  'Best for my days':
    'الأفضل لأيامي',
  'Full body':
    'الجسم كله',
  'Every muscle each session':
    'كل العضلات في كل حصة',
  'Upper / lower':
    'علوي / سفلي',
  'Upper body one day, legs the next':
    'الجزء العلوي يومًا، والأرجل في اليوم التالي',
  'Push / pull / legs':
    'دفع / سحب / أرجل',
  'Pushing muscles, pulling muscles, then legs':
    'عضلات الدفع، ثم عضلات السحب، ثم الأرجل',
  'Arnold split':
    'تقسيم أرنولد',
  'Chest & back, shoulders & arms, legs':
    'الصدر والظهر، الأكتاف والذراعان، الأرجل',
  'Body-part split':
    'تقسيم حسب العضلة',
  'Chest, back, shoulders, arms and legs, a day each':
    'الصدر والظهر والأكتاف والذراعان والأرجل، يوم لكلٍّ منها',
  'Chest, front shoulders, triceps':
    'الصدر، مقدمة الكتفين، العضلة ثلاثية الرؤوس',
  'Lats, middle back, rear shoulders':
    'العضلة الظهرية العريضة، منتصف الظهر، خلف الكتفين',
  'Front, side and rear shoulders, traps':
    'مقدمة الكتفين وجانبهما وخلفهما، العضلة شبه المنحرفة',
  'Biceps, triceps, forearms':
    'العضلة ثنائية الرؤوس، ثلاثية الرؤوس، الساعدان',
  'Chest & back':
    'الصدر والظهر',
  'Chest, back':
    'الصدر، الظهر',
  'Shoulders & arms':
    'الأكتاف والذراعان',
  'Shoulders, biceps, triceps':
    'الأكتاف، ثنائية الرؤوس، ثلاثية الرؤوس',
  // --- The detailed tours of Train, Eat and Journal
  'Vitamins, minerals and more':
    'الفيتامينات والمعادن وغيرها',
  'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.':
    'كل عنصر غذائي منحك إياه طعام اليوم، مقارنةً بما تحتاجه، في تبويبات: الكربوهيدرات والفيتامينات والمعادن والدهون والأحماض الأمينية والماء وما يُفضّل الإقلال منه. العلامة الحمراء هي أقصى ما هو آمن في اليوم. اضغط على عنصر لترى الأطعمة الأغنى به.',
  'The parts of your body the day’s food helped most, and the nutrients that did it.':
    'أجزاء جسمك التي ساعدها طعام اليوم أكثر، والعناصر الغذائية التي فعلت ذلك.',
  'Then, what it did for you':
    'ثم، ما فعله لك',
  'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.':
    'حين تسجّل بعض الطعام، تظهر لوحتان تحت الوجبات: كل فيتامين ومعدن منحك إياه مقارنةً بما تحتاجه، وأجزاء جسمك التي غذّاها.',
  'Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.':
    'بدّل من هنا، أو اسحب جانبًا، بين ما أكلته وكل العناصر الغذائية والأطعمة في التطبيق، مرتّبةً بحسب ما تمنحه.',
  'Today, or a day before':
    'اليوم، أو يوم سابق',
  'Step back with the arrows to log a day you missed; everything below follows the day shown.':
    'ارجع بالأسهم لتسجّل يومًا فاتك؛ وكل ما في الأسفل يتبع اليوم المعروض.',
  'The day’s tally':
    'حصيلة اليوم',
  'Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.':
    'السعرات والبروتين والكربوهيدرات والألياف والدهون التي أكلتها حتى الآن. حدّد احتياجاتك اليومية فيحصل كلٌّ منها على شريط يُظهر كم قطعت.',
  'Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.':
    'أدخل جنسك وعمرك وطولك ووزنك ومدى نشاطك وهدفك، ثم اضغط تم. فيحسب سعراتك وبروتينك وكربوهيدراتك ودهونك.',
  'Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.':
    'اضغط على حجم كوب لتحسب ما تشربه. اضغط مطولًا على كميتك الخاصة لتغييرها، واضغط على الترس لهدف يومي وتذكيرات بالشرب.',
  'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.':
    'اضغط أضف طعامًا بجانب اسم الوجبة، ثم ابحث عن أي طعام أو طعام صنعته بنفسك، واختر الكمية بالحصص أو الغرامات أو الأونصات. اضغط على طعام مسجّل لترى ما منحك؛ ومع طعامين أو أكثر، تسجّلها احفظ كوجبة من جديد بضغطة واحدة.',
  'See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.':
    'شاهد أيامك كتقويم، شهرًا بعد شهر، أو كقائمة بالأيام التي سجّلتها. اضغط هنا أو اسحب جانبًا.',
  'Your month':
    'شهرك',
  'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.':
    'اليوم الذي تمرّنت فيه مظلّل بالأحمر ويعرض أول تمرين فيه؛ والخط الأخضر تحت اليوم يعني أن طعامًا سُجّل؛ واليوم الحالي محاط بدائرة. اضغط على يوم لتفتح صفحته في الأسفل. والأسهم تنقلك إلى أشهر أخرى.',
  'Your body weight':
    'وزنك',
  'Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.':
    'اكتب وزنك لليوم هنا، بالكيلوغرام أو الرطل بحسب إعداد التطبيق. اتركه فارغًا في الأيام التي لا تزن فيها نفسك.',
  'The day’s training':
    'تمرين اليوم',
  'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.':
    'اضغط التمرين لتفتح تمرين اليوم. الحصة التي في خطتك لذلك اليوم معبّأة مسبقًا: غيّر أي وزن أو تكرارات، ثم علّم كل مجموعة حين تؤديها، أو اضغط كل المجموعات تمّت. وتظهر أرقام المرة السابقة مع كل تمرين، لتتفوّق عليها.',
  'The day’s food':
    'طعام اليوم',
  'Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.':
    'يُظهر سطره سعرات اليوم وبروتينه وماءه. افتحه لترى ما أكلته وما غذّاه، أو لتضيف طعامًا إلى ذلك اليوم.',
  'Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.':
    'بدّل من هنا، أو اسحب جانبًا، بين أسبوع حصصك وكل التمارين في التطبيق، بحسب منطقة الجسم أو بالاسم.',
  'Five questions':
    'خمسة أسئلة',
  'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.':
    'هدفك وخبرتك، والأيام والوقت المتاحان لك، ومعدّاتك، والعضلات التي تريد التركيز عليها، والمناطق التي تريد التخفيف عنها. ومنها يختار التطبيق التقسيم والتمارين والمجموعات والتكرارات.',
  'Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.':
    'اضغط هنا لتجيب عنها. يصبح أسبوع من الحصص جاهزًا فورًا، ويمكن تغيير كل جزء منه لاحقًا.',
  'Or build your own':
    'أو ابنِ خطتك بنفسك',
  'Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.':
    'تفضّل اختيار كل تمرين بنفسك؟ ابدأ بحصة فارغة وأضف تمارين من المكتبة، بمجموعاتك وتكراراتك وأوزانك.',
  'Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.':
    'كل يوم تمرين يُظهر رقم حصته، واليوم الحالي محاط بدائرة. اضغط على أي يوم لترى حصته في الأسفل، أو على يوم راحة لتضيف حصة.',
  'The day’s session':
    'حصة اليوم',
  'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.':
    'تمارينها بالترتيب، لكلٍّ منها مجموعاته وتكراراته ووزن البداية. اضغط على تمرين لترى طريقة أدائه بالصور؛ واضغط تعديل لتغيّر التمارين أو تضيفها أو تزيلها أو تعيد ترتيبها.',
  'Log it':
    'سجّلها',
  'When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.':
    'حين تتمرّن، اضغط هنا. تُفتح الحصة في سجلك وأوزانها معبّأة: علّم كل مجموعة حين تؤديها.',
  'Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.':
    'كل حصة في الخطة، على يوم أو بلا يوم. افتح واحدة لتغيّر اسمها أو تنقلها إلى يوم آخر أو تغيّر تمارينها؛ وتضيف حصة جديدة حصةً أخرى.',
  'Turn these on for a notification on your training days, at the time you pick.':
    'فعّلها لتصلك إشعارات في أيام تمرينك، في الوقت الذي تختاره.',
  'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.':
    'يحسب مجموعاتك الأسبوعية لكل عضلة ويتحقّق من أن كلًّا منها تُمرَّن مرتين، وتنال 48 ساعة من الراحة، وأن الدفع والسحب متوازنان. ويعرض كل ما يستحق التغيير.',
  'Start again':
    'ابدأ من جديد',
  'Your goal or equipment changed? Answer the questions again for a new plan.':
    'تغيّر هدفك أو معدّاتك؟ أجب عن الأسئلة من جديد لخطة جديدة.',
  // --- The tour of the plan questions
  'How you train':
    'كيف تتمرّن',
  'Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.':
    'الأوزان أو تمارين وزن الجسم أو رفع القوة أو اللياقة أو المرونة: تتبع تمارين الخطة وتكراراتها نوع التمرين الذي تختاره.',
  'Goal and experience':
    'الهدف والخبرة',
  'The two answers the plan can’t do without. Everything else is filled in for you and can be changed.':
    'الإجابتان اللتان لا تستغني عنهما الخطة. وكل ما عداهما معبّأ لك ويمكن تغييره.',
  'How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.':
    'كم يومًا في الأسبوع تستطيع التمرّن، ولكم من الوقت. يتناسب عدد الحصص وتمارينها مع ما تختاره.',
  'Tap Full gym or No equipment for a quick start, or pick each thing you have.':
    'اضغط صالة كاملة أو بدون معدات لبداية سريعة، أو اختر كل ما لديك واحدًا واحدًا.',
  'Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.':
    'تُحفظ إجاباتك أولًا بأول. بمجرد أن تختار هدفًا وخبرتك، اضغط هنا ويصبح أسبوعك جاهزًا.',
  // --- Your own calories, split and needs -------------------------------------------
  'Set your own':
    'حدّدها بنفسك',
  'Change the calories, or how they split between protein, carbs and fat. Leave a box empty to use the calculator’s.':
    'غيّر السعرات، أو كيف تتوزع بين البروتين والكربوهيدرات والدهون. اترك الخانة فارغة لاستخدام قيمة الحاسبة.',
  'Between {min} and {max} kcal.':
    'بين {min} و{max} سعرة.',
  'Share of your calories':
    'نصيبها من سعراتك',
  'These add up to {total}%. Make them add up to 100% to use them.':
    'مجموعها {total}%. اجعل مجموعها 100% لاستخدامها.',
  'These add up to 100%.':
    'مجموعها 100%.',
  'Use the calculator’s numbers':
    'استخدم أرقام الحاسبة',
  'Type your own amount for any nutrient. The food tracker and the food pages measure against it. Leave a box empty to use the need worked out for you.':
    'اكتب الكمية التي تريدها لأي عنصر غذائي. يقيس عليها متتبّع الطعام وصفحات الأطعمة. اترك الخانة فارغة لاستخدام الاحتياج المحسوب لك.',
  'Use the worked-out needs for all':
    'استخدم الاحتياجات المحسوبة للجميع',
  'Your own':
    'قيمتك',
  'At most {amount}':
    'بحد أقصى {amount}',
  'Or set your own calories below.':
    'أو حدّد سعراتك بنفسك في الأسفل.',
  'Your own calories. The calculator worked out {kcal}.':
    'سعراتك التي حددتها. حسبت الحاسبة {kcal}.',
  'Your own calories.':
    'سعراتك التي حددتها.',
  "1 day trained": "يوم تدريب واحد",
  "1 set by you": "واحدة حددتها بنفسك",
  "About {kcal} kcal burned": "حوالي {kcal} سعرة محروقة",
  "Add cardio": "أضف تمرين كارديو",
  "Add": "أضف",
  "Basketball": "كرة السلة",
  "Between {min} and {max} minutes.": "بين {min} و{max} دقيقة.",
  "Boxing": "الملاكمة",
  "Calories burned": "السعرات المحروقة",
  "Calories eaten": "السعرات المتناولة",
  "Change or remove it": "غيّره أو احذفه",
  "Charts": "الرسوم البيانية",
  "Circuit or HIIT": "تمارين دائرية أو HIIT",
  "Cycling": "ركوب الدراجة",
  "Dance workout": "تمارين الرقص",
  "Days logged": "الأيام المسجلة",
  "Days trained": "أيام التدريب",
  "Easy": "سهل",
  "Elliptical": "جهاز الإليبتيكال",
  "Everything you’ve told the app, in one place. It stays on this phone, with no account.": "كل ما أخبرت به التطبيق في مكان واحد. يبقى على هذا الهاتف، دون حساب.",
  "Exercise bike": "دراجة ثابتة",
  "Fill in your details above": "املأ بياناتك في الأعلى",
  "Football (soccer)": "كرة القدم",
  "Goal": "الهدف",
  "Hard": "شاق",
  "Hiking": "المشي الجبلي",
  "How hard": "الشدة",
  "How long": "المدة",
  "Jump rope": "نط الحبل",
  "Last weighed": "آخر وزن",
  "Minutes": "الدقائق",
  "Next week": "الأسبوع التالي",
  "No food logged in this time.": "لم يُسجَّل طعام في هذه الفترة.",
  "No training logged in this time.": "لم يُسجَّل تدريب في هذه الفترة.",
  "No weight logged in this time.": "لم يُسجَّل وزن في هذه الفترة.",
  "Not made yet": "لم تُنشأ بعد",
  "Not yet": "ليس بعد",
  "Off": "متوقفة",
  "Previous week": "الأسبوع السابق",
  "Rowing machine": "جهاز التجديف",
  "Running": "الجري",
  "Same as average": "مثل المتوسط",
  "Saved meals": "الوجبات المحفوظة",
  "Ski machine": "جهاز التزلج",
  "Stair climber": "جهاز صعود الدرج",
  "Swimming": "السباحة",
  "Tap a day to see its numbers.": "اضغط على يوم لترى أرقامه.",
  "Tennis": "التنس",
  "This week: {n} of {goal} active minutes": "هذا الأسبوع: {n} من {goal} دقيقة نشاط",
  "Training days": "أيام التدريب",
  "Training style": "نوع التدريب",
  "Use the calculator’s goal, {amount}": "استخدم هدف الحاسبة، {amount}",
  "Very hard": "شاق جدًا",
  "Walking": "المشي",
  "Week of {date}": "أسبوع {date}",
  "Week": "أسبوع",
  "What did you do?": "ماذا مارست؟",
  "Worked out for you": "محسوبة لك",
  "Your journal": "مذكرتك",
  "Your own foods": "أطعمتك الخاصة",
  "Your profile": "ملفك الشخصي",
  "above": "أعلى من",
  "avg {amount}": "المتوسط {amount}",
  "below": "أقل من",
  "min": "د",
  "target {kcal}": "الهدف {kcal}",
  "{change} since {date}": "{change} منذ {date}",
  "{from}–{to} skips a minute": "{from}–{to} قفزة في الدقيقة",
  "{h} h {m} min": "{h} س {m} د",
  "{h} h": "{h} س",
  "{kcal} burned": "{kcal} محروقة",
  "{kcal} eaten": "{kcal} متناولة",
  "{n} a day, {from} to {to}": "{n} يوميًا، من {from} إلى {to}",
  "{n} a week": "{n} في الأسبوع",
  "{n} days trained": "{n} أيام تدريب",
  "{n} min": "{n} د",
  "{n} set by you": "{n} حددتها بنفسك",
  "{percent}% {direction} average": "{percent}% {direction} المتوسط",
  // --- Weight goal and pace, the day’s calories and macros, other amino acids, updates
  'kcal over':
    'سعرة زائدة',
  'kcal left':
    'سعرة متبقية',
  '{eaten} eaten of {target} kcal':
    'تناولت {eaten} من {target} سعرة',
  'kcal eaten':
    'سعرة تناولتها',
  'Fill in the needs calculator to see what your body burns and how much to eat.':
    'املأ حاسبة المغذيات لترى ما يحرقه جسمك وكم تأكل.',
  'Work out your calories':
    'احسب سعراتك',
  'What your body burns':
    'ما يحرقه جسمك',
  'About {kcal} kcal today, in three parts.':
    'نحو {kcal} سعرة اليوم، في ثلاثة أجزاء.',
  'Resting burn':
    'الحرق في الراحة',
  'Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.':
    'استقلابك: التنفس ونبض القلب والدماغ والحفاظ على دفء الجسم. ما ستحرقه لو بقيت مستلقيًا طوال اليوم.',
  'Daily activity':
    'النشاط اليومي',
  'Moving about, work, and the exercise your activity level counts: {level}.':
    'الحركة والعمل والتمارين التي يحسبها مستوى نشاطك: {level}.',
  'Exercise logged today':
    'التمارين المسجّلة اليوم',
  'Workout {kcal} kcal':
    'تمرين {kcal} سعرة',
  'Cardio {kcal} kcal':
    'كارديو {kcal} سعرة',
  'Nothing logged yet. Log a workout or cardio in Train and it shows here.':
    'لم يُسجَّل شيء بعد. سجّل تمرينًا أو كارديو في التمرين وسيظهر هنا.',
  'How your calories are set':
    'كيف تُحدَّد سعراتك',
  'Keeps your weight steady':
    'تحافظ على ثبات وزنك',
  'Resting burn plus daily activity':
    'الحرق في الراحة مع النشاط اليومي',
  'Your own calories':
    'سعراتك الخاصة',
  'Lose {pace} a week':
    'خسارة {pace} في الأسبوع',
  'Gain {pace} a week':
    'زيادة {pace} في الأسبوع',
  'Eating less than you burn':
    'أكل أقل مما تحرق',
  'Eating more than you burn':
    'أكل أكثر مما تحرق',
  'Added, since your activity level counts no exercise':
    'مضافة، لأن مستوى نشاطك لا يحسب أي تمارين',
  'To eat today':
    'لتأكله اليوم',
  'You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.':
    'اخترت «جلوس معظم الوقت»، لذا تُضاف التمارين التي تسجّلها إلى سعرات اليوم: يمكنك أن تأكل هذا القدر زيادة وتبقى على المسار.',
  'Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.':
    'مستوى نشاطك يحسب أصلًا التمارين التي تمارسها عادة، لذا لا يُضاف ما تسجّله فوقها. إن كنت تتمرن أكثر مما يقول، فاختر مستوى أعلى في الحاسبة.',
  'Eaten so far':
    'ما أكلته حتى الآن',
  'Eaten':
    'المأكول',
  'Over':
    'زيادة',
  'Left':
    'المتبقي',
  'Change your details':
    'غيّر بياناتك',
  'Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.':
    'تقديرات بمعادلة ميفلين-سانت جيور وموسوعة الأنشطة البدنية. معلومات عامة، وليست نصيحة طبية.',
  'A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.':
    'حاجتك اليومية من الألياف لعمرك وجنسك. املأ حاسبة المغذيات لتحديدها من سعراتك.',
  'Fill in the needs calculator to get your own target.':
    'املأ حاسبة المغذيات لتحصل على هدفك الخاص.',
  '14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.':
    '14 غ لكل 1000 سعرة تأكلها، كما توصي الإرشادات الغذائية الأمريكية.',
  '{share}% of your calories, as you set it.':
    '{share}% من سعراتك، كما حددتها.',
  '{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.':
    '{perKg} غ لكل كغ من وزنك ({weight})، {share}% من سعراتك. أكثر أثناء خسارة الدهون أو بناء العضلات، للحفاظ على العضلات وبنائها.',
  '{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.':
    '{share}% من سعراتك. تحمل الدهون فيتامينات A وD وE وK ويحتاجها الجسم لصنع الهرمونات.',
  'The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.':
    'باقي سعراتك بعد البروتين والدهون: {share}%. وقودك الرئيسي للدماغ وللتمرين.',
  'of {target} g':
    'من {target} غ',
  'Target reached':
    'تحقق الهدف',
  '{amount} g to go, {percent} of the way':
    'بقي {amount} غ، أنجزت {percent}',
  'That’s {kcal} kcal, {percent} of the calories you ate.':
    'أي {kcal} سعرة، {percent} من السعرات التي أكلتها.',
  'How your target is set':
    'كيف يُحدَّد هدفك',
  'Work out your needs':
    'احسب احتياجاتك',
  'Where it came from':
    'من أين جاء',
  'Nothing logged yet.':
    'لم يُسجَّل شيء بعد.',
  'See the foods richest in it':
    'اعرض أغنى الأطعمة به',
  'Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.':
    'السعرات والبروتين والكربوهيدرات والألياف والدهون التي أكلتها حتى الآن، كلٌّ مقابل ما تحتاجه لهدفك. اضغط على أيٍّ منها لترى كيف يُحسب.',
  'Shows where your calories go':
    'يعرض أين تذهب سعراتك',
  'Shows where it came from':
    'يعرض من أين جاء',
  'Your body makes these itself, so you don’t strictly need them from food.':
    'يصنعها جسمك بنفسه، لذا لا تحتاجها من الطعام بالضرورة.',
  'How fast to lose':
    'سرعة الخسارة',
  'How fast to gain':
    'سرعة الزيادة',
  'About {kcal} kcal a day less than your body uses.':
    'نحو {kcal} سعرة يوميًا أقل مما يستخدمه جسمك.',
  'About {kcal} kcal a day more than your body uses.':
    'نحو {kcal} سعرة يوميًا أكثر مما يستخدمه جسمك.',
  '{amount} a week':
    '{amount} في الأسبوع',
  'Target weight':
    'الوزن المستهدف',
  'That’s not under your weight now. To gain, pick Build muscle.':
    'هذا ليس أقل من وزنك الحالي. للزيادة، اختر بناء العضلات.',
  'That’s not over your weight now. To lose, pick Lose fat.':
    'هذا ليس أكثر من وزنك الحالي. للخسارة، اختر خسارة الدهون.',
  'Optional':
    'اختياري',
  '{target} in about {weeks} weeks, around {date}.':
    '{target} خلال نحو {weeks} أسبوعًا، قرابة {date}.',
  'That target is under the healthy weight range for your height.':
    'هذا الوزن المستهدف أقل من نطاق الوزن الصحي لطولك.',
  'Calories: the energy your body uses at rest (the Mifflin–St Jeor equation), times how active you are. A kilogram of body fat holds about 7,700 kcal (a pound, about 3,500), so losing 0.5 kg a week takes about 550 kcal a day less, and gaining takes more.':
    'السعرات: الطاقة التي يستخدمها جسمك في الراحة (معادلة ميفلين-سانت جيور)، مضروبة في مستوى نشاطك. يحوي كيلوغرام دهون الجسم نحو 7700 سعرة (والرطل نحو 3500)، لذا تتطلب خسارة 0.5 كغ أسبوعيًا نحو 550 سعرة أقل يوميًا، والزيادة تتطلب أكثر.',
  'Held at {kcal} kcal, the least that’s advised without a doctor, so about {pace} a week instead of {wanted}.':
    'ثُبّتت عند {kcal} سعرة، وهو أقل ما يُنصح به دون طبيب، أي نحو {pace} في الأسبوع بدل {wanted}.',
  '{difference} kcal under the {maintenance} that keep your weight steady: about {pace} a week.':
    '{difference} سعرة أقل من الـ{maintenance} التي تحافظ على ثبات وزنك: نحو {pace} في الأسبوع.',
  '{difference} kcal over the {maintenance} that keep your weight steady: about {pace} a week. Pair it with strength training.':
    '{difference} سعرة أكثر من الـ{maintenance} التي تحافظ على ثبات وزنك: نحو {pace} في الأسبوع. اقرنها بتمارين القوة.',
  'That’s more than 1% of your weight a week. Losing faster tends to cost muscle and is harder to keep up.':
    'هذا أكثر من 1% من وزنك في الأسبوع. الخسارة الأسرع تُفقدك العضلات غالبًا ويصعب الاستمرار عليها.',
  'Time to update':
    'حان وقت التحديث',
  'This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.':
    'هذا الإصدار من التطبيق قديم. حدّثه من Google Play لتتابع: يبقى سجلك وخطتك وإعداداتك كما هي.',
  'Update now':
    'حدّث الآن',
  'The 9 protein building blocks your body can’t make, then the others, which it makes itself. Enough protein from varied foods covers them.':
    'لبنات البروتين التسع التي لا يستطيع جسمك صنعها، ثم الأخرى التي يصنعها بنفسه. يكفيك ما يكفي من البروتين من أطعمة متنوعة.',
  '1 serving': 'حصة واحدة',
  '{n} servings': '{n} حصص',
  'Day {n}': 'اليوم {n}',
  'Share this day': 'شارك هذا اليوم',
  '1 session every {d} days': 'حصة واحدة كل {d} أيام',
  '{n} sessions every {d} days': '{n} حصص كل {d} أيام',
  'Share {session}': 'شارك {session}',
  'Repeats': 'التكرار',
  'Every week': 'كل أسبوع',
  'Every few days': 'كل بضعة أيام',
  'Fewer days': 'أيام أقل',
  'Every {d} days': 'كل {d} أيام',
  'More days': 'أيام أكثر',
  'rest {n} s': 'راحة {n} ث',
  'No exercises yet.': 'لا توجد تمارين بعد.',
  '1 set': 'مجموعة واحدة',
  '{n} sets': '{n} مجموعات',
  '{n} rest days every {d} days give your muscles time to rebuild.': '{n} أيام راحة كل {d} أيام تمنح عضلاتك وقتًا لتُبنى.',
  'Add a session on day {n}': 'أضف حصة في اليوم {n}',
};

/**
 * Arabic nouns change form with the number before them: one and two have their own words,
 * 3–10 take the plural, 11–99 the singular with tanween, and round hundreds the plain singular.
 */
export const NOUNS = {
  exercise: { one: 'تمرين واحد', two: 'تمرينان', few: 'تمارين', many: 'تمرينًا', other: 'تمرين' },
  muscle: { one: 'عضلة واحدة', two: 'عضلتان', few: 'عضلات', many: 'عضلةً', other: 'عضلة' },
  'muscle group': {
    one: 'مجموعة عضلية واحدة',
    two: 'مجموعتان عضليتان',
    few: 'مجموعات عضلية',
    many: 'مجموعةً عضلية',
    other: 'مجموعة عضلية',
  },
  'body area': { one: 'منطقة واحدة', two: 'منطقتان', few: 'مناطق في الجسم', many: 'منطقةً في الجسم', other: 'منطقة في الجسم' },
  nutrient: { one: 'عنصر غذائي واحد', two: 'عنصران غذائيان', few: 'عناصر غذائية', many: 'عنصرًا غذائيًا', other: 'عنصر غذائي' },
  food: { one: 'طعام واحد', two: 'طعامان', few: 'أطعمة', many: 'طعامًا', other: 'طعام' },
  video: { one: 'مقطع واحد', two: 'مقطعان', few: 'مقاطع', many: 'مقطعًا', other: 'مقطع' },
  card: { one: 'بطاقة واحدة', two: 'بطاقتان', few: 'بطاقات', many: 'بطاقةً', other: 'بطاقة' },
};

/** Everyday Arabic words for the muscle groups, so searching in Arabic finds them. */
export const MUSCLE_GROUP_WORDS: Record<string, string> = {
  chest: 'صدر الصدر',
  shoulders: 'كتف أكتاف الكتفين',
  biceps: 'باي بايسبس ذات الرأسين العضدية',
  triceps: 'تراي ترايسبس ثلاثية الرؤوس',
  forearms: 'ساعد سواعد يد قبضة',
  abdominals: 'بطن معدة سكس باك',
  neck: 'رقبة',
  traps: 'ترابيس شبه المنحرفة',
  middle_back: 'منتصف الظهر ظهر',
  lats: 'مجنص ظهر عريضة',
  lower_back: 'أسفل الظهر ظهر',
  glutes: 'مؤخرة أرداف',
  abductors: 'ورك خارجي',
  adductors: 'فخذ داخلي',
  quadriceps: 'فخذ أمامي رباعية',
  hamstrings: 'فخذ خلفي',
  calves: 'سمانة بطة الساق ساق',
};
