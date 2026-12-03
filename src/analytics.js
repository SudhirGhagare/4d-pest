import { getFirebaseApp } from "./firebaseApp.js";

let analyticsPromise;
let analyticsSdkPromise;
let lastPageView;

function loadAnalyticsSdk() {
  if (!analyticsSdkPromise) {
    analyticsSdkPromise = import("firebase/analytics");
  }

  return analyticsSdkPromise;
}

async function getAnalyticsInstance() {
  if (!analyticsPromise) {
    analyticsPromise = (async () => {
      if (!import.meta.env.VITE_FIREBASE_MEASUREMENT_ID) {
        console.info(
          "Firebase Analytics is disabled. Set VITE_FIREBASE_MEASUREMENT_ID to enable it.",
        );
        return null;
      }

      const analyticsSdk = await loadAnalyticsSdk();
      if (!(await analyticsSdk.isSupported())) {
        console.info("Firebase Analytics is not supported in this browser.");
        return null;
      }

      return {
        analytics: analyticsSdk.initializeAnalytics(getFirebaseApp(), {
          config: { send_page_view: false },
        }),
        sdk: analyticsSdk,
      };
    })().catch((error) => {
      console.error("Firebase Analytics could not be initialized.", error);
      return null;
    });
  }

  return analyticsPromise;
}

export async function trackEvent(eventName, parameters = {}) {
  const analyticsInstance = await getAnalyticsInstance();
  if (!analyticsInstance) return;

  try {
    analyticsInstance.sdk.logEvent(analyticsInstance.analytics, eventName, parameters);
  } catch (error) {
    console.error(`Firebase Analytics event "${eventName}" could not be logged.`, error);
  }
}

export function trackPageView(path) {
  if (path === lastPageView) return;
  lastPageView = path;

  void trackEvent("page_view", {
    page_title: document.title,
    page_location: new URL(path, window.location.origin).href,
    page_path: path,
  });
}
