import { ShieldIcon } from '@/components/icons';
import Panel from '@/components/ui/Panel';
import Progress from '@/components/ui/Progress';
import { maskNumber } from '@/lib/utils';
import { Card } from '@/types';

interface CardDetailsProps {
  card?: Card;
}

export default function CardDetails({ card }: CardDetailsProps) {
  if (!card) return null;

  const weeklyLimit = 5000;
  const spent = Math.max(0, weeklyLimit - card.availableBalance);

  return (
    <Panel
      title="Card details"
      rightAction={<ShieldIcon className="h-5 w-5 text-azure" />}
      className="p-4"
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-frost p-3 text-sm text-slate">
          Debit card ending in {card.number.slice(-4)} · {card.status}
        </div>
        <div className="rounded-xl border border-border p-3 text-sm text-slate">
          <div className="font-semibold text-navy">Weekly spending limit</div>
          <div className="mt-2 text-xs text-muted">
            Set how much your team can spend from this card in a week.
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-navy">
            <span>${spent.toLocaleString()}</span>
            <span>${weeklyLimit.toLocaleString()}</span>
          </div>
          <div className="mt-2">
            <Progress value={spent} max={weeklyLimit} />
          </div>
        </div>
        <div className="rounded-xl border border-border p-3 text-sm text-slate">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-navy">Card number</div>
              <div className="text-xs text-muted">{maskNumber(card.number)}</div>
            </div>
            <div className="text-xs font-semibold text-azure">••••</div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-muted">
            <div>
              <div className="font-semibold text-navy">Expiry date</div>
              <div>{card.expiry}</div>
            </div>
            <div>
              <div className="font-semibold text-navy">CVV</div>
              <div>***</div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
