export function printEmp(list) {
    console.log("Employee List");
    list.forEach((employee, index) => {
        console.log(`${index + 1}. ${employee.name} : ${employee.age} years old`);
    });
}