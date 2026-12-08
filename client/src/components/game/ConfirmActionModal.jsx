import { useEffect } from 'react';

// Confirmation modal to prevent accidental draw offers or resignations
export default function ConfirmActionModal({ actionType, onConfirm, onCancel }) {
  useEffect(() => {
    if (!actionType) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [actionType, onCancel]);

  if (!actionType) return null;

  const isResign = actionType === 'resign';

  return (
    <div
      id="confirm-action-modal"
      className="editorial-modal-backdrop"
      onClick={onCancel}
    >
      <div
        className="editorial-modal-box modal-responsive-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-action-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-protocol-tag">
          {isResign ? 'MATCH FORFEIT' : 'MATCH NEGOTIATION'}
        </div>
        <h3 id="confirm-action-title" className="modal-headline modal-headline-sm">
          {isResign ? 'RESIGN MATCH?' : 'OFFER DRAW?'}
        </h3>
        <p className="modal-body-text">
          {isResign
            ? 'Resigning immediately ends the game and awards victory to your opponent.'
            : 'Propose a mutual draw to your opponent? They can accept or decline.'}
        </p>
        <div className="modal-actions">
          <button type="button" className="btn-editorial" onClick={onCancel}>
            CANCEL ✕
          </button>
          <button
            type="button"
            className={`btn-editorial ${isResign ? 'btn-editorial-danger' : 'btn-editorial-solid'}`}
            onClick={onConfirm}
          >
            {isResign ? 'CONFIRM RESIGN →' : 'SEND DRAW OFFER →'}
          </button>
        </div>
      </div>
    </div>
  );
}
