import {useEffect, useState} from 'react';
import DatePicker from './DatePicker.jsx';

const DEFAULT_FORM = {
  roomId: '1',
  owner: 'Nam',
  title: '',
  date: '2026-12-16',
  startTime: '09:00',
  endTime: '10:00',
};

export default function BookingForm({initialRoomId, initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...DEFAULT_FORM,
    roomId: initialRoomId ? String(initialRoomId) : DEFAULT_FORM.roomId,
    date: initialDate || DEFAULT_FORM.date,
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        setRooms(data);
        if (!initialRoomId && data.length > 0) {
          setForm((prev) =>
            data.some((room) => String(room.id) === String(prev.roomId))
              ? prev
              : {...prev, roomId: String(data[0].id)},
          );
        }
      })
      .catch(() => {
        setIsError(true);
        setMessage('Không thể tải danh sách phòng họp');
      });
  }, [initialRoomId]);

  useEffect(() => {
    if (initialRoomId || initialDate) {
      setForm((prev) => ({
        ...prev,
        roomId: initialRoomId ? String(initialRoomId) : prev.roomId,
        date: initialDate || prev.date,
      }));
      setMessage('');
      setIsError(false);
    }
  }, [initialRoomId, initialDate]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm((prev) => ({...prev, [name]: event.target.value})),
  });

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);

    if (!form.title.trim()) {
      setIsError(true);
      setMessage('Vui lòng nhập nội dung cuộc họp');
      return;
    }
    if (!form.date || !form.startTime || !form.endTime || form.endTime <= form.startTime) {
      setIsError(true);
      setMessage('Giờ kết thúc phải sau giờ bắt đầu');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...form, title: form.title.trim()}),
      });
      const result = await response.json();
      if (response.ok) {
        setIsError(false);
        setMessage('Đã đặt phòng');
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setIsError(true);
        setMessage(result.error || 'Không thể đặt phòng');
      }
    } catch {
      setIsError(true);
      setMessage('Có lỗi xảy ra khi đặt phòng');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Đặt phòng</h1>

      <form className="card booking-form" onSubmit={submit}>
        <div className="form-field">
          <label className="form-label" htmlFor="booking-room">
            Phòng
          </label>
          <select id="booking-room" className="form-control" {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="booking-title">
            Nội dung
          </label>
          <input
            id="booking-title"
            className="form-control"
            placeholder="Nhập nội dung cuộc họp"
            {...field('title')}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="booking-date">
            Ngày
          </label>
          <DatePicker
            id="booking-date"
            value={form.date}
            onChange={(value) => setForm((prev) => ({...prev, date: value}))}
            ariaLabel="Chọn ngày đặt phòng"
            className="form-control date-picker-field"
          />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label" htmlFor="booking-start">
              Từ
            </label>
            <input id="booking-start" className="form-control" type="time" {...field('startTime')} />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="booking-end">
              Đến
            </label>
            <input id="booking-end" className="form-control" type="time" {...field('endTime')} />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Đang đặt...' : 'Đặt phòng'}
          </button>
        </div>

        {message && (
          <p className={`feedback ${isError ? 'feedback-error' : 'feedback-success'}`}>{message}</p>
        )}
      </form>
    </section>
  );
}
