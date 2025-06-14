import React, { useState, useEffect } from "react";

 export const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {
      Days: "00",
      Hours: "00",
      Minutes: "00",
      Seconds: "00",
    };

    if (difference > 0) {
      timeLeft = {
        Days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
          2,
          "0"
        ),
        Hours: String(
          Math.floor((difference / (1000 * 60 * 60)) % 24)
        ).padStart(2, "0"),
        Minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
          2,
          "0"
        ),
        Seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-end justify-end w-full h-full">
      {Object.entries(timeLeft).map(([label, value], index) => (
        <React.Fragment key={label}>
          <div className="flex flex-col justify-between text-white px-3 gap-2">
            <span className="text-xs text-start font-medium mb-0 text-black">
              {label}
            </span>
            <span className="text-3xl text-start font-bold text-black">
              {value}
            </span>
          </div>
          {/* ":" separator */}
          {index < Object.entries(timeLeft).length - 1 && (
            <span className="text-2xl font-bold text-amber-600 mb-1 ">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

