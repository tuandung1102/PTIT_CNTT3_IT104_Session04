function processInput(input: string | number | boolean): void {
    if (typeof input === "string") {
    
        if (/^\d+$/.test(input)) {
            const numberValue = parseInt(input);
            console.log(numberValue * numberValue);
        } else {
        
            const letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            console.log(`${letterCount} ký tự chữ cái`);
        }
    } else if (typeof input === "number") {

        function isPrime(num: number): boolean {
            if (num <= 1) return false;
            for (let i = 2; i <= Math.sqrt(num); i++) {
                if (num % i === 0) return false;
            }
            return true;
        }
        console.log(isPrime(input) ? "Là số nguyên tố" : "Không phải số nguyên tố");
    } else if (typeof input === "boolean") {
    
        console.log(input ? "Giá trị là true - tiến hành xử lý" : "Giá trị là false - dừng xử lý");
    }
}

processInput("123");         
processInput("abc123!");    
processInput(7);             
processInput(10);          
processInput(true);          
processInput(false);        