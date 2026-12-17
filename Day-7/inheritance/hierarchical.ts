// Hierarchical Inheritance: Shape -> Circle, Rectangle, Triangle
class Shape {
  constructor(public name: string) {}
  display(): void {
    console.log(`Shape: ${this.name}`);
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }
  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super("Rectangle");
  }
  area(): number {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(public base: number, public height: number) {
    super("Triangle");
  }
  area(): number {
    return 0.5 * this.base * this.height;
  }
}

const shapes = [new Circle(5), new Rectangle(4, 6), new Triangle(3, 8)];
for (const s of shapes) {
  s.display();
  console.log(`Area: ${s.area().toFixed(2)}`);
}

export {}; // makes this file a module (avoids global name clashes)
