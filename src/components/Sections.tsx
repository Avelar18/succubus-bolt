import { ChevronDown, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/data/products';
import { faqItems, legalPages, storeConfig } from '@/data/content';
import { ProductCard } from './ProductCard';
import { useReveal } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';

/* ============ Destaques / Mais vendidos ============ */

export function Bestsellers({
  products,
  onOpenProduct,
}: {
  products: Product[];
  onOpenProduct: (product: Product) => void;
}) {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section aria-labelledby="bestsellers-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div ref={ref} className={visible ? 'animate-fade-up' : 'opacity-0'}>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              Mais vendidos
            </p>
            <h2 id="bestsellers-heading" className="font-display text-4xl font-light text-white sm:text-5xl">
              As peças mais desejadas
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={onOpenProduct} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Sobre a marca ============ */

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="sobre" className="scroll-mt-24 border-y border-white/[0.05] bg-night-900/40">
      <div
        ref={ref}
        className={`mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      >
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src="/modelo-hero.jpg"
            alt="Retrato editorial de moda dark com acessórios SUCCUBUS"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-top brightness-[0.82] contrast-[1.15] saturate-[0.72]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/60 to-transparent" />
        </div>
        <div>
          <p className="eyebrow mb-4">Sobre a marca</p>
          <h2 className="font-display text-4xl font-light leading-tight text-white sm:text-5xl">
            O corpo como
            <br />
            <span className="italic">território de poder</span>
          </h2>
          <div className="mt-6 space-y-4 text-sm font-light leading-relaxed text-silver-400">
            <p>
              A SUCCUBUS nasceu no Brasil com uma ideia simples: acessórios dark
              feitos com a mesma precisão das joias — e a mesma intenção das
              armaduras. Harness, chokers, cintos e detalhes em prata sobre preto
              profundo.
            </p>
            <p>
              Cada peça é desenhada para moldar silhuetas e devolver ao corpo a
              sensação de comando. Sem season, sem tendência: uma estética que
              pertence a quem veste.
            </p>
            <p className="text-silver-300">
              Feito para quem não pede permissão para ocupar o espaço.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Como funciona a entrega ============ */

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Pedido confirmado',
    body: 'Assim que o pagamento é confirmado, seu pedido entra em preparação e você recebe um e-mail de confirmação.',
  },
  {
    step: '02',
    title: 'Envio com rastreio',
    body: 'Em até alguns dias úteis seu pedido é despachado com código de rastreio enviado por e-mail.',
  },
  {
    step: '03',
    title: 'Entrega em 20 a 45 dias',
    body: 'A entrega leva de 20 a 45 dias corridos para todo o Brasil. Você acompanha cada etapa pelo código de rastreio.',
  },
  {
    step: '04',
    title: 'Troca sem drama',
    body: 'Se a peça não for para você, tem até 7 dias corridos após o recebimento para solicitar a troca ou devolução.',
  },
];

export function Delivery() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section aria-labelledby="delivery-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div ref={ref} className={visible ? 'animate-fade-up' : 'opacity-0'}>
        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">Como funciona</p>
          <h2 id="delivery-heading" className="font-display text-4xl font-light text-white sm:text-5xl">
            Da sacola até a sua porta
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STEPS.map(({ step, title, body }) => (
            <div key={step} className="glass glass-luminous rounded-2xl p-7">
              <p className="font-display text-3xl font-light text-silver-500">{step}</p>
              <h3 className="mt-4 font-display text-xl text-white">{title}</h3>
              <p className="mt-2 text-xs font-light leading-relaxed text-silver-500">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="scroll-mt-24 border-y border-white/[0.05] bg-night-900/40">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl px-5 py-24 sm:px-8 ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      >
        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">Perguntas frequentes</p>
          <h2 className="font-display text-4xl font-light text-white sm:text-5xl">
            Tudo o que você precisa saber
          </h2>
        </div>
        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-xl text-white">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-silver-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                    strokeWidth={1.5}
                  />
                </button>
                {open && (
                  <p className="animate-fade-up px-6 pb-6 text-sm font-light leading-relaxed text-silver-400">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ Newsletter ============ */

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const { ref, visible } = useReveal<HTMLDivElement>();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Digite um e-mail válido para continuar.');
      return;
    }
    setStatus('loading');
    setMessage('');
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: trimmed });
    if (error) {
      if (error.code === '23505') {
        setStatus('success');
        setMessage('Este e-mail já está na lista. Você já recebe nossas novidades.');
      } else {
        setStatus('error');
        setMessage('Não foi possível cadastrar agora. Tente novamente em instantes.');
      }
      return;
    }
    setStatus('success');
    setMessage('Bem-vinda ao lado sombrio. Você recebeu um lugar na lista.');
    setEmail('');
  };

  return (
    <section aria-labelledby="newsletter-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div
        ref={ref}
        className={`glass glass-luminous mx-auto max-w-3xl rounded-3xl px-6 py-14 text-center sm:px-14 ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      >
        <p className="eyebrow mb-4">Newsletter</p>
        <h2 id="newsletter-heading" className="font-display text-4xl font-light text-white sm:text-5xl">
          Entre para o lado sombrio
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-silver-500">
          Lançamentos, peças em edição limitada e vendas antecipadas — antes de
          todo mundo. Sem spam, prometido.
        </p>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Seu e-mail
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="seu@email.com"
            autoComplete="email"
            className="w-full flex-1 rounded-full border border-white/10 bg-night-950/60 px-6 py-3.5 text-sm text-silver-200 placeholder:text-silver-500 focus:border-white/30 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary shrink-0 disabled:cursor-wait disabled:opacity-60"
          >
            {status === 'loading' ? 'Enviando…' : 'Quero entrar'}
          </button>
        </form>
        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-xs ${status === 'error' ? 'text-red-400' : 'text-silver-300'}`}
          >
            {message}
          </p>
        )}
      </div>
    </section>
  );
}

/* ============ Políticas (páginas em modal de seção) ============ */

export function PolicyPage({ pageId, onBack }: { pageId: string; onBack: () => void }) {
  const page = legalPages.find((p) => p.id === pageId);
  if (!page) return null;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-silver-500 transition-colors hover:text-white"
      >
        ← Voltar
      </button>
      <p className="eyebrow mb-4">Políticas da loja</p>
      <h1 className="font-display text-4xl font-light text-white sm:text-5xl">{page.title}</h1>
      <p className="mt-5 text-sm font-light leading-relaxed text-silver-400">{page.intro}</p>
      <div className="mt-10 space-y-4">
        {page.sections.map((section) => (
          <details key={section.heading} className="glass group rounded-2xl" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-xl text-white">{section.heading}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-silver-500 transition-transform duration-300 group-open:rotate-180"
                strokeWidth={1.5}
              />
            </summary>
            <p className="border-t border-white/[0.06] px-6 py-5 text-sm font-light leading-relaxed text-silver-400">
              {section.body}
            </p>
          </details>
        ))}
      </div>
      <p className="mt-10 text-xs text-silver-500">
        Última atualização: dezembro de 2026 · Dúvidas: {storeConfig.email}
      </p>
    </div>
  );
}
