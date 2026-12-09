class Employee {
    #name;
    #id;
    #salary;

    constructor(name, id, salary) {
        this.#name = name;
        this.#id = id;
        this.#salary = salary;
    }

    displayDetails() {
        console.log(`Name: ${this.#name} | ID: ${this.#id} | Salary: ${this.#salary}`);
    }

    get name() {
        return this.#name;
    }

    get id() {
        return this.#id;
    }

    get salary() {
        return this.#salary;
    }
};

class PermanentEmployee extends Employee {
    #bonus;

    constructor(name, id, salary, bonus) {
        super(name, id, salary);
        this.#bonus = bonus;
    }

    displayDetails() {
        console.log(`Name: ${this.name} | ID: ${this.id} | Base Salary: ${this.salary} | Bonus: ${this.#bonus} | Net Salary: ${this.salary + this.#bonus}`);
    }
}

let permanentEmployee = new PermanentEmployee("jamie", 23, 20000, 5000);
permanentEmployee.displayDetails();