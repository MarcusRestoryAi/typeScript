class MyCollections<T> {
  private data: T[] = [];

  //constructor() {}

  addItem(item: T) {
    this.data.push(item);
  }

  getItems(): T[] {
    return [...this.data];
  }

  getItem(item: T): T | undefined {
    return this.data.find((i) => i === item);
  }

  removeItem(item: T) {
    const index = this.data.findIndex((i) => i === item);
    if (index !== -1) {
      this.data.splice(index, 1);
    }
  }

  clear() {
    this.data = [];
  }

  get count(): number {
    return this.data.length;
  }
}

//Export Collections class as named export
export { MyCollections };