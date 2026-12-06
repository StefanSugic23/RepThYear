const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const object = {
    firstThree: numbers.slice(0, 3),
    secondThree: numbers.slice(3, 6),
    thirdThree: numbers.slice(6, 9),
    lastOne: numbers.slice(9, 10)
}

console.log(object[0])
console.log(object.firstThree)

let arr = object.firstThree
console.log(arr)

let arrOfArrrays = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]]


console.log(arrOfArrrays[0])    
arrOfArrrays[0].push(11)
console.log(arrOfArrrays[0])
arrOfArrrays[0].pop()
console.log(arrOfArrrays[0])
arrOfArrrays.push([12, 13, 14])
console.log(arrOfArrrays)


let numbers2 = [];  

let innerArray = [];
for (let i = 1; i <= 3; i++) {
    
    innerArray.push(i);
    
}
    numbers2.push(innerArray);

console.log(numbers2)

let innerArray2 = [];
for (let i = 4; i <= 6; i++) {
    innerArray2.push(i)

}

// array of 365 numbers and each number represents the sales for that day



const sales = [
    1250, 1470, 1690, 1910, 2130, 2350, 2570, 2209, 2429, 2649,
    1269, 1489, 1709, 1929, 1568, 1788, 2008, 2228, 2448, 2668,
    1288, 2527, 2747, 1367, 1587, 1807, 2027, 2247, 1886, 2106,
    2326, 2546, 2766, 1386, 1606, 2845, 1465, 1685, 1905, 2125,
    2345, 2565, 2204, 2424, 2644, 1264, 1484, 1704, 1924, 1563,
    1783, 2003, 2223, 2443, 2663, 1283, 2522, 2742, 1362, 1582,
    1802, 2022, 2242, 1881, 2101, 2321, 2541, 2761, 1381, 1601,
    2840, 1460, 1680, 1900, 2120, 2340, 2560, 2199, 2419, 2639,
    1259, 1479, 1699, 1919, 1558, 1778, 1998, 2218, 2438, 2658,
    1278, 2517, 2737, 1357, 1577, 1797, 2017, 2237, 1876, 2096,
    2316, 2536, 2756, 1376, 1596, 2835, 1455, 1675, 1895, 2115,
    2335, 2555, 2194, 2414, 2634, 1254, 1474, 1694, 1914, 1553,
    1773, 1993, 2213, 2433, 2653, 1273, 2512, 2732, 1352, 1572,
    1792, 2012, 2232, 1871, 2091, 2311, 2531, 2751, 1371, 1591,
    2830, 1450, 1670, 1890, 2110, 2330, 2550, 2189, 2409, 2629,
    2849, 1469, 1689, 1909, 1548, 1768, 1988, 2208, 2428, 2648,
    1268, 2507, 2727, 1347, 1567, 1787, 2007, 2227, 1866, 2086,
    2306, 2526, 2746, 1366, 1586, 2825, 1445, 1665, 1885, 2105,
    2325, 2545, 2184, 2404, 2624, 2844, 1464, 1684, 1904, 1543,
    1763, 1983, 2203, 2423, 2643, 1263, 2502, 2722, 1342, 1562,
    1782, 2002, 2222, 1861, 2081, 2301, 2521, 2741, 1361, 1581,
    2820, 1440, 1660, 1880, 2100, 2320, 2540, 2179, 2399, 2619,
    2839, 1459, 1679, 1899, 1538, 1758, 1978, 2198, 2418, 2638,
    1258, 2497, 2717, 1337, 1557, 1777, 1997, 2217, 1856, 2076,
    2296, 2516, 2736, 1356, 1576, 2815, 1435, 1655, 1875, 2095,
    2315, 2535, 2174, 2394, 2614, 2834, 1454, 1674, 1894, 1533,
    1753, 1973, 2193, 2413, 2633, 1253, 2492, 2712, 1332, 1552,
    1772, 1992, 2212, 1851, 2071, 2291, 2511, 2731, 1351, 1571,
    2810, 1430, 1650, 1870, 2090, 2310, 2530, 2169, 2389, 2609,
    2829, 1449, 1669, 1889, 1528, 1748, 1968, 2188, 2408, 2628,
    2848, 2487, 2707, 1327, 1547, 1767, 1987, 2207, 1846, 2066,
    2286, 2506, 2726, 1346, 1566, 2805, 1425, 1645, 1865, 2085,
    2305, 2525, 2164, 2384, 2604, 2824, 1444, 1664, 1884, 1523,
    1743, 1963, 2183, 2403, 2623, 2843, 2482, 2702, 1322, 1542,
    1762, 1982, 2202, 1841, 2061, 2281, 2501, 2721, 1341, 1561,
    2800, 1420, 1640, 1860, 2080, 2300, 2520, 2159, 2379, 2599,
    2819, 1439, 1659, 1879, 1518
]

console.log(sales.length) // 365

 const daysPerMonth = [
        31,
         28,
        31, 30, 31, 30,
        31, 31, 30, 31, 30, 31
    ]

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]

    const salesPerMonth = {}

    let startIndex = 0
    for (let i = 0; i < daysPerMonth.length; i++) {
     const days = daysPerMonth[i]
      const monthSales = sales.slice(startIndex, startIndex + days)
      salesPerMonth[months[i]] = monthSales
        startIndex += days
    }

      const statistics = {}

    for (const month in salesPerMonth) {

        const numbers = salesPerMonth[month]

        const sum = numbers.reduce((total, number) => total + number, 0)
       // reduce is a method that takes a callback function and an initial value as arguments.
       //  It iterates through each element in the array and applies 
       // the callback function to accumulate a single value. 
       // In this case, it calculates the sum of all numbers in the array.
        // total is the accumulator that keeps track of the sum of the numbers in the array.
        // number is the current number being processed in the array.
        //0 is the initial value of the accumulator,
        //  which is used as the starting point for the sum calculation.
        const biggest = Math.max(...numbers)

        const smallest = Math.min(...numbers)

        const average = Math.round(sum / numbers.length)

        statistics[month] = {
            sum: sum,
            biggest: biggest,
            smallest: smallest,
            average: average
        }
    }

    console.log(statistics)
    console.log(salesPerMonth['January'])

    console.log(object.firstThree)

    console.log((statistics['January'].sum) > (statistics['February'].sum))


    console.log(Math.max(...sales))
    console.log(Math.min(...sales))

    const totalsum = sales.reduce((total, number) => total + number, 0)
    console.log(totalsum)

    console.log(Math.round(totalsum / sales.length))
    let biggestMonth = statistics[months[0]].sum
    for (let i=1; i<months.length; i++) {
        
        if (statistics[months[i]].sum > biggestMonth) {
            biggestMonth = statistics[months[i]].sum
        }

            
    }
    console.log(biggestMonth)


   