// probleme1

function reverseString(st){
    let rs=""
    for(let i =st.length-1;i>=0;i-- ){
       rs=rs+st[i]
}
    return rs 
}
function reverseString2(st){
    return st.split('').reverse().join('')
}
console.log(reverseString('gmc'))
console.log(reverseString2('gmc'))


// probleme2
function counteCara(st){
    return st.length 

}
console.long(counteCara('gmc'))




// probleme3
function finMaxMin(arr){
  let min = arr[0]
  let max = arr[0] 
  
  for(let i=0;i<arr.length;i++){
    if(aar[i]>max)
        max=arr[i]
  }
  if(arr[i]<min){
    min=arr[i]
  }
return  [min,max]  
}
console.log(findMaxMin([5,6,4,3]))



// probleme4
function findMax(arr) {
    return Math.max(...arr);
}

console.log(findMax([3, 7, 2, 9, 5]));

// probleme5
function findMin(arr) {
    return Math.min(...arr);
}

console.log(findMin([3, 7, 2, 9, 5]));

//probleme6
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4, 5])); 

//probleme7
function filterArray(arr, condition) {
    return arr.filter(condition);
}

console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));


// probleme8
function factorial(n) {
    if (n < 0) return "Factorial is not defined for negative numbers";

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5)); 


// probleme9
function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
