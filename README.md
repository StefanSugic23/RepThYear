# Yearly Statistics Sales Report

A browser-based application built with **HTML, CSS and JavaScript** that turns daily sales figures into a yearly sales overview.

Enter a company name, a year and the daily sales values for that year. The application organises the daily values into months, calculates monthly and yearly statistics, and lets you download the report as a PDF.

## Live Demo

**[Open Yearly Statistics Sales Report](https://stefansugic23.github.io/RepThYear/)**

You can use the application directly in your browser without downloading the project, installing additional software or using Visual Studio Code.

## Features

- Enter a company name and year.
- Process **365 daily sales values** in a regular year or **366 values** in a leap year.
- Automatically determine whether the selected year is a leap year.
- Split the daily sales values into monthly arrays stored in a JavaScript object.
- Calculate statistics for each month:
  - Total sales
  - Average daily sales
  - Highest daily sale
  - Lowest daily sale
- Calculate yearly statistics:
  - Total sales
  - Average daily sales
  - Highest daily sale
  - Lowest daily sale
  - Average monthly sales
- Display the results directly on the webpage.
- Generate and download a PDF sales report using jsPDF.

## Technologies

- HTML
- CSS
- JavaScript
- [jsPDF 2.5.2](https://github.com/parallax/jsPDF) (loaded from jsDelivr CDN)

## How to use the application

1. Open the [Live Demo](https://stefansugic23.github.io/RepThYear/).
2. Enter the company name.
3. Enter the year you want to analyse.
4. Enter the daily sales values in the **Sales** field, separated by commas.
5. Make sure you provide exactly **365 values** for a regular year or **366 values** for a leap year.
6. Click **Calculate** to display the monthly and yearly statistics.
7. Click **Download PDF Report** to export the report.

The sales values must be entered in chronological order, starting with January 1 and ending with the last day of the selected year.

### Example input format

```text
30000, 45000, 52000, 38000, 61000, ...
```

The example above only illustrates the comma-separated format. You must enter the complete set of daily values for the selected year.

## Project structure

```text
RepThYear/
├── index.html       # Application form and results area
├── style.css        # Page styling and responsive layout
├── script.js        # Year validation, data processing and PDF generation
└── grinding.js      # Separate JavaScript practice/experimentation file
```

The application itself is started from **index.html**. The `grinding.js` file is not included in the HTML page and is not required to run the application.

## Notes

- The application runs directly in the browser and does not require Node.js, a backend server or a database.
- An internet connection is required to load the jsPDF library from the jsDelivr CDN when downloading the PDF report.
- The project is hosted using **GitHub Pages**.

## Author

Stefan Sugic

[GitHub Repository](https://github.com/StefanSugic23/RepThYear)