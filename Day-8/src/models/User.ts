export abstract class User {
  constructor(
    public readonly userId: number,
    public name: string,
    public email: string
  ) {}

  abstract displayRole(): void;

  public login(): void {
    console.log(`${this.name} (${this.email}) logged in successfully.`);
  }

  public displayProfile(): void {
    console.log(`User ID: ${this.userId} | Name: ${this.name} | Email: ${this.email}`);
  }
}