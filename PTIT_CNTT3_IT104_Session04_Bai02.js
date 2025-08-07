var score = [
    { num: 10 },
    { num: 9 },
    { num: 8 },
    { num: 7 },
    { num: 6 },
    { num: 5 },
    { num: 4 },
    { num: 3 },
    { num: 2 },
    { num: 1 }
];
var sum = 0;
for (var i = 0; i < score.length; i++) {
    sum += score[i].num;
}
var average = sum / score.length;
console.log("Diem trung binh la: ".concat(average));
