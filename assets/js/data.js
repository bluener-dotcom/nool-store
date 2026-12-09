/* نُول — بيانات المتجر (موقع تجريبي) */
window.NOOL = window.NOOL || {};

NOOL.categories = [
  { id: 'bedroom', name: 'غرف النوم', tag: 'ملاءات، ألحفة، أغطية', img: 'assets/img/cat-bedroom.jpg' },
  { id: 'bath',    name: 'الحمام',    tag: 'بشاكير، أرواب، سجاد',  img: 'assets/img/cat-bath.jpg' },
  { id: 'table',   name: 'السفرة والمطبخ', tag: 'مفارش، فوط مطبخ', img: 'assets/img/cat-table.jpg' },
  { id: 'kids',    name: 'الأطفال',   tag: 'أطقم أسرّة، بطاطين',   img: 'assets/img/cat-kids.jpg' }
];

NOOL.colors = {
  ivory:  { name: 'عاجي',        hex: '#F1E9DB' },
  white:  { name: 'أبيض',        hex: '#FBF9F5' },
  beige:  { name: 'بيج',         hex: '#D9C8AC' },
  grey:   { name: 'رمادي فاتح',  hex: '#C6C4BF' },
  navy:   { name: 'أزرق داكن',   hex: '#2E3A4B' },
  oatmeal:{ name: 'أوتميل',      hex: '#CFC0A6' },
  olive:  { name: 'زيتوني',      hex: '#5C6A50' },
  clay:   { name: 'طوبي',        hex: '#A65F42' },
  sand:   { name: 'رملي',        hex: '#D6C4A8' },
  sage:   { name: 'سيج',         hex: '#A9B5A0' },
  flax:   { name: 'كتان طبيعي',  hex: '#D8CDB8' },
  stripe: { name: 'مخطط زيتوني', hex: '#8A9276' }
};

