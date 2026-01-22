import styles from "./SeatCountModal.module.css";

interface SeatCountModalProps {
  visible: boolean;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

const SeatCountModal = ({
  visible,
  value,
  min = 1,
  max = 10,
  onChange,
  onConfirm,
  onCancel,
}: SeatCountModalProps) => {
  if (!visible) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Select number of seats</h2>

        <div className={styles.counter}>
          <button
            disabled={value <= min}
            onClick={() => onChange(Math.max(min, value - 1))}
          >
            −
          </button>

          <span className={styles.count}>{value}</span>

          <button
            disabled={value >= max}
            onClick={() => onChange(Math.min(max, value + 1))}
          >
            +
          </button>
        </div>

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onCancel}>
            ↩
          </button>

          <button className={styles.confirm} onClick={onConfirm}>
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatCountModal;
