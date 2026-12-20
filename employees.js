let fs = require('fs')
function createEmployeeFile() {
    fs.mkdir('employees', (err) => { if (err) console.log('failed creating employees folder') 

    })
    fs.writeFile('employees/employee.txt', '',
        (err) => { if (err) console.log('failed creating employee.txt')
                   else console.log('Employee file created successfully')})
    fs.appendFile('employees/employee.txt', '\n employeeID: 101, name: Rahul, department: IT, salary: 55000',
        (err) => { if (err) console.log('failed appending employee 101'+err.message)
                   else console.log('Employee records appended successfully') })
    fs.appendFile('employees/employee.txt', '\n employeeID: 102, name: Priya, department: HR, salary: 45000',
        (err) => { if (err) console.log('failed appending employee 102'+err.message)
                   else console.log('Employee records appended successfully') })
    fs.appendFile('employees/employee.txt', '\n employeeID: 103, name: Amit, department: Finance, salary: 65000',
        (err) => { if (err) console.log('failed appending employee 103'+err.message)
                   else console.log('Employee records appended successfully') })
}       
createEmployeeFile()
function readDisplayEmployees() {
    fs.readFile('employees/employee.txt', 'utf8', (err, data) => {
        if (err) console.log('failed reading employees/employee.txt'+err.message)
        else console.log('Employee records displayed successfully:\n'+data)
    })
}
readDisplayEmployees()
function renameEmployeeFile() {
    fs.rename('employees/employee.txt', 'employees/employee_records.txt', (err) => {
        if (err) console.log('failed renaming employee.txt to employee_records.txt'+err.message)
        else console.log('File renamed successfully')
    })
}
renameEmployeeFile()