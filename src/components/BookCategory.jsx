import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Star } from 'lucide-react';

export default function BookCategory({ category, index }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_-28px_rgba(58,42,31,0.45)]"
    >
      <div className={`bg-gradient-to-r ${category.accent} p-6 text-white`}>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
            <BookMarked className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{category.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/85">{category.description}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {category.books.map((book) => (
          <article key={book.title} className="rounded-3xl bg-sand-50 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-xl font-semibold tracking-tight text-ink-900">{book.title}</h4>
                <p className="mt-1 text-base text-ink-600">by {book.author}</p>
              </div>
              <div className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-full bg-white px-3 py-2 text-sm font-semibold text-highlight-700 shadow-sm">
                <Star className="h-4 w-4 fill-current" />
                {book.rating}
              </div>
            </div>
            <p className="mt-4 text-base leading-relaxed text-ink-700">{book.blurb}</p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
