import { useEffect, useState } from 'react';
import portfolioConfig from '@src/config/portfolio';

function Time() {
  const formatTime = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      timeZone: portfolioConfig.identity.timezone,
    }).format(new Date());

  const [time, setTime] = useState(formatTime());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(formatTime());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return <span>{time}</span>;
}

export default Time;
