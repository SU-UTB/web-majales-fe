/**
 * @file This file is the single source of truth for all Google Analytics tracking.
 * It provides functions to track events and pageviews.
 * Inicializace probíhá v `Analytics.astro`.
 */

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    __GA_MEASUREMENT_ID?: string;
    __GA_LOADED?: boolean;
  }
}

export const loadGoogleAnalytics = () => {
  if (typeof window === 'undefined' || window.__GA_LOADED) return;

  const measurementId = window.__GA_MEASUREMENT_ID;
  if (!measurementId) return;

  window.__GA_LOADED = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    transport_type: 'beacon',
  });
};

/**
 * Tracks a custom event with a category, label, and action.
 * @param action - The action of the event (e.g., 'click').
 * @param category - The category of the event (e.g., 'Navigation').
 * @param label - The label of the event (e.g., 'Header/Home').
 */
export const trackEvent = (action: string, category: string, label: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};

/**
 * Tracks a pageview event.
 * This should be called on every page load and route change.
 */
export const trackPageview = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: window.location.pathname,
      page_title: document.title,
      transport_type: 'beacon',
    });
  }
};