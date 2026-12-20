import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import Icon from './Icon';

const localTime = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: profile.timeZone,
});

export default function Footer() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <footer className="wrap">
      <span>
        © {now.getFullYear()} {profile.firstName} {profile.lastName}
      </span>
      <span className="clock">
        <Icon name="pin" />
        {profile.location} <time dateTime={now.toISOString()}>{localTime.format(now)} IST</time>
      </span>
      <a href="#home">Back to top</a>
    </footer>
  );
}
