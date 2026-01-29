import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'almond',
    name: 'Almonds',
    category: 'nuts',
    description: 'Premium quality almonds',
    variants: ['Raw', 'Roasted', 'Salted', 'Blanched'],
    image: '/products/almonds.png'
  },
  {
    id: 'cashew',
    name: 'Cashews',
    category: 'nuts',
    description: 'Creamy, buttery cashews',
    variants: ['Raw', 'Roasted', 'Salted'],
    image: '/products/cashew-nuts.png'
  },
  {
    id: 'pistachio',
    name: 'Pistachios',
    category: 'nuts',
    description: 'Rich, flavorful pistachios',
    variants: ['Roasted', 'Salted'],
    image: '/products/pistachios.png'
  },
  {
    id: 'walnut',
    name: 'Walnuts',
    category: 'nuts',
    description: 'Omega-rich walnuts',
    variants: ['Raw', 'Roasted'],
    image: '/products/walnuts.png'
  },
  {
    id: 'hazelnut',
    name: 'Hazelnuts',
    category: 'nuts',
    description: 'Sweet, aromatic hazelnuts',
    variants: ['Raw', 'Roasted', 'Blanched'],
    image: '/products/hazelnuts.png'
  },
  {
    id: 'brazil',
    name: 'Brazil Nuts',
    category: 'nuts',
    description: 'Large, nutrient-dense brazil nuts',
    variants: ['Raw'],
    image: '/products/brazil-nuts.png'
  },
  {
    id: 'macadamia',
    name: 'Macadamia Nuts',
    category: 'nuts',
    description: 'Premium macadamia nuts',
    variants: ['Raw', 'Roasted', 'Salted'],
    image: '/products/macadamia.png'
  },
  {
    id: 'pecan',
    name: 'Pecans',
    category: 'nuts',
    description: 'Rich, buttery pecans',
    variants: ['Raw', 'Roasted'],
    image: '/products/pecans.png'
  },
  {
    id: 'pine',
    name: 'Pine Nuts',
    category: 'nuts',
    description: 'Delicate pine nuts',
    variants: ['Raw'],
    image: '/products/pine-nuts.png'
  },
  {
    id: 'chestnut',
    name: 'Chestnuts',
    category: 'nuts',
    description: 'Sweet, starchy chestnuts',
    variants: ['Roasted'],
    image: '/products/chestnuts.png'
  },
  {
    id: 'peanut',
    name: 'Peanuts',
    category: 'nuts',
    description: 'Classic peanuts',
    variants: ['Raw', 'Roasted', 'Salted'],
    image: '/products/peanuts.png'
  },
  {
    id: 'tiger',
    name: 'Tiger Nuts',
    category: 'nuts',
    description: 'Unique tiger nuts',
    variants: ['Raw'],
    image: '/products/tigernuts.png'
  },
  {
    id: 'skittles',
    name: 'Skittles',
    category: 'confectionery',
    description: 'Colorful fruit-flavored candies',
    image: '/products/skittles.png'
  },
  {
    id: 'haribo',
    name: 'Haribo Gummy Bears',
    category: 'confectionery',
    description: 'Classic gummy bears',
    image: '/products/haribo.png'
  },
  {
    id: 'mnm',
    name: "M&M's",
    category: 'confectionery',
    description: 'Chocolate candy with colorful shells',
    image: '/products/m&ms.png'
  },
  {
    id: 'snickers',
    name: 'Snickers',
    category: 'confectionery',
    description: 'Chocolate bar with peanuts and caramel',
    image: '/products/snikers.png'
  },
  {
    id: 'yantomato',
    name: 'Yan Tomato',
    category: 'beverages',
    description: 'Yan direct-pressed tomato juice is made from fresh, ripe tomatoes without adding preservatives and dyes.',
    image: '/products/tomatoyan.jpg'
  },
  {
    id: 'yampom',
    name: 'Yan Pomegranate',
    category: 'beverages',
    description: 'Made from juicy pomegranate fruits by direct cold pressing using low-temperature pasteurization.',
    image: '/products/pomyan.jpg'
  },
  {
    id: 'yamorange',
    name: 'Yan Orange',
    category: 'beverages',
    description: 'Juicy orange in liquid form has preserved all the useful vitamins and minerals.',
    image: '/products/orangeyan.jpg'
  },
  {
    id: 'yammango',
    name: 'Yan Mango',
    category: 'beverages',
    description: 'Yan Mango juice is made without added sugar, colouring and preservatives. Each bottle contains a natural richness of taste and aroma of tropical mango fruit.',
    image: '/products/mangoyan.jpg'
  },
  {
    id: 'breakfasttea',
    name: 'Breakfast Tea',
    category: 'tea',
    description: 'This pure unblended garden-fresh tea is full-bodied, bright and has a natural flavor unique to where it’s grown and to the season. ',
    image: '/products/tea/breakfast-tea.png'
  },
  {
    id: 'bombaychai',
    name: 'Bombay Chai',
    category: 'tea',
    description: 'A rich blend of whole leaf tea and alluring spices of the exotic East. A warm cup of Bombay Chai beckons a sensual journey into the realm of sweet dreams.',
    image: '/products/tea/bombay-chai.png'
  },
  {
    id: 'crimsonnights',
    name: 'Crimson Nights',
    category: 'tea',
    description: 'This pure unblended garden-fresh tea is full-bodied, bright and has a natural flavor unique to where it’s grown and to the season. ',
    image: '/products/tea/crimson-nights.png'
  },
  {
    id: 'peppermintrose',
    name: 'Peppermint Rose',
    category: 'tea',
    description: ' Peppermint Rose is a very simple blend of peppermint leaves and rose petals. The inspiration came from mint teas from Morocco that are sometimes served with a few drops of rose water.',
    image: '/products/tea/peppermint-rose.png'
  }
];

export const featuredProducts = products.slice(0, 6);
