// press the page's download button once, as soon as it appears
const timer = setInterval(() => {
  const button = document.querySelector('[hx-post]') ||
    [...document.querySelectorAll('button')].find(b => /download/i.test(b.textContent));
  if (button) { clearInterval(timer); button.click(); }
}, 1000);