NOOL.products = [
  {
    id: 'bed-400',
    name: 'طقم ملاءات قطن مصري 400 خيط',
    category: 'bedroom',
    badge: 'الأكثر مبيعًا',
    image: 'assets/img/bed-400.jpg',
    summary: 'ملاءات ناعمة تزداد نعومة مع كل غسلة. قطن مصري طويل التيلة، 400 خيط في البوصة، مع كيسي مخدة.',
    description: 'قطن مصري طويل التيلة يُغزل خيطًا رفيعًا متينًا، فيصبح القماش ناعمًا من أول ليلة ثم يزداد نعومة كلما غُسل. الغرزة 400 خيط في البوصة تعطي ملمسًا كثيفًا بلا لمعة، والحاشية مخيطة مرتين لتبقى ثابتة بعد الغسيل. الطقم يشمل ملاءة مطاطية بمقاس المرتبة، وملاءة علوية، وكيسي مخدة.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'single', label: 'مفرد 160×240', price: 2450, stock: 14 },
        { id: 'double', label: 'مزدوج 200×240', price: 3150, stock: 9 },
        { id: 'king',   label: 'كينج 220×240', price: 3950, stock: 4 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'ivory', label: 'عاجي', hex: NOOL.colors.ivory.hex, stock: 20 },
        { id: 'beige', label: 'بيج', hex: NOOL.colors.beige.hex, stock: 12 },
        { id: 'grey',  label: 'رمادي فاتح', hex: NOOL.colors.grey.hex, stock: 6 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['كثافة الخيط', '400 خيط/بوصة'], ['نوع النسج', 'ساتان مطرّق'], ['المحتوى', 'ملاءة مطاطية + ملاءة علوية + كيسا مخدة'], ['الغسيل', '40° مئوية، برنامج قطني']],
    care: 'اغسل على 40 درجة مع ألوان مشابهة، بدون مبيّض. جفّف على حرارة منخفضة وأخرج القطعة قبل أن تجف تمامًا. الكي بمكواة دافئة على الوجه الداخلي.'
  },
  {
    id: 'bed-800',
    name: 'طقم ملاءات ساتان قطن 800 خيط',
    category: 'bedroom',
    badge: 'جديد',
    image: 'assets/img/bed-800.jpg',
    summary: 'لمعة خفيفة وملمس بارد على الجلد. 800 خيط، خيط مُمشَّط، وحاشية مخيطة بخط رمادي رفيع.',
    description: 'للمناسبات والليالي التي تستحق شيئًا أهدأ. خيط مُمشَّط 800 خيط في البوصة يمنح القماش لمعة خفيفة وبريقًا هادئًا، والملمس يبقى باردًا على الجلد في الحر. الحاشية مخيطة بخط رمادي رفيع كتفصيل بسيط يُرى من قريب.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'double', label: 'مزدوج 200×240', price: 5600, stock: 7 },
        { id: 'king',   label: 'كينج 220×240', price: 6450, stock: 3 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'white', label: 'أبيض', hex: NOOL.colors.white.hex, stock: 10 },
        { id: 'navy',  label: 'أزرق داكن', hex: NOOL.colors.navy.hex, stock: 5 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100% مُمشَّط'], ['كثافة الخيط', '800 خيط/بوصة'], ['نوع النسج', 'ساتان'], ['المحتوى', 'ملاءة مطاطية + ملاءة علوية + كيسا مخدة'], ['الغسيل', '30° مئوية، برنامج ناعم']],
    care: 'اغسل على 30 درجة في برنامج ناعم. لا تستخدم مبيّضًا أو منعّمًا للقماش. الكي بمكواة دافئة على الوجه الداخلي.'
  },
  {
    id: 'duvet',
    name: 'لحاف قطن مبطّن خفيف',
    category: 'bedroom',
    image: 'assets/img/duvet.jpg',
    summary: 'طبقة واحدة تناسب معظم ليالي السنة. حشو قطن طبيعي، خياطة قنوات تُثبّت الحشو، ووجه كتان.',
    description: 'لحاف رفيع بدرجة كافية للصيف ومعه ملاءة، ودافئ بما يكفي لشتاء القاهرة. الحشو قطن طبيعي 200 جم/م² موزّع في قنوات مخيطة طوليًا حتى لا يتجمّع في طرف واحد. الوجه الخارجي كتان يسمح للهواء بالمرور، والوجه الداخلي قطن ناعم.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'double', label: 'مزدوج 200×220', price: 4200, stock: 6 },
        { id: 'king',   label: 'كينج 240×220', price: 4900, stock: 2 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'oatmeal', label: 'أوتميل', hex: NOOL.colors.oatmeal.hex, stock: 8 }
      ]}
    ],
    specs: [['الخامة', 'وجه كتان، وجه داخلي قطن، حشو قطن'], ['وزن الحشو', '200 جم/م²'], ['الخياطة', 'قنوات طولية مخيطة'], ['الغسيل', 'غسيل جاف أو برنامج قطني بارد']],
    care: 'يفضّل الغسيل الجاف. إن غُسل في المنزل، استخدم برنامجًا قطنيًا بماء بارد ودورة عصر منخفضة، ثم جفّفه مفروشًا.'
  },
  {
    id: 'pillow-2',
    name: 'طقم كيس مخدة — قطعتان',
    category: 'bedroom',
    image: 'assets/img/pillow-2.jpg',
    summary: 'قطعتان بمقاس 50×70، إغلاق بطيّة مخفي، وحاشية مزدوجة تمنح المخدة شكلًا ممتلئًا.',
    description: 'كيس مخدة بمقاس قياسي 50×70 يناسب معظم الوسائد في السوق المصري. الإغلاق بطيّة مخفي داخل القماش، فلا تظهر أزرار ولا سحّاب. الحاشية مزدوجة بعرض 2 سم لتبقى المخدة ممتلئة الشكل بعد الغسيل.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: 'قياسي 50×70', price: 480, stock: 30 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'ivory', label: 'عاجي', hex: NOOL.colors.ivory.hex, stock: 30 },
        { id: 'grey',  label: 'رمادي فاتح', hex: NOOL.colors.grey.hex, stock: 18 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['كثافة الخيط', '300 خيط/بوصة'], ['المحتوى', 'كيسا مخدة'], ['الإغلاق', 'طيّة مخفية'], ['الغسيل', '40° مئوية']],
    care: 'اغسل مع ألوان مشابهة على 40 درجة. لا حاجة للكي؛ أخرج الكيس من المجفف وهو رطب قليلًا ثم أعد ترتيبه بيدك.'
  },
  {
    id: 'throw',
    name: 'غطاء سرير مطرّز يدويًا',
    category: 'bedroom',
    badge: 'صناعة يدوية',
    image: 'assets/img/throw.jpg',
    summary: 'غطاء قطني بحاشية مطرّزة بخيط زيتوني، وشُرّابة قصيرة. كل قطعة تُطرّز على النول في المحلة.',
    description: 'غطاء خفيف يُوضع على طرف السرير أو على الكنبة. الحاشية مطرّزة يدويًا بخيط زيتوني على نول تقليدي في المحلة الكبرى، لذلك تختلف التفاصيل الدقيقة قليلًا من قطعة إلى أخرى. الشُرّابة قصيرة ومُجدولة، والحاشية مخيطة لتتحمل الغسيل المتكرر.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: '180×220', price: 1890, stock: 11 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'oatmeal', label: 'أوتميل', hex: NOOL.colors.oatmeal.hex, stock: 11 },
        { id: 'olive',   label: 'زيتوني', hex: NOOL.colors.olive.hex, stock: 5 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['التطريز', 'يدوي على النول'], ['المقاس', '180×220 سم'], ['الغسيل', '30° مئوية، برنامج ناعم']],
    care: 'اغسل على 30 درجة في كيس غسيل للحفاظ على الشُرّابة. لا تعصر بقوة ولا تنشر في شمس مباشرة.'
  },
  {
    id: 'towel-600',
    name: 'بشكير قطن مصري 600 جم',
    category: 'bath',
    image: 'assets/img/towel-600.jpg',
    summary: 'قطن مصري 600 جم/م² يمتص الماء سريعًا ويجفّ بسرعة. حاشية دوبي مخيطة.',
    description: 'الوزن 600 جم/م² يعني بشكيرًا كثيفًا يمتص الماء من أول استخدام، ومع ذلك يجفّ في الهواء خلال ساعات. الحلقات القطنية طويلة ومشدودة، والحاشية دوبي مخيطة لا تنسلّ مع الغسيل المتكرر.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'm', label: '70×140', price: 390, stock: 25 },
        { id: 'l', label: '90×160', price: 520, stock: 12 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'white',  label: 'أبيض', hex: NOOL.colors.white.hex, stock: 25 },
        { id: 'beige',  label: 'بيج', hex: NOOL.colors.beige.hex, stock: 14 },
        { id: 'olive',  label: 'زيتوني', hex: NOOL.colors.olive.hex, stock: 8 },
        { id: 'clay',   label: 'طوبي', hex: NOOL.colors.clay.hex, stock: 0 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['الوزن', '600 جم/م²'], ['الحاشية', 'دوبي مخيطة'], ['الغسيل', '60° مئوية']],
    care: 'اغسل على 60 درجة قبل أول استخدام. لا تستخدم منعّم قماش؛ يقلل الامتصاص. جفّف على حرارة متوسطة.'
  },
  {
    id: 'towel-set4',
    name: 'طقم بشاكير 4 قطع',
    category: 'bath',
    badge: 'وفّر 15%',
    image: 'assets/img/towel-set4.jpg',
    summary: 'أربع قطع بأربعة ألوان من نفس اللوحة اللونية: زيتوني، رملي، عاجي، وطوبي.',
    description: 'طقم من أربع قطع 70×140 بأربعة ألوان تُكمل بعضها في الحمام. الألوان مصبوغة بنفس الدفعة، لذلك تبقى متقاربة بعد الغسيل. الطقم يوفّر نحو 15% عن شراء القطع منفردة.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'm', label: '70×140 × 4', price: 1290, stock: 10 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'mix', label: 'أربعة ألوان', hex: NOOL.colors.olive.hex, stock: 10 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['الوزن', '550 جم/م²'], ['المحتوى', '4 بشاكير 70×140'], ['الغسيل', '60° مئوية']],
    care: 'اغسل الألوان الداكنة منفصلة أول مرة. ماء 60 درجة، بدون منعّم قماش.'
  },
  {
    id: 'robe',
    name: 'روب حمام وافل',
    category: 'bath',
    image: 'assets/img/robe.jpg',
    summary: 'نسيج وافل خفيف يجفّ سريعًا، حزام مخيطة، وجيبان داخليان.',
    description: 'النسيج الوافل خفيف على الجسم ويجفّ أسرع من التيري الكثيف، لذلك يناسب الحمام المصري في الصيف. الحزام مخيطة في الظهر حتى لا يضيع، والجيشان داخليان. الطول يصل إلى منتصف الساق.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'sm', label: 'S / M', price: 1450, stock: 9 },
        { id: 'lxl', label: 'L / XL', price: 1550, stock: 6 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'sand', label: 'رملي', hex: NOOL.colors.sand.hex, stock: 15 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['النسيج', 'وافل'], ['التفاصيل', 'حزام مخيطة، جيبان داخليان'], ['الغسيل', '40° مئوية']],
    care: 'اغسل على 40 درجة. لا تستخدم مبيّضًا. الكي بمكواة دافئة يُعيد انتظام النسيج.'
  },
  {
    id: 'bathmat',
    name: 'سجادة حمام قطنية',
    category: 'bath',
    image: 'assets/img/bathmat.jpg',
    summary: 'نسيج مضلّع يمتص الماء، وقاعدة مانعة للانزلاق.',
    description: 'سجادة صغيرة عند حوض الحمام، بنسيج مضلّع يمتص قطرات الماء بسرعة. القاعدة مطاطية مانعة للانزلاق، والحواف مخيطة لتتحمل الغسيل.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: '50×80', price: 520, stock: 0 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'clay', label: 'طوبي', hex: NOOL.colors.clay.hex, stock: 0 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['القاعدة', 'مطاط مانع للانزلاق'], ['المقاس', '50×80 سم'], ['الغسيل', '40° مئوية']],
    care: 'اغسل على 40 درجة. جفّف مفروشة. لا تكوِ الوجه المطاطي.'
  },
  {
    id: 'table-cloth',
    name: 'مفرش سفرة كتان',
    category: 'table',
    image: 'assets/img/table-cloth.jpg',
    summary: 'كتان طبيعي يزداد نعومة مع الوقت، وحاشية مخيطة بعرض 3 سم.',
    description: 'كتان طبيعي بوزن متوسط يقع بشكل جميل على الطاولة دون أن يكون ثقيلًا. يزداد نعومة مع كل غسلة، والتجاعيد الخفيفة جزء من شكله. الحاشية مخيطة بعرض 3 سم، والأطراف مربوطة يدويًا.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 's4', label: '4 مقاعد 140×180', price: 1650, stock: 8 },
        { id: 's6', label: '6 مقاعد 160×250', price: 2150, stock: 5 },
        { id: 's8', label: '8 مقاعد 180×300', price: 2650, stock: 3 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'flax', label: 'كتان طبيعي', hex: NOOL.colors.flax.hex, stock: 16 }
      ]}
    ],
    specs: [['الخامة', 'كتان 100%'], ['الوزن', '190 جم/م²'], ['الحاشية', '3 سم مخيطة'], ['الغسيل', '40° مئوية']],
    care: 'اغسل على 40 درجة واتركه يجفّ مفروشًا. الكي وهو رطب قليلًا يعطي سطحًا أنعم.'
  },
  {
    id: 'kitchen-towels',
    name: 'طقم فوط مطبخ — 3 قطع',
    category: 'table',
    image: 'assets/img/kitchen-towels.jpg',
    summary: 'ثلاث قطع كتان مخطط، حلقات تعليق مخيطة، وتجفّ سريعًا.',
    description: 'فوط مطبخ من الكتان، تمتص الماء وتجفّ سريعًا فلا تبقى رطبة على الحامل. حلقات التعليق مخيطة في الزاوية، والحواف مطوية مرتين.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: '45×65 × 3', price: 340, stock: 22 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'stripe', label: 'مخطط زيتوني', hex: NOOL.colors.stripe.hex, stock: 22 }
      ]}
    ],
    specs: [['الخامة', 'كتان 100%'], ['المحتوى', '3 فوط 45×65'], ['التفاصيل', 'حلقة تعليق مخيطة'], ['الغسيل', '60° مئوية']],
    care: 'اغسل على 60 درجة، ويمكن استخدام مبيّض أكسجين للأصباغ الفاتحة فقط.'
  },
  {
    id: 'kids-set',
    name: 'طقم سرير أطفال قطن',
    category: 'kids',
    image: 'assets/img/kids-set.jpg',
    summary: 'ملاءة مطاطية وغطاء لحاف وكيس مخدة، بمقاس سرير الأطفال القياسي 120×180.',
    description: 'طقم كامل لسرير الأطفال القياسي: ملاءة مطاطية بمقاس المرتبة، وغطاء لحاف خفيف، وكيس مخدة. القطن مصبوغ بأصباغ خالية من المواد الضارة، والنسيج ناعم على جلد الأطفال.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: '120×180', price: 1950, stock: 7 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'sage',  label: 'سيج', hex: NOOL.colors.sage.hex, stock: 7 },
        { id: 'ivory', label: 'عاجي', hex: NOOL.colors.ivory.hex, stock: 4 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['المحتوى', 'ملاءة مطاطية + غطاء لحاف + كيس مخدة'], ['المقاس', 'سرير أطفال 120×180'], ['الغسيل', '60° مئوية']],
    care: 'اغسل على 60 درجة لضمان نظافة كاملة. جفّف على حرارة متوسطة.'
  },
  {
    id: 'kids-blanket',
    name: 'بطانية أطفال مبطنة',
    category: 'kids',
    image: 'assets/img/kids-blanket.jpg',
    summary: 'حشو قطن خفيف وحاشية مسننة، بمقاس 100×120.',
    description: 'بطانية خفيفة تُستخدم في العربية أو على السرير. الحشو قطن طبيعي والحاشية مسننة مخيطة يدويًا. القماش الخارجي قطني ناعم بعد الغسلة الأولى.',
    options: [
      { id: 'size', label: 'المقاس', type: 'size', values: [
        { id: 'std', label: '100×120', price: 890, stock: 15 }
      ]},
      { id: 'color', label: 'اللون', type: 'color', values: [
        { id: 'sand', label: 'رملي', hex: NOOL.colors.sand.hex, stock: 15 }
      ]}
    ],
    specs: [['الخامة', 'قطن مصري 100%'], ['الحشو', 'قطن طبيعي'], ['المقاس', '100×120 سم'], ['الغسيل', '40° مئوية']],
    care: 'اغسل على 40 درجة في كيس غسيل. جفّف على حرارة منخفضة.'
  }
];

