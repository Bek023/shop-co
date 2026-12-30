import { getPageItems } from './pagination';

test.each([
  [1, 3, [1, 2, 3]],
  [4, 7, [1, 2, 3, 4, 5, 6, 7]],
  [1, 10, [1, 2, 3, 'ellipsis', 8, 9, 10]],
  [3, 10, [1, 2, 3, 'ellipsis', 8, 9, 10]],
  [4, 10, [1, 'ellipsis', 3, 4, 5, 'ellipsis', 10]],
  [7, 10, [1, 'ellipsis', 6, 7, 8, 'ellipsis', 10]],
  [8, 10, [1, 2, 3, 'ellipsis', 8, 9, 10]],
])('page %s of %s', (page, total, items) => {
  expect(getPageItems(page, total)).toEqual(items);
});
