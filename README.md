# Yearly Statistics Sales Report

A browser-based application built with **HTML, CSS and JavaScript** that turns daily sales figures into a yearly sales overview.

Enter a company name, a year and the daily sales values for that year. The application organises the daily values into months, calculates monthly and yearly statistics, and lets you download the report as a PDF.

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

## How to run the project

This is a front-end project. You do not need to install Node.js or run a backend server.

### Option 1: Download the project

1. Open the [GitHub repository](https://github.com/StefanSugic23/RepThYear).
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the ZIP file to a folder on your computer.
5. Open the extracted project folder in Visual Studio Code.
6. If you do not already have it, install the **Live Server** extension.
7. In VS Code, right-click `index.html` and select **Open with Live Server**.

### Option 2: Clone the repository with Git

If Git is installed, open a terminal and run:

```bash
git clone https://github.com/StefanSugic23/RepThYear.git
cd RepThYear
```

Then open the folder in Visual Studio Code and launch `index.html` with Live Server.

## How to use the application

1. Enter the company name.
2. Enter the year you want to analyse.
3. Enter the daily sales values in the **Sales** field, separated by commas.
4. Make sure you provide exactly **365 values** for a regular year or **366 values** for a leap year.
5. Click **Calculate** to display the monthly and yearly statistics.
6. Click **Download PDF Report** to export the report.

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

- An internet connection is required to load the jsPDF library from the jsDelivr CDN when downloading the PDF report.
- The application runs in the browser and does not use a database or backend.