/* محافظات مصر — للتوصيل */
NOOL.governorates = [
  { name: 'القاهرة', fee: 60, days: '1–2' },
  { name: 'الجيزة', fee: 60, days: '1–2' },
  { name: 'الإسكندرية', fee: 90, days: '2–3' },
  { name: 'القليوبية', fee: 90, days: '2–3' },
  { name: 'الدقهلية', fee: 90, days: '2–3' },
  { name: 'الشرقية', fee: 90, days: '2–3' },
  { name: 'الغربية', fee: 90, days: '2–3' },
  { name: 'المنوفية', fee: 90, days: '2–3' },
  { name: 'البحيرة', fee: 90, days: '2–3' },
  { name: 'كفر الشيخ', fee: 90, days: '3–4' },
  { name: 'دمياط', fee: 90, days: '3–4' },
  { name: 'بورسعيد', fee: 90, days: '3–4' },
  { name: 'الإسماعيلية', fee: 90, days: '3–4' },
  { name: 'السويس', fee: 90, days: '3–4' },
  { name: 'الفيوم', fee: 90, days: '3–4' },
  { name: 'بني سويف', fee: 90, days: '3–4' },
  { name: 'المنيا', fee: 90, days: '3–4' },
  { name: 'أسيوط', fee: 90, days: '3–4' },
  { name: 'سوهاج', fee: 90, days: '3–5' },
  { name: 'قنا', fee: 90, days: '3–5' },
  { name: 'الأقصر', fee: 90, days: '3–5' },
  { name: 'أسوان', fee: 90, days: '3–5' },
  { name: 'البحر الأحمر', fee: 90, days: '3–5' },
  { name: 'مطروح', fee: 90, days: '3–5' },
  { name: 'شمال سيناء', fee: 90, days: '4–6' },
  { name: 'جنوب سيناء', fee: 90, days: '4–6' },
  { name: 'الوادي الجديد', fee: 90, days: '4–6' }
];

NOOL.FREE_SHIPPING_AT = 2000;
NOOL.PROMO = { code: 'NOOL10', percent: 10 };


/* مجموعات المقاسات المعروضة كفلاتر */
NOOL.sizeFacets = [
  { id: 'single', label: 'ملاءات مفرد', test: function (p, v) { return v.indexOf('مفرد') > -1; } },
  { id: 'double', label: 'ملاءات مزدوج', test: function (p, v) { return v.indexOf('مزدوج') > -1; } },
  { id: 'king',   label: 'ملاءات كينج',  test: function (p, v) { return v.indexOf('كينج') > -1; } },
  { id: 'towel',  label: 'بشكير',        test: function (p, v) { return p.category === 'bath' && /^\d+×\d+$/.test(v); } },
  { id: 'table',  label: 'مفارش سفرة',   test: function (p, v) { return v.indexOf('مقاعد') > -1; } },
  { id: 'kids',   label: 'مقاسات أطفال', test: function (p, v) { return p.category === 'kids'; } }
];
