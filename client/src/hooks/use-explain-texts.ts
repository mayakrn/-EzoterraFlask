import { useState, useEffect } from 'react';

interface ExplainTexts {
  forecast: {
    why: { title: string; body: string };
    how: { title: string; body: string };
    faq: Array<{ q: string; a: string }>;
  };
  profile: {
    what: { title: string; body: string };
    about: { title: string; body: string };
    disclaimer: { title: string; body: string };
  };
}

export function useExplainTexts() {
  const [texts, setTexts] = useState<ExplainTexts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/texts.explain.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load texts');
        }
        return response.json();
      })
      .then(data => {
        setTexts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { texts, loading, error };
}

export function useFirstVisit() {
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    return !localStorage.getItem('explain_seen');
  });

  const markSeen = () => {
    localStorage.setItem('explain_seen', 'true');
    setIsFirstVisit(false);
  };

  return { isFirstVisit, markSeen };
}