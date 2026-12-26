import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FilePlus2,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Newspaper,
  Package,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { EventsManager } from '@/components/studio/EventsManager';
import { GearManager } from '@/components/studio/GearManager';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import {
  getRepoJson,
  putRepoJson,
  verifyGithubToken,
  type GithubUserInfo,
} from '@/services/admin/githubApi';
import type { Article, CategorySlug, GearProduct, MarathonEvent } from '@/types';
import { usePageSeo } from '@/utils/seo';

interface JsonPayload {
  generatedAt?: string;
  summaries?: unknown[];
  articles: Article[];
}

interface EventsPayload {
  generatedAt?: string;
  events: MarathonEvent[];
}

interface ProductsPayload {
  generatedAt?: string;
  products: GearProduct[];
}

type StudioTab = 'overview' | 'pending' | 'published' | 'events' | 'gear' | 'editor';

const TOKEN_STORAGE_KEY = 'pace_studio_token';
const CATEGORIES: CategorySlug[] = [
  'news',
  'marathons',
  'gear',
  'training',
  'trail',
  'nutrition',
  'technology',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function emptyArticle(): Article {
  const today = new Date().toISOString().slice(0, 10);
  const stamp = Date.now().toString(36);
  return {
    id: `pace-${stamp}`,
    slug: `pace-article-${stamp}`,
    category: 'news',
    title: { en: '', fr: '' },
    excerpt: { en: '', fr: '' },
    author: 'PACE Editorial',
    publishedAt: today,
    readingTimeMinutes: 4,
    imageUrl: '',
    imageAlt: { en: '', fr: '' },
    isDemo: false,
    status: 'verified',
    originalLanguage: 'fr',
    sourceId: 'pace-editorial',
    sourceName: 'PACE MAGAZINE',
    sections: [
      {
        heading: { en: '', fr: '' },
        paragraphs: [{ en: '', fr: '' }],
      },
    ],
  };
}

export function StudioPage() {
  usePageSeo({
    title: 'PACE Studio — Admin',
    description: 'Private editorial dashboard for PACE MAGAZINE.',
    path: '/studio',
    noIndex: true,
  });

  const [tokenInput, setTokenInput] = useState('');
  const [token, setToken] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [user, setUser] = useState<GithubUserInfo | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [tab, setTab] = useState<StudioTab>('overview');
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null,
  );

  const [pendingPayload, setPendingPayload] = useState<JsonPayload>({ articles: [] });
  const [pendingSha, setPendingSha] = useState('');
  const [publishedPayload, setPublishedPayload] = useState<JsonPayload>({ articles: [] });
  const [publishedSha, setPublishedSha] = useState('');
  const [publicPublishedSha, setPublicPublishedSha] = useState('');
  const [eventsPayload, setEventsPayload] = useState<EventsPayload>({ events: [] });
  const [eventsSha, setEventsSha] = useState('');
  const [productsPayload, setProductsPayload] = useState<ProductsPayload>({ products: [] });
  const [productsSha, setProductsSha] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState<Article>(() => emptyArticle());
  const [editingOrigin, setEditingOrigin] = useState<'new' | 'published' | 'pending'>('new');

  const loadAllFiles = useCallback(async (activeToken: string) => {
    setIsLoadingData(true);
    setBanner(null);
    try {
      const [pend, pub, pubPublic, evts, prods] = await Promise.all([
        getRepoJson<JsonPayload>('src/data/pendingArticles.json', activeToken),
        getRepoJson<JsonPayload>('src/data/publishedArticles.json', activeToken),
        getRepoJson<JsonPayload>('public/data/publishedArticles.json', activeToken),
        getRepoJson<EventsPayload>('src/data/events.json', activeToken),
        getRepoJson<ProductsPayload>('src/data/products.json', activeToken),
      ]);
      setPendingPayload(pend.data);
      setPendingSha(pend.sha);
      setPublishedPayload(pub.data);
      setPublishedSha(pub.sha);
      setPublicPublishedSha(pubPublic.sha);
      setEventsPayload(evts.data);
      setEventsSha(evts.sha);
      setProductsPayload(prods.data);
      setProductsSha(prods.sha);
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur de chargement.',
      });
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!token || user) return;
    let active = true;
    void verifyGithubToken(token)
      .then(async (info) => {
        if (!active) return;
        setUser(info);
        await loadAllFiles(token);
      })
      .catch(() => {
        if (!active) return;
        try {
          window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        } catch {
          // ignore
        }
        setToken('');
      });
    return () => {
      active = false;
    };
  }, [loadAllFiles, token, user]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = tokenInput.trim();
    if (!cleaned) return;
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const info = await verifyGithubToken(cleaned);
      try {
        window.sessionStorage.setItem(TOKEN_STORAGE_KEY, cleaned);
      } catch {
        // ignore
      }
      setToken(cleaned);
      setUser(info);
      setTokenInput('');
      await loadAllFiles(cleaned);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Connexion impossible.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setUser(null);
    setBanner(null);
  };

  const syncPublished = async (nextArticles: Article[], message: string) => {
    const payload: JsonPayload = {
      generatedAt: new Date().toISOString(),
      articles: nextArticles,
    };
    const newPubSha = await putRepoJson(
      'src/data/publishedArticles.json',
      payload,
      publishedSha,
      message,
      token,
    );
    const verifiedOnly: JsonPayload = {
      generatedAt: payload.generatedAt,
      articles: nextArticles.filter((a) => a.status === 'verified'),
    };
    const newPublicSha = await putRepoJson(
      'public/data/publishedArticles.json',
      verifiedOnly,
      publicPublishedSha,
      `${message} (sync public)`,
      token,
    );
    setPublishedPayload(payload);
    setPublishedSha(newPubSha);
    setPublicPublishedSha(newPublicSha);
  };

  const handleApprovePending = async (article: Article) => {
    if (!token) return;
    setIsSaving(true);
    setBanner(null);
    try {
      const approved: Article = { ...article, status: 'verified', isDemo: false };
      const nextPendingArticles = pendingPayload.articles.filter(
        (a) => a.id !== article.id,
      );
      const nextPublishedArticles = [
        approved,
        ...publishedPayload.articles.filter((a) => a.id !== article.id),
      ];

      const nextPendingPayload: JsonPayload = {
        ...pendingPayload,
        articles: nextPendingArticles,
      };
      const newPendingSha = await putRepoJson(
        'src/data/pendingArticles.json',
        nextPendingPayload,
        pendingSha,
        `editorial(approve): ${article.id}`,
        token,
      );
      setPendingPayload(nextPendingPayload);
      setPendingSha(newPendingSha);

      await syncPublished(nextPublishedArticles, `editorial(publish): ${article.id}`);
      setBanner({
        type: 'ok',
        text: `Article approuvé et publié ! Cloudflare reconstruit le site (~1 min).`,
      });
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur lors de l’approbation.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRejectPending = async (article: Article) => {
    if (!token) return;
    setIsSaving(true);
    setBanner(null);
    try {
      const nextPendingArticles = pendingPayload.articles.map((a) =>
        a.id === article.id ? { ...a, status: 'rejected' as const } : a,
      );
      const nextPendingPayload: JsonPayload = {
        ...pendingPayload,
        articles: nextPendingArticles,
      };
      const newSha = await putRepoJson(
        'src/data/pendingArticles.json',
        nextPendingPayload,
        pendingSha,
        `editorial(reject): ${article.id}`,
        token,
      );
      setPendingPayload(nextPendingPayload);
      setPendingSha(newSha);
      setBanner({ type: 'ok', text: `Article refusé (${article.id}).` });
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur lors du refus.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePublished = async (article: Article) => {
    if (!token) return;
    setIsSaving(true);
    setBanner(null);
    try {
      const next = publishedPayload.articles.filter((a) => a.id !== article.id);
      await syncPublished(next, `editorial(delete): ${article.id}`);
      setBanner({ type: 'ok', text: `Article retiré de la publication.` });
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur de suppression.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveEditor = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) return;
    const titleEn = draft.title.en.trim();
    const titleFr = draft.title.fr.trim();
    if (!titleEn && !titleFr) {
      setBanner({ type: 'error', text: 'Ajoutez au moins un titre (FR ou EN).' });
      return;
    }

    setIsSaving(true);
    setBanner(null);
    try {
      const normalized: Article = {
        ...draft,
        slug: draft.slug.trim() || slugify(titleEn || titleFr),
        imageAlt: {
          en: draft.imageAlt.en.trim() || titleEn || titleFr,
          fr: draft.imageAlt.fr.trim() || titleFr || titleEn,
        },
        status: 'verified',
        isDemo: false,
      };

      const nextPublished = [
        normalized,
        ...publishedPayload.articles.filter((a) => a.id !== normalized.id),
      ];
      await syncPublished(nextPublished, `editorial(save): ${normalized.id}`);

      if (editingOrigin === 'pending') {
        const nextPendingPayload: JsonPayload = {
          ...pendingPayload,
          articles: pendingPayload.articles.filter((a) => a.id !== normalized.id),
        };
        const newSha = await putRepoJson(
          'src/data/pendingArticles.json',
          nextPendingPayload,
          pendingSha,
          `editorial(dequeue): ${normalized.id}`,
          token,
        );
        setPendingPayload(nextPendingPayload);
        setPendingSha(newSha);
      }

      setBanner({
        type: 'ok',
        text: 'Article enregistré et publié sur GitHub ! Cloudflare met le site à jour (~1 min).',
      });
      setTab('published');
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur d’enregistrement.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveEvents = async (nextEvents: MarathonEvent[], commitMessage: string) => {
    setIsSaving(true);
    setBanner(null);
    try {
      const nextPayload: EventsPayload = {
        generatedAt: new Date().toISOString(),
        events: nextEvents,
      };
      const newSha = await putRepoJson(
        'src/data/events.json',
        nextPayload,
        eventsSha,
        commitMessage,
        token,
      );
      setEventsPayload(nextPayload);
      setEventsSha(newSha);
      setBanner({
        type: 'ok',
        text: 'Événements enregistrés sur GitHub ! Cloudflare met le site à jour (~1 min).',
      });
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur d’enregistrement.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveProducts = async (nextProducts: GearProduct[], commitMessage: string) => {
    setIsSaving(true);
    setBanner(null);
    try {
      const nextPayload: ProductsPayload = {
        generatedAt: new Date().toISOString(),
        products: nextProducts,
      };
      const newSha = await putRepoJson(
        'src/data/products.json',
        nextPayload,
        productsSha,
        commitMessage,
        token,
      );
      setProductsPayload(nextPayload);
      setProductsSha(newSha);
      setBanner({
        type: 'ok',
        text: 'Catalogue Gear enregistré sur GitHub ! Cloudflare met le site à jour (~1 min).',
      });
    } catch (error) {
      setBanner({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur d’enregistrement.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const pendingReviewList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pendingPayload.articles.filter((a) => {
      if (a.status !== 'pending_review') return false;
      if (!q) return true;
      return `${a.title.en} ${a.title.fr} ${a.sourceName} ${a.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [pendingPayload.articles, searchQuery]);

  const rejectedCount = pendingPayload.articles.filter(
    (a) => a.status === 'rejected',
  ).length;
  const publishedList = publishedPayload.articles;

  // Login Gate
  if (!user) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center py-12">
        <div className="w-full max-w-md border border-[#111111] bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#F36B32]">
            <Lock className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
              PACE STUDIO
            </span>
          </div>
          <h1 className="mt-3 font-[var(--font-display)] text-3xl font-black tracking-[-0.03em] text-[#111111]">
            Espace Admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#777777]">
            Connexion sécurisée via votre token GitHub privé (stocké uniquement
            dans la session de cet onglet — aucun mot de passe dans le code).
          </p>

          <form onSubmit={(e) => void handleLogin(e)} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="studio-token"
                className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111]"
              >
                GitHub Personal Access Token
              </label>
              <input
                id="studio-token"
                type="password"
                required
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="github_pat_..."
                className="mt-2 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {authError}
              </p>
            )}

            <Button
              type="submit"
              variant="accent"
              size="lg"
              className="w-full"
              disabled={isAuthenticating}
            >
              {isAuthenticating ? 'Vérification…' : 'Se connecter'}
            </Button>
          </form>

          <p className="mt-5 text-[11px] leading-relaxed text-[#777777]">
            Créez un token fine-grained avec permission{' '}
            <strong className="text-[#111111]">Contents: Read & Write</strong>{' '}
            sur le dépôt <strong className="text-[#111111]">pace-magazine-</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#F3F3F0] py-8 lg:py-12">
      <div className="editorial-container">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111] pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B32]">
              PACE STUDIO · ADMIN
            </p>
            <h1 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.03em] text-[#111111]">
              Tableau de bord éditorial
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 border border-[#deded9] bg-white px-3 py-1.5 text-xs">
              <img
                src={user.avatarUrl}
                alt={user.login}
                className="h-6 w-6 rounded-full"
              />
              <span className="font-bold text-[#111111]">{user.login}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={isLoadingData}
              onClick={() => void loadAllFiles(token)}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoadingData ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              Actualiser
            </Button>
            <Button variant="primary" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'overview'
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Aperçu
          </button>
          <button
            type="button"
            onClick={() => setTab('pending')}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'pending'
                ? 'border-[#F36B32] bg-[#F36B32] text-white'
                : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Inbox className="h-4 w-4" aria-hidden="true" />
            File RSS ({pendingPayload.articles.filter((a) => a.status === 'pending_review').length})
          </button>
          <button
            type="button"
            onClick={() => setTab('published')}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'published'
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            Publiés ({publishedList.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('events')}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'events'
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Événements ({eventsPayload.events.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('gear')}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'gear'
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            Gear ({productsPayload.products.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(emptyArticle());
              setEditingOrigin('new');
              setTab('editor');
            }}
            className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] ${
              tab === 'editor'
                ? 'border-[#F36B32] bg-[#F36B32] text-white'
                : 'border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white'
            }`}
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            Nouvel article
          </button>
        </div>

        {/* Status Banner */}
        {banner && (
          <div
            role="status"
            className={`mt-6 flex items-center gap-2 border-l-4 p-4 text-sm ${
              banner.type === 'ok'
                ? 'border-[#F36B32] bg-white text-[#111111]'
                : 'border-red-600 bg-red-50 text-red-800'
            }`}
          >
            {banner.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F36B32]" aria-hidden="true" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            )}
            <span>{banner.text}</span>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#deded9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">
                Articles publiés
              </p>
              <p className="mt-2 font-[var(--font-display)] text-4xl font-black text-[#111111]">
                {publishedList.length}
              </p>
            </div>
            <div className="border border-[#F36B32] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F36B32]">
                En attente RSS
              </p>
              <p className="mt-2 font-[var(--font-display)] text-4xl font-black text-[#111111]">
                {pendingPayload.articles.filter((a) => a.status === 'pending_review').length}
              </p>
            </div>
            <div className="border border-[#deded9] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">
                Refusés
              </p>
              <p className="mt-2 font-[var(--font-display)] text-4xl font-black text-[#111111]">
                {rejectedCount}
              </p>
            </div>
            <div className="border border-[#deded9] bg-[#111111] p-6 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F36B32]">
                Dernière collecte
              </p>
              <p className="mt-2 text-sm font-bold">
                {pendingPayload.generatedAt
                  ? pendingPayload.generatedAt.slice(0, 10)
                  : '—'}
              </p>
              <Link
                to="/news"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-[#F36B32]"
              >
                Voir /news <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setTab('events')}
              className="cursor-pointer border border-[#deded9] bg-white p-6 text-left transition-colors hover:border-[#111111]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">
                Événements
              </p>
              <p className="mt-2 font-[var(--font-display)] text-4xl font-black text-[#111111]">
                {eventsPayload.events.length}
              </p>
              <span className="mt-2 inline-block text-xs font-semibold text-[#F36B32]">
                Gérer le calendrier →
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTab('gear')}
              className="cursor-pointer border border-[#deded9] bg-white p-6 text-left transition-colors hover:border-[#111111]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">
                Produits Gear
              </p>
              <p className="mt-2 font-[var(--font-display)] text-4xl font-black text-[#111111]">
                {productsPayload.products.length}
              </p>
              <span className="mt-2 inline-block text-xs font-semibold text-[#F36B32]">
                Gérer le catalogue →
              </span>
            </button>
          </div>
        )}

        {/* EVENTS TAB */}
        {tab === 'events' && (
          <div className="mt-8">
            <EventsManager
              events={eventsPayload.events}
              isSaving={isSaving}
              onSaveEvents={handleSaveEvents}
            />
          </div>
        )}

        {/* GEAR TAB */}
        {tab === 'gear' && (
          <div className="mt-8">
            <GearManager
              products={productsPayload.products}
              isSaving={isSaving}
              onSaveProducts={handleSaveProducts}
            />
          </div>
        )}

        {/* PENDING RSS QUEUE */}
        {tab === 'pending' && (
          <div className="mt-8 space-y-5">
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrer par titre, source ou catégorie…"
                className="h-11 w-full border border-[#deded9] bg-white pl-10 pr-4 text-sm focus:border-[#111111] focus:outline-none"
              />
            </div>

            {pendingReviewList.length === 0 ? (
              <div className="border border-dashed border-[#deded9] bg-white p-10 text-center text-sm text-[#777777]">
                Aucun article RSS en attente de modération.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingReviewList.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between gap-4 border border-[#deded9] bg-white p-5 lg:flex-row lg:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <CategoryBadge variant="dark">{article.category}</CategoryBadge>
                        <CategoryBadge variant="outline">{article.sourceName}</CategoryBadge>
                        <span className="text-[11px] text-[#777777]">
                          {article.publishedAt}
                        </span>
                      </div>
                      <h2 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-[#111111]">
                        {article.title.fr || article.title.en}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs text-[#777777]">
                        {article.excerpt.fr || article.excerpt.en}
                      </p>
                      {article.originalUrl && (
                        <a
                          href={article.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F36B32] hover:underline"
                        >
                          Vérifier la source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button
                        variant="accent"
                        size="sm"
                        disabled={isSaving}
                        onClick={() => void handleApprovePending(article)}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Approuver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isSaving}
                        onClick={() => {
                          setDraft(article);
                          setEditingOrigin('pending');
                          setTab('editor');
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Éditer
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isSaving}
                        onClick={() => void handleRejectPending(article)}
                        className="border-red-300 text-red-700 hover:bg-red-600 hover:text-white"
                      >
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Refuser
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PUBLISHED ARTICLES */}
        {tab === 'published' && (
          <div className="mt-8 space-y-4">
            {publishedList.length === 0 ? (
              <div className="border border-dashed border-[#deded9] bg-white p-10 text-center text-sm text-[#777777]">
                Aucun article publié.
              </div>
            ) : (
              publishedList.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between gap-4 border border-[#deded9] bg-white p-5 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CategoryBadge variant="accent">Verified</CategoryBadge>
                      <CategoryBadge variant="dark">{article.category}</CategoryBadge>
                      <span className="text-[11px] text-[#777777]">
                        {article.sourceName} · {article.publishedAt}
                      </span>
                    </div>
                    <h2 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-[#111111]">
                      {article.title.fr || article.title.en}
                    </h2>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link
                      to={`/article/${article.slug}`}
                      className="inline-flex items-center gap-1 border border-[#deded9] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] hover:border-[#111111]"
                    >
                      Voir <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isSaving}
                      onClick={() => {
                        setDraft(article);
                        setEditingOrigin('published');
                        setTab('editor');
                      }}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Modifier
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isSaving}
                      onClick={() => void handleDeletePublished(article)}
                      className="border-red-300 text-red-700 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Retirer
                    </Button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* ARTICLE EDITOR */}
        {tab === 'editor' && (
          <form
            onSubmit={(e) => void handleSaveEditor(e)}
            className="mt-8 space-y-6 border border-[#deded9] bg-white p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Titre (FR)
                </label>
                <input
                  type="text"
                  value={draft.title.fr}
                  onChange={(e) =>
                    setDraft({ ...draft, title: { ...draft.title, fr: e.target.value } })
                  }
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Titre (EN)
                </label>
                <input
                  type="text"
                  value={draft.title.en}
                  onChange={(e) =>
                    setDraft({ ...draft, title: { ...draft.title, en: e.target.value } })
                  }
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Résumé (FR)
                </label>
                <textarea
                  rows={3}
                  value={draft.excerpt.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      excerpt: { ...draft.excerpt, fr: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full border border-[#deded9] bg-[#F3F3F0] p-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Résumé (EN)
                </label>
                <textarea
                  rows={3}
                  value={draft.excerpt.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      excerpt: { ...draft.excerpt, en: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full border border-[#deded9] bg-[#F3F3F0] p-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Catégorie
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value as CategorySlug })
                  }
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-white px-3 text-sm focus:border-[#111111] focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Date
                </label>
                <input
                  type="date"
                  value={draft.publishedAt}
                  onChange={(e) => setDraft({ ...draft, publishedAt: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Auteur
                </label>
                <input
                  type="text"
                  value={draft.author}
                  onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Source
                </label>
                <input
                  type="text"
                  value={draft.sourceName}
                  onChange={(e) => setDraft({ ...draft, sourceName: e.target.value })}
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  Image URL (droits vérifiés uniquement)
                </label>
                <input
                  type="url"
                  value={draft.imageUrl}
                  onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.14em]">
                  URL originale (optionnel)
                </label>
                <input
                  type="url"
                  value={draft.originalUrl ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, originalUrl: e.target.value || undefined })
                  }
                  placeholder="https://..."
                  className="mt-1.5 h-11 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#deded9] pt-5">
              <Button type="submit" variant="accent" size="lg" disabled={isSaving}>
                {isSaving ? 'Enregistrement…' : 'Enregistrer et publier'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setTab('published')}
              >
                Annuler
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default StudioPage;
