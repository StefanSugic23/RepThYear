const form = document.querySelector('#calculate');
const result = document.querySelector('#result');
const companyNameInput = document.querySelector('#companyName');
const yearInput = document.querySelector('#year');
const salesInput = document.querySelector('#sales');
const entryCount = document.querySelector('#entry-count');
const formMessage = document.querySelector('#form-message');

let currentReport = null;
let monthlyChart = null;

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function formatNumber(value) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function updateExpectedEntries() {
  const year = Number(yearInput.value);

  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    entryCount.textContent = 'Choose a year to see how many values are required.';
    return;
  }

  const count = isLeapYear(year) ? 366 : 365;
  entryCount.textContent = `${count} daily values required for ${year}.`;
}

yearInput.addEventListener('input', updateExpectedEntries);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = '';

  const companyName = companyNameInput.value.trim();
  const year = Number(yearInput.value);
  const rawSales = salesInput.value.trim();

  if (!companyName) {
    showError('Please enter a company name.');
    companyNameInput.focus();
    return;
  }

  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    showError('Please enter a valid year between 1 and 9999.');
    yearInput.focus();
    return;
  }

  if (!rawSales) {
    showError('Please enter the daily sales values.');
    salesInput.focus();
    return;
  }

  const salesValues = rawSales.split(',').map(value => value.trim());

  if (salesValues.some(value => value === '')) {
    showError('There is an empty value in your sales list. Check the commas and try again.');
    salesInput.focus();
    return;
  }

  const sales = salesValues.map(Number);
  const daysInYear = isLeapYear(year) ? 366 : 365;

  if (sales.length !== daysInYear) {
    showError(`The year ${year} requires exactly ${daysInYear} sales values. You entered ${sales.length}.`);
    salesInput.focus();
    return;
  }

  if (sales.some(value => !Number.isFinite(value))) {
    showError('Every sales entry must be a valid number. Please check your input.');
    salesInput.focus();
    return;
  }

  const daysPerMonth = [
    31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30,
    31, 31, 30, 31, 30, 31
  ];

  const salesPerMonth = {};
  let startIndex = 0;

  for (let i = 0; i < daysPerMonth.length; i++) {
    const days = daysPerMonth[i];
    const monthSales = sales.slice(startIndex, startIndex + days);
    salesPerMonth[monthNames[i]] = monthSales;
    startIndex += days;
  }

  const statistics = {};

  for (const month in salesPerMonth) {
    const numbers = salesPerMonth[month];
    const sum = numbers.reduce((total, value) => total + value, 0);

    statistics[month] = {
      sum,
      average: sum / numbers.length,
      max: Math.max(...numbers),
      min: Math.min(...numbers)
    };
  }

  const yearlyTotal = sales.reduce((total, value) => total + value, 0);
  const yearlyAverage = yearlyTotal / sales.length;
  const yearlyMax = Math.max(...sales);
  const yearlyMin = Math.min(...sales);
  const yearlyMonthlyAverage = yearlyTotal / 12;

  const report = {
    companyName,
    year,
    yearlyTotal,
    yearlyAverage,
    yearlyMax,
    yearlyMin,
    yearlyMonthlyAverage,
    statistics
  };

  currentReport = report;
  renderReport(report);
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function showError(message) {
  formMessage.textContent = message;
}

