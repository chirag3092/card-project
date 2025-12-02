'use client';

import { useState } from 'react';
import { useCardContext } from '@/context/CardContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

interface AddCardModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddCardModal({ open, onClose }: AddCardModalProps) {
  const { addCard } = useCardContext();
  const [holderName, setHolderName] = useState('');

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!holderName.trim()) return;
    addCard(holderName.trim());
    setHolderName('');
    onClose();
  };

  return (
    <Modal open={open} title="Create a new card" onClose={onClose}>
      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-navy">Card name</label>
          <Input
            placeholder="e.g. Team marketing"
            value={holderName}
            onChange={event => setHolderName(event.target.value)}
            maxLength={26}
            autoFocus
          />
          <p className="text-xs text-muted">
            The card number and expiration date will be generated automatically.
          </p>
        </div>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="navy">
            Create card
          </Button>
        </div>
      </form>
    </Modal>
  );
}
