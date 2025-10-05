import Person from "./Person";

export default class Teacher extends Person {
  constructor(name, role) {
    super(name);
    this.role = role;
  }
  teach() {
    console.log(`${this.name} is teaching ${this.role}`);
  }
}
