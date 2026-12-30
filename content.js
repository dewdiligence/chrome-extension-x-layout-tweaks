// Tags ads with data-xt-ad so styles.css can color them. Assumes X is in English.
(() => {
  const LABEL = /^(Ad|Promoted( \((political|issue)\))?( by .+)?)$/;
  const CONTAINER = [
    '[role="article"]',
    'article[data-testid="tweet"]',
    '[data-testid="trend"]',
    '[data-testid="UserCell"]',
    '[data-href]',
  ].join(",");
  // Where people write their own words: a post that just says "Ad" is not an ad.
  // <html> has its own lang attribute, so it must not count.
  const USER_TEXT =
    '[lang]:not(html, body), [dir="auto"], [data-testid="User-Name"], [data-testid="tweetText"]';

  const isAdLabel = (el) =>
    el.childElementCount === 0 &&
    LABEL.test(el.textContent.trim()) &&
    !el.closest(USER_TEXT);

  function markAds() {
    const ads = new Set();
    for (const el of document.querySelectorAll(`:is(${CONTAINER}) :is(span, a, div)`)) {
      if (isAdLabel(el)) ads.add(el.closest(CONTAINER));
    }
    // X reuses elements while scrolling, so stale marks must be removed.
    for (const el of document.querySelectorAll("[data-xt-ad]")) {
      if (!ads.has(el)) el.removeAttribute("data-xt-ad");
    }
    for (const el of ads) el.setAttribute("data-xt-ad", "");
  }

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => {
      pending = false;
      markAds();
    }, 100);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  markAds();
})();
