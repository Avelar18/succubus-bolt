import { ArrowRight } from 'lucide-react';
import { useReveal } from '@/lib/hooks';
import { formatPrice, products } from '@/data/products';

export function Hero({ onBrowse }: { onBrowse: () => void }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Backdrop imagery — dark abstract harness/chains */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/modelo-hero.jpg"
          alt=""
          className="h-full w-full object-cover object-top opacity-30 brightness-[0.7] contrast-[1.2] saturate-[0.6]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/70 via-night-950/60 to-night-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,transparent_0%,rgba(5,5,6,0.75)_100%)]" />
      </div>

      <div
        ref={ref}
        className={`relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      >
        <div className="glass glass-luminous mx-auto max-w-3xl overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-14 sm:py-20">
          <p className="eyebrow mb-6">Succubus · Coleção Sombria</p>
          <h1 className="font-display text-5xl font-light leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            Poder que vem
            <br />
            <span className="italic">de dentro</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-[0.95rem] font-light leading-relaxed text-silver-400">
            Harness, chokers, cintos e acessórios dark feitos para o corpo que
            comanda. Prata sobre preto, intensidade sobre tudo.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button type="button" onClick={onBrowse} className="btn-primary group">
              Ver a coleção
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>

        {/* floating product hints */}
        <div className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
          {products.slice(0, 3).map((p) => (
            <div
              key={p.id}
              className="glass flex items-center gap-3 rounded-2xl p-2 pr-4"
            >
              <img
                src={p.image}
                alt=""
                className="h-12 w-12 rounded-xl object-cover brightness-[0.82] contrast-[1.15] saturate-[0.72]"
                loading="lazy"
              />
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-silver-500">
                  {p.category}
                </p>
                <p className="text-xs text-silver-300">{formatPrice(p.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night-950 to-transparent"
      />
    </section>
  );
}
