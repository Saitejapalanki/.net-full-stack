// Single Inheritance: Animal -> Dog
class Animal {
  constructor(public name: string) {}
  eat(): void {
    console.log(`${this.name} is eating.`);
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name); // call parent constructor
  }
  bark(): void {
    console.log(`${this.name} (${this.breed}) is barking.`);
  }
}

const dog = new Dog("Buddy", "Labrador");
dog.eat();  // inherited
dog.bark(); // own method

export {}; // makes this file a module (avoids global name clashes)
