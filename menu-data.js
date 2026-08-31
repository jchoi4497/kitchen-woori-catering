// Complete menu items data
// Add all your menu items here - this is a sample set
const menuItems = [
    // Most Popular & Rice
    { id: 1, name: "Steamed white rice (흰쌀밥)", category: ["rice", "popular"], description: "Vegan, Gluten Free" },
    { id: 2, name: "Steamed brown rice (현미밥)", category: ["rice"], description: "Vegan, Gluten Free" },
    { id: 3, name: "Multi grains rice (영양찰밥)", category: ["rice"], description: "Vegan, Gluten Free" },
    { id: 4, name: "Beef bulgogi fried rice (소불고기 볶음밥)", category: ["rice", "popular"], description: "" },
    { id: 5, name: "Kimchi Spam fried rice (김치 스팸 볶음밥)", category: ["rice", "popular"], description: "" },
    { id: 6, name: "Vegetable fried rice (야채볶음밥)", category: ["rice"], description: "Vegan, Gluten free available" },
    { id: 7, name: "Shrimp fried rice (새우볶음밥)", category: ["rice"], description: "" },
    { id: 8, name: "Chicken fried rice (치킨볶음밥)", category: ["rice"], description: "" },

    // Protein and Main Dishes
    { id: 10, name: "Beef bulgogi (양념불고기)", category: ["protein", "popular"], description: "" },
    { id: 11, name: "BBQ beef short rib (양념 LA갈비)", category: ["protein", "popular"], description: "" },
    { id: 12, name: "Braised beef short rib (갈비찜)", category: ["protein"], description: "" },
    { id: 13, name: "Boneless popcorn chicken sweet (닭강정 달콤한맛)", category: ["protein", "popular"], description: "" },
    { id: 14, name: "Boneless popcorn chicken spicy (닭강정 매콤한맛)", category: ["protein"], description: "Gluten free available" },
    { id: 15, name: "Grilled chicken thigh skewers spicy sauce (닭꼬치)", category: ["protein", "popular"], description: "" },
    { id: 16, name: "Grilled chicken thigh skewers soy sauce (닭꼬치)", category: ["protein"], description: "" },
    { id: 17, name: "Spicy pork bulgogi (돼지불고기)", category: ["protein"], description: "" },
    { id: 18, name: "Boiled pork belly (보쌈)", category: ["protein"], description: "" },
    { id: 19, name: "Sliced pork shank (족발)", category: ["protein"], description: "" },

    // Seasoned Vegetables
    { id: 30, name: "Cucumber salad (오이초무침)", category: ["vegetables", "popular"], description: "Vegan, Gluten free" },
    { id: 31, name: "Seasoned broccoli (브로콜리무침)", category: ["vegetables", "popular"], description: "Vegan, Gluten free" },
    { id: 32, name: "Seasoned spinach (시금치나물)", category: ["vegetables"], description: "Vegan, Gluten free" },
    { id: 33, name: "Seasoned soybean sprout (콩나물)", category: ["vegetables"], description: "Vegan, Gluten free" },
    { id: 34, name: "Stir-fried bellflower roots (도라지볶음)", category: ["vegetables"], description: "Vegan, Gluten Free" },
    { id: 35, name: "Acorn jelly (도토리묵)", category: ["vegetables"], description: "Vegan" },
    { id: 36, name: "Mungbean jelly (청포묵)", category: ["vegetables"], description: "Vegan" },

    // Korean Street Food
    { id: 50, name: "Tteok-bokki (Spicy rice cake) (떡볶이)", category: ["street", "popular"], description: "Vegan available" },
    { id: 51, name: "Spicy pork gimbap (돼지불고기김밥)", category: ["street", "popular"], description: "" },
    { id: 52, name: "Beef bulgogi gimbap (소불고기 김밥)", category: ["street", "popular"], description: "" },
    { id: 53, name: "Fried veggie dumpling (야채군만두)", category: ["street", "popular"], description: "Vegan" },
    { id: 54, name: "Rice cake skewers (떡꼬치)", category: ["street", "popular"], description: "Vegan" },
    { id: 55, name: "Korean corn dog (핫 도 그)", category: ["street", "popular"], description: "" },
    { id: 56, name: "Veggie gimbap marinated fried tofu (야채김밥 유부김밥)", category: ["street"], description: "Vegan" },
    { id: 57, name: "Kimchi gimbap (김치김밥)", category: ["street"], description: "Gluten free" },
    { id: 58, name: "Steamed meat dumplings (찐만두)", category: ["street"], description: "" },

    // Korean Pancakes
    { id: 70, name: "Kimchi pancake (김치전)", category: ["pancake"], description: "" },
    { id: 71, name: "Seafood & green onion pancake (해물파전)", category: ["pancake"], description: "" },
    { id: 72, name: "Veggie pancake (야채전)", category: ["pancake"], description: "Vegan" },
    { id: 73, name: "Potato pancake (감자전)", category: ["pancake"], description: "Vegan" },
    { id: 74, name: "Mungbean pancake (녹두전)", category: ["pancake"], description: "Vegan, Gluten free" },
    { id: 75, name: "Rolled omelet (계란말이)", category: ["pancake"], description: "Gluten free" },

    // Side Dishes
    { id: 90, name: "Japchae (Sweet potato noodle with veggie) (잡채)", category: ["side", "popular"], description: "Vegan" },
    { id: 91, name: "Gluten free Japchae (글루텐프리 잡채)", category: ["side"], description: "Vegan, Gluten free" },
    { id: 92, name: "Gluten free popcorn tofu (두부강정)", category: ["side"], description: "Vegan, Gluten free" },
    { id: 93, name: "Braised potato (감자조림)", category: ["side"], description: "Vegan, Gluten free available" },
    { id: 94, name: "Stir-fried fishcake (어묵볶음)", category: ["side"], description: "" },

    // Kimchi
    { id: 110, name: "Sliced kimchi (썬김치)", category: ["kimchi", "popular"], description: "Gluten free" },
    { id: 111, name: "Fresh kimchi (겉절이)", category: ["kimchi"], description: "Gluten free" },
    { id: 112, name: "Gluten free / Vegan kimchi (비건 김치)", category: ["kimchi"], description: "Vegan, Gluten free" },
    { id: 113, name: "Cucumber kimchi (오이김치)", category: ["kimchi"], description: "Vegan available, Gluten free" },
    { id: 114, name: "Diced radish kimchi (깍두기)", category: ["kimchi"], description: "Gluten free" },

    // Soup and Stew
    { id: 130, name: "Soybean paste soup with napa (된장국)", category: ["soup"], description: "Vegan" },
    { id: 131, name: "Seaweed soup (미역국)", category: ["soup"], description: "Vegan, Gluten free" },
    { id: 132, name: "Kimchi stew with pork (돼지고기 김치찌개)", category: ["soup"], description: "Gluten free available" },
    { id: 133, name: "Beef & radish soup (소고기무국)", category: ["soup"], description: "" },
    { id: 134, name: "Spicy beef soup (육개장)", category: ["soup"], description: "" },

    // Boxed Meals & Bibimbap
    { id: 150, name: "Woori Lunchbox", category: ["boxed"], description: "A choice of main dish, japchae, white rice, and 3 seasonal side dishes" },
    { id: 151, name: "Deluxe Lunchbox", category: ["boxed"], description: "Two choice of main dish, japchae, white rice, and 6 seasonal side dishes" },
    { id: 152, name: "Gimbap Lunchbox", category: ["boxed"], description: "Choose one type of Gimbap + Japchae, Popcorn Chicken, or Popcorn Tofu and two side dishes" },
    { id: 153, name: "Bibimbap bowl", category: ["boxed"], description: "Vegetable Bibimbap with choice of protein (Beef Bulgogi, Spicy Pork Bulgogi, Braised Tofu, Fried Egg)" },
    { id: 154, name: "Bibimbap bar", category: ["boxed"], description: "White & purple rice, 6 assorted Korean vegetables, your choice of protein, and house-made sauces" },

    // Desserts
    { id: 170, name: "Korean assorted desserts (모듬 한식 디저트)", category: ["dessert"], description: "Vegan. Available only as add-ons to orders of $300+" },
    { id: 171, name: "Western assorted desserts (모듬 양식 디저트)", category: ["dessert"], description: "Available only as add-ons to orders of $300+" },
    { id: 172, name: "Yak gwa (Korean Honey cookie) (약과)", category: ["dessert"], description: "Vegan" },
    { id: 173, name: "Yak shik (Korean sweet rice desserts with jujube) (약식)", category: ["dessert"], description: "Vegan" },
    { id: 174, name: "Fruits (과일)", category: ["dessert"], description: "Vegan, Gluten free" },
    { id: 175, name: "Charcuterie board", category: ["dessert"], description: "Available only as add-ons to orders of $300+" },
];
