const form = document.querySelector('#calculate');
const result = document.querySelector('#result');

const companyNameInput = document.querySelector('#companyName');
const yearInput = document.querySelector('#year');
const salesInput = document.querySelector('#sales');

let currentReport = null;

const downloadPdfBtn = document.querySelector('#downloadPdf');


const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}


form.addEventListener('submit', (event) => {
    event.preventDefault();

    

    const year = Number(yearInput.value);
    const sales = salesInput.value.split(',').map(value => Number(value.trim()));
    
    const daysInYear = isLeapYear(year) ? 366 : 365;

    const daysPerMonth = [
    31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30,
    31, 31, 30, 31, 30, 31
];


    if (
        !Number.isInteger(year) ||
        year < 1 ||
        sales.length !== daysInYear
    ) {
        result.textContent = `Please enter a valid year and ${daysInYear} sales values.`;
        return;
    }
    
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
        statistics[month] = {
            sum: numbers.reduce((a, b) => a + b, 0),
            average: numbers.reduce((a, b) => a + b, 0) / numbers.length,
            max: Math.max(...numbers),
            min: Math.min(...numbers)

        };
    }


    const yearlyTotal = sales.reduce((a, b) => a + b, 0);
    const yearlyAverage = yearlyTotal / sales.length;

    const yearlyMax = Math.max(...sales);
    const yearlyMin = Math.min(...sales);

    const yearlyMonthlyAverage = yearlyTotal / 12;

    const object = {
        companyName: companyNameInput.value,
        year: year,
        yearlyTotal: yearlyTotal,
        yearlyAverage: yearlyAverage,
        yearlyMax: yearlyMax,
        yearlyMin: yearlyMin,
        yearlyMonthlyAverage: yearlyMonthlyAverage,
        statistics: statistics
    }; 
    
    currentReport = object;
downloadPdfBtn.disabled = false;

    const monthDiv = document.createElement('div');
    for (const month in statistics) {
        const monthStats = statistics[month];
        const monthInfo = document.createElement('p');
        monthInfo.textContent = `${month}: Sum: ${monthStats.sum}, Average: ${monthStats.average.toFixed(2)}, Max: ${monthStats.max}, Min: ${monthStats.min}`;
        monthDiv.appendChild(monthInfo);
    }

    const companyInfo = document.createElement('p');
    companyInfo.textContent = `Company: ${object.companyName}, Year: ${object.year}`;

    const yearlyInfo = document.createElement('p');
    yearlyInfo.textContent = `Yearly Total: ${yearlyTotal}, Yearly Average: ${yearlyAverage.toFixed(2)}, Yearly Max: ${yearlyMax}, Yearly Min: ${yearlyMin}, Yearly Monthly Average: ${yearlyMonthlyAverage.toFixed(2)}`;

    result.textContent="";
    result.appendChild(companyInfo);
    
    result.appendChild(monthDiv);
    result.appendChild(yearlyInfo);

    


});



downloadPdfBtn.addEventListener('click', () => {

    if (!currentReport) {
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(22);
    doc.setTextColor(45, 50, 85);
    doc.text('Yearly Sales Report', 20, 25);

    // Company information
    doc.setFontSize(12);
    doc.setTextColor(80, 80, 80);

    doc.text(`Company: ${currentReport.companyName}`, 20, 40);
    doc.text(`Year: ${currentReport.year}`, 20, 48);

    // Yearly statistics
    doc.setFontSize(15);
    doc.setTextColor(45, 50, 85);
    doc.text('Yearly Statistics', 20, 65);

    doc.setFontSize(11);
    doc.setTextColor(60, 60, 60);

    doc.text(`Total sales: ${currentReport.yearlyTotal.toFixed(2)}`, 20, 77);
    doc.text(`Average daily sales: ${currentReport.yearlyAverage.toFixed(2)}`, 20, 85);
    doc.text(`Highest daily sale: ${currentReport.yearlyMax.toFixed(2)}`, 20, 93);
    doc.text(`Lowest daily sale: ${currentReport.yearlyMin.toFixed(2)}`, 20, 101);
    doc.text(`Average monthly sales: ${currentReport.yearlyMonthlyAverage.toFixed(2)}`, 20, 109);

    // Monthly statistics
    doc.setFontSize(15);
    doc.setTextColor(45, 50, 85);
    doc.text('Monthly Statistics', 20, 130);

    // Table headings
    let y = 142;

    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');

    doc.text('Month', 20, y);
    doc.text('Total', 65, y);
    doc.text('Average', 105, y);
    doc.text('Maximum', 145, y);
    doc.text('Minimum', 180, y);

    // Horizontal line
    doc.line(20, y + 3, 190, y + 3);

    // Monthly data
    doc.setFont(undefined, 'normal');

    y += 12;

    for (const month in currentReport.statistics) {

        const stats = currentReport.statistics[month];

        doc.text(month, 20, y);
        doc.text(stats.sum.toFixed(2), 65, y);
        doc.text(stats.average.toFixed(2), 105, y);
        doc.text(stats.max.toFixed(2), 145, y);
        doc.text(stats.min.toFixed(2), 180, y);

        y += 10;
    }

    // Download PDF
    const fileName = `Sales_Report_for_${currentReport.companyName}_${currentReport.year}.pdf`;

    doc.save(fileName);

});

