let employee = [];

export function addEmp (name, age){
    employee.push({name, age});
}

export function getEmp(){
    return employee;
}