import { type ReactNode, useEffect, useRef } from "react";

import { type AnalyticsEventName, analyticsConsentGranted, trackEvent } from "@/lib/analytics";

interface AnalyticsSectionProps {
  event: AnalyticsEventName;
  payload?: Record<string, string | number | boolean | undefined>;
  threshold?: number;
  children: ReactNode;
}

const AnalyticsSection = ({
  event,
  payload,
  threshold = 0.35,
  children,
}: AnalyticsSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    let visible = false;
    let recorded = false;
    const record = () => {
      if (!visible || recorded || !analyticsConsentGranted()) return;
      recorded = true;
      trackEvent(event, payload);
      observer.disconnect();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        record();
      },
      { threshold },
    );

    observer.observe(element);
    document.addEventListener("migratora:consent-change", record);
    return () => {
      observer.disconnect();
      document.removeEventListener("migratora:consent-change", record);
    };
  }, [event, payload, threshold]);

  return <div ref={ref}>{children}</div>;
};

export default AnalyticsSection;
