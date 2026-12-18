const root = document.documentElement;
const theme = document.querySelector('#theme');
function setTheme(dark) {
  root.dataset.mode = dark ? 'dark' : 'light';
  theme.title = dark ? 'Turn on light mode' : 'Turn on dark mode';
  theme.setAttribute('aria-label', theme.title);
}
setTheme(root.dataset.mode === 'dark');
theme.hidden = false;
theme.onclick = () => {
  setTheme(root.dataset.mode !== 'dark');
  try { localStorage.setItem('color-mode', root.dataset.mode); } catch {}
};

const numbers = [3, 7, 12, 18, 24, 31, 46];
const list = document.querySelector('#numbers');
const statusText = document.querySelector('#step');
const next = document.querySelector('#next');
let low, high, target, finished;
const cells = numbers.map((number, index) => {
  const button = document.createElement('button');
  button.textContent = number;
  button.onclick = () => {
    resetSearch();
    target = index;
    button.setAttribute('aria-pressed', 'true');
    compare();
  };
  list.append(button);
  return button;
});
function resetSearch() {
  low = 0;
  high = numbers.length - 1;
  finished = false;
  statusText.textContent = 'Select any number above to start the search.';
  next.disabled = true;
  next.textContent = 'Next step';
  cells.forEach(cell => {
    cell.className = '';
    cell.setAttribute('aria-pressed', 'false');
  });
}
function compare() {
  const mid = Math.floor((low + high) / 2);
  const current = numbers[mid];
  const goal = numbers[target];
  next.disabled = false;
  finished = mid === target;
  if (finished) {
    statusText.textContent = 'Found ' + goal + ' at index ' + mid + '. The first element is at index 0.';
    next.textContent = 'Start over';
  } else if (current < goal) {
    statusText.textContent = current + ' is less than ' + goal + '. Only the numbers to the right can match.';
    low = mid + 1;
  } else {
    statusText.textContent = current + ' is greater than ' + goal + '. Only the numbers to the left can match.';
    high = mid - 1;
  }
  cells.forEach((cell, i) => {
    cell.className = i === mid ? 'mid' : i < low || i > high || finished ? 'out' : '';
  });
}
next.onclick = () => {
  if (!finished) return compare();
  resetSearch();
  cells[0].focus();
};
document.querySelectorAll('[data-open]').forEach(button => {
  const popup = document.getElementById(button.dataset.open);
  if (!popup.showModal) return;
  button.hidden = false;
  button.onclick = () => {
    if (popup.id === 'algorithm') resetSearch();
    popup.showModal();
  };
  popup.onclick = event => {
    if (event.target !== popup) return;
    const rect = popup.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) popup.close();
  };
});
