const siteViews = document.getElementById('site-views');
const siteViewCount = document.getElementById('site-view-count');

async function showSiteViews() {
  try {
    const response = await fetch('https://boyuedu.goatcounter.com/counter/TOTAL.json', {
      credentials: 'omit',
    });
    if (!response.ok) return;

    const { count } = await response.json();
    if (typeof count !== 'string' || !count.trim()) return;

    siteViewCount.textContent = count;
    siteViews.hidden = false;
  } catch {
    // Keep the counter hidden if public statistics are unavailable.
  }
}

showSiteViews();
