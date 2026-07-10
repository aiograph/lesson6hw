//lesson6hw
import { sum } from './math';
const result = document.querySelector('#result');

const res = sum(4, 5);

result.textContent = res;

//lesson7hw
import { products } from "../data";
import productsTemplate from "./products.hbs";

const markup = productsTemplate(products);

document.body.innerHTML += markup;