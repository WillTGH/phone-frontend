import { useState } from 'react';
import './App.css';

export default function App(){
  const [query, setQuery] = useState("");
  const [phones, setPhones] = useState([]);

  async function search(e){
    e.preventDefault();
    console.log("searching", query);
    const res = await fetch(`/api/phones?query=${encodeURIComponent(query)}`);
    if (!res.ok) return;
    const data = await res.json();
    console.log(data);
    setPhones(data)
  };

  return(
    <main>
      <form onSubmit={search}>
        <input value={query} onChange={(e) => setQuery(e.target.value)}/>
        <button>Search</button>
      </form>

      <ul>
        {phones.map((phone) => (
          <li key={phone.id}>{phone.phone_name}</li>
        ))}
      </ul>
    </main>
  )
};