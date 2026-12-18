import basket from "./products.mjs";
import { calculateTotal, getProduct, getProductNames } from "./basketUtils.mjs";

console.log(calculateTotal(basket));

console.log(getProduct(basket, 2));

console.log(getProductNames(basket));
