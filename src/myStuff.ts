import { MyCollections } from './modules/collection';

const colors = new MyCollections<string>();
colors.addItem("red");
colors.addItem("green");

console.log(colors.getItems());
console.log(`Number of colors: ${colors.count}`);

const numbers = new MyCollections<number>();
numbers.addItem(1);
numbers.addItem(2);

//Try to cause an error
//numbers.addItem("three"); // This will cause a type error if uncommented

console.log(numbers.getItems());
console.log(`Number of numbers: ${numbers.count}`);