import {useEffect, useState} from 'react';
import DatePicker from './DatePicker.jsx';
import {formatTimeRange} from './format.js';

export default function RoomsPage({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng họp');
        return response.json();
      })
      .then((data) => {
        if (active) setRooms(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Có lỗi xảy ra khi tải danh sách phòng họp');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <DatePicker
          id="rooms-date-picker"
          value={selectedDate}
          onChange={onDateChange}
          prefix="Ngày: "
          ariaLabel="Chọn ngày xem phòng họp"
          className="date-picker-pill"
        />
      </div>

      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && rooms.length === 0 && <p className="empty-state">Đang tải danh sách phòng họp...</p>}
      {!loading && !error && rooms.length === 0 && <p className="empty-state">Chưa có phòng họp nào.</p>}

      {rooms.length > 0 && (
        <div className="card-grid">
          {rooms.map((room) => {
            const bookedSlots = room.bookings ?? [];
            return (
              <article className="card" key={room.id}>
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>

                <div className="slot-list">
                  {bookedSlots.length === 0 ? (
                    <p className="slot-item">Còn trống cả ngày</p>
                  ) : (
                    bookedSlots.map((slot) => (
                      <p className="slot-item" key={slot.id}>
                        {formatTimeRange(slot.startTime, slot.endTime)} đã đặt
                      </p>
                    ))
                  )}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onBookRoom(room.id, selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
