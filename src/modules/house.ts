class House {
  address: string;
  numRooms: number;
  hasGarage: boolean;

  constructor(address: string, numRooms: number, hasGarage: boolean) {
    this.address = address;
    this.numRooms = numRooms;
    this.hasGarage = hasGarage;
  }

  getSummary(): string {
    return `House at ${this.address} with ${this.numRooms} rooms` + (this.hasGarage ? ' and a garage.' : '.');
  }
}

module.exports = House