console.time()
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}
const arr1 = [3, 5, 7, 9];
console.log(linearSearch(arr1, 3)); 
console.log(linearSearch(arr1, 4)); 
console.timeEnd()




console.time()
const str = "Hello, world!";
const substr = "world";
const mubstr = "Hello"
const index = str.indexOf(substr);
console.log(index);
const mindex = str.indexOf(mubstr);
console.log(mindex);
console.log(str.indexOf("abc")); 
console.timeEnd()