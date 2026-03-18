import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

const books = [
  {
    category: 'Modern Classics',
    items: [
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
      { title: 'Beloved', author: 'Toni Morrison' },
    ],
  },
  {
    category: 'Science Fiction',
    items: [
      { title: 'Dune', author: 'Frank Herbert' },
      { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin' },
    ],
  },
  {
    category: 'Mystery & Suspense',
    items: [
      { title: 'Gone Girl', author: 'Gillian Flynn' },
      { title: 'The Thursday Murder Club', author: 'Richard Osman' },
    ],
  },
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/books', (req, res) => {
  try {
    res.json(books);
  } catch (error) {
    console.error('GET /api/books failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

const server = app.listen(process.env.PORT || 3001, () => {
  console.log('Server ready');
});

process.on('SIGTERM', () => {
  server.close();
});
