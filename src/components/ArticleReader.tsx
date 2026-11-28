import { useEffect, useState, FormEvent } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Link2,
  Printer,
  Calendar,
} from 'lucide-react';
import {
  Article,
  Physician,
  ReaderComment,
} from '../data/hospitalJournalData';
import { EditorialImage } from './EditorialImage';

interface ArticleReaderProps {
  article: Article;
  author?: Physician;
  relatedArticles: Article[];
  physiciansById: Record<string, Physician>;
  isSaved: boolean;
  comments: ReaderComment[];
  onBack: () => void;
  onToggleSave: (articleId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onBookWithPhysician: (physician?: Physician) => void;
  onAddComment: (
    articleId: string,
    authorName: string,
    roleOrContext: string,
    body: string
  ) => void;
}

export function ArticleReader({
  article,
  author,
  relatedArticles,
  physiciansById,
  isSaved,
  comments,
  onBack,
  onToggleSave,
  onOpenArticle,
  onBookWithPhysician,
  onAddComment,
}: ArticleReaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [largeType, setLargeType] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [commentName, setCommentName] = useState('');
  const [commentContext, setCommentContext] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [article.id]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/#article=${article.id}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentBody.trim()) {
      setCommentError('Please enter your name and your question or reflection.');
      return;
    }
    setCommentError('');
    onAddComment(
      article.id,
      commentName.trim(),
      commentContext.trim() || 'Community Reader',
      commentBody.trim()
    );
    setCommentName('');
    setCommentContext('');
    setCommentBody('');
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 4000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Reading Depth Progress Line */}
      <div
        className="fixed top-16 left-0 right-0 h-0.5 bg-slate-100 z-30"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#0F2D4A] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Article Action Toolbar */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#0F2D4A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden sm:inline font-mono text-xs text-slate-400 mr-2">
              {article.accessionCode}
            </span>

            <button
              type="button"
              onClick={() => setLargeType((prev) => !prev)}
              aria-pressed={largeType}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {largeType ? 'Text: Large' : 'Text: Standard'}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSaved
                  ? 'bg-[#0F2D4A] text-white border-[#0F2D4A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F2D4A]" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <header className="max-w-3xl pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-4">
            <span className="text-[#0F2D4A] font-semibold">
              {article.department}
            </span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>Peer-reviewed by {article.reviewerName}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-slate-900 leading-[1.15] tracking-tight text-balance mb-5">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-7">
            {article.deck}
          </p>

          {author && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
              <div className="flex items-center gap-3.5">
                {author.portrait ? (
                  <img
                    src={author.portrait}
                    alt={`${author.name}, ${author.credentials}`}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-serif text-sm font-semibold text-[#0F2D4A] shrink-0">
                    {author.initials}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {author.name}, {author.credentials}
                  </p>
                  <p className="text-xs text-slate-500">
                    {author.role} · {author.clinicLocation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookWithPhysician(author)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F2D4A] bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Consult with {author.name}</span>
              </button>
            </div>
          )}
        </header>

        {/* Optional Editorial Figure */}
        {article.image && (
          <figure className="my-10">
            <div className="border border-slate-200 bg-slate-100 overflow-hidden max-h-[540px]">
              <EditorialImage
                src={article.image}
                alt={article.imageAlt || article.title}
                title={article.title}
                department={article.department}
                aspectClass="aspect-[16/9]"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="mt-2.5 text-xs font-serif italic text-slate-500">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Pattern D: 70% Narrative / 30% Margin Notes Asymmetric Canvas */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Reading Column */}
          <div className="lg:col-span-8">
            <div className="max-w-[68ch]">
              {article.sections.map((section, sectionIdx) => (
                <section key={section.id} className={sectionIdx > 0 ? 'mt-10' : ''}>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900 tracking-tight mb-4">
                    {section.heading}
                  </h2>

                  <div className="space-y-5">
                    {section.paragraphs.map((paragraph, pIdx) => {
                      const isOpening = sectionIdx === 0 && pIdx === 0;
                      return (
                        <p
                          key={pIdx}
                          className={`text-slate-700 leading-[1.78] ${
                            largeType ? 'text-lg sm:text-[1.1875rem]' : 'text-base sm:text-[1.0625rem]'
                          } ${
                            isOpening
                              ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-slate-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                              : ''
                          }`}
                        >
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>

                  {/* Mobile inline margin note */}
                  {section.marginNote && (
                    <aside className="lg:hidden my-6 py-4 border-y border-slate-200 bg-slate-50 px-4">
                      <p className="text-xs font-mono text-[#0F2D4A] mb-1">
                        {section.marginNote.label}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {section.marginNote.text}
                      </p>
                    </aside>
                  )}

                  {/* Insert Pull Quote after first section */}
                  {sectionIdx === 0 && (
                    <blockquote className="my-10 py-6 border-y border-slate-200">
                      <p className="font-serif italic text-xl sm:text-2xl text-slate-900 leading-snug">
                        “{article.pullQuote}”
                      </p>
                      {author && (
                        <footer className="mt-3 text-xs font-medium text-slate-500">
                          — {author.name}, {author.credentials}
                        </footer>
                      )}
                    </blockquote>
                  )}
                </section>
              ))}

              {/* Citations & Medical Disclaimer */}
              <section
                aria-labelledby="citations-heading"
                className="mt-12 pt-8 border-t border-slate-200"
              >
                <h3
                  id="citations-heading"
                  className="font-serif text-lg font-semibold text-slate-900 mb-4"
                >
                  Clinical References &amp; Citations
                </h3>
                <ol className="space-y-2.5 list-decimal list-inside text-xs text-slate-600 leading-relaxed">
                  {article.citations.map((citation, idx) => (
                    <li key={idx}>{citation}</li>
                  ))}
                </ol>

                <p className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                  Medical Notice: Content in Alderbrook Health Journal is prepared for patient education and does not replace individualized clinical evaluation. If you are experiencing acute chest pain, shortness of breath, or neurological deficits, call emergency services or visit our 24-hour Urgent Pavilion.
                </p>
              </section>

              {/* Reader Questions & Reflections */}
              <section
                aria-labelledby="reader-discussion-heading"
                className="mt-12 pt-8 border-t border-slate-200"
              >
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h3
                    id="reader-discussion-heading"
                    className="font-serif text-xl font-semibold text-slate-900"
                  >
                    Patient Questions &amp; Reflections
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {comments.length} {comments.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                {comments.length > 0 && (
                  <div className="space-y-6 mb-8">
                    {comments.map((c) => (
                      <div
                        key={c.id}
                        className="border border-slate-200 bg-slate-50/70 p-5"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                          <span className="font-semibold text-slate-900">
                            {c.authorName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{c.roleOrContext}</span>
                          <span aria-hidden="true">·</span>
                          <span>{c.createdAt}</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {c.body}
                        </p>

                        {c.physicianReply && (
                          <div className="mt-4 pt-4 border-t border-slate-200">
                            <p className="text-xs font-semibold text-[#0F2D4A] mb-1">
                              Editorial Response · {c.physicianReply.physicianName}
                            </p>
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {c.physicianReply.replyText}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={handleCommentSubmit}
                  className="border border-slate-200 bg-white p-6 space-y-4"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    Ask a question or share a reflection
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="comment-name"
                        className="block text-xs font-medium text-slate-600 mb-1"
                      >
                        Your Name
                      </label>
                      <input
                        id="comment-name"
                        type="text"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        placeholder="e.g., Elena Brooks"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comment-context"
                        className="block text-xs font-medium text-slate-600 mb-1"
                      >
                        Context (optional)
                      </label>
                      <input
                        id="comment-context"
                        type="text"
                        value={commentContext}
                        onChange={(e) => setCommentContext(e.target.value)}
                        placeholder="e.g., Patient, Caregiver, Clinician"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="comment-body"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      Question or Comment
                    </label>
                    <textarea
                      id="comment-body"
                      rows={3}
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                      placeholder="Write a question for our editorial physicians..."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]"
                    />
                  </div>
                  {commentError && (
                    <p className="text-xs text-red-700" role="alert">
                      {commentError}
                    </p>
                  )}
                  {commentSubmitted && (
                    <p className="text-xs text-[#0F2D4A] font-medium" role="status">
                      Your reflection has been added to this article’s discussion.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors cursor-pointer"
                  >
                    Post Reflection
                  </button>
                </form>
              </section>
            </div>
          </div>

          {/* Right Margin Column (30% on desktop) */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-mono text-[#0F2D4A] mb-2">
                KEY CLINICAL TAKEAWAYS
              </p>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {article.keyTakeaways.map((point, index) => (
                  <li key={index} className="flex gap-2.5">
                    <span className="font-mono text-xs text-slate-400 pt-0.5 tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {article.sections
              .filter((s) => Boolean(s.marginNote))
              .map((section) => (
                <div
                  key={section.id}
                  className="hidden lg:block border-t border-slate-200 pt-4"
                >
                  <p className="text-xs font-mono text-[#0F2D4A] mb-1.5">
                    {section.marginNote!.label}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {section.marginNote!.text}
                  </p>
                </div>
              ))}

            <div className="border border-slate-200 bg-white p-6">
              <p className="text-xs font-medium text-slate-500 mb-1">
                Need Personal Guidance?
              </p>
              <h3 className="font-serif text-lg font-semibold text-slate-900 mb-2">
                Schedule With {article.department}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                In-person clinic visits and same-week telehealth consultations are available at Alderbrook Medical Center.
              </p>
              <button
                type="button"
                onClick={() => onBookWithPhysician(author)}
                className="w-full px-4 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] rounded-md hover:bg-[#17416B] transition-colors cursor-pointer"
              >
                Request Appointment
              </button>
            </div>
          </aside>
        </div>

        {/* Related Reading */}
        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-reading-heading"
            className="mt-16 pt-10 border-t border-slate-200"
          >
            <h2
              id="related-reading-heading"
              className="font-serif text-2xl font-semibold text-slate-900 mb-6"
            >
              Continue Reading in the Journal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => {
                const relAuthor = physiciansById[rel.authorId];
                return (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onOpenArticle(rel.id)}
                    className="text-left border border-slate-200 bg-slate-50 p-5 hover:border-slate-300 hover:bg-white transition-colors cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-[#0F2D4A]">
                          {rel.department}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{rel.readTimeMinutes} min</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-slate-900 leading-snug mb-2">
                        {rel.title}
                      </h3>
                    </div>
                    {relAuthor && (
                      <p className="text-xs text-slate-500 pt-3 border-t border-slate-200/70">
                        {relAuthor.name}, {relAuthor.credentials}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
