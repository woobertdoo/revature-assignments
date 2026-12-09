function countVowels(text) {
    let vowelArr = [...text].filter((c) => ['a', 'e', 'i', 'o', 'u'].includes(c));
    return vowelArr.length;
}

const text = "hello world";
console.log(`Vowel Count of '${text}': ${countVowels(text)}`);