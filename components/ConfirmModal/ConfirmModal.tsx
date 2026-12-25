'use client';

import Modal from '@/components/Modal/Modal';
import Button from '@/components/Button/Button';
import css from './ConfirmModal.module.css';

type ConfirmModalProps = {
  title: string;
  description?: string;
  confirmButtonText: string;
  cancelButtonText: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
};

export default function ConfirmModal({
  title,
  description,
  confirmButtonText,
  cancelButtonText,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmModalProps) {
  return (
    <Modal onClose={onCancel}>
      <h2 className={css.title}>{title}</h2>
      {description && <p className={css.description}>{description}</p>}

      <div className={css.actions}>
        <Button
          variant="secondary"
          fullWidth
          onClick={onCancel}
          disabled={isLoading}
        >
          {cancelButtonText}
        </Button>
        <Button fullWidth onClick={onConfirm} disabled={isLoading}>
          {confirmButtonText}
        </Button>
      </div>
    </Modal>
  );
}
