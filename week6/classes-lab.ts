/* TASK 1 */
class Book {
    title: string;
    author: string;
    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    getInfo(): string {
        return `${this.title} by ${this.author}`;
    }
}

let book: Book = new Book('TypeScript Basics', 'Jamie Harris');
console.log(`1. ${book.getInfo()}`);

/* TASK 2 */
class LibraryMember {
    readonly memberId: string;
    private borrowedCount: number = 0;
    constructor(memberId: string) {
        this.memberId = memberId;
    }

    borrow() {
        if (this.borrowedCount < 3) this.borrowedCount += 1;
        else console.log('2. Limit reached: You can only borrow 3 books at a time.');
    }

    getBorrowedCount(): number {
        return this.borrowedCount;
    }
}

let libMem: LibraryMember = new LibraryMember('AS12XK');
libMem.borrow();
libMem.borrow();
libMem.borrow();
libMem.borrow();
console.log(`2. Books borrowed: ${libMem.getBorrowedCount()}`);

//libMem.memberId = '124';
//console.log(libMem.borrowedCount);

/* TASK 3 */
class Laptop {
    constructor(
        public brand: string,
        private price: number,
    ) {}

    priceAfterDiscount(percent: number): number {
        return this.price * (1 - percent / 100);
    }
}

let laptop: Laptop = new Laptop('Dell', 500);
console.log(`3. ${laptop.brand} after 10% discount: ${laptop.priceAfterDiscount(10)}`);

/* TASK 4 */
class Result {
    private _score = 0;
    set score(value: number) {
        if (value < 0 || value > 100) console.log(`4. Invalid score: ${value}`);
        else this._score = value;
    }

    get grade(): string {
        if (this._score >= 90) return 'A';
        else if (this._score >= 75) return 'B';
        else if (this._score >= 50) return 'C';
        else return 'F';
    }
}

let res: Result = new Result();
res.score = 120;
res.score = 82;
console.log(`4. Grade: ${res.grade}`);

/* Task 5 */
class IdGenerator {
    static nextId = 1;
    static generate(): string {
        return `EMP-${IdGenerator.nextId++}`;
    }
}

console.log(`5. ${IdGenerator.generate()}`);
console.log(`5. ${IdGenerator.generate()}`);
console.log(`5. ${IdGenerator.generate()}`);

/* Task 6 */
class Employee {
    name: string;
    salary: number;
    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    describe(): string {
        return `${this.name} earns \$${this.salary}`;
    }
}

class Manager extends Employee {
    teamSize: number;
    constructor(name: string, salary: number, teamSize: number) {
        super(name, salary);
        this.teamSize = teamSize;
    }

    describe(): string {
        return `${super.describe()} and manages ${this.teamSize} people`;
    }
}

let ravi: Employee = new Employee('Ravi', 40000);
let meera: Manager = new Manager('Meera', 90000, 5);
console.log(`6. ${ravi.describe()}`);
console.log(`6. ${meera.describe()}`);

/* TASK 7 */
abstract class Vehicle {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    abstract wheels(): number;

    info(): string {
        return `7. ${this.name} has ${this.wheels()} wheels`;
    }
}

class Car extends Vehicle {
    constructor(name: string) {
        super(name);
    }

    wheels(): number {
        return 4;
    }
}

class Bike extends Vehicle {
    constructor(name: string) {
        super(name);
    }

    wheels(): number {
        return 2;
    }
}

let vehicles: Vehicle[] = [new Car('Swift'), new Bike('Pulsar')];
console.log(vehicles[0]?.info());
console.log(vehicles[1]?.info());
//let vehicle: Vehicle = new Vehicle();

/* TASK 8 */
interface Payable {
    pay(amount: number): string;
}

class UpiPayment implements Payable {
    upiId: string;
    constructor(upiId: string) {
        this.upiId = upiId;
    }

    pay(amount: number): string {
        return `8. Paid \$${amount} using UPI (${this.upiId})`;
    }
}

class CardPayment implements Payable {
    lastFourDigits: number;
    constructor(lastFourDigits: number) {
        this.lastFourDigits = lastFourDigits;
    }

    pay(amount: number): string {
        return `8. Paid \$${amount} using card ending in ${this.lastFourDigits}`;
    }
}

let payments: Payable[] = [new UpiPayment('jamie@pay.com'), new CardPayment(1234)];
console.log(payments[0]?.pay(500));
console.log(payments[1]?.pay(500));
