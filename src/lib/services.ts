import type { Localized } from "@/lib/site";

export const groups = ["storage", "rooms", "interiors"] as const;
export type ServiceGroup = (typeof groups)[number];

export const groupNames: Record<ServiceGroup, Localized<string>> = {
  storage: { ar: "الخزائن والتخزين", en: "Cabinets & storage" },
  rooms: { ar: "الأثاث وغرف النوم", en: "Rooms & furniture" },
  interiors: { ar: "الديكور والتركيب", en: "Interiors & installation" },
};

type ServiceCopy = {
  name: string;
  heading: string;
  summary: string;
  detail: string;
  scope: readonly string[];
  faq: readonly (readonly [question: string, answer: string])[];
  imageAlt: string;
};

export type Service = {
  slug: string;
  group: ServiceGroup;
  image: string;
  copy: Localized<ServiceCopy>;
};

export const services: readonly Service[] = [
  {
    slug: "wardrobes", group: "storage", image: "/work/yasser-wardrobe.webp",
    copy: {
      ar: {
        name: "تفصيل دواليب الملابس",
        heading: "تفصيل دواليب ملابس حسب المقاس في الرياض",
        summary: "دواليب مدمجة أو مستقلة، بتقسيم للتعليق والرفوف والأدراج يناسب استخدامك اليومي.",
        detail: "نبدأ بمقاس الجدار وعمق الغرفة وطريقة فتح الأبواب. بعدها نوزّع التخزين على الملابس الطويلة والقصيرة والأغراض المطوية، ونحدّد معك لون التشطيب ونوع الأبواب قبل التصنيع والتركيب.",
        scope: ["دواليب ملابس من الأرض للسقف أو بأبعاد مستقلة", "أبواب سحّابة أو مفصلية بحسب مساحة الحركة", "تقسيم داخلي للملابس والأحذية مع إضاءة اختيارية حسب التصميم"],
        faq: [
          ["متى تكون الأبواب السحّابة مناسبة؟", "عندما تكون المسافة أمام الدولاب محدودة، تساعد الأبواب السحّابة على الوصول للأقسام من دون الحاجة إلى مساحة فتح أمامها."],
          ["كيف أحصل على تقدير مبدئي؟", "شارك عرض الجدار وارتفاعه وصورة للمساحة وعدد الأقسام المطلوبة، ثم نتفق على رفع المقاسات النهائية قبل التنفيذ."],
        ],
        imageAlt: "دولاب ملابس خشبي بإطار داكن ورفوف مضاءة في أحد أعمال ياسر للنجارة",
      },
      en: {
        name: "Custom wardrobes",
        heading: "Custom wardrobes made to measure in Riyadh",
        summary: "Fitted and freestanding wardrobes with hanging space, shelves and drawers arranged around your routine.",
        detail: "We start with the wall dimensions, room depth and clearance in front of the wardrobe. We then agree on the layout for long and short garments, folded items, door movement and the finish before building and fitting the unit.",
        scope: ["Floor-to-ceiling fitted or freestanding wardrobes", "Sliding or hinged doors selected for the available clearance", "Hanging, shoe and drawer sections, with integrated lighting where specified"],
        faq: [
          ["When are sliding doors suitable?", "They are useful when floor space in front of the wardrobe is limited because the panels move sideways instead of opening into the room."],
          ["What should I send for an initial estimate?", "Send a photo of the wall, its approximate width and height, and the sections you need. Final measurements are confirmed before production."],
        ],
        imageAlt: "Completed timber wardrobe with a dark frame and illuminated shelves by Yasser Carpentry",
      },
    },
  },
  {
    slug: "custom-cabinets", group: "storage", image: "/work/cabinets.webp",
    copy: {
      ar: {
        name: "تفصيل خزائن خشبية",
        heading: "تفصيل خزائن خشبية حسب المقاس في الرياض",
        summary: "خزائن للمداخل والغرف والممرات، بأبواب وأرفف تناسب المساحة والأغراض المخزّنة.",
        detail: "نصمّم الخزانة انطلاقًا من استخدامها. في المدخل يهم عمق الخزانة ومسار الحركة، وفي الغرف يهم توزيع الرفوف وسهولة الوصول. نراجع المقاس مع موقع المقابس والزوايا ونختار تشطيبًا ينسجم مع المكان.",
        scope: ["خزائن مدمجة داخل التجاويف والزوايا", "خزائن للمداخل والأحذية والأغراض المنزلية", "أبواب وتوزيع داخلي مخصص مع التركيب في الموقع"],
        faq: [
          ["هل يمكن تنفيذ خزانة في ممر ضيق؟", "نراجع عرض الممر وعمق التخزين ومساحة فتح الأبواب، ثم نختار تصميمًا يترك عرضًا مناسبًا للحركة."],
          ["هل أحتاج مخططًا جاهزًا؟", "صورة للمكان والمقاسات التقريبية والأغراض التي تريد تخزينها تكفي لبدء مناقشة التصميم."],
        ],
        imageAlt: "تصميم خزانة خشبية ضمن معرض ياسر للنجارة",
      },
      en: {
        name: "Custom wooden cabinets",
        heading: "Made-to-measure wooden cabinets in Riyadh",
        summary: "Storage cabinets for entrances, rooms and hallways, built for the available space and what you need to store.",
        detail: "Cabinet depth and door clearance matter in a hallway, while shelf spacing and everyday access matter in a room. We review the dimensions, outlets and corners before agreeing on the internal layout and finish.",
        scope: ["Built-in cabinets for alcoves and corners", "Entryway storage for shoes and everyday items", "Custom doors and internal storage with on-site fitting"],
        faq: [
          ["Can a cabinet fit into a narrow hall?", "We review walkway clearance, useful storage depth and how the doors will open before choosing a design."],
          ["Do I need technical drawings?", "A picture, approximate dimensions and a description of what you want to store are enough for the initial discussion."],
        ],
        imageAlt: "Custom wooden cabinet shown in the Yasser Carpentry gallery",
      },
    },
  },
  {
    slug: "dressing-rooms", group: "storage", image: "/work/dressing-rooms.webp",
    copy: {
      ar: {
        name: "تفصيل غرف الملابس",
        heading: "تفصيل غرف ملابس ودريسنج روم في الرياض",
        summary: "غرفة ملابس تتوزع فيها مساحات التعليق والأدراج ورفوف الأحذية حسب روتينك.",
        detail: "نقسّم الغرفة وفق أبعاد الجدران وموضع المدخل، ثم نحدّد أين تحتاج تخزينًا مكشوفًا وأين تحتاج أبوابًا. نراجع الإضاءة ومساحة الحركة بين الخزائن قبل الاتفاق على التصميم النهائي.",
        scope: ["توزيع على جدار واحد أو على أكثر من جدار حسب المساحة", "أقسام للتعليق والأحذية والإكسسوارات والأغراض المطوية", "اختيار الأدراج والأبواب والإضاءة حسب الاستخدام"],
        faq: [
          ["هل تصلح غرفة صغيرة لتكون دريسنج روم؟", "يمكن استخدام جدار واحد أو زاوية مفتوحة حسب عرض الغرفة والممر. نحدد ذلك بعد مراجعة المقاس."],
          ["هل يمكن الجمع بين التخزين المفتوح والمغلق؟", "نعم، ويمكن توزيع الأقسام المفتوحة للأغراض اليومية وإغلاق الأقسام التي تحتاج تخزينًا أبعد عن النظر."],
        ],
        imageAlt: "تصميم غرفة ملابس وخزائن تخزين ضمن معرض ياسر للنجارة",
      },
      en: {
        name: "Dressing rooms",
        heading: "Bespoke dressing rooms and walk-in closets in Riyadh",
        summary: "A dressing room with hanging areas, drawers and shoe shelves arranged around how you get ready.",
        detail: "We plan the room around wall lengths and entry clearance, then agree on which sections stay open and which get doors. Passage width and available lighting are considered before the layout is confirmed.",
        scope: ["Single-wall or multi-wall layouts based on the room", "Dedicated storage for hanging garments, shoes and accessories", "Drawer, door and lighting options tailored to the design"],
        faq: [
          ["Can I use a small room as a dressing room?", "A single wall or an open corner may suit a smaller room. We start by checking usable storage depth and the width of the walkway."],
          ["Can I mix open and closed storage?", "Yes. Open shelves keep daily items ready to use, while enclosed storage can hold seasonal or occasional items."],
        ],
        imageAlt: "Dressing-room storage and fitted cabinets from the Yasser Carpentry gallery",
      },
    },
  },
  {
    slug: "abaya-storage", group: "storage", image: "/work/abaya-storage.webp",
    copy: {
      ar: {
        name: "تفصيل دواليب وغرف عبايات",
        heading: "تفصيل دواليب وغرف عبايات في الرياض",
        summary: "تخزين مخصص للعبايات والملابس الطويلة، بمساحة تعليق مناسبة وأقسام للطرح والإكسسوارات.",
        detail: "تبدأ الفكرة بطول الملابس ومساحة التعليق المطلوبة، ثم نحدّد عدد الأقسام ومكان الأرفف والأدراج. يمكن تنفيذ دولاب مستقل أو تخصيص جزء من غرفة الملابس للعبايات.",
        scope: ["أقسام تعليق بطول يناسب العبايات والفساتين", "رفوف وأدراج للطرح والحقائب والإكسسوارات", "أبواب وتشطيبات منسجمة مع غرفة الملابس أو النوم"],
        faq: [
          ["هل يمكن إضافة قسم للعبايات في دولاب غرفة النوم؟", "نعم، نحدّد ارتفاع التعليق والأقسام المجاورة ضمن التصميم بما يناسب طول القطع وعددها."],
          ["ماذا أجهز قبل المعاينة؟", "حدّد عدد قطع التعليق تقريبًا، وطول القطع الأطول، وأي أرفف أو أدراج ترغب فيها."],
        ],
        imageAlt: "خزائن مخصصة لتعليق العبايات والملابس الطويلة ضمن المعرض",
      },
      en: {
        name: "Abaya wardrobes",
        heading: "Custom abaya wardrobes and storage rooms in Riyadh",
        summary: "Long hanging sections for abayas and dresses, with dedicated storage for scarves and accessories.",
        detail: "The layout starts with garment length and the amount of hanging space needed. We can make a standalone wardrobe or dedicate sections of a larger dressing room to abayas.",
        scope: ["Full-length hanging sections", "Shelves and drawers for scarves, bags and accessories", "Door and finish options coordinated with the room"],
        faq: [
          ["Can abaya storage fit within a bedroom wardrobe?", "Yes. The appropriate rail height and neighbouring shelves can be planned within the same unit."],
          ["What measurements help the design?", "An approximate garment count, the length of your longest garments, and the space you want for accessories are helpful."],
        ],
        imageAlt: "Wardrobe storage for abayas and long garments in the service gallery",
      },
    },
  },
  {
    slug: "under-stair-storage", group: "storage", image: "/work/yasser-wardrobe.webp",
    copy: {
      ar: {
        name: "تفصيل خزائن تحت الدرج",
        heading: "تفصيل خزائن تحت الدرج حسب المقاس في الرياض",
        summary: "خزائن تتبع ميل الدرج وتستفيد من المساحة غير المستخدمة للتخزين اليومي.",
        detail: "نراجع الارتفاع المتدرج والعمق عند كل جزء من الدرج. يُخصّص الجزء الأعلى للأغراض الكبيرة، ويمكن استغلال الجزء المنخفض للرفوف أو الأدراج حسب طريقة الاستخدام وسهولة الوصول.",
        scope: ["تصميم يتبع ميل الدرج وأبعاد الفراغ", "أدراج أو أبواب تخزين وفق العمق المتاح", "تشطيب يناسب الصالة أو المدخل مع التركيب في الموقع"],
        faq: [
          ["هل يلزم توفير مقاس دقيق من البداية؟", "تكفي صورة أمامية مع عرض الفراغ وارتفاعه التقريبيين للبدء. نؤكد الأبعاد والميل عند رفع المقاسات."],
          ["ما الأشياء التي يناسبها هذا النوع من التخزين؟", "يتحدد بحسب العمق والارتفاع. يمكن تخصيصه للأحذية وأغراض المنزل أو للأغراض الكبيرة في الجزء الأعلى."],
        ],
        imageAlt: "تفاصيل رفوف وتخزين خشبي من معرض ياسر للنجارة",
      },
      en: {
        name: "Under-stair storage",
        heading: "Made-to-measure under-stair cabinets in Riyadh",
        summary: "Storage that follows the slope of the stairs and uses the space beneath for everyday items.",
        detail: "We check the slope and depth at several points. Taller sections can hold bulky objects, while lower sections can be arranged as shelves or drawers according to access and use.",
        scope: ["Cabinet shapes that follow the stair angle", "Doors, shelves or drawers suited to the available depth", "Finishes coordinated with the entrance or living area"],
        faq: [
          ["Do I need exact measurements to start?", "A front photo and approximate height and width are enough for the initial conversation. The slope is confirmed on site."],
          ["What can go inside under-stair cabinets?", "The layout is planned around what fits comfortably, such as shoes, household supplies or larger items in the taller section."],
        ],
        imageAlt: "Detail of timber and illuminated shelving from the Yasser Carpentry gallery",
      },
    },
  },
  {
    slug: "bedroom-furniture", group: "rooms", image: "/work/bedrooms.webp",
    copy: {
      ar: {
        name: "تفصيل غرف نوم",
        heading: "تفصيل غرف نوم حسب المقاس في الرياض",
        summary: "تصميم أثاث غرفة النوم وتنسيق السرير والدواليب والتسريحة حسب المقاسات والحركة داخل الغرفة.",
        detail: "يمكن تفصيل غرفة كاملة أو تنفيذ قطع محددة لتكملة أثاثك الحالي. نرتّب مواقع السرير والتسريحة والدواليب، ونراجع مساحة المشي وفتح الأبواب والارتفاعات قبل تثبيت المقاسات.",
        scope: ["أسِرّة وتسريحات ووحدات تخزين بأبعاد متناسقة", "تنسيق الخامات والألوان بين قطع الغرفة", "تنفيذ غرفة كاملة أو قطع مستقلة بحسب احتياجك"],
        faq: [
          ["هل يمكن تفصيل السرير والدواليب بأحجام غير قياسية؟", "نراجع مقاس الغرفة والمرتبة ومواقع الأبواب، ثم نحدد المقاسات المناسبة للقطع المطلوبة."],
          ["هل يمكن تنفيذ قطعة تناسب غرفة موجودة؟", "شارك صور الأثاث الموجود والمقاس المطلوب لمناقشة تنسيق اللون والخامة والتشطيب."],
        ],
        imageAlt: "غرفة نوم بتشطيبات خشبية ضمن معرض ياسر للنجارة",
      },
      en: {
        name: "Bedroom furniture",
        heading: "Custom bedroom furniture in Riyadh",
        summary: "Beds, wardrobes and vanities coordinated with the proportions and circulation of your room.",
        detail: "Choose a complete bedroom or selected pieces to complement what you already have. We plan the relative positions, check room to walk and open doors, and agree on the dimensions and finishes before work begins.",
        scope: ["Beds, vanity units and storage coordinated as a set", "Materials and finishes selected together", "Complete bedrooms or individual pieces"],
        faq: [
          ["Can you make non-standard sizes?", "We check the room, mattress and door positions to establish practical dimensions for each requested piece."],
          ["Can I match an existing bedroom?", "Send a photo of the existing furniture and the dimensions you need so we can discuss finish and colour options."],
        ],
        imageAlt: "Bedroom with wooden furniture and matching finishes from the gallery",
      },
    },
  },
  {
    slug: "kids-bedroom-furniture", group: "rooms", image: "/work/kids-bedrooms.webp",
    copy: {
      ar: {
        name: "تفصيل غرف أطفال",
        heading: "تفصيل غرف أطفال وأثاث حسب المقاس في الرياض",
        summary: "أسِرّة ودواليب ووحدات تخزين تُوزّع لتترك مساحة للحركة واللعب داخل الغرفة.",
        detail: "نرتّب الغرفة وفق مقاساتها والأعمار وطريقة الاستخدام. نراجع ارتفاع التخزين وسهولة الوصول للألعاب والملابس، ونحدّد معك أبعاد السرير والرفوف والقطع المطلوبة.",
        scope: ["أسِرّة ودواليب للأطفال حسب مساحة الغرفة", "تخزين للملابس والألعاب والكتب", "مناقشة الحواف والارتفاعات وتثبيت الوحدات حسب التصميم"],
        faq: [
          ["كيف نختار تقسيمًا لغرفة صغيرة؟", "نعطي الأولوية للأثاث الذي يستخدم أكثر، ثم نراجع المساحة المحددة للتخزين ومسارات الحركة."],
          ["هل يمكن اختيار ألوان تناسب بقية الغرفة؟", "نعم، نناقش الألوان والتشطيبات بحسب الأرضية والجدار والقطع الموجودة."],
        ],
        imageAlt: "أثاث وتخزين لغرفة أطفال ضمن معرض ياسر للنجارة",
      },
      en: {
        name: "Children’s bedrooms",
        heading: "Made-to-measure children’s bedroom furniture in Riyadh",
        summary: "Beds, wardrobes and storage planned to leave useful floor space for everyday life and play.",
        detail: "We discuss the room dimensions, ages and how the room is used. Storage heights, access to everyday items, and space around the bed are all considered in the layout.",
        scope: ["Beds and wardrobes sized to the room", "Storage for clothes, books and toys", "Review of edges, storage heights and how units are secured"],
        faq: [
          ["How do you plan a small children’s room?", "We first reserve space for the most-used furniture, then arrange storage around clear routes through the room."],
          ["Can finishes match the rest of the room?", "Yes. We can discuss colour and finish options against the floor, walls and existing furniture."],
        ],
        imageAlt: "Children’s bedroom furniture and storage from the service gallery",
      },
    },
  },
  {
    slug: "dressing-tables", group: "rooms", image: "/work/vanity-units.webp",
    copy: {
      ar: {
        name: "تفصيل تسريحات",
        heading: "تفصيل تسريحات غرف النوم حسب المقاس في الرياض",
        summary: "تسريحة تتناسب مع مساحة الجدار، بسطح عملي وأدراج وترتيب للمرآة والإضاءة حسب الحاجة.",
        detail: "نحدّد ارتفاع السطح وموقع المرآة والجلوس قبل اختيار شكل التسريحة. يمكن تنسيق الخشب والمقابض مع دولاب الغرفة، وتقسيم الأدراج حسب الأدوات التي تستخدمها يوميًا.",
        scope: ["تسريحات مستقلة أو وحدات تناسب زاوية محددة", "أدراج وترتيب داخلي مخصص", "موضع المرآة والإضاءة وفق تصميم الغرفة"],
        faq: [
          ["هل يمكن أن تتناسق التسريحة مع دولابي الحالي؟", "نراجع صور التشطيب ولون الخشب والمقابض لنناقش الخيارات المتناسقة."],
          ["هل يمكن تنفيذ تسريحة في زاوية ضيقة؟", "نراجع عرض وعمق الزاوية ومكان المرآة ومساحة الجلوس، ثم نقترح المقاس المناسب."],
        ],
        imageAlt: "تسريحة غرفة نوم وأدراج تخزين ضمن معرض الأعمال",
      },
      en: {
        name: "Dressing tables",
        heading: "Custom dressing tables and vanities in Riyadh",
        summary: "Vanities fitted to the wall space, with practical surfaces, drawers and a considered mirror position.",
        detail: "We work out mirror height, seating clearance and the worktop before choosing the cabinet shape. Drawer layouts and hardware can be coordinated with the rest of the bedroom.",
        scope: ["Freestanding vanities or fitted corner units", "Drawers arranged for everyday items", "Mirror and lighting placement coordinated with the room"],
        faq: [
          ["Can the vanity coordinate with my current wardrobe?", "Photos of the timber tone, handles and finish help us suggest options that work together."],
          ["Can you fit it into a tight corner?", "We review width, depth, mirror placement and seating clearance before suggesting dimensions."],
        ],
        imageAlt: "Bedroom dressing table with drawers in the service gallery",
      },
    },
  },
  {
    slug: "coffee-corners", group: "interiors", image: "/work/coffee-stations.webp",
    copy: {
      ar: {
        name: "تفصيل ركن قهوة",
        heading: "تفصيل ركن قهوة خشبي حسب المقاس في الرياض",
        summary: "وحدة قهوة تناسب مقاس الماكينة، مع سطح عمل وتخزين للأكواب والأدوات.",
        detail: "نبدأ بأبعاد الماكينة والمطحنة ومواقع الأفياش، ثم نرتّب السطح والأرفف بما يسمح بالاستخدام السهل. يمكن أن يكون الركن قطعة مستقلة أو وحدة مندمجة مع ديكور الغرفة.",
        scope: ["سطح يتناسب مع الأجهزة ومساحة الاستخدام", "أرفف للأكواب وخزائن أو أدراج للأدوات", "اختيار التشطيب وتنظيم أماكن مرور الأسلاك حسب التصميم"],
        faq: [
          ["ماذا أرسل للحصول على تصور للركن؟", "صورة للجدار مع عرضه التقريبي وأبعاد الأجهزة ومواقع المقابس تساعدنا في اختيار شكل الوحدة."],
          ["هل يمكن تنسيقه مع خشب الصالة؟", "نعم، نراجع اللون والتشطيب المتاحين ونناقش كيفية ربط التصميم مع الأثاث القائم."],
        ],
        imageAlt: "ركن قهوة خشبي بسطح وأرفف كما هو معروض في معرض النشاط",
      },
      en: {
        name: "Coffee corners",
        heading: "Custom wooden coffee stations in Riyadh",
        summary: "A coffee station sized for the machine, with usable counter space and storage for cups and equipment.",
        detail: "We plan the counter around the machine and grinder dimensions, convenient outlet locations and the storage you need. The unit can stand alone or be integrated into the existing room.",
        scope: ["Worktop sized around your coffee equipment", "Cup storage, shelving or drawers for accessories", "Coordinated finishes and cable-routing considerations"],
        faq: [
          ["What should I share for an initial layout?", "A picture of the wall, approximate width, equipment dimensions and the location of outlets are a useful starting point."],
          ["Can I match the wood in my living room?", "We can discuss timber tones and finishes that sit well with the pieces you already have."],
        ],
        imageAlt: "Wooden coffee station with counter and shelves from the service gallery",
      },
    },
  },
  {
    slug: "tv-wall-units", group: "interiors", image: "/work/tv-units.webp",
    copy: {
      ar: {
        name: "تفصيل ديكورات الشاشات",
        heading: "تفصيل ديكورات الشاشات ووحدات التلفزيون في الرياض",
        summary: "وحدات تلفزيون وديكورات خشبية بحسب عرض الجدار، مع رفوف وتخزين وتنظيم للأسلاك.",
        detail: "يتحدد ارتفاع الشاشة ومكان الوحدة وفق الجدار والأثاث الموجود. نراجع مواقع الكهرباء وأبعاد الأجهزة والتهوية، ثم نتفق على شكل الخلفية والتخزين وطريقة مرور الأسلاك.",
        scope: ["وحدات تلفزيون أرضية أو معلقة حسب الجدار", "خلفيات خشبية ورفوف ووحدات تخزين جانبية", "تنظيم فتحات الأجهزة والأسلاك وفق الخطة المتفق عليها"],
        faq: [
          ["هل يتطلب التصميم تغيير التمديدات الكهربائية؟", "نراجع مواقع المقابس الحالية أولًا ونوضح ما يلزم تنسيقه قبل التركيب إذا تطلّب التصميم تعديلًا."],
          ["هل يمكن تفصيل الوحدة لشاشة موجودة؟", "نعم، شارك مقاس الشاشة وعرض الجدار وأبعاد الأجهزة حتى يُحتسب الفراغ اللازم لها."],
        ],
        imageAlt: "وحدة تلفزيون وديكور شاشة خشبي ضمن أعمال الموقع",
      },
      en: {
        name: "TV wall units",
        heading: "Custom TV wall units and wooden surrounds in Riyadh",
        summary: "Media units fitted to your wall, with storage, shelving and a planned route for cables.",
        detail: "Screen position and cabinet size are planned around the wall and seating. We check outlets, media equipment dimensions and ventilation space before the layout and finish are confirmed.",
        scope: ["Floating or floor-standing TV units where suitable", "Wooden back panels, shelving and side storage", "Openings and cable routes planned around the equipment"],
        faq: [
          ["Does the work require changing electrical outlets?", "We review the existing outlets first and note any work that needs to be coordinated before installation."],
          ["Can the unit fit a television I already own?", "Yes. Send the TV dimensions, wall width and the measurements of any equipment that will sit inside the unit."],
        ],
        imageAlt: "Fitted television unit and timber wall surround in the gallery",
      },
    },
  },
  {
    slug: "wooden-wall-decor", group: "interiors", image: "/work/tv-units.webp",
    copy: {
      ar: {
        name: "ديكورات خشبية للجدران",
        heading: "تنفيذ ديكورات خشبية للجدران في الرياض",
        summary: "كسوات وديكورات خشبية للجدران الرئيسية والمداخل، بتشطيب يتناسق مع الأثاث.",
        detail: "نراجع مساحة الجدار ومواقع المقابس والمفاتيح والقطع المجاورة، ثم نتفق على توزيع الكسوة وطريقة إنهاء الحواف. يمكن دمج الرفوف أو خلفية الشاشة ضمن نفس التصميم عند الحاجة.",
        scope: ["تخطيط عناصر خشبية للجدار حسب المقاسات", "تنسيق اتجاهات الخطوط واللون مع الأثاث", "مراعاة المقابس والأجهزة والحواف قبل التركيب"],
        faq: [
          ["هل يلزم تغطية الجدار بالكامل؟", "يمكن تحديد منطقة بعينها مثل خلفية الشاشة أو مدخل الصالة حسب التصميم."],
          ["كيف نختار تشطيبًا يناسب المكان؟", "نراجع الإضاءة والأرضية والأثاث الموجود لتحديد درجة اللون ونمط التشطيب."],
        ],
        imageAlt: "مثال على دمج الديكور الخشبي مع خلفية شاشة",
      },
      en: {
        name: "Wooden wall décor",
        heading: "Custom wooden wall décor in Riyadh",
        summary: "Timber features for focal walls and entrances with finishes chosen to work with the surrounding furniture.",
        detail: "We look at the wall dimensions, switches, outlets and nearby joinery, then agree on where the timber finishes and how the edges are resolved. Shelves or a TV panel can be part of the same design.",
        scope: ["Wooden feature areas planned to the wall dimensions", "Timber direction, tone and finish coordinated with the room", "Allowance for switches, media equipment and edge details"],
        faq: [
          ["Does the timber have to cover the whole wall?", "A smaller feature area such as an entry panel or TV surround can be planned instead."],
          ["How do we choose a finish?", "We look at the light, floor and surrounding furnishings before discussing material and colour options."],
        ],
        imageAlt: "Timber wall treatment integrated with a television surround",
      },
    },
  },
  {
    slug: "furniture-assembly", group: "interiors", image: "/work/bedrooms.webp",
    copy: {
      ar: {
        name: "تجميع وتركيب الأثاث",
        heading: "تجميع قطع الأثاث وفكّها وتركيبها في الرياض",
        summary: "تجميع وتركيب الدواليب والأسِرّة وقطع الأثاث الخشبي بحسب النوع وحالة القطع.",
        detail: "شارك صور القطع أو دليل تركيبها وعدد الوحدات. نناقش معك نطاق العمل وموقع التركيب وأي قطع أو مثبتات يحتاجها التنفيذ قبل الاتفاق على الموعد.",
        scope: ["تجميع قطع الأثاث الخشبي القابلة للتركيب", "فك وإعادة تركيب بحسب حالة القطعة", "تحديد العمل المطلوب والمثبتات المتاحة قبل الموعد"],
        faq: [
          ["هل يمكن التنسيق لفك وتركيب الأثاث الموجود؟", "نراجع صور القطعة وحالتها وطريقة تركيبها أولًا لتحديد ما يمكن تنفيذه."],
          ["ما المعلومات المطلوبة لتقدير التكلفة؟", "أرسل نوع الأثاث وعدد القطع وما إذا كانت جديدة أو مركبة سابقًا، مع الحي وصور واضحة."],
        ],
        imageAlt: "قطع أثاث غرفة نوم خشبية من معرض الموقع",
      },
      en: {
        name: "Furniture assembly",
        heading: "Furniture assembly and fitting in Riyadh",
        summary: "Assembly and fitting for wardrobes, beds and wooden furniture, subject to piece type and condition.",
        detail: "Share pictures or assembly instructions and the number of pieces. We confirm the scope, fitting location and any missing hardware before agreeing on a visit.",
        scope: ["Assembly of suitable wooden furniture", "Disassembly and reassembly depending on condition", "Review of parts and fitting requirements before the visit"],
        faq: [
          ["Can existing furniture be taken apart and assembled again?", "We first review pictures, condition and how the piece was originally assembled to confirm what can be done."],
          ["What do you need for a price estimate?", "Send the furniture type, number of pieces, whether it is new or previously assembled, the neighbourhood and clear photos."],
        ],
        imageAlt: "Wooden bedroom furniture from the site’s gallery",
      },
    },
  },
];

export function findService(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

export function relatedServices(service: Service): readonly Service[] {
  return services.filter(item => item.group === service.group && item.slug !== service.slug).slice(0, 3);
}
