import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { FEEDBACK_FORM_URL } from '../data/products';

export default function FeedbackFab() {
  const fabRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const GAP = 12;

    function adjustFab() {
      const fab = fabRef.current;
      const footer = document.querySelector('footer');
      if (!fab || !footer) return;

      const footerRect = footer.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const footerVisible = Math.max(0, viewportH - footerRect.top);

      if (footerVisible > 0) {
        fab.style.bottom = `${footerVisible + GAP}px`;
      } else {
        fab.style.bottom = '';
      }
    }

    window.addEventListener('scroll', adjustFab, { passive: true });
    window.addEventListener('resize', adjustFab, { passive: true });
    adjustFab();

    return () => {
      window.removeEventListener('scroll', adjustFab);
      window.removeEventListener('resize', adjustFab);
    };
  }, [pathname]);

  return (
    <a
      ref={fabRef}
      href={FEEDBACK_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="feedback-fab"
      id="feedbackFab"
      aria-label="Share your feedback"
    >
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      User Feedback Form
    </a>
  );
}
