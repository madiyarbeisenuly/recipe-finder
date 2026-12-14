import { createContext, useCallback, useContext, useId, useMemo, useRef } from 'react';

const ModalContext = createContext(null);

function useModalContext() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('Modal parts must be used inside <Modal>');
  return ctx;
}

export default function Modal({ children }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const open = useCallback(() => dialogRef.current?.showModal(), []);
  const close = useCallback(() => dialogRef.current?.close(), []);
  const value = useMemo(() => ({ dialogRef, titleId, open, close }), [titleId, open, close]);

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

function Trigger({ children, className = 'btn btn-outline' }) {
  const { open } = useModalContext();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}

function Content({ title, children }) {
  const { dialogRef, titleId, close } = useModalContext();
  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
    </dialog>
  );
}

function Close({ children, onClick, className = 'btn btn-outline' }) {
  const { close } = useModalContext();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        close();
      }}
    >
      {children}
    </button>
  );
}

Modal.Trigger = Trigger;
Modal.Content = Content;
Modal.Close = Close;
