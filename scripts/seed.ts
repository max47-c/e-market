import { db } from '../db';
import { products } from '../db/schema';

const nikeProducts = [
  {
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step.',
    price: '150.00',
    imageUrl: '/images/air-max-270.jpg',
    category: 'Shoes',
    brand: 'Nike',
    stock: 50,
  },
  {
    name: 'Nike Dri-FIT Running Shirt',
    description: 'Stay dry and comfortable with Nike Dri-FIT technology.',
    price: '35.00',
    imageUrl: '/images/dri-fit-shirt.jpg',
    category: 'Apparel',
    brand: 'Nike',
    stock: 100,
  },
  {
    name: 'Nike React Infinity Run',
    description: 'Designed to help reduce injury and keep you running.',
    price: '160.00',
    imageUrl: '/images/react-infinity.jpg',
    category: 'Shoes',
    brand: 'Nike',
    stock: 30,
  },
  {
    name: 'Nike Sportswear Tech Fleece',
    description: 'Premium fleece with a modern, streamlined fit.',
    price: '90.00',
    imageUrl: '/images/tech-fleece.jpg',
    category: 'Apparel',
    brand: 'Nike',
    stock: 75,
  },
  {
    name: 'Nike Air Force 1',
    description: 'The classic basketball shoe that started it all.',
    price: '90.00',
    imageUrl: '/images/air-force-1.jpg',
    category: 'Shoes',
    brand: 'Nike',
    stock: 60,
  },
];

async function seed() {
  try {
    console.log('Seeding database...');
    
    for (const product of nikeProducts) {
      await db.insert(products).values(product);
    }
    
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seed();