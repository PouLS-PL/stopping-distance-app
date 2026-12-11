import "./Modal.css";

export default function Modal({ onClose, children }) {
  return (
    <section className="modal-backdrop" onClick={onClose}>
      <section
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        {children}
      </section>
    </section>
  );
}
