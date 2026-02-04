import React, { useEffect, useState } from "react";

export default function EmployeersPage() {
  const API = "http://localhost:5000/api/employees";

  const [list, setList] = useState([]);
  const [hireDate, setHireDate] = useState("");
  const [salary, setSalary] = useState("");
  
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [weekday, setWeekday] = useState("");
  const [time, setTime] = useState("");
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

  const load = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("load error");
      const data = await res.json();
      setList(data);
    } catch (e) {
      console.error(e);
      alert("Помилка завантаження працівників");
    }
  };

  useEffect(() => {
    load();
  }, []);
  const handleSubmit = async (e) => {
    const body = {
      name: name,            
      position: position,    
      weekday: weekday,       
      time: time,                      
      enclosure_id: parseInt(enclosureId),
      hire_date: hireDate,         
      salary: parseFloat(salary)  
    };
  
    try {
      const res = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
  
      const data = await res.json();
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  };
  
  const handleDelete = async (id) => {
    if (!window.confirm("Видалити працівника?")) return;

    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    load();
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Працівники зоопарку</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
        <input
          placeholder="Імʼя"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          placeholder="Посада"
          value={position}
          onChange={e => setPosition(e.target.value)}
          required
        />

        <input
          placeholder="День тижня"
          value={weekday}
          onChange={e => setWeekday(e.target.value)}
          required
        />

        <input
          type="time"
          placeholder="Час"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
        />


        <input type="number" placeholder="Зарплата" value={salary}
          onChange={e => setSalary(e.target.value)} required />
       
        <select value={enclosureId} onChange={e => setEnclosureId(e.target.value)}>
          <option value="">Оберіть вольєр</option>

          {enclosures.map(en => (
            <option key={en.enclosure_id} value={en.enclosure_id}>
              {en.number} — {en.segment}
            </option>
          ))}
        </select>

        <input
          type="date"
          placeholder="Дата прийому на роботу"
          value={hireDate}
          onChange={e => setHireDate(e.target.value)}
          required
        />

        <button > Додати</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Імʼя</th>
            <th>Посада</th>
            <th>Зарплата</th>
            <th>День чергування</th>
            <th>Час</th>
            <th>Номер вольєру</th>
            <th>Сегмент</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {list.map(e => (
            <tr key={e.employee_id}>
              <td>{e.employee_id}</td>
              <td>{e.name}</td>
              <td>{e.position}</td>
              <td>{e.salary}</td>
              <td>{e.weekday}</td>
              <td>{e.time}</td>
              <td>{e.enclosure_number}</td>
              <td>{e.segment}</td>
              <td>
                <button onClick={() => handleDelete(e.employee_id)}>
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

