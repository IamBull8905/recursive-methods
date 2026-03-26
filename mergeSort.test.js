import mergeSort from "./mergeSort.js";

test("Works with empty arrays", () => {
  expect(mergeSort([])).toEqual([]);
});

test("Works with single element", () => {
  expect(mergeSort([73])).toEqual([73]);
});

test("Doesn't modify sorted arrays", () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});

test("Sorts single digit numbers", () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual(
    [0, 1, 1, 2, 3, 5, 8, 13]);
});

test("Sorts with multi digit numbers", () => {
  expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
});