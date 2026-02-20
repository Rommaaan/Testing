console.time()
console.log(bubbleSort([85,79,24,70,100,37,77,89,83,16,5,26,23,25,29,55,97,21,87,40,80,30,45,34,64,75,33,65,4,17,28,62,1,78,41,59,57,93,36,42,61,50,11,7,27,19,84,14,31,3]));
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}
console.timeEnd()

console.time()
console.log(quickSort([48,3,69,49,12,1,91,33,37,0,26,68,80,85,75,61,43,55,35,39,34,11,78,90,82,86,50,4,42,66,60,24,76,21,100,16,5,96,10,67,28,99,98,8,32,73,52,27,15,22]));
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  let pivot = arr[0];               
  let left = [];                   
  let right = [];                   
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] <= pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
console.timeEnd()
