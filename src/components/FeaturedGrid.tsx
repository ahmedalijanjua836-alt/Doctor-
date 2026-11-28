import { Bookmark } from 'lucide-react';
import { Article, Physician } from '../data/hospitalJournalData';
import { EditorialImage } from './EditorialImage';

interface FeaturedGridProps {
  articles: Article[];
  physiciansById: Record<string, Physician>;
  savedIds: string[];
  onOpenArticle: (articleId: string) => void;
  onToggleSave: (articleId: string) => void;
  onSelectAuthor: (authorId: string) => void;
}

export function FeaturedGrid({
  articles,
  physiciansById,
  savedIds,
  onOpenArticle,
  onToggleSave,
  onSelectAuthor,
}: FeaturedGridProps) {
  return (
    <section
      id="featured-dispatches"
      className="bg-white border-b border-slate-200 py-12 lg:py-16"
      aria-labelledby="featured-dispatches-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5">
              Clinical Dispatches
            </p>
            <h2
              id="featured-dispatches-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight"
            >
              Recent Features Across Departments
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Long-form medical guidance reviewed by department chairs at Alderbrook Medical Center.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {articles.map((article) => {
            const author = physiciansById[article.authorId];
            const isSaved = savedIds.includes(article.id);

            return (
              <article
                key={article.id}
                className="flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="block w-full text-left overflow-hidden border border-slate-200 bg-slate-100 mb-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A]"
                  >
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      title={article.title}
                      department={article.department}
                      aspectClass="aspect-[4/3]"
                      className="group-hover:[&_img]:scale-[1.02]"
                    />
                  </button>

                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-semibold text-[#0F2D4A]">
                        {article.department}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTimeMinutes} min</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(article.id)}
                      aria-label={isSaved ? `Remove ${article.title} from saved` : `Save ${article.title}`}
                      aria-pressed={isSaved}
                      className="p-1.5 text-slate-400 hover:text-[#0F2D4A] transition-colors cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A]"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-[#0F2D4A] text-[#0F2D4A]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug text-balance mb-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="text-left hover:text-[#0F2D4A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {article.deck}
                  </p>
                </div>

                {author && (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectAuthor(author.id)}
                      className="text-xs font-medium text-slate-700 hover:text-[#0F2D4A] hover:underline underline-offset-4 transition-colors cursor-pointer truncate"
                    >
                      {author.name}, {author.credentials}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="text-xs font-medium text-[#0F2D4A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Read essay
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
