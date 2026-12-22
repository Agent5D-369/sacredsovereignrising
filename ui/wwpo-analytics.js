(() => {
  "use strict";

  const panel = document.querySelector("[data-analytics]");
  if (!panel || !["/", "/es/"].includes(location.pathname)) return;

  const measurementId = "G-V94KRR3SY9";
  const preferenceKey = "ssr-campaign-analytics";
  const accept = panel.querySelector("[data-analytics-accept]");
  const decline = panel.querySelector("[data-analytics-decline]");
  const status = panel.querySelector("[data-analytics-status]");
  let collecting = false;

  function save(choice) {
    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      // The choice still applies for the open page.
    }
  }

  function update(choice) {
    const enabled = choice === "on";
    accept.disabled = enabled;
    decline.disabled = choice === "off";
    status.textContent = enabled ? status.dataset.on : status.dataset.off;
  }

  function start() {
    if (collecting) return;
    collecting = true;

    const incoming = new URLSearchParams(location.search);
    const measured = new URL(location.pathname, location.origin);
    const campaign = {};
    if (incoming.get("utm_source") === "facebook" &&
        incoming.get("utm_campaign") === "what_we_pass_on_dec2026") {
      const medium = incoming.get("utm_medium");
      const content = incoming.get("utm_content");
      if (["organic_social", "partner_social"].includes(medium) &&
          /^(?:d0[1-7]_(?:en|es)_(?:ten_minutes|check_in|listen_first|closed_receiver|try_again|follow_up|pass_it_on)|p0[1-5]_(?:en|es)_pass_it_on)$/.test(content || "")) {
        campaign.campaign_source = "facebook";
        campaign.campaign_medium = medium;
        campaign.campaign_name = "what_we_pass_on_dec2026";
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
      history.replaceState(history.state, "", measured.href);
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
    document.querySelector(".home-entry .action").addEventListener("click", () => {
      if (collecting) tag("event", "campaign_start", page);
    }, {once: true});

    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.append(script);
  }

  accept.addEventListener("click", () => {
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
      for (const key of document.cookie.split(";").map(cookie => cookie.trim().split("=")[0])) {
        if (key === "_ga" || key === "_ga_V94KRR3SY9") {
          document.cookie = key + "=; Max-Age=0; Path=/";
          document.cookie = key + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
        }
      }
      location.reload();
    }
  });

  let choice;
  try {
    choice = localStorage.getItem(preferenceKey);
  } catch {
    // Keep measurement off if there is no stored opt-in.
  }
  panel.hidden = false;
  update(choice);
  if (choice && location.hash !== "#analytics-preference") panel.open = false;
  if (choice === "on") start();
})();
