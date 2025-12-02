import { AspireMark } from '@/components/icons';
import Badge from '@/components/ui/Badge';
import { maskNumber } from '@/lib/utils';
import { Card } from '@/types';
import { clsx } from 'clsx';

interface CardFaceProps {
  card: Card;
  showNumber: boolean;
}

export default function CardFace({ card, showNumber }: CardFaceProps) {
  const number = showNumber ? card.number : maskNumber(card.number);
  const groups = number.split(' ');
  const lastGroup = groups[groups.length - 1];

  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-[22px] bg-primary px-6 pb-6 pt-7 text-white shadow-card transition duration-300',
        card.status === 'frozen' && 'opacity-70'
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-2xl font-bold">aspire</div>
        <AspireMark className="h-6 w-6 text-white" />
      </div>

      <div className="mt-7 text-xl font-semibold tracking-wide">
        {card.holderName}
      </div>

      <div className="mt-5 space-y-3 text-lg font-semibold tracking-[0.15em]">
        <div className="flex items-center gap-3">
          {groups.map((group, index) => (
            <span key={index}>{group}</span>
          ))}
        </div>
        <div className="flex items-center gap-8 text-sm font-semibold tracking-normal">
          <span>
            Thru: <strong>{card.expiry}</strong>
          </span>
          <span>
            CVV: <strong>{showNumber ? card.cvv : '***'}</strong>
          </span>
        </div>
      </div>

      <div className="absolute right-6 top-6">
        <Badge>1</Badge>
      </div>

      <div className="absolute bottom-6 right-6 text-2xl font-black uppercase">
        {card.network === 'visa' ? 'VISA' : 'MC'}
      </div>

      <div className="absolute left-6 bottom-6 text-sm font-semibold uppercase tracking-wide">
        {lastGroup}
      </div>
    </div>
  );
}
