
export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  title?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Appetizers' | 'Main Entrees' | 'Specialty Plates' | 'Refreshments' | 'Desserts';
}

export interface Hours {
  day: string;
  time: string;
}
