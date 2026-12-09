function getLetterGrade(marks) {
    switch (true) {
        case (marks >= 90):
            return 'A';
        case (marks >= 75):
            return 'B';
        case (marks >= 50):
            return 'C';
        default:
            return 'F';
    }
}

let marks = 75;
console.log(`Marks: ${marks}. Letter Grade: ${getLetterGrade(marks)}`);