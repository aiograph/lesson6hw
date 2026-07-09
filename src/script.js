import { sum } from './math';
const result = document.querySelector('#result');

const res = sum(4, 5);

result.textContent = res;