const Analytics = () => {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;

  if (import.meta.env.PROD && domain) {
    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = domain;
    script.src = "https://plausible.io/js/script.js";
    script.dataset.portfolioAnalytics = "true";
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }

  return null;
};

export default Analytics;
