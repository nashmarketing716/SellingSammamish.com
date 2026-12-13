/* Site tracking (GA4).
   To turn it on, paste the GA4 measurement ID (looks like G-XXXXXXXXXX) below.
   Until then this file loads nothing and sends nothing.

   Events sent once it is on (mark the first four as key events in GA4):
   - generate_lead      contact form sent (any reason)
   - valuation_request  contact form sent with "Free home valuation" picked
   - phone_click        tap or click on the phone number
   - email_click        tap or click on the email address
   - profile_click      click out to Compass, Zillow, Instagram and other profiles */
(function () {
  var GA4_ID = "";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  if (GA4_ID) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA4_ID);
  }

  window.enTrack = function (name, params) {
    if (GA4_ID) gtag("event", name, params || {});
  };

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    var where = { link_location: location.pathname };
    if (href.indexOf("tel:") === 0) enTrack("phone_click", where);
    else if (href.indexOf("mailto:") === 0) enTrack("email_click", where);
    else if (/compass\.com\/agents|zillow\.com\/profile|instagram\.com|facebook\.com|linkedin\.com|homes\.com|realtrends\.com/.test(href)) {
      where.link_url = href;
      enTrack("profile_click", where);
    }
  });
})();
