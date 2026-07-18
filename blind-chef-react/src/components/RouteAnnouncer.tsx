import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Announces page changes to screen readers when the route changes.
// React SPAs don't trigger the browser's built-in page announcement,
// so without this, screen reader users hear nothing when navigating.
const RouteAnnouncer: React.FC = () => {
  const { pathname } = useLocation();
  const [message, setMessage] = useState('');
  const firstRender = useRef(true);

  useEffect(() => {
    // Skip the very first mount — the browser already announced the initial page load.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // Wait one tick for usePageMeta to update document.title, then announce it.
    const id = setTimeout(() => {
      setMessage(document.title);
    }, 150);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <p
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {message}
    </p>
  );
};

export default RouteAnnouncer;
