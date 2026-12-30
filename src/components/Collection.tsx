import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Product } from '@/data/products';
import { categories } from '@/data/products';
import { ProductCard } from './ProductCard';
import { useReveal } from '@/lib/hooks';

interface CollectionProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Collection({
  products,
  onOpenProduct,
  searchQuery,
  onSearchChange,
}: CollectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const { ref, visible } = useReveal<HTMLDivElement>();

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const inCategory = activeCategory === 'Todos' || p.category === activeCategory;
      const inSearch =
        query === '' ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return inCategory && inSearch;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <section id="colecao" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
      <div ref={ref} className={visible ? 'animate-fade-up' : 'opacity-0'}>
        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">A Coleção</p>
          <h2 className="font-display text-4xl font-light text-white sm:text-5xl">
            Peças para possuir a noite
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-silver-500">
            Cada peça é pensada para durar, ajustar e impressionar. Escolha por
            categoria ou busque pelo nome.
          </p>
        </div>

        {/* Filters + search */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar por categoria"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`border px-5 py-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                  activeCategory === category
                    ? 'border-white/40 bg-white/[0.08] text-white'
                    : 'border-white/10 text-silver-500 hover:border-white/25 hover:text-silver-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="glass relative flex items-center rounded-full lg:w-72">
            <Search
              className="ml-4 h-4 w-4 shrink-0 text-silver-500"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Buscar na coleção"
              aria-label="Buscar produtos por nome ou categoria"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-silver-300 placeholder:text-silver-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="mr-3 text-silver-500 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onOpen={onOpenProduct} />
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl py-20 text-center">
            <p className="font-display text-2xl text-silver-300">
              Nenhuma peça encontrada
            </p>
            <p className="mt-2 text-sm text-silver-500">
              Tente outra busca ou veja toda a coleção.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setActiveCategory('Todos');
              }}
              className="btn-secondary mt-6"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
