import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const readJsonBody = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  if (!raw.trim()) return {};
  return JSON.parse(raw);
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');

  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const rooms = db.prepare('SELECT id, name, capacity FROM rooms ORDER BY id ASC').all();
    const date = url.searchParams.get('date');
    if (!date) {
      return send(response, 200, rooms);
    }
    const activeBookings = db
      .prepare(
        `SELECT id, room_id, start_time, end_time
         FROM bookings
         WHERE date = ? AND status != 'cancelled' AND cancelled_at IS NULL
         ORDER BY start_time ASC, end_time ASC, id ASC`,
      )
      .all(date);
    const bookingsByRoom = new Map();
    for (const booking of activeBookings) {
      const list = bookingsByRoom.get(booking.room_id) ?? [];
      list.push({
        id: booking.id,
        startTime: booking.start_time,
        endTime: booking.end_time,
      });
      bookingsByRoom.set(booking.room_id, list);
    }
    return send(
      response,
      200,
      rooms.map((room) => ({
        ...room,
        bookings: bookingsByRoom.get(room.id) ?? [],
      })),
    );
  }

  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const owner = url.searchParams.get('owner');
    const date = url.searchParams.get('date');
    const conditions = [];
    const params = [];
    if (owner) {
      conditions.push('b.owner = ?');
      params.push(owner);
    }
    if (date) {
      conditions.push('b.date = ?');
      params.push(date);
    }
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = db
      .prepare(
        `SELECT
           b.id,
           b.room_id AS roomId,
           r.name AS roomName,
           b.owner,
           b.title,
           b.date,
           b.start_time AS startTime,
           b.end_time AS endTime,
           CASE
             WHEN b.status = 'cancelled' OR b.cancelled_at IS NOT NULL THEN 'cancelled'
             ELSE 'booked'
           END AS status,
           b.cancelled_at AS cancelledAt
         FROM bookings b
         JOIN rooms r ON r.id = b.room_id
         ${whereClause}
         ORDER BY
           CASE WHEN b.status = 'cancelled' OR b.cancelled_at IS NOT NULL THEN 1 ELSE 0 END ASC,
           b.date ASC,
           b.start_time ASC,
           b.id ASC`,
      )
      .all(...params);
    return send(response, 200, rows);
  }

  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let payload;
    try {
      payload = await readJsonBody(request);
    } catch {
      return send(response, 400, {error: 'Dữ liệu gửi lên không hợp lệ'});
    }
    const roomId = Number(payload.roomId);
    const owner = String(payload.owner ?? '').trim();
    const title = String(payload.title ?? '').trim();
    const date = String(payload.date ?? '').trim();
    const startTime = String(payload.startTime ?? '').trim();
    const endTime = String(payload.endTime ?? '').trim();

    if (!Number.isInteger(roomId) || roomId <= 0 || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const room = db.prepare('SELECT id FROM rooms WHERE id = ?').get(roomId);
    if (!room) {
      return send(response, 404, {error: 'Không tìm thấy phòng họp'});
    }
    const clash = db
      .prepare(
        `SELECT id
         FROM bookings
         WHERE room_id = ? AND date = ?
           AND status != 'cancelled' AND cancelled_at IS NULL
           AND start_time < ? AND end_time > ?`,
      )
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});

    const result = db
      .prepare(
        "INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, ?, 'booked')",
      )
      .run(roomId, owner, title, date, startTime, endTime);
    return send(response, 201, {ok: true, id: Number(result.lastInsertRowid)});
  }

  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (cancelMatch && (request.method === 'POST' || request.method === 'PATCH')) {
    const bookingId = Number(cancelMatch[1]);
    const existing = db.prepare('SELECT id, status, cancelled_at FROM bookings WHERE id = ?').get(bookingId);
    if (!existing) {
      return send(response, 404, {error: 'Không tìm thấy lịch đặt phòng'});
    }
    if (existing.status !== 'cancelled' && existing.cancelled_at === null) {
      db.prepare("UPDATE bookings SET status = 'cancelled', cancelled_at = ? WHERE id = ?").run(
        new Date().toISOString(),
        bookingId,
      );
    }
    const updated = db
      .prepare(
        `SELECT
           b.id,
           b.room_id AS roomId,
           r.name AS roomName,
           b.owner,
           b.title,
           b.date,
           b.start_time AS startTime,
           b.end_time AS endTime,
           b.status,
           b.cancelled_at AS cancelledAt
         FROM bookings b
         JOIN rooms r ON r.id = b.room_id
         WHERE b.id = ?`,
      )
      .get(bookingId);
    return send(response, 200, {ok: true, booking: updated});
  }

  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
