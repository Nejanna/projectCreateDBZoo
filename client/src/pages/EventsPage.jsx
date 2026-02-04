import React, { useEffect, useState } from "react";

const API = "http://localhost:5000/api/events"; // зміни на свій API

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [dataTime, setDataTime] = useState("");
  const [enclosureId, setEnclosureId] = useState("");

  const [enclosures, setEnclosures] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/enclosures")
      .then(r => r.json())
      .then(data => {
        console.log("ENCLOSURES:", data);
        setEnclosures(data);
      });
  }, []);
  // Завантаження даних
  const loadEvents = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Скидання форми
  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setDataTime("");
    setEnclosureId("");
  };

  // Додавання / редагування
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name,
      description,
      data_time: dataTime,
      enclosure_id: enclosureId
    };

    if (editingId) {
      // UPDATE
      await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } else {
      // CREATE
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }

    resetForm();
    loadEvents();
  };

  // Видалення
  const handleDelete = async (id) => {
    if (!window.confirm("Видалити подію?")) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadEvents();
  };

  // Редагування — заповнення форми
  const handleEdit = (event) => {
    setEditingId(event.event_id);
    setName(event.name);
    setDescription(event.description);
    setDataTime(event.data_time?.slice(0, 10)); // формат для input[type=date]
    setEnclosureId(event.enclosure_id);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Події зоопарку</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
        <input
          placeholder="Назва"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Опис"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="date"
          value={dataTime}
          onChange={(e) => setDataTime(e.target.value)}
        />
        <select value={enclosureId} onChange={e => setEnclosureId(e.target.value)}>
           <option value="">Оберіть вольєр</option>
 
           {enclosures.map(en => (
             <option key={en.enclosure_id} value={en.enclosure_id}>
               {en.number} — {en.segment}
             </option>
           ))}
         </select>
        <button>{editingId ? "Зберегти" : "Додати"}</button>
        {editingId && <button type="button" onClick={resetForm}>Скасувати</button>}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Назва</th>
            <th>Опис</th>
            <th>Дата</th>
            <th>Номер вольєру</th>
            <th>Секція</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.event_id}>
              <td>{e.event_id}</td>
              <td>{e.name}</td>
              <td>{e.description}</td>
              <td>{e.data_time?.slice(0, 10)}</td>
              <td>{e.enclosure_number}</td>
              <td>{e.segment}</td>
              <td>
                <button class="changeB" onClick={() => handleEdit(e)}>Змінити</button>
                <button onClick={() => handleDelete(e.event_id)}>Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
