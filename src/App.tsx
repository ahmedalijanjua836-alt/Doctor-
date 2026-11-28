import { useEffect, useMemo, useState } from 'react';
import {
  ARTICLES,
  Department,
  INITIAL_COMMENTS,
  PHYSICIANS,
  Physician,
  ReaderComment,
} from './data/hospitalJournalData';
import { Header } from './components/Header';
import { HeroLeadStory } from './components/HeroLeadStory';
import { InstitutionalUtilityStrip } from './components/InstitutionalUtilityStrip';
import { FeaturedGrid } from './components/FeaturedGrid';
import {
  ArticleArchive,
  FilterSelection,
  SortOrder,
} from './components/ArticleArchive';
import { PhysicianBoard } from './components/PhysicianBoard';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { ArticleReader } from './components/ArticleReader';
import { ConsultationModal } from './components/ConsultationModal';

const SAVED_STORAGE_KEY = 'alderbrook_saved_articles_v1';
const COMMENTS_STORAGE_KEY = 'alderbrook_article_comments_v1';

export default function App() {
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterSelection>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [commentsByArticle, setCommentsByArticle] = useState<
    Record<string, ReaderComment[]>
  >(() => {
    try {
      const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_COMMENTS;
    } catch {
      return INITIAL_COMMENTS;
    }
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPhysician, setBookingPhysician] = useState<Physician | undefined>(
    undefined
  );

  // Persist saved articles & comments
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        COMMENTS_STORAGE_KEY,
        JSON.stringify(commentsByArticle)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [commentsByArticle]);

  // Sync URL hash for direct article reading
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#article=')) {
        const id = hash.replace('#article=', '');
        if (ARTICLES.some((a) => a.id === id)) {
          setActiveArticleId(id);
          return;
        }
      }
      setActiveArticleId(null);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const physiciansById = useMemo(() => {
    const map: Record<string, Physician> = {};
    for (const p of PHYSICIANS) {
      map[p.id] = p;
    }
    return map;
  }, []);

  const articleCountsByPhysician = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of ARTICLES) {
      counts[a.authorId] = (counts[a.authorId] || 0) + 1;
    }
    return counts;
  }, []);

  const leadArticle = useMemo(
    () => ARTICLES.find((a) => a.tier === 'lead') || ARTICLES[0],
    []
  );

  const featuredArticles = useMemo(
    () => ARTICLES.filter((a) => a.tier === 'featured'),
    []
  );

  const filteredArchiveArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = ARTICLES.filter((article) => {
      if (activeFilter === 'Saved' && !savedIds.includes(article.id)) {
        return false;
      }
      if (
        activeFilter !== 'All' &&
        activeFilter !== 'Saved' &&
        article.department !== activeFilter
      ) {
        return false;
      }
      if (selectedAuthorId && article.authorId !== selectedAuthorId) {
        return false;
      }
      if (q) {
        const author = physiciansById[article.authorId];
        const haystack = [
          article.title,
          article.deck,
          article.department,
          article.accessionCode,
          author?.name ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortOrder === 'shortest') {
        return a.readTimeMinutes - b.readTimeMinutes;
      }
      if (sortOrder === 'longest') {
        return b.readTimeMinutes - a.readTimeMinutes;
      }
      return b.publishedIso.localeCompare(a.publishedIso);
    });
  }, [
    activeFilter,
    savedIds,
    selectedAuthorId,
    searchQuery,
    sortOrder,
    physiciansById,
  ]);

  const activeArticle = useMemo(
    () => ARTICLES.find((a) => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameDept = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.department === activeArticle.department
    );
    const others = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.department !== activeArticle.department
    );
    return [...sameDept, ...others].slice(0, 3);
  }, [activeArticle]);

  const handleOpenArticle = (articleId: string) => {
    setActiveArticleId(articleId);
    window.history.pushState(null, '', `#article=${articleId}`);
  };

  const handleNavigateHome = () => {
    setActiveArticleId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeArticleId) {
      setActiveArticleId(null);
      window.history.pushState(null, '', window.location.pathname);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const handleSelectAuthorFilter = (authorId: string) => {
    setSelectedAuthorId(authorId);
    setActiveFilter('All');
    handleScrollToSection('clinical-archive');
  };

  const handleSelectDepartmentFooter = (dept: Department) => {
    setActiveFilter(dept);
    setSelectedAuthorId(null);
    handleScrollToSection('clinical-archive');
  };

  const handleOpenBooking = (physician?: Physician) => {
    setBookingPhysician(physician);
    setBookingModalOpen(true);
  };

  const handleAddComment = (
    articleId: string,
    authorName: string,
    roleOrContext: string,
    body: string
  ) => {
    const newComment: ReaderComment = {
      id: `c-${Date.now()}`,
      articleId,
      authorName,
      roleOrContext,
      createdAt: 'Just now',
      body,
    };
    setCommentsByArticle((prev) => ({
      ...prev,
      [articleId]: [newComment, ...(prev[articleId] || [])],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        onNavigateHome={handleNavigateHome}
        onScrollToSection={handleScrollToSection}
        onOpenBooking={() => handleOpenBooking(undefined)}
      />

      <main className="flex-1">
        {activeArticle ? (
          <ArticleReader
            article={activeArticle}
            author={physiciansById[activeArticle.authorId]}
            relatedArticles={relatedArticles}
            physiciansById={physiciansById}
            isSaved={savedIds.includes(activeArticle.id)}
            comments={commentsByArticle[activeArticle.id] || []}
            onBack={handleNavigateHome}
            onToggleSave={handleToggleSave}
            onOpenArticle={handleOpenArticle}
            onBookWithPhysician={(doc) => handleOpenBooking(doc)}
            onAddComment={handleAddComment}
          />
        ) : (
          <>
            <HeroLeadStory
              article={leadArticle}
              author={physiciansById[leadArticle.authorId]}
              isSaved={savedIds.includes(leadArticle.id)}
              onOpenArticle={handleOpenArticle}
              onToggleSave={handleToggleSave}
              onSelectAuthor={handleSelectAuthorFilter}
            />

            <InstitutionalUtilityStrip />

            <FeaturedGrid
              articles={featuredArticles}
              physiciansById={physiciansById}
              savedIds={savedIds}
              onOpenArticle={handleOpenArticle}
              onToggleSave={handleToggleSave}
              onSelectAuthor={handleSelectAuthorFilter}
            />

            <ArticleArchive
              articles={filteredArchiveArticles}
              physiciansById={physiciansById}
              savedIds={savedIds}
              activeFilter={activeFilter}
              onChangeFilter={setActiveFilter}
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              sortOrder={sortOrder}
              onChangeSort={setSortOrder}
              selectedAuthorId={selectedAuthorId}
              onClearAuthorFilter={() => setSelectedAuthorId(null)}
              onOpenArticle={handleOpenArticle}
              onToggleSave={handleToggleSave}
              onSelectAuthor={handleSelectAuthorFilter}
            />

            <PhysicianBoard
              physicians={PHYSICIANS}
              articleCounts={articleCountsByPhysician}
              onFilterByPhysician={handleSelectAuthorFilter}
              onBookWithPhysician={(doc) => handleOpenBooking(doc)}
            />

            <NewsletterSection />
          </>
        )}
      </main>

      <Footer
        onSelectDepartment={handleSelectDepartmentFooter}
        onNavigateHome={handleNavigateHome}
        onOpenBooking={() => handleOpenBooking(undefined)}
      />

      <ConsultationModal
        isOpen={bookingModalOpen}
        initialPhysician={bookingPhysician}
        physicians={PHYSICIANS}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
