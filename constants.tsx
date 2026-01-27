
import { Review, MenuItem, Hours } from './types';

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Decatur L.',
    date: '09/28/2016',
    rating: 5,
    title: 'Simply the Best',
    comment: "Simply the best in take out (or delivery) Mexican Food in my area, since mid 80's always fresh and consistent flavor. Absolutely my favorite !!! Can't beat it."
  },
  {
    id: '2',
    author: 'Nathan L.',
    date: '01/13/2013',
    rating: 5,
    comment: "They have the best Mexican food in town. The food is always cooked to perfection and taste great. Well worth the Money. Thanks!"
  },
  {
    id: '3',
    author: 'Balinda Farris',
    date: '01/12/2013',
    rating: 5,
    comment: "Mexican Express is great. Can't beat it for quality affordable eating. The people are friendly whether picking up or delivery."
  },
  {
    id: '4',
    author: 'hsvshopper1998',
    date: '06/26/2008',
    rating: 5,
    title: 'Best Mex in Hsv',
    comment: "You get the best quality mexican food in huntsville, quicker, and pay about half the cost of competitors. Delivery or pick-up only... WELL worth eating anywhere."
  },
  {
    id: '5',
    author: 'acsystems',
    date: '03/05/2013',
    rating: 5,
    comment: "The most consistent and delicious takeout in the Huntsville area. We have been coming here for years and the flavor never changes. Always fresh!"
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'a1',
    name: 'Queso Fundido',
    description: 'Melted Oaxaca cheese with spicy chorizo, served with warm house-made flour tortillas.',
    price: '$8.50',
    image: 'https://images.unsplash.com/photo-1599974590229-81bc7e16306c?q=80&w=800&auto=format&fit=crop',
    category: 'Appetizers'
  },
  {
    id: 'a2',
    name: 'Express Nachos',
    description: 'Crispy corn chips topped with beans, melted cheese, jalapeños, and fresh pico de gallo.',
    price: '$9.25',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b81c9d23?q=80&w=800&auto=format&fit=crop',
    category: 'Appetizers'
  },
  {
    id: 'm1',
    name: 'Street Taco Trio',
    description: 'Choice of Al Pastor, Carne Asada, or Pollo. Served with fresh cilantro, onions, and lime.',
    price: '$10.50',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop',
    category: 'Main Entrees'
  },
  {
    id: 'm2',
    name: 'Monster Burrito',
    description: 'Massive flour tortilla stuffed with rice, beans, choice of meat, and our secret salsa.',
    price: '$11.95',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop',
    category: 'Main Entrees'
  },
  {
    id: 'p1',
    name: 'Classic Enchilada Plate',
    description: 'Three corn tortillas rolled with your choice of beef or cheese, smothered in red guajillo sauce.',
    price: '$13.50',
    image: 'https://images.unsplash.com/photo-1534352956279-b4238ad747e4?q=80&w=800&auto=format&fit=crop',
    category: 'Specialty Plates'
  },
  {
    id: 'p2',
    name: 'Steak Fajita Skillet',
    description: 'Sizzling steak with bell peppers and onions. Served with rice, beans, and fresh guacamole.',
    price: '$16.95',
    image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=800&auto=format&fit=crop',
    category: 'Specialty Plates'
  },
  {
    id: 'r1',
    name: 'Horchata House-Made',
    description: 'Traditional sweet rice milk flavored with cinnamon and vanilla. Refreshed daily.',
    price: '$3.25',
    image: 'https://images.unsplash.com/photo-1582169542910-6c183c0c3b1b?q=80&w=800&auto=format&fit=crop',
    category: 'Refreshments'
  },
  {
    id: 'r2',
    name: 'Jarritos Soda',
    description: 'Classic Mexican fruit soda. Available in Mandarin, Pineapple, and Lime.',
    price: '$2.75',
    image: 'https://images.unsplash.com/photo-1543254050-a9792040015b?q=80&w=800&auto=format&fit=crop',
    category: 'Refreshments'
  },
  {
    id: 'r3',
    name: 'House Margarita',
    description: 'Our signature blend of tequila, triple sec, and fresh lime juice. Served on the rocks or frozen.',
    price: '$8.50',
    image: 'https://images.unsplash.com/photo-1543254050-a9792040015b?q=80&w=800&auto=format&fit=crop',
    category: 'Refreshments'
  },
  {
    id: 'd1',
    name: 'Churros',
    description: 'Fried dough pastry dusted with cinnamon sugar and served with chocolate dipping sauce.',
    price: '$5.95',
    image: 'https://images.unsplash.com/photo-1582169542910-6c183c0c3b1b?q=80&w=800&auto=format&fit=crop',
    category: 'Desserts'
  },
  {
    id: 'm3',
    name: 'Taco Salad',
    description: 'Crispy flour tortilla bowl filled with lettuce, beans, cheese, sour cream, guacamole, and your choice of meat.',
    price: '$11.50',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b81c9d23?q=80&w=800&auto=format&fit=crop',
    category: 'Main Entrees'
  },
  {
    id: 'p3',
    name: 'Carne Asada',
    description: 'Tender grilled steak served with rice, beans, warm tortillas, and pico de gallo.',
    price: '$15.95',
    image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=800&auto=format&fit=crop',
    category: 'Specialty Plates'
  }
];

export const HOURS: Hours[] = [
  { day: 'Monday', time: 'Closed' },
  { day: 'Tuesday', time: '10:00 am - 10:00 pm' },
  { day: 'Wednesday', time: '10:00 am - 10:00 pm' },
  { day: 'Thursday', time: '10:00 am - 10:00 pm' },
  { day: 'Friday', time: '10:00 am - 10:00 pm' },
  { day: 'Saturday', time: '11:00 am - 10:00 pm' },
  { day: 'Sunday', time: 'Closed' },
];
