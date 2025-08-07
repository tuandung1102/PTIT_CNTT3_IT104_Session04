function UnionType(input: string | number): void{
       if (typeof input === 'string') {
          console.log(`Chuoi co ${input.length} ky tu `);
       } else if (typeof input === 'number') {
          console.log(input % 2 === 0 ? `So chan` : `So le`);
       }
}

UnionType("Hello");
UnionType(123);