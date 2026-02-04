import React, { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import 'react-phone-input-2/lib/style.css';

export default function VisitorPage() {
  const [visitors, setVisitors] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const loadVisitor = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/visitor");
      const data = await res.json();
      setVisitors(data);
    } catch (err) {
      console.error(err);
      alert("Помилка завантаження");
    }
  };

  useEffect(() => {
    loadVisitor();
  }, []);
    const resetForm = () => {
      setEditingId(null);
      setName("");
      setEmail("");
      setPhone("");
    };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      editingId,
      name,
      email,
      phone
    };

    if (editingId) {
      await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }

    resetForm();
    loadEvents();
  };

  const handleDelete = async (id) => {

    await fetch(`http://localhost:5000/api/visitor/${id}`, {
      method: "DELETE"
    });

    loadVisitor();
  };
  const handleEdit = (visitor) => {
    setEditingId(visitor.visitor_id);
    setName(visitor.name);
    setEmail(visitor.email);
    setPhone(visitor.phone);
  };

  return (
    <div>
      <h1>Відвідувачі зоопарку</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Ім'я"value={name} onChange={(e) => setName(e.target.value)}required/>

        <input
          placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)}required/>

   
        <PhoneInput
          country="ua"
          value={phone}
          onlyCountries={['ua', 'us', 'pl']}
          onChange={setPhone}
          style={{ display: "inline-block", width: "301px" }}
        />
        <button>
          {editingId ? "Зберегти" : "Додати"}
        </button>
      </form>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Імʼя</th>
            <th>Email</th>
            <th>Телефон</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {visitors.map(v => (
            <tr key={v.visitor_id}>
              <td>{v.visitor_id}</td>
              <td>{v.name}</td>
              <td>{v.email}</td>
              <td>{v.phone}</td>
              <td>
              <button class="changeB" onClick={() => handleEdit(v)}>Змінити</button>
              <button onClick={() => handleDelete(v.visitor_id)}>Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

