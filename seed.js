import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  // Pizzas
  {
    name: 'Pizza Margarita',
    description: 'Clásica pizza con salsa de tomate, mozzarella fresca y albahaca',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
    price: 25000,
    category: 'pizza',
    available: true
  },
  {
    name: 'Pizza Pepperoni',
    description: 'Deliciosa pizza con abundante pepperoni y queso mozzarella',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500',
    price: 28000,
    category: 'pizza',
    available: true
  },
  {
    name: 'Pizza Hawaiana',
    description: 'Pizza con jamón, piña, queso mozzarella y salsa especial',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500',
    price: 27000,
    category: 'pizza',
    available: true
  },
  {
    name: 'Pizza Mexicana',
    description: 'Carne molida, jalapeños, pimientos, cebolla y queso cheddar',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96c47?w=500',
    price: 30000,
    category: 'pizza',
    available: true
  },
  
  // Salchipapas
  {
    name: 'Salchipapa Clásica',
    description: 'Papas fritas con salchicha, salsas y queso',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500',
    price: 12000,
    category: 'salchipapa',
    available: true
  },
  {
    name: 'Salchipapa Especial',
    description: 'Papas, salchicha, pollo, tocineta, queso y salsas',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500',
    price: 15000,
    category: 'salchipapa',
    available: true
  },
  {
    name: 'Salchipapa Mixta',
    description: 'Papas con salchicha, carne y pollo desmechado',
    image: 'https://images.unsplash.com/photo-1598679253544-2c97992403ea?w=500',
    price: 18000,
    category: 'salchipapa',
    available: true
  },
  
  // Lasañas
  {
    name: 'Lasaña de Carne',
    description: 'Lasaña tradicional con carne molida y salsa boloñesa',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500',
    price: 22000,
    category: 'lasaña',
    available: true
  },
  {
    name: 'Lasaña de Pollo',
    description: 'Lasaña con pollo, champiñones y salsa blanca',
    image: 'https://images.unsplash.com/photo-1619895092538-128341789043?w=500',
    price: 20000,
    category: 'lasaña',
    available: true
  },
  {
    name: 'Lasaña Vegetariana',
    description: 'Lasaña con vegetales frescos y queso ricotta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500',
    price: 18000,
    category: 'lasaña',
    available: true
  },
  
  // Perros Calientes
  {
    name: 'Perro Sencillo',
    description: 'Salchicha, pan, salsas y papas chip',
    image: 'https://images.unsplash.com/photo-1612392062798-2dbaa4d3d6e4?w=500',
    price: 8000,
    category: 'perro',
    available: true
  },
  {
    name: 'Perro Especial',
    description: 'Salchicha, tocineta, queso, huevo de codorniz y salsas',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500',
    price: 12000,
    category: 'perro',
    available: true
  },
  {
    name: 'Perro Súper Especial',
    description: 'Doble salchicha, tocineta, queso, jamón, huevo y salsas',
    image: 'https://images.unsplash.com/photo-1556269923-e4ef51d69638?w=500',
    price: 15000,
    category: 'perro',
    available: true
  },
  
  // Hamburguesas
  {
    name: 'Hamburguesa Sencilla',
    description: 'Carne, lechuga, tomate, cebolla y salsas',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    price: 14000,
    category: 'hamburguesa',
    available: true
  },
  {
    name: 'Hamburguesa Doble',
    description: 'Doble carne, queso, tocineta, lechuga y tomate',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500',
    price: 18000,
    category: 'hamburguesa',
    available: true
  },
  {
    name: 'Hamburguesa BBQ',
    description: 'Carne, queso cheddar, aros de cebolla, tocineta y salsa BBQ',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500',
    price: 20000,
    category: 'hamburguesa',
    available: true
  },
  
  // Bebidas Postobón
  {
    name: 'Colombiana',
    description: 'Gaseosa Colombiana 400ml',
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500',
    price: 3000,
    category: 'bebida',
    available: true
  },
  {
    name: 'Manzana Postobón',
    description: 'Gaseosa Manzana 400ml',
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500',
    price: 3000,
    category: 'bebida',
    available: true
  },
  {
    name: 'Uva Postobón',
    description: 'Gaseosa Uva 400ml',
    image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500',
    price: 3000,
    category: 'bebida',
    available: true
  },
  {
    name: 'Naranja Postobón',
    description: 'Gaseosa Naranja 400ml',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
    price: 3000,
    category: 'bebida',
    available: true
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${sampleProducts.length} sample products`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
