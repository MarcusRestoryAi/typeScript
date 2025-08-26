class Car {
  make: string;
  model: string;
  year: number;
  engineStarted: boolean = false;

  constructor(make: string, model: string, year: number) {
      this.make = make;
      this.model = model;
      this.year = year;
  }

  getCarInfo(): string {
      return `${this.year} ${this.make} ${this.model}`;
  }

  startEngine(): void {
      this.engineStarted = true;
      console.log("Vroom! The engine has started.");
  }

  stopEngine(): void {
      this.engineStarted = false;
      console.log("The engine has stopped."); 
  }

  isEngineRunning(): boolean {
      return this.engineStarted;
  }

  accelerate(speed: number): void {
      if (this.engineStarted) {
          console.log(`The car is accelerating to ${speed} km/h.`);
      } else {
          console.log("You need to start the engine first!");
      }
  }

  break(): void {
      if (this.engineStarted) {
          console.log("The car is slowing down.");
      } else {
          console.log("The car is already stopped.");
      }
  }
}

module.exports = Car