import { useMemo, useState, type FormEvent } from 'react';
import {
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import type { GearProduct, ProductCategorySlug, ProductSpec } from '@/types';

interface GearManagerProps {
  products: GearProduct[];
  isSaving: boolean;
  onSaveProducts: (nextProducts: GearProduct[], commitMessage: string) => Promise<void>;
}

const CATEGORIES: ProductCategorySlug[] = [
  'shoes',
  'trail_shoes',
  'watches',
  'apparel',
  'headphones',
  'accessories',
  'recovery',
  'nutrition',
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

function createEmptyProduct(): GearProduct {
  const stamp = Date.now().toString(36);
  return {
    id: `prd-${stamp}`,
    slug: `product-${stamp}`,
    name: '',
    brand: '',
    category: 'shoes',
    imageUrl: '',
    imageAlt: { en: '', fr: '' },
    description: { en: '', fr: '' },
    releaseInfo: { en: '', fr: '' },
    priceIndicator: '',
    specs: [],
    manufacturerUrl: '',
    isDemo: false,
    officialNote: { en: '', fr: '' },
  };
}

export function GearManager({
  products,
  isSaving,
  onSaveProducts,
}: GearManagerProps) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<GearProduct | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (!q) return true;
      return `${p.name} ${p.brand} ${p.category} ${p.description.en} ${p.description.fr}`
        .toLowerCase()
        .includes(q);
    });
  }, [products, search]);

  const startNew = () => {
    setIsNew(true);
    setEditing(createEmptyProduct());
  };

  const startEdit = (product: GearProduct) => {
    setIsNew(false);
    setEditing({
      ...product,
      imageAlt: { ...product.imageAlt },
      description: { ...product.description },
      releaseInfo: { ...product.releaseInfo },
      officialNote: { ...product.officialNote },
      specs: product.specs.map((spec) => ({
        label: { ...spec.label },
        value: { ...spec.value },
      })),
    });
  };

  const handleDelete = async (product: GearProduct) => {
    if (!window.confirm(`Supprimer le produit « ${product.name} » ?`)) return;
    const next = products.filter((item) => item.id !== product.id);
    await onSaveProducts(next, `gear(delete): ${product.slug}`);
  };

  const updateSpec = (
    index: number,
    side: 'label' | 'value',
    lang: 'en' | 'fr',
    val: string,
  ) => {
    if (!editing) return;
    const nextSpecs: ProductSpec[] = editing.specs.map((spec, idx) =>
      idx === index
        ? {
            ...spec,
            [side]: {
              ...spec[side],
              [lang]: val,
            },
          }
        : spec,
    );
    setEditing({ ...editing, specs: nextSpecs });
  };

  const addSpecRow = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      specs: [
        ...editing.specs,
        { label: { en: '', fr: '' }, value: { en: '', fr: '' } },
      ],
    });
  };

  const removeSpecRow = (index: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      specs: editing.specs.filter((_, idx) => idx !== index),
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editing) return;
    const cleanName = editing.name.trim();
    const cleanSlug = (editing.slug.trim() || slugify(cleanName)) || editing.id;

    const normalized: GearProduct = {
      ...editing,
      name: cleanName,
      slug: cleanSlug,
      brand: editing.brand.trim(),
      priceIndicator: editing.priceIndicator.trim(),
      manufacturerUrl: editing.manufacturerUrl?.trim() || undefined,
      imageAlt: {
        en: editing.imageAlt.en.trim() || cleanName,
        fr: editing.imageAlt.fr.trim() || cleanName,
      },
      specs: editing.specs.filter(
        (s) => s.label.en.trim() || s.label.fr.trim() || s.value.en.trim() || s.value.fr.trim(),
      ),
    };

    const next = isNew
      ? [normalized, ...products]
      : products.map((item) => (item.id === normalized.id ? normalized : item));

    await onSaveProducts(
      next,
      isNew ? `gear(add): ${normalized.slug}` : `gear(edit): ${normalized.slug}`,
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
            {isNew ? 'Nouveau produit Gear' : `Modifier : ${editing.name}`}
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
              Nom du produit *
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
              Marque *
            </label>
            <input
              required
              value={editing.brand}
              onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                Catégorie
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as ProductCategorySlug,
                  })
                }
                className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-2 text-xs focus:border-[#111111] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                Prix indicatif
              </label>
              <input
                placeholder="ex. €250"
                value={editing.priceIndicator}
                onChange={(e) =>
                  setEditing({ ...editing, priceIndicator: e.target.value })
                }
                className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
              />
            </div>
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
              Lien fabricant (optionnel, vérifié uniquement)
            </label>
            <input
              type="url"
              value={editing.manufacturerUrl ?? ''}
              onChange={(e) =>
                setEditing({ ...editing, manufacturerUrl: e.target.value })
              }
              placeholder="https://..."
              className="mt-1.5 h-10 w-full border border-[#deded9] bg-[#F3F3F0] px-3 text-sm focus:border-[#111111] focus:outline-none"
            />
          </div>
        </div>

        {/* Specs editor */}
        <div className="space-y-2 border-t border-[#deded9] pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
              Caractéristiques techniques ({editing.specs.length})
            </span>
            <button
              type="button"
              onClick={addSpecRow}
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#F36B32] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Ajouter une ligne
            </button>
          </div>
          {editing.specs.map((spec, idx) => (
            <div
              key={idx}
              className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_1fr_36px]"
            >
              <input
                placeholder="Label EN"
                value={spec.label.en}
                onChange={(e) => updateSpec(idx, 'label', 'en', e.target.value)}
                className="h-9 border border-[#deded9] bg-[#F3F3F0] px-2.5 text-xs focus:border-[#111111] focus:outline-none"
              />
              <input
                placeholder="Label FR"
                value={spec.label.fr}
                onChange={(e) => updateSpec(idx, 'label', 'fr', e.target.value)}
                className="h-9 border border-[#deded9] bg-[#F3F3F0] px-2.5 text-xs focus:border-[#111111] focus:outline-none"
              />
              <input
                placeholder="Valeur EN"
                value={spec.value.en}
                onChange={(e) => updateSpec(idx, 'value', 'en', e.target.value)}
                className="h-9 border border-[#deded9] bg-[#F3F3F0] px-2.5 text-xs focus:border-[#111111] focus:outline-none"
              />
              <input
                placeholder="Valeur FR"
                value={spec.value.fr}
                onChange={(e) => updateSpec(idx, 'value', 'fr', e.target.value)}
                className="h-9 border border-[#deded9] bg-[#F3F3F0] px-2.5 text-xs focus:border-[#111111] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeSpecRow(idx)}
                aria-label="Supprimer cette caractéristique"
                className="flex h-9 w-9 items-center justify-center border border-[#deded9] text-red-600 hover:border-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111]">
          <input
            type="checkbox"
            checked={editing.isDemo}
            onChange={(e) => setEditing({ ...editing, isDemo: e.target.checked })}
            className="h-4 w-4 accent-[#F36B32]"
          />
          Marquer comme produit de démonstration (Demo)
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
            placeholder="Rechercher un produit, une marque, une catégorie…"
            className="h-10 w-full border border-[#deded9] bg-white pl-9 pr-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
          />
        </div>

        <Button type="button" variant="accent" onClick={startNew}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nouveau produit
        </Button>
      </div>

      <div className="space-y-2">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="flex flex-col gap-3 border border-[#deded9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
                <span className="bg-[#111111] px-2 py-0.5 text-white">
                  {product.category.replace('_', ' ')}
                </span>
                <span className="border border-[#deded9] px-2 py-0.5 text-[#111111]">
                  {product.brand}
                </span>
                {product.isDemo && (
                  <span className="bg-[#F36B32]/15 px-2 py-0.5 text-[#F36B32]">
                    DEMO
                  </span>
                )}
              </div>
              <h3 className="truncate font-[var(--font-display)] text-lg font-bold text-[#111111]">
                {product.name}
              </h3>
              <p className="text-xs text-[#777777]">
                {product.priceIndicator || 'Prix non renseigné'} · {product.specs.length}{' '}
                spécification(s)
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                to={`/gear/${product.slug}`}
                className="inline-flex h-9 items-center gap-1.5 border border-[#deded9] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:border-[#111111]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Voir
              </Link>
              <button
                type="button"
                onClick={() => startEdit(product)}
                disabled={isSaving}
                className="inline-flex h-9 items-center gap-1.5 border border-[#deded9] px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:border-[#111111] disabled:opacity-50"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Éditer
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(product)}
                disabled={isSaving}
                aria-label={`Supprimer ${product.name}`}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#deded9] text-red-600 hover:border-red-600 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="border border-dashed border-[#deded9] bg-white p-8 text-center text-sm text-[#777777]">
            Aucun produit trouvé.
          </div>
        )}
      </div>
    </div>
  );
}
