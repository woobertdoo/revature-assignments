class Student {
    #name;
    #rollNo;
    #marks = [0, 0, 0];

    constructor(name, rollNo, marks) {
        this.#name = name;
        this.#rollNo = rollNo;
        this.#marks = marks;
    }

    get averageMarks() {
        let marksSum = this.#marks.reduce((s, n) => s + n, 0);
        return marksSum / this.#marks.length;
    }

    get name() {
        return this.#name;
    }

    get rollNo() {
        return this.#rollNo;
    }
}

let student1 = new Student("jamie", 1, [85, 93, 78]);
let student2 = new Student("ari", 2, [97, 93, 92]);

console.log(`${student1.name}, ${student1.rollNo}, ${student1.averageMarks}`);
console.log(`${student2.name}, ${student2.rollNo}, ${student2.averageMarks}`);