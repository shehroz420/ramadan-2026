"use client"; // <-- ADD THIS LINE AT THE VERY TOP

import { useEffect, useState } from "react";

export default function Home() {
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const iftar = new Date();
      iftar.setHours(18, 45, 0); // example Iftar time
      const diff = iftar - now;

      if (diff > 0) {
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setCountdown(`${h}h ${m}m ${s}s`);
      } else {
        setCountdown("Iftar Time!");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div style={{padding:"20px", textAlign:"center"}}>
      <h1 style={{color:"#D4AF37"}}>🌙 Ramadan 2026 Timings</h1>
      <h3>Karachi, Pakistan</h3>
      <h2>Countdown to Iftar: {countdown}</h2>

      <table style={{margin:"auto", marginTop:"20px", borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th style={cell}>Day</th>
            <th style={cell}>Sehri</th>
            <th style={cell}>Iftar</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <td style={cell}>{day}</td>
              <td style={cell}>05:15 AM</td>
              <td style={cell}>06:45 PM</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{marginTop:"30px"}}>“Ramadan Kareem 🌙✨”</p>
    </div>
  );
}

const cell = {
  border: "1px solid #D4AF37",
  padding: "8px 15px"
};
