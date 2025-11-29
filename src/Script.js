const Products = [
  {
    id: 1,
    name: "Organge Juice",
    price: 60,
    image: "https://img.freepik.com/free-photo/glass-orange-juice-placed-wood_1150-9661.jpg?semt=ais_hybrid&w=740&q=80",
    description: "Freshly squeezed orange juice, packed with vitamin C and natural sweetness",
    category: "Live Juices",
    rating: 4.5,
    stock: 24
  },
  {
    id: 2,
    name: "Pineapple",
    price: 50,
    image: "https://media.istockphoto.com/id/176851361/photo/pineapple-juice.jpg?s=612x612&w=0&k=20&c=glIriwCuCAoXZ2qjrtVJRFsMHwbf8w_zl5n7D-nIvvE=",
    description: "Tropical pineapple juice with a perfect balance of sweet and tangy flavors",
    category: "Live Juices",
    rating: 4.2,
    stock: 15
  },
  {
    id: 3,
    name: "Pomegranate",
    price: 60,
    image: "https://healthynibblesandbits.com/wp-content/uploads/2016/11/How-to-Cut-a-Pomegranate-FF.jpg",
    description: "Antioxidant-rich pomegranate juice with a deep, ruby red color and tart flavor",
    category: "Live Juices",
    rating: 4.7,
    stock: 18
  },
  {
    id: 4,
    name: "Banana",
    price: 50,
    image: "https://media.istockphoto.com/id/932148590/photo/banana-milk-smoothie-on-white-background.jpg?s=612x612&w=0&k=20&c=F53bnaG--2BkvmgisGDf2deZKumrRIpLbvnhn9ZEbTc=",
    description: "Creamy banana juice blended to perfection with a hint of honey",
    category: "Live Juices",
    rating: 4.0,
    stock: 12
  },
  {
    id: 5,
    name: "Papaya",
    price: 50,
    image: "https://static.vecteezy.com/system/resources/previews/047/101/960/large_2x/papaya-juice-in-a-glass-with-slices-of-papaya-free-photo.jpg",
    description: "Smooth papaya juice with digestive enzymes and natural sweetness",
    category: "Live Juices",
    rating: 4.4,
    stock: 20
  },
  {
    id: 6,
    name: "Watermelon",
    price: 50,
    image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?cs=srgb&dl=pexels-brunoscramgnon-1337825.jpg&fm=jpg",
    description: "Fresh organic juice from fresh fruits",
    category: "Live Juices",
    rating: 4.3,
    stock: 16
  },
  {
    id: 7,
    name: "Blue Curacao",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU7newxgzNWgN0WmmN-e0jdt49XY7OBMFeig&s",
    description: "Refreshing minty mojito with fresh lime and soda",
    category: "Mojitoes",
    rating: 4.7,
    stock: 15
  },
  {
    id: 8,
    name: "Strawberry",
    price: 50,
    image: "https://diethood.com/wp-content/uploads/2019/07/Strawberry-Pom-Mojitos-6.jpg",
    description: "Sweet and tangy mojito with muddled strawberries, mint, and lime",
    category: "Mojitoes",
    rating: 4.5,
    stock: 15
  },
  {
    id: 9,
    name: "Virgin",
    price: 50,
    image: "https://alekasgettogether.com/wp-content/uploads/2023/08/mojito-mocktail.jpg",
    description: "Refreshing non-alcoholic mojito with fresh mint, lime, and a hint of sweetness",
    category: "Mojitoes",
    rating: 4.3,
    stock: 15
  },
  {
    id: 10,
    name: "Greenapple",
    price: 50,
    image: "https://salasdaily.com/cdn/shop/files/greenapplemojito.webp?v=1691820791g",
    description: "Crisp and refreshing mojito with tart green apple and fresh mint",
    category: "Mojitoes",
    rating: 4.6,
    stock: 15
  },
  {
    id: 11,
    name: "Pomegranate",
    price: 50,
    image: "https://www.acouplecooks.com/wp-content/uploads/2024/11/Pomegranate-Mojito-0009.jpg",
    description: "Exotic mojito with sweet pomegranate, fresh mint, and zesty lime",
    category: "Mojitoes",
    rating: 4.6,
    stock: 15
  },
  {
    id: 12,
    name: "Orange",
    price: 50,
    image: "https://c8.alamy.com/comp/GK2GR2/orange-mojito-cocktail-GK2GR2.jpg",
    description: "Citrusy mojito with fresh orange, mint, and a splash of lime",
    category: "Mojitoes",
    rating: 4.7,
    stock: 15
  },

  {
    id: 13,
    name: "Vanilla",
    price: 70,
    image: "https://www.theroastedroot.net/wp-content/uploads/2023/06/dairy-free-vanilla-ice-cream-8.jpg",
    description: "Classic vanilla bean ice cream with a rich, velvety texture and natural vanilla flavor",
    category: "Ice creams",
    rating: 4.7,
    stock: 15
  },
  {
    id: 14,
    name: "Strawberry",
    price: 70,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8YD4KZZpQDoD343-FvCpfLh-GFJ4Z6FVzNQ&s",
    description: "Creamy strawberry ice cream made with real fruit pieces for a fresh, fruity taste",
    category: "Ice creams",
    rating: 4.4,
    stock: 15
  },
  {
    id: 15,
    name: "Pista",
    price: 70,
    image: "https://www.keep-calm-and-eat-ice-cream.com/wp-content/uploads/2022/09/Pistachio-ice-cream-hero-06.jpg",
    description: "Rich pistachio ice cream with real crushed pistachios for a delightful crunch",
    category: "Ice creams",
    rating: 4.5,
    stock: 15
  },
  {
    id: 16,
    name: "Chocolate",
    price: 70,
    image: "https://media.istockphoto.com/id/153560334/photo/delicious-gourmet-chocolate-ice-cream.jpg?s=612x612&w=0&k=20&c=0V7LrfZGBHBddNmcOCCOza-mhrTV_ONtgqgK_AxExWU=",
    description: "Decadent chocolate ice cream made with premium cocoa for an intense chocolate experience",
    category: "Ice creams",
    rating: 4.6,
    stock: 15
  },
  {
    id: 17,
    name: "Butterscotch",
    price: 70,
    image: "https://icecreambakery.in/wp-content/uploads/2025/02/butterscotch-ice-cream-recipe.jpg",
    description: "Creamy butterscotch ice cream with ribbons of rich butterscotch sauce",
    category: "Ice creams",
    rating: 4.4,
    stock: 15
  },
  {
    id: 18,
    name: "Mango",
    price: 70,
    image: "https://veenaazmanov.com/wp-content/uploads/2017/08/Homemade-Mango-Ice-Cream-No-Churn-Recipe5.jpg",
    description: "Creamy mango ice cream made with real Alphonso mango puree for a tropical taste",
    category: "Ice creams",
    rating: 4.5,
    stock: 15
  },

  {
    id: 19,
    name: "Mango Shake",
    price: 70,
    image: "https://tastyoven.com/wp-content/uploads/2022/06/mango-shake-3.jpeg",
    description: "Creamy blend of ripe mangoes and chilled milk",
    category: "Milk Shakes",
    rating: 4.4,
    stock: 15
  },

  {
    id: 20,
    name: "Banana Shake",
    price: 70,
    image: "https://t3.ftcdn.net/jpg/06/80/29/28/360_F_680292854_LErIPEtJpJSuog1MIER8zk8KAD1VHsoD.jpg",
    description: "Smooth and nutritious shake made with fresh bananas and creamy milk",
    category: "Milk Shakes",
    rating: 4.2,
    stock: 15
  },

  {
    id: 21,
    name: "Vanilla Shake",
    price: 70,
    image: "https://www.allrecipes.com/thmb/uzxCGTc-5WCUZnZ7BUcYcmWKxjo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-48974-vanilla-milkshake-hero-4x3-c815295c714f41f6b17b104e7403a53b.jpg",
    description: "Smooth and velvety shake with the pure essence of vanilla beans",
    category: "Milk Shakes",
    rating: 4.7,
    stock: 15
  },

  {
    id: 22,
    name: "Pista Shake",
    price: 70,
    image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/61185087-efbd-48e1-94e8-1d79fcc8bf9f.__CR63,0,535,535_PT0_SX300_V1___.jpg",
    description: "Rich pistachio milkshake with the perfect balance",
    category: "Milk Shakes",
    rating: 4.6,
    stock: 15
  },

  {
    id: 23,
    name: "Strawberry Shake",
    price: 70,
    image: "https://media.istockphoto.com/id/1947306488/photo/strawberry-smoothie-or-milkshake-on-white.jpg?s=612x612&w=0&k=20&c=1VEyVM3P9xJiGxGIn-znXL9P_4GQjfHcxHxkHYOQcQs=",
    description: "Creamy shake made with real strawberries and fresh milk",
    category: "Milk Shakes",
    rating: 4.3,
    stock: 15
  },

  {
    id: 24,
    name: "Chocolate Shake",
    price: 70,
    image: "https://static.toiimg.com/thumb/84170265.cms?imgsize=299797&width=800&height=800",
    description: "Rich, chocolatey milkshake made with premium cocoa and creamy milk",
    category: "Milk Shakes",
    rating: 4.5,
    stock: 15
  }



  
];

export default Products;