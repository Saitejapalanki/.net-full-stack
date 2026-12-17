// Multilevel Inheritance: Grandfather -> Father -> Son
class Grandfather {
  constructor(public name: string) {}
  showProperty(): void {
    console.log(`${this.name} (Grandfather) owns the ancestral house.`);
  }
}

class Father extends Grandfather {
  constructor(name: string, public business: string) {
    super(name);
  }
  showBusiness(): void {
    console.log(`${this.name} (Father) runs a ${this.business} business.`);
  }
}

class Son extends Father {
  constructor(name: string, business: string, public study: string) {
    super(name, business);
  }
  showStudy(): void {
    console.log(`${this.name} (Son) is studying ${this.study}.`);
  }
}

const son = new Son("Arjun", "textile", "Computer Science");
son.showProperty(); // from Grandfather
son.showBusiness(); // from Father
son.showStudy();    // own

export {}; // makes this file a module (avoids global name clashes)
