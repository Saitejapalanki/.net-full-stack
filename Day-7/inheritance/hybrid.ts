// Hybrid Inheritance = Hierarchical + Multiple (via interfaces)
//        Person
//        /    \
//   Student  Employee
//        \    /
//     WorkingStudent (implements Sports, Music too)
interface Sports {
  playSport(): void;
}

class Person {
  constructor(public name: string) {}
  introduce(): void {
    console.log(`Hi, I am ${this.name}.`);
  }
}

class Student extends Person {
  constructor(name: string, public course: string) {
    super(name);
  }
  study(): void {
    console.log(`${this.name} is studying ${this.course}.`);
  }
}

class Employee extends Person {
  constructor(name: string, public company: string) {
    super(name);
  }
  work(): void {
    console.log(`${this.name} works at ${this.company}.`);
  }
}

// TypeScript can't extend two classes, so Employee behaviour is
// reused through an interface, and Student is the base class.
interface Workable {
  company: string;
  work(): void;
}

class WorkingStudent extends Student implements Workable, Sports {
  constructor(name: string, course: string, public company: string) {
    super(name, course);
  }
  work(): void {
    console.log(`${this.name} works part-time at ${this.company}.`);
  }
  playSport(): void {
    console.log(`${this.name} plays cricket on weekends.`);
  }
}

const emp = new Employee("Meena", "TCS");
emp.introduce();
emp.work();

const ws = new WorkingStudent("Rahul", "B.Tech CSE", "Infosys");
ws.introduce(); // Person
ws.study();     // Student
ws.work();      // Workable interface
ws.playSport(); // Sports interface

export {}; // makes this file a module (avoids global name clashes)
