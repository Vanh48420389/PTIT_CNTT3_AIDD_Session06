import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const NAV_ITEMS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [roomsDate, setRoomsDate] = useState('2026-12-14');
  const [preselectedBooking, setPreselectedBooking] = useState({roomId: '', date: ''});

  const handleBookRoom = (roomId, date) => {
    setPreselectedBooking({roomId: String(roomId), date});
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand"
            onClick={() => setActiveTab('booking')}
          >
            Đặt phòng họp
          </button>

          <nav className="top-nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'booking' && (
          <BookingForm
            initialRoomId={preselectedBooking.roomId}
            initialDate={preselectedBooking.date}
          />
        )}
        {activeTab === 'rooms' && (
          <RoomsPage
            selectedDate={roomsDate}
            onDateChange={setRoomsDate}
            onBookRoom={handleBookRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
