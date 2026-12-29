import { useEffect } from "react";

const Analytics = () => {
  useEffect(() => {
    const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;
    if (!import.meta.env.PROD || !domain) return undefined;

    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = domain;
    script.src = "https://plausible.io/js/script.js";
    script.dataset.portfolioAnalytics = "true";
    document.head.appendChild(script);

    return () => script.remove();
  }, []);

  return null;
};

export default Analytics;
