import {useEffect, useMemo, useState} from 'react';

const DEFAULT_DATE = '2026-12-14';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/rooms').then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      }),
      fetch('/api/bookings').then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (active) {
          setRooms(roomsData);
          setBookings(bookingsData);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const bookingCountsByRoom = useMemo(() => {
    const counts = new Map();
    if (!selectedDate) return counts;
    for (const booking of bookings) {
      if (booking.date !== selectedDate) continue;
      counts.set(booking.roomId, (counts.get(booking.roomId) ?? 0) + 1);
    }
    return counts;
  }, [bookings, selectedDate]);

  if (loading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Danh sách phòng họp">
      <div className="rooms-toolbar">
        <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
        <label className="rooms-date-filter">
          Ngày xem lịch
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </label>
      </div>
      <div className="room-grid">
        {rooms.map((room) => {
          const bookingCount = bookingCountsByRoom.get(room.id) ?? 0;

          return (
            <article key={room.id} className="room-card">
              <div className="room-card-info">
                <div className="room-card-header">
                  <h2 className="room-name">{room.name}</h2>
                  <span
                    className={
                      bookingCount > 0 ? 'room-booking-badge has-bookings' : 'room-booking-badge'
                    }
                  >
                    {bookingCount} lịch trong ngày
                  </span>
                </div>
                <p className="room-capacity">Sức chứa: {room.capacity} người</p>
              </div>
              <button
                type="button"
                className="btn-primary room-book-btn"
                onClick={() => onBookRoom(room.id)}
              >
                Đặt phòng này
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
