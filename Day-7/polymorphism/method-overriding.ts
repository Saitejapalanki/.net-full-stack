// Runtime Polymorphism via Method Overriding
class Animal {
  constructor(public name: string) {}
  makeSound(): void {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log(`${this.name} says: Meow!`);
  }
}

class Cow extends Animal {
  makeSound(): void {
    console.log(`${this.name} says: Moo!`);
  }
}

// Parent-type references, child objects: method chosen at runtime
const animals: Animal[] = [new Animal("Generic"), new Dog("Buddy"), new Cat("Kitty"), new Cow("Daisy")];
animals.forEach((a) => a.makeSound());

export {}; // makes this file a module (avoids global name clashes)
