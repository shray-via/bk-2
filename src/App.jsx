import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Star } from 'lucide-react';
import BookCategory from './components/BookCategory';

const categories = [
  {
    name: 'Modern Classics',
    description: 'Timeless stories with unforgettable characters and elegant prose.',
    accent: 'from-brand-500 to-brand-700',
    books: [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        blurb: 'A glittering portrait of longing, wealth, and the illusion of the American dream.',
        rating: '4.7',
      },
      {
        title: 'Beloved',
        author: 'Toni Morrison',
        blurb: 'A haunting and lyrical novel about memory, love, and survival after slavery.',
        rating: '4.8',
      },
    ],
  },
  {
    name: 'Science Fiction',
    description: 'Visionary worlds, bold ideas, and stories that stretch the imagination.',
    accent: 'from-accent-500 to-accent-700',
    books: [
      {
        title: 'Dune',
        author: 'Frank Herbert',
        blurb: 'Epic politics, prophecy, and survival unfold on the desert planet Arrakis.',
        rating: '4.9',
      },
      {
        title: 'The Left Hand of Darkness',
        author: 'Ursula K. Le Guin',
        blurb: 'A thoughtful exploration of identity, culture, and diplomacy on a frozen world.',
        rating: '4.6',
      },
    ],
  },
  {
    name: 'Mystery & Suspense',
    description: 'Sharp twists, layered clues, and page-turning tension from start to finish.',
    accent: 'from-highlight-500 to-highlight-700',
    books: [
      {
        title: 'Gone Girl',
        author: 'Gillian Flynn',
        blurb: 'A razor-edged thriller about marriage, media spectacle, and hidden motives.',
        rating: '4.5',
      },
      {
        title: 'The Thursday Murder Club',
        author: 'Richard Osman',
        blurb: 'Four clever retirees turn their curiosity into a delightfully twisty investigation.',
        rating: '4.4',
      },
    ],
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-sand-50 text-ink-900">
      <section className="bg-gradient-to-br from-brand-600 via-brand-500 to-accent-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Curated reading inspiration
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Chapter Shelf
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Explore six standout books across three beloved categories. Built for readers who want a quick, beautiful way to discover what to read next.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#categories"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-brand-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sand-50"
              >
                Browse categories
              </a>
              <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-base text-white/90">
                <BookOpen className="h-5 w-5" />
                3 categories · 6 featured books
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: 'Handpicked titles', value: '6' },
            { label: 'Reader-favorite genres', value: '3' },
            { label: 'Average rating', value: '4.7' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className="rounded-3xl bg-white p-5 shadow-[0_18px_50px_-24px_rgba(58,42,31,0.35)]"
            >
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-500">{item.label}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="rounded-2xl bg-sand-100 p-3 text-brand-600">
                  <Star className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold tracking-tight text-ink-900">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Featured shelves</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">Three categories, two books each</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-600">
            Each shelf highlights a pair of books worth adding to your reading list, from literary landmarks to pulse-raising mysteries.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category, index) => (
            <BookCategory key={category.name} category={category} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
