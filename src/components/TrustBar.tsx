import { Package, Truck, RefreshCcw } from 'lucide-react';

const ITEMS = [
  {
    icon: Package,
    title: 'Frete grátis',
    detail: 'em pedidos acima de R$ 149',
  },
  {
    icon: Truck,
    title: 'Entrega de 20 a 45 dias',
    detail: 'com código de rastreio',
  },
  {
    icon: RefreshCcw,
    title: 'Troca em até 7 dias',
    detail: 'após o recebimento',
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Informações de confiança"
      className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 sm:px-8"
    >
      <div className="glass glass-luminous grid grid-cols-1 gap-6 rounded-2xl px-6 py-7 sm:grid-cols-3 sm:gap-2 sm:px-10">
        {ITEMS.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-center gap-4 sm:justify-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
              <Icon className="h-[1.15rem] w-[1.15rem] text-silver-300" strokeWidth={1.4} />
            </div>
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-white">
                {title}
              </p>
              <p className="text-xs text-silver-500">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
