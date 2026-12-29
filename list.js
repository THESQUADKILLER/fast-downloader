const box = document.getElementById('links');
const status = document.getElementById('status');
const button = document.getElementById('go');
const tabs = new Map(); // tab id -> { link, urls } for parts not caught yet
let caught = 0, lastCatch = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const close = id => { tabs.delete(id); chrome.tabs.remove(id).catch(() => {}); };
const catchTab = id => { caught++; lastCatch = Date.now(); close(id); };

// remember which addresses each of our tabs asks for
chrome.webRequest.onBeforeRequest.addListener(
  d => { tabs.get(d.tabId)?.urls.add(d.url); },
  { urls: ['*://*.fuckingfast.co/*'], types: ['main_frame'] });

// a download started: close the tab it came from
chrome.downloads.onCreated.addListener(item => {
  for (const [id, t] of tabs) {
    if (t.urls.has(item.url) || t.urls.has(item.finalUrl)) return catchTab(id);
  }
});

// backup match: the file name is the same as the tab's title
chrome.downloads.onChanged.addListener(async d => {
  if (!d.filename) return;
  const name = d.filename.current.split(/[\\/]/).pop();
  for (const id of [...tabs.keys()]) {
    const tab = await chrome.tabs.get(id).catch(() => null);
    if (tab && tabs.has(id) && tab.title.trim() === name) return catchTab(id);
  }
});

button.onclick = async () => {
  const links = [...new Set(box.value.split(/\s+/)
    .filter(l => l.startsWith('https://fuckingfast.co/')))].slice(0, 200);
  if (!links.length) { status.textContent = 'No links for this site found'; return; }
  button.disabled = true;
  caught = 0;
  let opened = 0;
  const show = () => { status.textContent = `Opened ${opened} of ${links.length}, started ${caught}`; };
  for (const link of links) {
    const tab = await chrome.tabs.create({ url: link, active: false });
    tabs.set(tab.id, { link, urls: new Set() });
    opened++; show();
    await sleep(2000);
  }
  // wait until all are caught, or nothing new for 2 minutes
  lastCatch = Date.now();
  while (tabs.size && Date.now() - lastCatch < 120000) { show(); await sleep(1000); }

  const left = [...tabs.values()].map(t => t.link);
  [...tabs.keys()].forEach(close);
  box.value = left.join('\n');
  status.textContent = left.length
    ? `${caught} started. ${left.length} did not, and their links are in the box. Check your downloads, then press Download all to retry them.`
    : `All ${caught} downloads started.`;
  button.disabled = false;
};
