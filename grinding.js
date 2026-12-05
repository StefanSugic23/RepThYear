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
    innerArray2.push(i);
}


