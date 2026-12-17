// Multiple Inheritance using interfaces (TypeScript classes cannot extend multiple classes)
interface Father {
  fatherName: string;
  showFatherTraits(): void;
}

interface Mother {
  motherName: string;
  showMotherTraits(): void;
}

class Child implements Father, Mother {
  constructor(
    public fatherName: string,
    public motherName: string,
    public childName: string
  ) {}

  showFatherTraits(): void {
    console.log(`${this.childName} inherits height from father ${this.fatherName}.`);
  }
  showMotherTraits(): void {
    console.log(`${this.childName} inherits eye colour from mother ${this.motherName}.`);
  }
}

const child = new Child("Ravi", "Sita", "Kiran");
child.showFatherTraits();
child.showMotherTraits();

export {}; // makes this file a module (avoids global name clashes)
