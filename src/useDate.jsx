import { useEffect, useState } from "react";

export default function useDate() {
  const [currentDate, setCurrenDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrenDate(new Date());
    }, 1000);
    return () => {
      clearInterval(interval);
    }
  }, []);

  return currentDate;
}