import {
  AspireMark,
  CardIcon,
  CreditIcon,
  HomeIcon,
  PaymentsIcon,
  SettingsIcon
} from '@/components/icons';
import { clsx } from 'clsx';

const navItems = [
  { label: 'Home', icon: HomeIcon, active: false },
  { label: 'Cards', icon: CardIcon, active: true },
  { label: 'Payments', icon: PaymentsIcon, active: false },
  { label: 'Credit', icon: CreditIcon, active: false },
  { label: 'Settings', icon: SettingsIcon, active: false }
];

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-shrink-0 flex-col justify-between bg-navy px-6 pb-8 pt-10 text-white lg:flex">
      <div className="space-y-10">
        <div className="flex items-center gap-3 text-2xl font-bold">
          <AspireMark className="h-8 w-8 text-primary" /> aspire
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          Trusted way of banking for 3,000+ SMEs and startups in Singapore
        </p>
        <nav className="space-y-2">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={clsx(
                  'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition',
                  item.active
                    ? 'bg-primary text-white shadow-inset'
                    : 'text-white/80 hover:bg-white/10'
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="text-xs text-white/60">© Aspire 2024</div>
    </aside>
  );
}
