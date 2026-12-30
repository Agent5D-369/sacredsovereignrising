(() => {
  "use strict";

  const panel = document.querySelector("[data-analytics]");
  const isPlay = ["/play/", "/es/jugar/"].includes(location.pathname);
  if (!panel || (!isPlay && !["/", "/es/"].includes(location.pathname))) return;

  const measurementId = "G-V94KRR3SY9";
  const preferenceKey = "ssr-campaign-analytics";
  const accept = panel.querySelector("[data-analytics-accept]");
  const decline = panel.querySelector("[data-analytics-decline]");
  const status = panel.querySelector("[data-analytics-status]");
  let collecting = false;
  const privacySignal = navigator.globalPrivacyControl === true || ["1", "yes"].includes(navigator.doNotTrack) || window.doNotTrack === "1";

  function clearAnalyticsCookies() {
    for (const key of document.cookie.split(";").map(cookie => cookie.trim().split("=")[0])) {
      if (key === "_ga" || key.startsWith("_ga_")) {
        document.cookie = key + "=; Max-Age=0; Path=/";
        document.cookie = key + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
      }
    }
  }

  function save(choice) {
    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      // The choice still applies for the open page.
    }
  }

  function update(choice) {
    const enabled = choice === "on" && !privacySignal;
    accept.disabled = enabled || privacySignal;
    decline.disabled = choice === "off" || privacySignal;
    status.textContent = privacySignal ? (document.documentElement.lang === "es" ? "La medición está desactivada por la preferencia de privacidad de tu navegador." : "Analytics is off because of your browser privacy preference.") : enabled ? status.dataset.on : status.dataset.off;
  }

  function start() {
    if (collecting || privacySignal) return;
    collecting = true;

    const incoming = new URLSearchParams(location.search);
    const measured = new URL(location.pathname, location.origin);
    const sharedArrival = isPlay && incoming.get("via") === "share";
    const campaign = {};
    const source = incoming.get("utm_source");
    const medium = incoming.get("utm_medium");
    const name = incoming.get("utm_campaign");
    const content = incoming.get("utm_content") || "";
    const existing = source === "facebook" && name === "what_we_pass_on_dec2026" &&
      /^(?:d0[1-7]_(?:en|es)_(?:ten_minutes|check_in|listen_first|closed_receiver|try_again|follow_up|pass_it_on)|p0[1-5]_(?:en|es)_pass_it_on)$/.test(content);
    const launch = ["facebook", "instagram", "tiktok"].includes(source) && name === "ssr_two_paths" &&
      /^v0[1-2]_(?:en|es)$/.test(content);
    if (existing || launch) {
      if (["organic_social", "partner_social"].includes(medium)) {
        campaign.campaign_source = source;
        campaign.campaign_medium = medium;
        campaign.campaign_name = name;
        campaign.campaign_content = content;
        measured.search = new URLSearchParams({
          utm_source: campaign.campaign_source,
          utm_medium: campaign.campaign_medium,
          utm_campaign: campaign.campaign_name,
          utm_content: campaign.campaign_content
        });
      }
    }

    // Sanitize the browser URL before loading the tag as well as the event
    // payload. A default page view can read the browser URL independently.
    if (location.href !== measured.href) {
      const landingSection = document.getElementById(location.hash.slice(1));
      history.replaceState(history.state, "", measured.href);
      landingSection?.scrollIntoView({behavior: "instant"});
    }

    window.dataLayer = window.dataLayer || [];
    function tag() {
      window.dataLayer.push(arguments);
    }

    tag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    tag("consent", "update", {analytics_storage: "granted"});
    tag("set", {send_page_view: false, page_location: measured.href, page_referrer: ""});
    tag("js", new Date());
    const page = {page_location: measured.href, page_referrer: ""};
    tag("config", measurementId, {
      ...page,
      ...campaign,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false
    });
    tag("event", "page_view", page);
    let recordedStart = false;
    document.querySelector(".home-entry")?.addEventListener("click", event => {
      if (collecting && !recordedStart && event.target.closest(".action")) {
        recordedStart = true;
        tag("event", "campaign_start", page);
      }
    });

    if (isPlay) {
      if (sharedArrival) tag("event", "scene_shared_arrival", page);
      document.addEventListener("ssr-play-action", event => {
        if (collecting && ["scene_start", "scene_rehearsal", "scene_badge", "scene_share", "scene_both_chairs"].includes(event.detail)) {
          tag("event", event.detail, page);
        }
      });
    }

    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.append(script);
  }

  accept.addEventListener("click", () => {
    if (privacySignal) return;
    save("on");
    update("on");
    start();
  });
  decline.addEventListener("click", () => {
    save("off");
    update("off");
    if (collecting) {
      collecting = false;
      window["ga-disable-" + measurementId] = true;
      clearAnalyticsCookies();
      location.reload();
    }
  });

  let choice;
  try {
    choice = localStorage.getItem(preferenceKey);
  } catch {
    // Keep measurement off if there is no stored opt-in.
  }
  if (privacySignal) {
    choice = "off";
    save("off");
    window["ga-disable-" + measurementId] = true;
    clearAnalyticsCookies();
  }
  panel.hidden = false;
  update(choice);
  if (choice && !privacySignal && location.hash !== "#analytics-preference") panel.open = false;
  if (privacySignal) panel.open = true;
  if (choice === "on") start();
})();
