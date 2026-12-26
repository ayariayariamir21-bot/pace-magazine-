import { useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import type { DistanceFilter, EventDiscipline, MarathonEvent } from '@/types';

interface EventsManagerProps {
  events: MarathonEvent[];
  isSaving: boolean;
  onSaveEvents: (nextEvents: MarathonEvent[], commitMessage: string) => Promise<void>;
}

const DISTANCES: Array<Exclude<DistanceFilter, 'all'>> = [
  '10k',
  'half',
  'marathon',
  'ultra',
];
const DISCIPLINES: EventDiscipline[] = ['road', 'trail', 'ultra'];
const STATUSES: MarathonEvent['status'][] = ['open', 'upcoming', 'lottery'];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function createEmptyEvent(): MarathonEvent {
  const stamp = Date.now().toString(36);
  return {
    id: `evt-${stamp}`,
    slug: `event-${stamp}`,
    name: '',
    city: { en: '', fr: '' },
    country: { en: '', fr: '' },
    countryCode: 'FR',
    date: '2027-06-01',
    monthKey: '2027-06',
    monthLabel: { en: 'JUN 2027', fr: 'JUI 2027' },
    distance: { en: '42.195 km', fr: '42,195 km' },
    distanceCategory: 'marathon',
    discipline: 'road',
    raceType: { en: 'Road Marathon', fr: 'Marathon sur route' },
    elevation: '',
    series: { en: 'International', fr: 'International' },
    status: 'upcoming',
    description: { en: '', fr: '' },
    officialWebsiteNote: { en: '', fr: '' },
    officialUrl: '',
    registrationUrl: '',
    imageUrl: '',
    imageAlt: { en: '', fr: '' },
    isDemo: false,
  };
}

export function EventsManager({
  events,
  isSaving,
  onSaveEvents,
}: EventsManagerProps) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<MarathonEvent | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...events]
      .filter((evt) => {
        if (!q) return true;
        return `${evt.name} ${evt.city.en} ${evt.city.fr} ${evt.country.en} ${evt.country.fr} ${evt.discipline} ${evt.distanceCategory}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [events, search]);

  const startNew = () => {
    setIsNew(true);
    setEditing(createEmptyEvent());
  };

  const startEdit = (evt: MarathonEvent) => {
    setIsNew(false);
    setEditing({
      ...evt,
      city: { ...evt.city },
      country: { ...evt.country },
      monthLabel: { ...evt.monthLabel },
      distance: { ...evt.distance },
      raceType: { ...evt.raceType },
      series: { ...evt.series },
      description: { ...evt.description },
      officialWebsiteNote: { ...evt.officialWebsiteNote },
      imageAlt: { ...evt.imageAlt },
    });
  };

  const handleDelete = async (evt: MarathonEvent) => {
    if (!window.confirm(`Supprimer l’événement « ${evt.name} » ?`)) return;
    const next = events.filter((item) => item.id !== evt.id);
    await onSaveEvents(next, `events(delete): ${evt.slug}`);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editing) return;
    const cleanName = editing.name.trim();
    const cleanSlug = (editing.slug.trim() || slugify(cleanName)) || editing.id;
    const monthKey = editing.date.slice(0, 7) || editing.monthKey;

    const normalized: MarathonEvent = {
      ...editing,
      name: cleanName,
      slug: cleanSlug,
      monthKey,
      countryCode: editing.countryCode.trim().toUpperCase().slice(0, 2) || 'FR',
      officialUrl: editing.officialUrl?.trim() || undefined,
      registrationUrl: editing.registrationUrl?.trim() || undefined,
      imageAlt: {
        en: editing.imageAlt.en.trim() || cleanName,
        fr: editing.imageAlt.fr.trim() || cleanName,
      },
      officialWebsiteNote: {
        en: editing.officialWebsiteNote.en.trim(),
        fr: editing.officialWebsiteNote.fr.trim(),
      },
    };

    const next = isNew
      ? [normalized, ...events]
      : events.map((item) => (item.id === normalized.id ? normalized : item));

    await onSaveEvents(
      next,
      isNew ? `events(add): ${normalized.slug}` : `events(edit): ${normalized.slug}`,
    );
    setEditing(null);
  };

  if (editing) {
    return (
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="space-y-5 border border-[#deded9] bg-white p-6"
      >
        <div className="flex items-center justify-between border-b border-[#deded9] pb-4">
          <h2 className="font-[var(--font-display)] text-2xl font-black text-[#111111]">
            {isNew ? 'Nouvel événement' : `Modifier : ${editing.name}`}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            aria-label="Fermer l'éditeur"
            className="flex h-9 w-9 items-center justify-center border border-[#deded9] text-[#111111] hover:border-[#111111]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Nom de la course *
            </label>
            <input
              required
              value={editing.name}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  name: e.target.value,
                  slug: isNew ? slugify(e.target.value) : editing.slug,
                })
              }
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Slug URL *
            </label>
            <input
              required
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Ville (EN / FR) *
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                required
                placeholder="EN"
                value={editing.city.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    city: { ...editing.city, en: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
              <input
                required
                placeholder="FR"
                value={editing.city.fr}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    city: { ...editing.city, fr: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Pays (EN / FR) + Code ISO
            </label>
            <div className="mt-1.5 grid grid-cols-[1fr_1fr_64px] gap-2">
              <input
                required
                placeholder="EN"
                value={editing.country.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    country: { ...editing.country, en: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
              <input
                required
                placeholder="FR"
                value={editing.country.fr}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    country: { ...editing.country, fr: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
              <input
                required
                maxLength={2}
                placeholder="FR"
                value={editing.countryCode}
                onChange={(e) =>
                  setEditing({ ...editing, countryCode: e.target.value.toUpperCase() })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-2 text-center text-sm uppercase focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Date *
            </label>
            <input
              type="date"
              required
              value={editing.date}
              onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Distance (EN / FR)
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <input
                placeholder="42.195 km"
                value={editing.distance.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    distance: { ...editing.distance, en: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
              <input
                placeholder="42,195 km"
                value={editing.distance.fr}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    distance: { ...editing.distance, fr: e.target.value },
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Catégorie distance / Discipline / Statut
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              <select
                value={editing.distanceCategory}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    distanceCategory: e.target.value as Exclude<DistanceFilter, 'all'>,
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-2 text-xs focus:border-[#111111] focus:outline-none"
              >
                {DISTANCES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={editing.discipline}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    discipline: e.target.value as EventDiscipline,
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-2 text-xs focus:border-[#111111] focus:outline-none"
              >
                {DISCIPLINES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    status: e.target.value as MarathonEvent['status'],
                  })
                }
                className="h-10 border border-[#deded9] bg-[#F3F3F0] px-2 text-xs focus:border-[#111111] focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Dénivelé (ex. +160 m)
            </label>
            <input
              value={editing.elevation}
              onChange={(e) => setEditing({ ...editing, elevation: e.target.value })}
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Description (EN / FR)
            </label>
            <div className="mt-1.5 grid gap-2 md:grid-cols-2">
              <textarea
                rows={3}
                placeholder="English description"
                value={editing.description.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    description: { ...editing.description, en: e.target.value },
                  })
                }
                className="w-full border border-[#deded9] bg-[#F3F3F0] p-3 text-sm focus:border-[#111111] focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Description française"
                value={editing.description.fr}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    description: { ...editing.description, fr: e.target.value },
                  })
                }
                className="w-full border border-[#deded9] bg-[#F3F3F0] p-3 text-sm focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Image URL (HTTPS)
            </label>
            <input
              type="url"
              value={editing.imageUrl}
              onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Site officiel (optionnel, vérifié uniquement)
            </label>
            <input
              type="url"
              value={editing.officialUrl ?? ''}
              onChange={(e) => setEditing({ ...editing, officialUrl: e.target.value })}
              placeholder="https://..."
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111]">
          <input
            type="checkbox"
            checked={editing.isDemo}
            onChange={(e) => setEditing({ ...editing, isDemo: e.target.checked })}
            className="h-4 w-4 accent-[#F36B32]"
          />
          Marquer comme fiche de démonstration (Demo)
        </label>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#deded9] pt-4">
          <Button type="submit" variant="accent" disabled={isSaving}>
            {isSaving ? 'Enregistrement…' : 'Enregistrer sur GitHub'}
          </Button>
          <Button type="button" variant="outline" onClick={() => setEditing(null)}>
            Annuler
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un événement, une ville, un pays…"
            className="h-10 w-full border border-[#deded9] bg-white pl-9 pr-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
          />
        </div>

        <Button type="button" variant="accent" onClick={startNew}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nouvel événement
        </Button>
      </div>

      <div className="space-y-2">
        {filtered.map((evt) => (
          <article
            key={evt.id}
            className="flex flex-col gap-3 border border-[#deded9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
                <span className="bg-[#111111] px-2 py-0.5 text-white">
                  {evt.discipline}
                </span>
                <span className="border border-[#deded9] px-2 py-0.5 text-[#111111]">
                  {evt.distance.fr}
                </span>
                {evt.isDemo && (
                  <span className="bg-[#F36B32]/15 px-2 py-0.5 text-[#F36B32]">
                    DEMO
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#777777]">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {evt.date}
                </span>
              </div>
              <h3 className="truncate font-[var(--font-display)] text-lg font-bold text-[#111111]">
                {evt.name}
              </h3>
              <p className="text-xs text-[#777777]">
                {evt.city.fr}, {evt.country.fr} · {evt.elevation || '—'} ·{' '}
                <span className="uppercase">{evt.status}</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                to={`/events/${evt.slug}`}
                className="inline-flex h-9 items-center gap-1.5 border border-[#deded9] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:border-[#111111]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Voir
              </Link>
              <button
                type="button"
                onClick={() => startEdit(evt)}
                disabled={isSaving}
                className="inline-flex h-9 items-center gap-1.5 border border-[#deded9] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:border-[#111111] disabled:opacity-50"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Éditer
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(evt)}
                disabled={isSaving}
                aria-label={`Supprimer ${evt.name}`}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#deded9] text-red-600 hover:border-red-600 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="border border-dashed border-[#deded9] bg-white p-8 text-center text-sm text-[#777777]">
            Aucun événement trouvé.
          </div>
        )}
      </div>
    </div>
  );
}
