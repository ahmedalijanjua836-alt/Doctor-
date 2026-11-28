import { Search, X, Bookmark, ArrowUpRight } from 'lucide-react';
import {
  Article,
  DEPARTMENTS,
  Department,
  Physician,
} from '../data/hospitalJournalData';

export type FilterSelection = 'All' | 'Saved' | Department;
export type SortOrder = 'newest' | 'shortest' | 'longest';

interface ArticleArchiveProps {
  articles: Article[];
  physiciansById: Record<string, Physician>;
  savedIds: string[];
  activeFilter: FilterSelection;
  onChangeFilter: (filter: FilterSelection) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  sortOrder: SortOrder;
  onChangeSort: (sort: SortOrder) => void;
  selectedAuthorId: string | null;
  onClearAuthorFilter: () => void;
  onOpenArticle: (articleId: string) => void;
  onToggleSave: (articleId: string) => void;
  onSelectAuthor: (authorId: string) => void;
}

export function ArticleArchive({
  articles,
  physiciansById,
  savedIds,
  activeFilter,
  onChangeFilter,
  searchQuery,
  onChangeSearch,
  sortOrder,
  onChangeSort,
  selectedAuthorId,
  onClearAuthorFilter,
  onOpenArticle,
  onToggleSave,
  onSelectAuthor,
}: ArticleArchiveProps) {
  const selectedAuthor = selectedAuthorId ? physiciansById[selectedAuthorId] : undefined;

  const filterTabs: { id: FilterSelection; label: string }[] = [
    { id: 'All', label: 'All Topics' },
    ...DEPARTMENTS.map((dept) => ({ id: dept as FilterSelection, label: dept })),
    { id: 'Saved', label: `Saved (${savedIds.length})` },
  ];

  const handleReset = () => {
    onChangeFilter('All');
    onChangeSearch('');
    onClearAuthorFilter();
  };

  return (
    <section
      id="clinical-archive"
      className="bg-slate-50 border-b border-slate-200 py-12 lg:py-16"
      aria-labelledby="clinical-archive-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5">
              Clinical Archive &amp; Patient Guides
            </p>
            <h2
              id="clinical-archive-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight"
            >
              Browse by Medical Specialty
            </h2>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Search topics, conditions, doctors..."
                aria-label="Search clinical articles"
                className="w-full sm:w-64 pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A] focus:border-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <label className="sr-only" htmlFor="archive-sort">
              Sort articles
            </label>
            <select
              id="archive-sort"
              value={sortOrder}
              onChange={(e) => onChangeSort(e.target.value as SortOrder)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A] cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="shortest">Shortest Read</option>
              <option value="longest">Longest Read</option>
            </select>
          </div>
        </div>

        {/* Interactive Specialty Filter Tabs */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="Filter articles by medical department"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2D4A] ${
                    isActive
                      ? 'bg-[#0F2D4A] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {articles.length} {articles.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {/* Active Physician Filter Banner (if filtered by clicking an author) */}
        {selectedAuthor && (
          <div className="mt-5 px-4 py-3 bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-700">
              Filtered by author:{' '}
              <span className="font-semibold text-slate-900">
                {selectedAuthor.name}, {selectedAuthor.credentials}
              </span>{' '}
              <span className="text-slate-500">({selectedAuthor.department})</span>
            </p>
            <button
              type="button"
              onClick={onClearAuthorFilter}
              className="text-xs font-medium text-[#0F2D4A] hover:underline underline-offset-4 cursor-pointer"
            >
              Show all authors
            </button>
          </div>
        )}

        {/* Archive List / Empty State */}
        {articles.length === 0 ? (
          <div className="mt-8 bg-white border border-slate-200 p-10 text-center">
            <p className="font-serif text-xl font-semibold text-slate-900 mb-2">
              {activeFilter === 'Saved'
                ? 'Your saved reading list is empty'
                : 'No matching clinical articles found'}
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
              {activeFilter === 'Saved'
                ? 'Bookmark any clinical essay or patient guide to keep it handy for offline reference or your next visit.'
                : 'Try adjusting your search keywords or clearing the active specialty filter.'}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors cursor-pointer"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => {
              const author = physiciansById[article.authorId];
              const isSaved = savedIds.includes(article.id);

              return (
                <article
                  key={article.id}
                  className="bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-semibold text-[#0F2D4A]">
                          {article.department}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">
                        {article.accessionCode}
                      </span>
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

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {article.deck}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {author ? (
                      <button
                        type="button"
                        onClick={() => onSelectAuthor(author.id)}
                        className="text-xs font-medium text-slate-700 hover:text-[#0F2D4A] hover:underline underline-offset-4 truncate cursor-pointer"
                      >
                        {author.name}, {author.credentials}
                      </button>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSave(article.id)}
                        aria-label={isSaved ? `Remove ${article.title} from saved` : `Save ${article.title}`}
                        aria-pressed={isSaved}
                        className="p-1.5 text-slate-400 hover:text-[#0F2D4A] transition-colors cursor-pointer rounded-sm"
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-[#0F2D4A] text-[#0F2D4A]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D4A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Read</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
