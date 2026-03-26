import { generateFibonacci, fibsRec } from "./fibonacci.js";

test("Iterative solution generates the fibonacci sequence correctly", () => {
  expect(generateFibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test("Recursive solution generates the fibonacci sequence correctly", () => {
  expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});