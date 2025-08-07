interface Person{
    name : string;
    age : number;
}

interface Employee{
    employeeId : string;
    department : string;
}

type StaffMember = Person & Employee;
function displayStaffMember(staff: StaffMember): void {
    console.log(`Nhan vien: ${staff.name}(${staff.age}tuoi), Ma nhan vien: ${staff.employeeId}, Phong: ${staff.department}`);
}

let staff: StaffMember = {
    name: "Nguyen Van A",
    age: 30,
    employeeId: "EMP123",
    department: "IT"
}
displayStaffMember(staff);