function renderReport(report) {
  const monthlyRows = monthNames.map(month => {
    const stats = report.statistics[month];
    return `
      <tr>
        <td>${month}</td>
        <td>${formatNumber(stats.sum)}</td>
        <td>${formatNumber(stats.average)}</td>
        <td>${formatNumber(stats.max)}</td>
        <td>${formatNumber(stats.min)}</td>
      </tr>
    `;
  }).join('');

  const monthEntries = Object.entries(report.statistics);
  const bestMonth = monthEntries.reduce((best, current) =>
    current[1].sum > best[1].sum ? current : best
  );
  const lowestMonth = monthEntries.reduce((lowest, current) =>
    current[1].sum < lowest[1].sum ? current : lowest
  );

  result.innerHTML = `
    <div class="report-header">
      <div class="report-heading">
        <div class="section-kicker">REPORT GENERATED</div>
        <h2>${escapeHTML(report.companyName)}</h2>
        <p>Yearly performance overview · ${report.year} · ${isLeapYear(report.year) ? 'Leap year · 366 days' : '365 days'}</p>
      </div>
      <button type="button" class="download-button" id="downloadPdf"><span>↓</span> Download PDF</button>
    </div>

    <div class="kpi-grid">
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Total yearly sales</span><span class="kpi-icon">↗</span></div>
        <div class="kpi-value">${formatNumber(report.yearlyTotal)}</div>
        <div class="kpi-foot">Combined sales across the year</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Daily average</span><span class="kpi-icon">⌁</span></div>
        <div class="kpi-value">${formatNumber(report.yearlyAverage)}</div>
        <div class="kpi-foot">Average sales per day</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Highest daily sale</span><span class="kpi-icon">↑</span></div>
        <div class="kpi-value">${formatNumber(report.yearlyMax)}</div>
        <div class="kpi-foot">Best individual sales day</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Lowest daily sale</span><span class="kpi-icon">↓</span></div>
        <div class="kpi-value">${formatNumber(report.yearlyMin)}</div>
        <div class="kpi-foot">Lowest individual sales day</div>
      </article>
    </div>

    <div class="analytics-grid">
      <section class="panel chart-panel">
        <div class="card-heading">
          <div><h3>Monthly sales performance</h3><p>How your sales are distributed throughout the year</p></div>
          <span class="chart-tag">${report.year}</span>
        </div>
        <div class="chart-wrap"><canvas id="monthlyChart" role="img" aria-label="Bar chart showing monthly sales totals"></canvas></div>
      </section>

      <section class="panel insight-panel">
        <div class="card-heading">
          <div><h3>Yearly insights</h3><p>A quick look at your performance</p></div>
        </div>
        <div class="insight-list">
          <div class="insight-row"><span class="insight-label"><i class="insight-dot"></i> Best performing month</span><span class="insight-value">${bestMonth[0]}</span></div>
          <div class="insight-row"><span class="insight-label"><i class="insight-dot" style="background:#38bdf8"></i> Best month total</span><span class="insight-value">${formatNumber(bestMonth[1].sum)}</span></div>
          <div class="insight-row"><span class="insight-label"><i class="insight-dot" style="background:#fbbf24"></i> Lowest month</span><span class="insight-value">${lowestMonth[0]}</span></div>
          <div class="insight-row"><span class="insight-label"><i class="insight-dot" style="background:#34d399"></i> Monthly average</span><span class="insight-value">${formatNumber(report.yearlyMonthlyAverage)}</span></div>
          <div class="insight-row"><span class="insight-label"><i class="insight-dot" style="background:#a78bfa"></i> Days analysed</span><span class="insight-value">${isLeapYear(report.year) ? '366' : '365'} days</span></div>
        </div>
      </section>
    </div>

    <section class="panel table-panel">
      <div class="table-heading">
        <div><h3>Monthly breakdown</h3><p>Detailed statistics for every month</p></div>
        <span class="chart-tag">12 MONTHS</span>
      </div>
      <div class="table-scroll">
        <table class="month-table">
          <thead><tr><th>Month</th><th>Total sales</th><th>Daily average</th><th>Highest day</th><th>Lowest day</th></tr></thead>
          <tbody>${monthlyRows}</tbody>
        </table>
      </div>
    </section>
  `;

  document.querySelector('#downloadPdf').addEventListener('click', downloadPdf);
  renderChart(report);
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderChart(report) {
  const canvas = document.querySelector('#monthlyChart');
  if (!canvas || typeof Chart === 'undefined') return;

  if (monthlyChart) monthlyChart.destroy();

  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 0, 240);
  gradient.addColorStop(0, 'rgba(129, 140, 248, 0.95)');
  gradient.addColorStop(1, 'rgba(99, 102, 241, 0.22)');

  monthlyChart = new Chart(context, {
    type: 'bar',
    data: {
      labels: monthNames.map(month => month.slice(0, 3)),
      datasets: [{
        label: 'Total sales',
        data: monthNames.map(month => report.statistics[month].sum),
        backgroundColor: gradient,
        borderColor: '#818cf8',
        borderWidth: 1,
        borderRadius: 5,
        borderSkipped: false,
        maxBarThickness: 30
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0b1020',
          titleColor: '#e2e8f0',
          bodyColor: '#c7d2fe',
          borderColor: 'rgba(148,163,184,.2)',
          borderWidth: 1,
          padding: 11,
          callbacks: { label: context => ` ${formatNumber(context.parsed.y)}` }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#8290ad', font: { family: 'DM Sans', size: 10 } },
          border: { display: false }
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(148,163,184,.09)' },
          ticks: {
            color: '#8290ad',
            font: { family: 'DM Sans', size: 9 },
            callback: value => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)
          },
          border: { display: false }
        }
      }
    }
  });
}

