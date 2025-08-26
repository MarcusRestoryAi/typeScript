const House = require('./modules/house');

const myHouse = new House("123 Main St", 4, true);
console.log(myHouse.getSummary());