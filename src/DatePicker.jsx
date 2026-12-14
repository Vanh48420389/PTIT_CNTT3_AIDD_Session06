import {useRef} from 'react';
import {formatDateVN} from './format.js';

export default function DatePicker({
  id,
  value,
  onChange,
  prefix = '',
  ariaLabel = 'Chọn ngày',
  className = '',
}) {
  const inputRef = useRef(null);

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        input.focus();
      }
    } else {
      input.focus();
    }
  };

  return (
    <div className={`date-picker ${className}`.trim()} onClick={openPicker}>
      <span className="date-picker-display">
        {prefix}
        {formatDateVN(value)}
      </span>
      <input
        ref={inputRef}
        id={id}
        type="date"
        className="date-picker-native"
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
