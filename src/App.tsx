import { useCallback, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { Bestsellers, About, Delivery, Faq, Newsletter, PolicyPage } from '@/components/Sections';
import { Collection } from '@/components/Collection';
import { ProductModal } from '@/components/ProductModal';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { SearchOverlay } from '@/components/SearchOverlay';
import { products as catalog, type Product } from '@/data/products';
import { useCart } from '@/store/cart';

type View = { kind: 'home' } | { kind: 'policy'; pageId: string };

function App() {
  const [view, setView] = useState<View>({ kind: 'home' });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const openCart = useCart((s) => s.openCart);

  const navigate = useCallback((sectionId: string) => {
    setView({ kind: 'home' });
    requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const openPolicy = useCallback((pageId: string) => {
    setView({ kind: 'policy', pageId });
    window.scrollTo({ top: 0 });
  }, []);

  const goHome = useCallback(() => {
    setView({ kind: 'home' });
    window.scrollTo({ top: 0 });
  }, []);

  const browseCollection = useCallback(() => navigate('colecao'), [navigate]);

  const searchResultCount = catalog.filter((p) => {
    const query = searchQuery.trim().toLowerCase();
    if (query === '') return false;
    return (
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }).length;

  return (
    <div className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:text-night-950"
      >
        Pular para o conteúdo
      </a>

      <Header onNavigate={navigate} onOpenSearch={() => setSearchOpen(true)} />

      <main id="conteudo">
        {view.kind === 'home' ? (
          <>
            <Hero onBrowse={browseCollection} />
            <TrustBar />
            <Bestsellers products={catalog} onOpenProduct={setSelectedProduct} />
            <Collection
              products={catalog}
              onOpenProduct={setSelectedProduct}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <About />
            <Delivery />
            <Faq />
            <Newsletter />
          </>
        ) : (
          <PolicyPage pageId={view.kind === 'policy' ? view.pageId : ''} onBack={goHome} />
        )}
      </main>

      <Footer onOpenPolicy={openPolicy} onNavigate={navigate} />

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
      <CartDrawer />
      {searchOpen && (
        <SearchOverlay
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onClose={() => setSearchOpen(false)}
          resultCount={searchResultCount}
        />
      )}

      {/* Sticky mobile cart button */}
      <button
        type="button"
        onClick={openCart}
        aria-label="Abrir sacola de compras"
        className="glass fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full text-silver-200 transition-transform duration-300 hover:scale-105 md:hidden"
      >
        <CartBadge />
      </button>
    </div>
  );
}

function CartBadge() {
  const count = useCart((s) => s.items).reduce((sum, item) => sum + item.quantity, 0);
  return (
    <span className="relative">
      <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
      {count > 0 && (
        <span className="absolute -right-2.5 -top-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-silver-300 px-1 text-[0.6rem] font-semibold leading-none text-night-950">
          {count}
        </span>
      )}
    </span>
  );
}

export default App;
