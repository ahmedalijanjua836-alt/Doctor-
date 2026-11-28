import { ArrowRight, Bookmark } from 'lucide-react';
import { Article, Physician } from '../data/hospitalJournalData';
import { EditorialImage } from './EditorialImage';

interface HeroLeadStoryProps {
  article: Article;
  author?: Physician;
  isSaved: boolean;
  onOpenArticle: (articleId: string) => void;
  onToggleSave: (articleId: string) => void;
  onSelectAuthor: (authorId: string) => void;
}

export function HeroLeadStory({
  article,
  author,
  isSaved,
  onOpenArticle,
  onToggleSave,
  onSelectAuthor,
}: HeroLeadStoryProps) {
  return (
    <section
      id="lead-story"
      className="bg-white border-b border-slate-200"
      aria-labelledby="lead-story-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-4">
                <span className="text-[#0F2D4A] font-semibold">
                  {article.department}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-400">{article.accessionCode}</span>
              </div>

              <h1
                id="lead-story-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-slate-900 leading-[1.15] tracking-tight text-balance mb-5"
              >
                {article.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                {article.deck}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-6">
              {author && (
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectAuthor(author.id)}
                    className="group flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A] rounded-md"
                  >
                    {author.portrait ? (
                      <img
                        src={author.portrait}
                        alt={`${author.name}, ${author.credentials}`}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-serif font-semibold text-slate-700 shrink-0">
                        {author.initials}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0F2D4A] transition-colors">
                        {author.name}, {author.credentials}
                      </p>
                      <p className="text-xs text-slate-500">
                        {author.role}
                      </p>
                    </div>
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F2D4A]"
                >
                  <span>Read Full Essay</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(article.id)}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A] ${
                    isSaved
                      ? 'bg-slate-100 border-slate-300 text-[#0F2D4A]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isSaved ? 'fill-[#0F2D4A] text-[#0F2D4A]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved' : 'Save Article'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Architectural Feature Photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <button
              type="button"
              onClick={() => onOpenArticle(article.id)}
              className="group block w-full flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A] rounded-sm"
            >
              <div className="w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] overflow-hidden border border-slate-200 bg-slate-100">
                <EditorialImage
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  title={article.title}
                  department={article.department}
                  aspectClass="w-full h-full"
                  className="lg:h-full group-hover:[&_img]:scale-[1.015]"
                />
              </div>
            </button>
            {article.imageCaption && (
              <p className="mt-2.5 text-xs font-serif italic text-slate-500">
                {article.imageCaption}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
