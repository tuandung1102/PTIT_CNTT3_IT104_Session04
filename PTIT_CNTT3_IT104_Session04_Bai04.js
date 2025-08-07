function UnionType(input) {
    if (typeof input === 'string') {
        console.log("Chuoi co ".concat(input.length, " ky tu "));
    }
    else if (typeof input === 'number') {
        console.log(input % 2 === 0 ? "So chan" : "So le");
    }
}
UnionType("Hello");
UnionType(123);
