const Car = require('./modules/car');

function greetUser(username: string, age: number): string {
  return `Hello, ${username}! You are ${age} years old.`;
}

let myName: string = "Marcus";
let myAge: number = 37;

console.log(greetUser(myName, myAge));

const myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar.getCarInfo());

myCar.startEngine();
myCar.accelerate(60);

myCar.break();
myCar.stopEngine();
console.log(`Is the engine running? ${myCar.isEngineRunning()}`);