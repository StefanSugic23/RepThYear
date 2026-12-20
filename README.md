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

### Test Data

To test the application's functionality, copy and paste the following 365 comma-separated daily sales values into the sales input field. This dataset can be used to verify input validation, monthly sales calculations, yearly statistics, and PDF report generation.

**Test data (365 days):**
 30000, 30247, 30495, 30742, 30989, 31236, 31484, 31731, 31978, 32225, 32473, 32720, 32967, 33214, 33462, 33709, 33956, 34203, 34451, 34698, 34945, 35192, 35440, 35687, 35934, 36181, 36429, 36676, 36923, 37170, 37418, 37665, 37912, 38159, 38407, 38654, 38901, 39148, 39396, 39643, 39890, 40137, 40385, 40632, 40879, 41126, 41374, 41621, 41868, 42115, 42363, 42610, 42857, 43104, 43352, 43599, 43846, 44093, 44341, 44588, 44835, 45082, 45330, 45577, 45824, 46071, 46319, 46566, 46813, 47060, 47308, 47555, 47802, 48049, 48297, 48544, 48791, 49038, 49286, 49533, 49780, 50027, 50275, 50522, 50769, 51016, 51264, 51511, 51758, 52005, 52253, 52500, 52747, 52994, 53242, 53489, 53736, 53983, 54231, 54478, 54725, 54972, 55220, 55467, 55714, 55961, 56209, 56456, 56703, 56950, 57198, 57445, 57692, 57939, 58187, 58434, 58681, 58928, 59176, 59423, 59670, 59917, 60165, 60412, 60659, 60906, 61154, 61401, 61648, 61895, 62143, 62390, 62637, 62884, 63132, 63379, 63626, 63873, 64121, 64368, 64615, 64862, 65110, 65357, 65604, 65851, 66099, 66346, 66593, 66840, 67088, 67335, 67582, 67829, 68077, 68324, 68571, 68818, 69066, 69313, 69560, 69807, 70055, 70302, 70549, 70796, 71044, 71291, 71538, 71785, 72033, 72280, 72527, 72774, 73022, 73269, 73516, 73763, 74011, 74258, 74505, 74752, 75000, 75247, 75495, 75742, 75989, 76236, 76484, 76731, 76978, 77225, 77473, 77720, 77967, 78214, 78462, 78709, 78956, 79203, 79451, 79698, 79945, 80192, 80440, 80687, 80934, 81181, 81429, 81676, 81923, 82170, 82418, 82665, 82912, 83159, 83407, 83654, 83901, 84148, 84396, 84643, 84890, 85137, 85385, 85632, 85879, 86126, 86374, 86621, 86868, 87115, 87363, 87610, 87857, 88104, 88352, 88599, 88846, 89093, 89341, 89588, 89835, 90082, 90330, 90577, 90824, 91071, 91319, 91566, 91813, 92060, 92308, 92555, 92802, 93049, 93297, 93544, 93791, 94038, 94286, 94533, 94780, 95027, 95275, 95522, 95769, 96016, 96264, 96511, 96758, 97005, 97253, 97500, 97747, 97994, 98242, 98489, 98736, 98983, 99231, 99478, 99725, 99972, 100220, 100467, 100714, 100961, 101209, 101456, 101703, 101950, 102198, 102445, 102692, 102939, 103187, 103434, 103681, 103928, 104176, 104423, 104670, 104917, 105165, 105412, 105659, 105906, 106154, 106401, 106648, 106895, 107143, 107390, 107637, 107884, 108132, 108379, 108626, 108873, 109121, 109368, 109615, 109862, 110110, 110357, 110604, 110851, 111099, 111346, 111593, 111840, 112088, 112335, 112582, 112829, 113077, 113324, 113571, 113818, 114066, 114313, 114560, 114807, 115055, 115302, 115549, 115796, 116044, 116291, 116538, 116785, 117033, 117280, 117527, 117774, 118022, 118269, 118516, 118763, 119011, 119258, 119505, 119753, 120000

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