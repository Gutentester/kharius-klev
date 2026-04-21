import React, { useState } from 'react';

const fishingSpots = [
  { name: 'Катунь — Манжерок', coords: [51.83, 85.75] },
  { name: 'Бия — слияние', coords: [52.43, 85.02] },
  { name: 'Чулышман', coords: [51.12, 87.46] },
  { name: 'Аргут', coords: [50.24, 86.68] },
  { name: 'Чуя — Чуй-Оозы', coords: [50.39, 86.67] },
  { name: 'Сумульта', coords: [51.57, 85.98] },
  { name: 'Телецкое озеро', coords: [51.76, 87.65] }
];

export default function App() {
  const [form, setForm] = useState({
    spot: 0,
    date: '2026-06-15',
    pressure: 740,
    wind: 3,
    moon: 60
  });
  const [score, setScore] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const spot = fishingSpots[form.spot];

  const calculateScore = () => {
    let s = 0;
    if (form.pressure >= 700 && form.pressure <= 750) s += 3;
    if (form.wind < 4) s += 2;
    if (form.moon >= 35 && form.moon <= 75) s += 2;
    const month = new Date(form.date).getMonth() + 1;
    if (month >= 5 && month <= 10) s += 1;
    return Math.max(0, Math.min(10, s));
  };

  const advice =
    score >= 8 ? 'Мушка #14, тихий вечер' :
    score >= 5 ? 'Нимфа, раннее утро' :
    score >= 3 ? 'Ставка на вечернюю активность' :
    'Сегодня клёв слабый';

  const login = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

const register = async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/register', { email, password });
    localStorage.setItem('token', res.data.token);
    setIsLoggedIn(true);
  } catch {
    alert('Ошибка регистрации');
  }
};

  const handleSubmit = (e) => {
    e.preventDefault();
    setScore(calculateScore());
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '14px',
    border: '1px solid #cbd5e1',
    outline: 'none',
    fontSize: '16px',
    background: '#fff',
    color: '#0f172a',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 600,
    color: '#334155'
  };

  const cardStyle = {
    background: '#ffffff',
    borderRadius: '28px',
    padding: '24px',
    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.18)',
    width: '100%',
    maxWidth: '430px',
    border: '1px solid rgba(148,163,184,0.25)'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #eef6ff 0%, #f8fafc 38%, #e2e8f0 100%)',
      padding: '24px',
      fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      color: '#0f172a'
    }}>
      <div style={{
        minHeight: 'calc(100vh - 48px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={cardStyle}>
          <div style={{ marginBottom: '20px', textAlign: 'center' }}>
            <div style={{
              display: 'inline-block',
              background: '#dbeafe',
              color: '#1d4ed8',
              padding: '6px 12px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 700,
              marginBottom: '12px'
            }}>
              ХАРИУС КЛЁВ
            </div>
            <h1 style={{
              margin: 0,
              fontSize: '32px',
              lineHeight: 1.1,
              fontWeight: 900,
              letterSpacing: '-0.04em'
            }}>
              Прогноз клёва
            </h1>
            <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: '14px' }}>
              Реки и озёра Горного Алтая
            </p>
          </div>

          {!isLoggedIn ? (
            <form onSubmit={login} style={{ display: 'grid', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="test@test.ru"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Пароль</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  style={inputStyle}
                />
              </div>
              <button
                type="submit"
                style={{
                  border: 'none',
                  borderRadius: '16px',
                  padding: '14px 18px',
                  background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 12px 30px rgba(37, 99, 235, 0.28)'
                }}
              >
                Войти
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Место</label>
                <select
                  value={form.spot}
                  onChange={(e) => setForm({ ...form, spot: Number(e.target.value) })}
                  style={inputStyle}
                >
                  {fishingSpots.map((s, i) => (
                    <option key={s.name} value={i}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Дата</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Давление: {form.pressure} мм</label>
                <input
                  type="range"
                  min="650"
                  max="800"
                  step="1"
                  value={form.pressure}
                  onChange={(e) => setForm({ ...form, pressure: Number(e.target.value) })}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Ветер: {form.wind} м/с</label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.5"
                  value={form.wind}
                  onChange={(e) => setForm({ ...form, wind: Number(e.target.value) })}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Луна: {form.moon}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={form.moon}
                  onChange={(e) => setForm({ ...form, moon: Number(e.target.value) })}
                  style={{ width: '100%' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  border: 'none',
                  borderRadius: '16px',
                  padding: '14px 18px',
                  background: 'linear-gradient(135deg, #16a34a, #84cc16)',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 12px 30px rgba(22, 163, 74, 0.28)'
                }}
              >
                Рассчитать клёв
              </button>

              {score !== null && (
                <div style={{
                  marginTop: '8px',
                  background: '#0f172a',
                  color: 'white',
                  borderRadius: '22px',
                  padding: '18px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                    <div>
                      <div style={{ fontSize: '13px', opacity: 0.75 }}>Прогноз</div>
                      <div style={{ fontSize: '48px', fontWeight: 900, lineHeight: 1 }}>
                        {score}/10
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', opacity: 0.6, letterSpacing: '0.12em' }}>
                        Место
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '6px' }}>
                        {spot.name}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    marginTop: '14px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '14px',
                    padding: '12px 14px',
                    fontWeight: 600
                  }}>
                    {advice}
                  </div>

                  <div style={{
                    marginTop: '14px',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px'
                  }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '12px'
                    }}>
                      <div style={{ fontSize: '12px', opacity: 0.65 }}>Координаты</div>
                      <div style={{ fontWeight: 700, marginTop: '4px' }}>
                        {spot.coords[0]}, {spot.coords[1]}
                      </div>
                    </div>
                    <div style={{
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '12px'
                    }}>
                      <div style={{ fontSize: '12px', opacity: 0.65 }}>Дата</div>
                      <div style={{ fontWeight: 700, marginTop: '4px' }}>{form.date}</div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}