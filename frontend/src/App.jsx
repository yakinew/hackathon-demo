import { useEffect, useState } from "react";

async function api(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export default function App() {
  const [hello, setHello] = useState(null);
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const loadHello = () =>
    api("/hello")
      .then(setHello)
      .catch((e) => setError(e.message));

  useEffect(() => {
    loadHello();
    api("/items")
      .then(setItems)
      .catch((e) => setError(e.message));
  }, []);

  const addItem = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const item = await api("/items", {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      setItems((prev) => [...prev, item]);
      setText("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <header className="hero">
        <span className="badge">FastAPI + React</span>
        <h1>דמו להאקתון</h1>
        <p>שרת פייתון אחד שמגיש גם את ה-API וגם את הממשק</p>
      </header>

      <section className="card">
        <h2>תשובה מהשרת</h2>
        {hello ? (
          <p className="hello">
            {hello.message} <span className="muted">({hello.time})</span>
          </p>
        ) : (
          <p className="muted">טוען…</p>
        )}
        <button className="ghost" onClick={loadHello}>
          רענן
        </button>
      </section>

      <section className="card">
        <h2>רשימה (נשמרת בזיכרון של השרת)</h2>
        <form onSubmit={addItem} className="row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="מה להוסיף?"
            maxLength={200}
          />
          <button type="submit">הוסף</button>
        </form>
        <ul className="items">
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.text}</span>
              <span className="muted">
                {new Date(item.created_at).toLocaleTimeString("he-IL")}
              </span>
            </li>
          ))}
          {items.length === 0 && (
            <li className="muted empty">עדיין אין כלום</li>
          )}
        </ul>
      </section>

      {error && <p className="error">שגיאה: {error}</p>}
    </main>
  );
}