function downloadPdf() {
  if (!currentReport) return;

  if (!window.jspdf || !window.jspdf.jsPDF) {
    showError('The PDF library could not be loaded. Please check your internet connection and try again.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const report = currentReport;

  doc.setFillColor(15, 23, 41);
  doc.rect(0, 0, 210, 42, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(255, 255, 255);
  doc.text('Yearly Sales Report', 18, 22);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(190, 200, 220);
  doc.text(`${report.companyName}  |  ${report.year}`, 18, 32);

  doc.setTextColor(45, 55, 80);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Yearly performance', 18, 57);

  const summary = [
    ['Total yearly sales', formatNumber(report.yearlyTotal)],
    ['Average daily sales', formatNumber(report.yearlyAverage)],
    ['Highest daily sale', formatNumber(report.yearlyMax)],
    ['Lowest daily sale', formatNumber(report.yearlyMin)],
    ['Average monthly sales', formatNumber(report.yearlyMonthlyAverage)]
  ];

  let y = 68;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  summary.forEach(([label, value]) => {
    doc.setTextColor(105, 115, 135);
    doc.text(label, 18, y);
    doc.setTextColor(40, 50, 75);
    doc.text(value, 192, y, { align: 'right' });
    y += 9;
  });

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(45, 55, 80);
  doc.text('Monthly statistics', 18, y);
  y += 11;

  doc.setFillColor(239, 242, 250);
  doc.rect(15, y - 6, 180, 9, 'F');
  doc.setFontSize(8);
  doc.setTextColor(70, 80, 105);
  doc.text('MONTH', 18, y);
  doc.text('TOTAL', 66, y);
  doc.text('AVERAGE', 103, y);
  doc.text('MAXIMUM', 143, y);
  doc.text('MINIMUM', 178, y);

  y += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);

  for (const month of monthNames) {
    const stats = report.statistics[month];
    doc.setTextColor(55, 65, 85);
    doc.text(month, 18, y);
    doc.text(formatNumber(stats.sum), 66, y);
    doc.text(formatNumber(stats.average), 103, y);
    doc.text(formatNumber(stats.max), 143, y);
    doc.text(formatNumber(stats.min), 178, y);
    doc.setDrawColor(225, 230, 240);
    doc.line(18, y + 3, 192, y + 3);
    y += 9;
  }

  doc.setFontSize(8);
  doc.setTextColor(130, 140, 160);
  doc.text('Generated with RepThYear · Yearly Statistics Sales Report', 18, 285);

  const safeCompanyName = report.companyName.replace(/[^a-z0-9-_]+/gi, '_');
  doc.save(`Sales_Report_for_${safeCompanyName}_${report.year}.pdf`);
}
