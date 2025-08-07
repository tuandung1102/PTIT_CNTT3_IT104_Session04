let score: {num: number}[] = [
    {num: 10},
    {num: 9},
    {num: 8},
    {num: 7},
    {num: 6},
    {num: 5},
    {num: 4},
    {num: 3},
    {num: 2},
    {num: 1}
];

let sum: number = 0;
for (let i = 0; i < score.length; i++) {
    sum += score[i].num;
}
let average: number = sum / score.length;
console.log(`Diem trung binh la: ${average}`);