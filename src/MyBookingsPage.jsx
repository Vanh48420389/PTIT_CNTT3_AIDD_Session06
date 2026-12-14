import {useEffect, useState} from 'react';
import {formatDateVN, formatTimeRange} from './format.js';

const CURRENT_USER = 'Nam';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingCancel, setPendingCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = () => {
    setLoading(true);
    setError('');
    return fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải lịch đặt phòng');
        return response.json();
      })
      .then((data) => {
        setBookings(data);
      })
      .catch((err) => {
        setError(err.message || 'Có lỗi xảy ra khi tải lịch đặt phòng');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (!pendingCancel) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !cancelling) {
        setPendingCancel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingCancel, cancelling]);

  const confirmCancel = async () => {
    if (!pendingCancel || cancelling) return;
    setCancelling(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {method: 'POST'});
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Không thể hủy lịch đặt phòng');
      }
      setPendingCancel(null);
      await loadBookings();
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi hủy lịch');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>

      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && bookings.length === 0 && <p className="empty-state">Đang tải lịch của bạn...</p>}
      {!loading && !error && bookings.length === 0 && (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article className="card" key={booking.id}>
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.roomName}</p>
                <p className="card-meta">
                  {formatDateVN(booking.date)} · {formatTimeRange(booking.startTime, booking.endTime)}
                </p>

                <span className={`badge ${isCancelled ? 'badge-cancelled' : 'badge-booked'}`}>
                  {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                </span>

                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => setPendingCancel(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!cancelling) setPendingCancel(null);
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch <strong>{pendingCancel.title}</strong> tại{' '}
              <strong>{pendingCancel.roomName}</strong> vào{' '}
              {formatDateVN(pendingCancel.date)} · {formatTimeRange(pendingCancel.startTime, pendingCancel.endTime)}?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={cancelling}
                onClick={() => setPendingCancel(null)}
              >
                Giữ lại
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={cancelling}
                onClick={confirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
