require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/online-bookstore')
  .then(() => console.log('MongoDB Connected for Seeding'))
  .catch((err) => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });

const seedBooks = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 15.99,
    category: 'Fiction',
    description: 'A true classic of twentieth-century literature, this edition has been updated by Fitzgerald scholar James L.W. West III to include the author’s final revisions.',
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 18.99,
    category: 'Fiction',
    description: 'Voted America\'s Best-Loved Novel in PBS\'s The Great American Read, this is a gripping, heart-wrenching, and wholly remarkable tale of coming-of-age in a South poisoned by virulent prejudice.',
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: '1984',
    author: 'George Orwell',
    price: 12.50,
    category: 'Fiction',
    description: 'Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.',
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    price: 24.99,
    category: 'History',
    description: 'From a renowned historian comes a groundbreaking narrative of humanity’s creation and evolution—a #1 international bestseller.',
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Astrophysics for People in a Hurry',
    author: 'Neil deGrasse Tyson',
    price: 19.95,
    category: 'Science',
    description: 'What is the nature of space and time? How do we fit within the universe? How does the universe fit within us?',
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    price: 45.00,
    category: 'Technology',
    description: 'Even bad code can function. But if code isn\'t clean, it can bring a development organization to its knees.',
    stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas, Andrew Hunt',
    price: 39.99,
    category: 'Technology',
    description: 'Straight from the programming trenches, The Pragmatic Programmer cuts through the increasing specialization and technicalities of modern software development.',
    stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    price: 21.00,
    category: 'Biography',
    description: 'Based on more than forty interviews with Jobs conducted over two years—as well as interviews with more than a hundred family members, friends, adversaries, competitors, and colleagues.',
    stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1510172951991-856a654063f9?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    price: 16.95,
    category: 'Fiction',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the “spice” melange.',
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    price: 18.00,
    category: 'Biography',
    description: 'An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University.',
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 14.50,
    category: 'Fiction',
    description: 'A shocking psychological thriller of a woman’s act of violence against her husband—and of the therapist obsessed with uncovering her motive.',
    stock: 14,
    imageUrl: 'https://images.unsplash.com/photo-1587876931567-564ce588bfbd?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    price: 22.00,
    category: 'Non-Fiction',
    description: 'The phenomenal New York Times Bestseller by Nobel Prize-winner Daniel Kahneman.',
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    price: 15.00,
    category: 'Science',
    description: 'A landmark volume in science writing by one of the great minds of our time.',
    stock: 28,
    imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 16.99,
    category: 'Fiction',
    description: 'Paulo Coelho\'s masterpiece tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.',
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 19.50,
    category: 'Non-Fiction',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving--every day.',
    stock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop'
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing books
    await Book.deleteMany();
    console.log('Cleared existing books.');

    // Insert new books
    await Book.insertMany(seedBooks);
    console.log('Successfully added 15 books to the database.');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
