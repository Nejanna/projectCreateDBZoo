import React from "react";
import { useNavigate } from "react-router-dom";
import  "../css/HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  return (
     
    <div className="home">
         <h1>БД «Kivi». Управління та менеджмент даними різних таблиць</h1>
      <div className="menu-list">
  
        <div className="menu-card"onClick={() => navigate("/visitor")} >
          <h2>Відвідувачі зоопарку</h2>
          <p>містить інформацію про відвідувачів зоопарку, які купують квитки відвідують заходи і не містить зовнішніх ключів</p>
        </div>
  
        <div className="menu-card" onClick={() => navigate("/animals")}>
          <h2>Тварини</h2>
          <p>
            зберігає відомості про тварин зоопарку їхній вид, ім’я, дату народження,
            опис і вольєр, у якому вони утримуються
          </p>
        </div>
        <div className="menu-card" onClick={() => navigate("/employeers")}>
          <h2>Працівники</h2>
          <p>
          дані про працівників зоопарку: ПІБ, посаду, дату прийняття на роботу, заробітну плату та закріплений графік прибирання 
          </p>
        </div>
        <div className="menu-card" onClick={() => navigate("/employeers")}>
          <h2>Події</h2>
          <p>
          описує події та заходи, що проводяться в зоопарку (дні вечірок, показові годування), із зазначенням дати, часу та вольєра.
          </p>
        </div>
      </div>
    </div>
  );};

export default HomePage;
