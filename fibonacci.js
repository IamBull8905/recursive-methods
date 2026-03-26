function generateFibonacci(num) {
  const generatedFibonacci = [];
  for (let i = 0; i < num; i++) {
    if (i < 2) {
      generatedFibonacci.push(i);
    } else {
      let previousElement = generatedFibonacci[i - 1];
      let secondLastElement = generatedFibonacci[i - 2];
      generatedFibonacci.push(previousElement + secondLastElement);
    }
  }
  return generatedFibonacci;
}

function fibsRec(num) {
  console.log("This was printed recursively");
  if (num === 1) {
    return [0];
  } else if (num === 2) {
    return [0,1];
  }
  const fibs = fibsRec(num-1);
  const next = fibs[fibs.length - 1] + fibs[fibs.length - 2];
  fibs.push(next);
  return fibs;
};

console.log(fibsRec(8));

export { generateFibonacci, fibsRec };
