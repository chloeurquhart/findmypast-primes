const form = document.querySelector('form');
const message = document.querySelector('#message');
const table = document.querySelector('table');
const numberFormat = new Intl.NumberFormat('en-GB');

// How many diagonals of the table fade in. This covers what fits on screen, so
// large tables don't slow down by animating cells nobody can see.
const WAVE_LENGTH = 40;

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const query = new URLSearchParams(new FormData(form));
  const response = await fetch(`/api/table?${query}`);
  const result = await response.json();

  table.replaceChildren();
  if (!response.ok) {
    message.textContent = result.error;
    return;
  }

  const primes = result.table[0].slice(1);
  message.textContent = `Primes shown: ${primes.length}, from 2 to ${numberFormat.format(primes.at(-1))}.`;
  drawTable(result.table);
});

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

      // Cells further from the top-left corner fade in later, which makes the wave.
      const diagonal = rowIndex + columnIndex;
      if (diagonal < WAVE_LENGTH) {
        cell.className = 'wave';
        cell.style.animationDelay = `${diagonal * 30}ms`;
      }

      tableRow.append(cell);
    });
  });
}

// Show a table straight away, using the values already in the form.
form.requestSubmit();
