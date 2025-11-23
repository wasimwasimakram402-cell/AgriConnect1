import React, { useEffect, useState } from 'react';
import './Expire.css';

function Expire({ text, delay, expireKey, bgColor }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (expireKey !== 0) {
      // schedule showing asynchronously to avoid calling setState synchronously inside the effect
      const showTimer = setTimeout(() => setIsVisible(true), 0);
      const hideTimer = setTimeout(() => setIsVisible(false), delay);
      return () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [expireKey, delay]);

  return isVisible ? (
    <div className='popup-page'>
      <div className='popup-content' style={{ backgroundColor: bgColor }}>
        <p>{text}</p>
      </div>
    </div>
  ) : <span />;
}

export default Expire;
