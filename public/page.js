const form = document.querySelector('form');
const message = document.querySelector('#message');
const table = document.querySelector('table');
const numberFormat = new Intl.NumberFormat('en-GB');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  requestCount += 1;
  const thisRequest = requestCount;
  const result = await fetchTable(new URLSearchParams(new FormData(form)));
  if (thisRequest !== requestCount) {
    return; // a newer request was made while we waited, so this answer is out of date
  }

  table.replaceChildren();
  if (result.error) {
    message.textContent = result.error;
    return;
  }

  const primes = result.table[0].slice(1);
  message.textContent = `Primes shown: ${primes.length}, from 2 to ${numberFormat.format(primes.at(-1))}.`;
  drawTable(result.table);
});

// Counts requests, so an answer that arrives after a newer request can be ignored.
let requestCount = 0;

// Asks the server for a table. Returns { table } or { error }, and never throws,
// so the page can always tell the person what happened.
async function fetchTable(query) {
  try {
    const response = await fetch(`/api/table?${query}`);
    return await response.json();
  } catch {
    return { error: 'Could not get the table. Check the app is still running, then try again.' };
  }
}

function drawTable(rows) {
  const head = table.createTHead();
  const body = table.createTBody();

  rows.forEach((row, rowIndex) => {
    const tableRow = (rowIndex === 0 ? head : body).insertRow();

    row.forEach((value, columnIndex) => {
      const isHeader = rowIndex === 0 || columnIndex === 0;
      const cell = document.createElement(isHeader ? 'th' : 'td');
      if (isHeader) {
        // Tells screen readers whether this prime labels a column or a row.
        cell.scope = rowIndex === 0 ? 'col' : 'row';
      }
      cell.textContent = value === null ? '×' : numberFormat.format(value);

      tableRow.append(cell);
    });
  });

  fadeInVisibleCells();
}

// Fades in every cell that fits in the table area, starting from the top-left
// corner. Cells out of view don't animate, so large tables stay fast.
function fadeInVisibleCells() {
  const area = table.parentElement;
  area.scrollTo(0, 0); // a new table starts at its corner, even if the last one was scrolled
  const { right, bottom } = area.getBoundingClientRect();

  // The browser has laid out the table by now, so we can see which cells fit.
  const rowsInView = countUntil([...table.rows], (row) => row.getBoundingClientRect().top >= bottom);
  const columnsInView = countUntil([...table.rows[0].cells], (cell) => cell.getBoundingClientRect().left >= right);

  for (let rowIndex = 0; rowIndex < rowsInView; rowIndex += 1) {
    for (let columnIndex = 0; columnIndex < columnsInView; columnIndex += 1) {
      // Cells further from the top-left corner fade in later, which makes the wave.
      const cell = table.rows[rowIndex].cells[columnIndex];
      cell.className = 'wave';
      cell.style.animationDelay = `${(rowIndex + columnIndex) * 30}ms`;
    }
  }
}

// Returns how many items come before the first one that is out of view.
function countUntil(items, isOutOfView) {
  const index = items.findIndex(isOutOfView);
  return index === -1 ? items.length : index;
}

// Show a table straight away, using the values already in the form.
form.requestSubmit();
