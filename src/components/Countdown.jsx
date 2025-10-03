import React, { useState, useEffect } from 'react';

const weddingDate = new Date('2025-12-10T18:00:00'); // Update to your date/time

function getTimeLeft() {
  const now = new Date();
  const diff = weddingDate - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      <h2>We're Getting Married! 💍</h2>
      <p style={{ color: '#ff6f61', fontWeight: 'bold', marginBottom: '12px' }}>
        Join us for the big day in...
      </p>
      <div className="timer">
        <div><span>{timeLeft.days}</span>Days</div>
        <div><span>{timeLeft.hours}</span>Hours</div>
        <div><span>{timeLeft.minutes}</span>Minutes</div>
        <div><span>{timeLeft.seconds}</span>Seconds</div>
      </div>
    </div>
  );
};

export default Countdown;