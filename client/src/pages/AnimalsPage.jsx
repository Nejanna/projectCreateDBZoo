import React, { useEffect, useState } from "react";

export default function AnimalsPage() {
  const API = "http://localhost:5000/api/animals";

  const [animals, setAnimals] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [dataBirth, setDataBirth] = useState("");
  const [enclosureId, setEnclosureId] = useState("");
  const [description, setDescription] = useState("");
  const [enclosures, setEnclosures] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/enclosures")
      .then(r => r.json())
      .then(data => {
        console.log("ENCLOSURES:", data);
        setEnclosures(data);
      });
  }, []);

  const loadAnimals = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("load error");
      const data = await res.json();
      setAnimals(data);
    } catch (e) {
      console.error(e);
      alert("Помилка завантаження тварин");
    }
  };

  useEffect(() => {
    loadAnimals();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const payload = {
      name,
      species,
      date_birth: dataBirth,
      enclosure_id: enclosureId,
      description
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
    loadAnimals();
  };
  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSpecies("");
    setDataBirth("");
    setEnclosureId("");
    setDescription("");
  };
  
  
  const handleDelete = async (id) => {
    if (!window.confirm("Видалити тварину?")) return;
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });
    loadAnimals();
  };
  const handleUpdate = (animal) => {
    setEditingId(animal.animal_id);
    setName(animal.name);
    setSpecies(animal.species);
    setDataBirth(animal.data_birth?.slice(0, 10));
    setEnclosureId(animal.enclosure_id);
    setDescription(animal.description);
  };
  

  return (
    <div style={{ padding: 30 }}>
      <h1>Тварини зоопарку</h1>


      <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
        <input
          placeholder="Ім'я" value={name} onChange={e => setName(e.target.value)} required/>

        <input
          placeholder="Вид" value={species} onChange={e => setSpecies(e.target.value)}/>

        <input
          type="date" value={dataBirth} onChange={e => setDataBirth(e.target.value)}/>

                
        <select value={enclosureId} onChange={e => setEnclosureId(e.target.value)}>
                  <option value="">Оберіть вольєр</option>

                  {enclosures.map(en => (
                    <option key={en.enclosure_id} value={en.enclosure_id}>
                      {en.number} — {en.segment}
                    </option>
                  ))}
        </select>

        <input
          placeholder="Опис" value={description} onChange={e => setDescription(e.target.value)}/>

        <button>
          {editingId ? "Зберегти" : "Додати"}
        </button>

      </form>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Імʼя</th>
            <th>Вид</th>
            <th>Дата народження</th>
            <th>Вольєр</th>
            <th>Секція</th>
            <th>Опис</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {animals.map(a => (
            <tr key={a.animal_id}>
              <td>{a.animal_id}</td>
              <td>{a.name}</td>
              <td>{a.species}</td>
              <td>{a.data_birth?.slice(0,10)}</td>
              <td>{a.enclosure_number}</td>
              <td>{a.segment}</td>
              <td>{a.description}</td>
              <td>
              <button class="changeB" onClick={() => handleUpdate(a)}> Змінити</button>
              <button onClick={() => handleDelete(a.animal_id)}> Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
