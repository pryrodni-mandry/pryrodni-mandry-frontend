'use client';

import Modal from '@/components/Modal/Modal';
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
        <button
          type="button"
          className={css.cancel}
          onClick={onCancel}
          disabled={isLoading}
        >
          {cancelButtonText}
        </button>
        <button
          type="button"
          className={css.confirm}
          onClick={onConfirm}
          disabled={isLoading}
        >
          {confirmButtonText}
        </button>
      </div>
    </Modal>
  );
}
