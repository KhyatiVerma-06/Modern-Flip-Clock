import React, { useState, useEffect } from "react";
import "./Clock.css";
import FlipCard from "./flipcard";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  let hours = time.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  const hour = String(hours).padStart(2, "0");
  const minutes = String(time.getMinutes()).padStart(2, "0");
  const seconds = String(time.getSeconds()).padStart(2, "0");

  const day = time.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const date = time.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  let greeting = "";

  const currentHour = time.getHours();



  return (
    <section className="clock-section">

      <div className="clock">

        <FlipCard value={hour[0]} />
        <FlipCard value={hour[1]} />

        <div className="separator">:</div>

        <FlipCard value={minutes[0]} />
        <FlipCard value={minutes[1]} />

        <div className="separator">:</div>

        <FlipCard value={seconds[0]} />
        <FlipCard value={seconds[1]} />

        <div className="ampm">{ampm}</div>
      </div>
      <p className="clock-info">
        {day}, {date}
      </p>

    </section>
  );
};

export default Clock;