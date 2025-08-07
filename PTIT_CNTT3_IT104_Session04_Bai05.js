function displayStaffMember(staff) {
    console.log("Nhan vien: ".concat(staff.name, "(").concat(staff.age, "tuoi), Ma nhan vien: ").concat(staff.employeeId, ", Phong: ").concat(staff.department));
}
var staff = {
    name: "Nguyen Van A",
    age: 30,
    employeeId: "EMP123",
    department: "IT"
};
displayStaffMember(staff);
