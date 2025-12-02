'use client';

import {
  GoogleIcon,
  GaugeIcon,
  RefreshIcon,
  SnowflakeIcon,
  TrashIcon
} from '@/components/icons';
import { useCardContext } from '@/context/CardContext';
import { Card } from '@/types';
import { clsx } from 'clsx';

interface CardActionsProps {
  card?: Card;
}

const actions = [
  { key: 'freeze', label: 'Freeze card', icon: SnowflakeIcon },
  { key: 'limit', label: 'Set spend limit', icon: GaugeIcon },
  { key: 'gpay', label: 'Add to GPay', icon: GoogleIcon },
  { key: 'replace', label: 'Replace card', icon: RefreshIcon },
  { key: 'cancel', label: 'Cancel card', icon: TrashIcon }
];

export default function CardActions({ card }: CardActionsProps) {
  const { toggleFreeze } = useCardContext();

  return (
    <div className="mt-6 grid grid-cols-5 gap-3 rounded-2xl bg-frost p-4 shadow-card">
      {actions.map(action => {
        const Icon = action.icon;
        const isFreeze = action.key === 'freeze';
        const isCancel = action.key === 'cancel';
        const label =
          isFreeze && card?.status === 'frozen' ? 'Unfreeze card' : action.label;
        const disabled = isCancel;

        const onClick = () => {
          if (!card) return;
          if (isFreeze) toggleFreeze(card.id);
        };

        return (
          <button
            key={action.key}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
              'flex flex-col items-center gap-2 rounded-xl bg-white px-3 py-3 text-center text-xs font-semibold text-slate transition hover:shadow',
              disabled && 'opacity-60 cursor-not-allowed'
            )}
          >
            <span
              className={clsx(
                'flex h-10 w-10 items-center justify-center rounded-full',
                action.key === 'limit' && 'bg-sky-100 text-azure',
                action.key === 'gpay' && 'bg-orange-100 text-orange-500',
                action.key === 'replace' && 'bg-blue-100 text-azure',
                action.key === 'cancel' && 'bg-slate-100 text-slate-500',
                action.key === 'freeze' && 'bg-azure/10 text-azure'
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="leading-tight">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
