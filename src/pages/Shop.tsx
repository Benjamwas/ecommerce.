import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearchIcon, SlidersHorizontalIcon } from 'lucide-react';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Badge, Pagination, Tabs } from '../components/ui/Primitives';
import { ProductCard } from '../components/shop/ProductCard';
import { EmptyState, ProductCardSkeleton } from '../components/ui/Feedback';
import { MagneticButton } from '../components/ui/Button';
import { Select } from '../components/ui/Field';
import { Reveal } from '../components/ui/Reveal';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { cn, formatKES } from '../utils/format';

const PER_PAGE = 8;
const priceBands = [
{ label: 'Any price', value: 'any' },
{ label: 'Under KSh 10,000', value: 'u10' },
{ label: 'KSh 10,000 – 50,000', value: '10-50' },
{ label: 'Above KSh 50,000', value: 'o50' }];


export function Shop() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') ?? 'all';
  const [sort, setSort] = useState('featured');
  const [band, setBand] = useState('any');
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [inStock, setInStock] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 520);
    return () => window.clearTimeout(t);
  }, [activeCategory, sort, band, onlyDeals, inStock, page]);

  useEffect(() => setPage(1), [activeCategory, sort, band, onlyDeals, inStock]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.status !== 'archived');
    if (activeCategory !== 'all') list = list.filter((p) => p.category.toLowerCase() === activeCategory);
    if (onlyDeals) list = list.filter((p) => p.oldPrice);
    if (inStock) list = list.filter((p) => p.stock > 0);
    if (band === 'u10') list = list.filter((p) => p.price < 10000);
    if (band === '10-50') list = list.filter((p) => p.price >= 10000 && p.price <= 50000);
    if (band === 'o50') list = list.filter((p) => p.price > 50000);

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === 'featured') sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    return sorted;
  }, [activeCategory, sort, band, onlyDeals, inStock]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const setCategory = (slug: string) => {
    if (slug === 'all') setParams({});else
    setParams({ category: slug });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Shop"
          title={activeCategory === 'all' ? 'Everything in the store' : categories.find((c) => c.slug === activeCategory)?.name ?? 'Shop'}
          subtitle={`${filtered.length} product${filtered.length === 1 ? '' : 's'} · free delivery over ${formatKES(20000)}`} />
        
      </Reveal>

      <div className="mt-8 flex flex-col gap-4">
        <Tabs
          tabs={[{ id: 'all', label: 'All' }, ...categories.map((c) => ({ id: c.slug, label: c.name }))]}
          active={activeCategory}
          onChange={setCategory} />
        

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setFiltersOpen((o) => !o)}
            data-cursor="grow"
            className={cn(
              'inline-flex h-11 items-center gap-2 rounded-2xl border border-white/70 bg-white/60 px-4 text-sm font-medium text-ink backdrop-blur transition hover:bg-white',
              filtersOpen && 'bg-white shadow-soft'
            )}
            aria-expanded={filtersOpen}>
            
            <SlidersHorizontalIcon className="h-4 w-4" /> Filters
          </button>
          <FilterToggle active={onlyDeals} onClick={() => setOnlyDeals((v) => !v)} label="On sale" />
          <FilterToggle active={inStock} onClick={() => setInStock((v) => !v)} label="In stock" />
          <div className="ml-auto w-full sm:w-56">
            <Select
              label="Sort by"
              value={sort}
              onChange={setSort}
              options={[
              { label: 'Featured', value: 'featured' },
              { label: 'Newest', value: 'newest' },
              { label: 'Price: low to high', value: 'price-asc' },
              { label: 'Price: high to low', value: 'price-desc' },
              { label: 'Top rated', value: 'rating' }]
              } />
            
          </div>
        </div>

        {filtersOpen &&
        <GlassCard className="grid gap-4 p-5 sm:grid-cols-3">
            <Select label="Price" value={band} onChange={setBand} options={priceBands} />
            <div className="sm:col-span-2">
              <p className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">Popular tags</p>
              <div className="flex flex-wrap gap-2">
                {['bestseller', 'new', 'premium', 'lightweight', 'gift', 'unisex'].map((tag) =>
              <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
              )}
              </div>
            </div>
          </GlassCard>
        }
      </div>

      <div className="mt-8">
        {loading ?
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: PER_PAGE }).map((_, i) =>
          <ProductCardSkeleton key={i} />
          )}
          </div> :
        visible.length === 0 ?
        <EmptyState
          icon={<PackageSearchIcon className="h-6 w-6" />}
          title="Nothing matches those filters"
          description="Loosen the price band or clear a filter to see more of the catalogue."
          action={
          <MagneticButton
            size="sm"
            onClick={() => {
              setBand('any');
              setOnlyDeals(false);
              setInStock(false);
              setCategory('all');
            }}>
            
                Clear filters
              </MagneticButton>
          } /> :


        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((p) =>
          <ProductCard key={p.id} product={p} />
          )}
          </div>
        }
      </div>

      {!loading && visible.length > 0 &&
      <div className="mt-10">
          <Pagination page={page} pages={pages} onChange={setPage} />
        </div>
      }
    </div>);

}

function FilterToggle({ active, onClick, label }: {active: boolean;onClick: () => void;label: string;}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      data-cursor="grow"
      className={cn(
        'h-11 rounded-2xl px-4 text-sm font-medium transition',
        active ? 'bg-ink text-white shadow-lift' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink'
      )}>
      
      {label}
    </button>);

}