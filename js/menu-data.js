// Kitchen Woori Catering Menu Data

const cateringMenuItems = [
  // Rice
  {
    id: 1,
    name: 'Steamed white rice (흰쌀밥)',
    category: ['rice', 'popular'],
    desc: 'Vegan, Gluten Free',
  },
  { id: 2, name: 'Steamed brown rice (현미밥)', category: ['rice'], desc: 'Vegan, Gluten Free' },
  { id: 3, name: 'Steamed purple rice (흑미밥)', category: ['rice'], desc: 'Vegan, Gluten Free' },
  { id: 4, name: 'Multi grains rice (영양찰밥)', category: ['rice'], desc: 'Vegan, Gluten Free' },
  {
    id: 5,
    name: 'Vegetable fried rice (야채볶음밥)',
    category: ['rice'],
    desc: 'Vegan, Gluten Free available',
  },
  { id: 6, name: 'Shrimp fried rice (새우볶음밥)', category: ['rice'], desc: '' },
  { id: 7, name: 'Chicken fried rice (치킨볶음밥)', category: ['rice'], desc: '' },
  { id: 8, name: 'Beef bulgogi fried rice (소불고기 볶음밥)', category: ['rice'], desc: '' },
  { id: 9, name: 'Kimchi Seafood Paella (김치 해물 빠에야)', category: ['rice'], desc: 'Gluten Free' },
  { id: 10, name: 'Kimchi Spam fried rice (김치 스팸 볶음밥)', category: ['rice', 'popular'], desc: 'Gluten Free' },
  {
    id: 11,
    name: 'Vegan kimchi fried rice (비건 김치 볶음밥)',
    category: ['rice'],
    desc: 'Vegan, Gluten Free',
  },

  // Main dish - Beef
  { id: 12, name: 'Beef bulgogi (양념불고기)', category: ['protein', 'popular'], desc: '' },
  {
    id: 13,
    name: 'BBQ beef short rib (양념 LA갈비)',
    category: ['protein', 'popular'],
    desc: '',
  },
  { id: 14, name: 'Braised beef short rib (갈비찜)', category: ['protein'], desc: '' },
  { id: 15, name: 'Grilled short rib patty (떡갈비)', category: ['protein'], desc: '' },

  // Main dish - Pork
  { id: 16, name: 'Spicy pork bulgogi (돼지불고기)', category: ['protein'], desc: '' },
  { id: 17, name: 'Boiled pork belly (보쌈)', category: ['protein'], desc: '' },
  { id: 18, name: 'Sliced pork shank (족발)', category: ['protein'], desc: '' },
  {
    id: 19,
    name: 'Braised pork back rib w/kimchi (등갈비 김치찜)',
    category: ['protein'],
    desc: 'Gluten Free',
  },
  {
    id: 20,
    name: 'Pork backbone with potato stew (돼지등뼈 감자탕)',
    category: ['protein'],
    desc: '',
  },
  { id: 21, name: 'Pork cutlet (돈까스)', category: ['protein'], desc: '' },

  // Main dish - Chicken
  {
    id: 22,
    name: 'Boneless popcorn chicken - Sweet (닭강정)',
    category: ['protein', 'popular'],
    desc: 'Gluten Free available',
  },
  {
    id: 221,
    name: 'Boneless popcorn chicken - Spicy (닭강정)',
    category: ['protein'],
    desc: 'Gluten Free available',
  },
  {
    id: 23,
    name: 'Braised chicken - Soy sauce (닭볶음탕/찜닭)',
    category: ['protein'],
    desc: '',
  },
  {
    id: 231,
    name: 'Braised chicken - Spicy (닭볶음탕/찜닭)',
    category: ['protein'],
    desc: '',
  },
  { id: 24, name: 'Spicy Stir-Fried Chicken Dakgalbi (닭갈비)', category: ['protein'], desc: '' },
  { id: 25, name: 'Sweet & Sour chicken wing (양념치킨윙)', category: ['protein'], desc: '' },
  {
    id: 26,
    name: 'Grilled chicken Thigh skewers - Soy sauce (닭꼬치)',
    category: ['protein'],
    desc: '',
  },
  {
    id: 261,
    name: 'Grilled chicken Thigh skewers - Spicy (닭꼬치)',
    category: ['protein'],
    desc: '',
  },
  { id: 27, name: 'Chicken cutlet (치킨까스)', category: ['protein'], desc: '' },
  {
    id: 28,
    name: 'Korean style chicken soup (삼계탕)',
    category: ['protein'],
    desc: 'Gluten Free available',
  },

  // Main dish - Seafood (hot)
  { id: 29, name: 'Stir-fried squid (오징어볶음)', category: ['protein'], desc: '' },
  { id: 30, name: 'Braised pollack (코다리조림)', category: ['protein'], desc: '' },
  { id: 31, name: 'Braised Mackerel w/kimchi (고등어 김치찜)', category: ['protein'], desc: '' },
  { id: 32, name: 'Braised Mackerel (고등어 조림)', category: ['protein'], desc: '' },
  { id: 33, name: 'Garlic butter shrimp (마늘 새우볶음)', category: ['protein'], desc: 'Gluten Free' },
  { id: 34, name: 'Grilled Salmon (연어구이)', category: ['protein'], desc: 'Gluten Free' },
  { id: 35, name: 'Grilled Mackerel (고등어구이)', category: ['protein'], desc: 'Gluten Free' },
  {
    id: 36,
    name: 'Grilled Miso marinated Black cod (된장양념 은대구구이)',
    category: ['protein'],
    desc: '',
  },

  // Main dish - Seafood (cold)
  {
    id: 37,
    name: 'Seasoned squid with sour dressing (오징어초무침)',
    category: ['protein'],
    desc: '',
  },
  { id: 38, name: 'Spicy seasoned raw crab (양념게장)', category: ['protein'], desc: '' },
  {
    id: 39,
    name: 'Seasoned sea snail with sour dressing (골뱅이무침)',
    category: ['protein'],
    desc: '',
  },
  { id: 40, name: 'Chilled Jellyfish salad (해파리냉채)', category: ['protein'], desc: 'Gluten Free' },
  {
    id: 41,
    name: 'Tuna Poke Salad (참치 포케 샐러드)',
    category: ['protein'],
    desc: 'Gluten Free available',
  },

  // Seasoned Vegetable
  { id: 42, name: 'Acorn jelly (도토리묵)', category: ['sides'], desc: 'Vegan' },
  { id: 43, name: 'Mungbean jelly (청포묵)', category: ['sides'], desc: 'Vegan' },
  { id: 44, name: 'Seasoned canola (유채나물무침)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  {
    id: 45,
    name: 'Seasoned Aster scaber (취나물)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  {
    id: 46,
    name: 'Stir-fried bellflower roots (도라지볶음)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  { id: 47, name: 'Seasoned soybean sprout (콩나물)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  { id: 48, name: 'Seasoned spinach (시금치나물)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  {
    id: 49,
    name: 'Seasoned braken (고사리나물)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  {
    id: 50,
    name: 'Stir-fried zucchini w/salted shrimp paste (애호박 새우젓 볶음)',
    category: ['sides'],
    desc: 'Gluten Free',
  },
  {
    id: 51,
    name: 'Stir-fried zucchini & Mushroom (애호박 버섯 볶음)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free',
  },
  { id: 52, name: 'Stir-fried radish (무나물)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  { id: 53, name: 'Seasoned Jullienne radish (무생채)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  {
    id: 54,
    name: 'Bellflower roots & cucumber salad (도라지 오이초무침)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  {
    id: 55,
    name: 'Pickled cucumber & radish salad (오이 무생채)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free',
  },
  { id: 56, name: 'Cucumber salad (오이초무침)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  { id: 57, name: 'Seasoned broccoli (브로콜리무침)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  {
    id: 58,
    name: 'Korean inspired barley salad (통보리 샐러드)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  {
    id: 59,
    name: 'House salad - Lotus Asian Vegan (하우스 샐러드)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  { id: 60, name: 'House salad - Balsamic Olive & Cheese', category: ['sides'], desc: '' },
  { id: 61, name: 'Rainbow Veggie wraps (무쌈말이)', category: ['sides'], desc: 'Vegan, Gluten Free' },

  // Korean Street food
  {
    id: 62,
    name: 'Tteok-bokki (떡볶이)',
    category: ['street', 'popular'],
    desc: 'Spicy rice cake, Gluten Free available',
  },
  {
    id: 63,
    name: 'Beef Royal Tteok-bokki (궁중 소불고기 떡볶이)',
    category: ['street'],
    desc: 'Mild, Gluten Free available',
  },
  {
    id: 64,
    name: 'Veggie gimbap (야채김밥)',
    category: ['street'],
    desc: 'Marinated fried tofu, Vegan',
  },
  {
    id: 65,
    name: 'Gluten Free veggie gimbap (글루텐프리 야채김밥)',
    category: ['street'],
    desc: 'Vegan, Gluten Free',
  },
  { id: 66, name: 'Kimchi gimbap (김치김밥)', category: ['street'], desc: 'Gluten Free' },
  { id: 67, name: 'Fishcake gimbap (어묵김밥)', category: ['street'], desc: '' },
  { id: 68, name: 'Tuna gimbap (참치김밥)', category: ['street'], desc: '' },
  { id: 69, name: 'Dried shredded squid gimbap (진미김밥)', category: ['street'], desc: '' },
  { id: 70, name: 'Spicy pork gimbap (돼지불고기김밥)', category: ['street', 'popular'], desc: '' },
  { id: 71, name: 'Beef bulgogi gimbap (소불고기 김밥)', category: ['street'], desc: '' },
  { id: 72, name: 'Steamed dumplings (찐만두)', category: ['street'], desc: 'Meat or Kimchi' },
  { id: 73, name: 'Fried Veggie dumpling (야채군만두)', category: ['street'], desc: 'Vegan' },
  {
    id: 74,
    name: 'Gimmari (김말이)',
    category: ['street'],
    desc: 'Deep fried seaweed roll, Vegan',
  },
  { id: 75, name: 'Fried shrimp (새우튀김)', category: ['street'], desc: '' },
  {
    id: 76,
    name: 'Tri-color rice ball (삼색주먹밥)',
    category: ['street'],
    desc: 'Beef, tuna, spam, Gluten Free available',
  },
  { id: 77, name: 'Rice cake skewers (떡꼬치)', category: ['street'], desc: 'Vegan' },
  {
    id: 78,
    name: 'Rice cake & sausage skewers (떡&소세지 꼬치)',
    category: ['street'],
    desc: '',
  },
  {
    id: 79,
    name: 'Korean Corn dog (핫도그)',
    category: ['street', 'popular'],
    desc: 'Regular or Mini',
  },
  {
    id: 80,
    name: 'Yubu rice roll (롤유부초밥)',
    category: ['street'],
    desc: 'Vegan, Gluten Free available',
  },
  { id: 81, name: 'Yubu pocket (유부초밥)', category: ['street'], desc: 'Gluten Free available' },
  {
    id: 82,
    name: 'Korean Triangle Gimbap (삼각김밥)',
    category: ['street'],
    desc: 'Multiple fillings',
  },
  { id: 83, name: 'Spam musubi (스팸 무수비)', category: ['street'], desc: 'Gluten Free' },

  // Korean pancake
  { id: 84, name: 'Crabstick pancake (게맛살전)', category: ['pancake'], desc: '' },
  { id: 85, name: 'Korean beef meatball (소고기 동그랑땡)', category: ['pancake'], desc: '' },
  { id: 86, name: 'Pan fried cod fish fillet (생선전)', category: ['pancake'], desc: '' },
  { id: 87, name: 'Veggie pancake (야채전)', category: ['pancake'], desc: 'Vegan' },
  { id: 88, name: 'Chive pancake (부추전)', category: ['pancake'], desc: 'Vegan' },
  { id: 89, name: 'Kimchi pancake (김치전)', category: ['pancake'], desc: '' },
  { id: 90, name: 'Zucchini pancake (호박전)', category: ['pancake'], desc: '' },
  { id: 91, name: 'Potato pancake (감자전)', category: ['pancake'], desc: 'Vegan' },
  { id: 92, name: 'Mungbean pancake (녹두전)', category: ['pancake'], desc: 'Vegan, Gluten Free' },
  {
    id: 93,
    name: 'Mungbean pancake w/pork (돼지고기 녹두빈대떡)',
    category: ['pancake'],
    desc: 'Gluten Free',
  },
  { id: 94, name: 'Seafood & green onion pancake (해물파전)', category: ['pancake'], desc: '' },
  {
    id: 95,
    name: 'Beef stuffed jalapeno pancake (할라피뇨 소고기전)',
    category: ['pancake'],
    desc: '',
  },
  { id: 96, name: 'Rolled omelet (계란말이)', category: ['pancake'], desc: 'Gluten Free' },

  // Side dish
  {
    id: 97,
    name: 'Japchae (잡채)',
    category: ['sides', 'popular'],
    desc: 'Sweet potato noodle, Vegan',
  },
  { id: 98, name: 'Gluten Free Japchae (글루텐프리 잡채)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  { id: 99, name: 'Gluten Free popcorn tofu (두부강정)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  { id: 100, name: 'Gluten Free Braised tofu (두부조림)', category: ['sides'], desc: 'Vegan, Gluten Free' },
  {
    id: 101,
    name: 'Braised potato (감자조림)',
    category: ['sides'],
    desc: 'Vegan, Gluten Free available',
  },
  { id: 102, name: 'Stir-fried fishcake (어묵볶음)', category: ['sides'], desc: '' },

  // Kimchi
  { id: 103, name: 'Fresh kimchi (겉절이)', category: ['kimchi'], desc: 'Gluten Free' },
  { id: 104, name: 'Sliced kimchi (썬김치)', category: ['kimchi', 'popular'], desc: 'Gluten Free' },
  { id: 105, name: 'Gluten Free Vegan kimchi (비건 김치)', category: ['kimchi'], desc: 'Vegan, Gluten Free' },
  { id: 106, name: 'Cucumber kimchi (오이김치)', category: ['kimchi'], desc: 'Gluten Free available' },
  { id: 107, name: 'Green onion kimchi (파김치)', category: ['kimchi'], desc: 'Gluten Free' },
  { id: 108, name: 'Diced radish kimchi (깍두기)', category: ['kimchi'], desc: 'Gluten Free' },

  // Soup & stew
  { id: 109, name: 'Beef & radish soup (소고기무국)', category: ['soup', 'popular'], desc: '' },
  { id: 110, name: 'Beef bone broth soup (사골곰탕)', category: ['soup'], desc: '' },
  { id: 111, name: 'Soybean paste soup w/napa (된장국)', category: ['soup'], desc: 'Vegan' },
  {
    id: 112,
    name: 'Soybean paste soup w/clam (바지락 우거지 된장국)',
    category: ['soup'],
    desc: '',
  },
  { id: 113, name: 'Seaweed soup (미역국)', category: ['soup'], desc: 'Vegan, Gluten Free' },
  {
    id: 114,
    name: 'Seaweed soup w/beef (소고기 미역국)',
    category: ['soup'],
    desc: 'Gluten Free available',
  },
  {
    id: 115,
    name: 'Soybean sprout soup (황태 콩나물국)',
    category: ['soup'],
    desc: 'Gluten Free available',
  },
  { id: 116, name: 'Kimchi stew w/pork (돼지고기 김치찌개)', category: ['soup'], desc: 'Gluten Free' },
  {
    id: 117,
    name: 'Spicy beef soup w/soybean sprout (소고기 콩나물 해장국)',
    category: ['soup'],
    desc: '',
  },
  { id: 118, name: 'Soft tofu stew w/seafood (해물순두부찌개)', category: ['soup'], desc: '' },
  { id: 119, name: 'Spicy beef soup (육개장)', category: ['soup'], desc: '' },
  { id: 120, name: 'Blackbean paste sauce (짜장소스)', category: ['soup'], desc: '' },
  { id: 121, name: 'Korean curry sauce (카레소스)', category: ['soup'], desc: '' },

  // Boxed Meals & Bibimbap
  {
    id: 122,
    name: 'Woori Lunchbox',
    category: ['boxed', 'popular'],
    desc: 'Main + japchae + rice + 3 sides (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 123,
    name: 'Deluxe Lunchbox',
    category: ['boxed'],
    desc: '2 mains + japchae + rice + 6 sides (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 124,
    name: 'Picnic box',
    category: ['boxed'],
    desc: 'Yubu, gimbap, chicken & more (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 125,
    name: 'Gimbap Lunchbox',
    category: ['boxed'],
    desc: 'Gimbap + japchae/chicken/tofu + 2 sides (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 126,
    name: 'Kids Lunchbox',
    category: ['boxed'],
    desc: 'Gimbap, rice balls, chicken, etc (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 127,
    name: 'Fried rice bowl',
    category: ['boxed'],
    desc: 'Click to choose type (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 128,
    name: 'Rice bowl',
    category: ['boxed'],
    desc: 'Click to choose protein (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 129,
    name: 'Bibimbap bowl',
    category: ['boxed'],
    desc: 'Click to choose protein (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },
  {
    id: 130,
    name: 'Bibimbap bar',
    category: ['boxed'],
    desc: 'Click to choose protein (Min. 5 per selection)',
    customizable: true,
    requiresQuantity: true,
  },

  // Dessert
  {
    id: 131,
    name: 'Korean assorted desserts (모듬 한식 디저트)',
    category: ['dessert'],
    desc: 'Vegan',
  },
  {
    id: 132,
    name: 'Western assorted desserts (모듬 양식 디저트)',
    category: ['dessert'],
    desc: '',
  },
  {
    id: 133,
    name: 'Assorted desserts + fruits (모듬디저트+과일)',
    category: ['dessert'],
    desc: '',
  },
  { id: 134, name: 'Yak gwa (약과)', category: ['dessert'], desc: 'Korean Honey cookie, Vegan' },
  { id: 135, name: 'Yak shik (약식)', category: ['dessert'], desc: 'Sweet rice w/jujube, Vegan' },
  { id: 136, name: 'Injeolmi (인절미)', category: ['dessert'], desc: 'Vegan' },
  { id: 137, name: 'Fruits (과일)', category: ['dessert'], desc: 'Vegan, Gluten Free' },
  { id: 138, name: 'Charcuterie board', category: ['dessert'], desc: '' },
];

// Customization options
const proteinOptions = [
  'Beef Bulgogi',
  'BBQ Beef Short Rib',
  'Spicy Pork Bulgogi',
  'Pork Cutlet',
  'Braised Chicken - Soy Sauce',
  'Braised Chicken - Spicy',
  'Popcorn Chicken - Sweet',
  'Popcorn Chicken - Spicy',
  'Grilled Chicken Skewers - Soy Sauce',
  'Grilled Chicken Skewers - Spicy',
  'Garlic Shrimp',
  'Braised Tofu (Vegan, Gluten Free)',
];

const friedRiceOptions = [
  'Chicken Fried Rice',
  'Shrimp Fried Rice',
  'Kimchi Fried Rice',
  'Vegetable Fried Rice',
  'Bulgogi Fried Rice',
];

const gimbapOptions = [
  'Veggie Gimbap',
  'Kimchi Gimbap',
  'Tuna Gimbap',
  'Beef Bulgogi Gimbap',
  'Spicy Pork Gimbap',
];

const gimbapLunchSideOptions = ['Japchae', 'Popcorn Chicken', 'Popcorn Tofu'];

const picnicBoxItems = [
  'Yubu Pockets',
  'Gimbap',
  'Popcorn Chicken',
  'Sandwiches',
  'Rice Balls',
  'Fried Shrimp',
  'Other Assorted Items',
];
