

class Employee {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.annualSalary = 0;
    }
}

class Manager extends Employee {
    constructor(payRate, name, age) {
        super(name, age);
        this.payRate = payRate;
        this.type = "Manager";
    }
    calculatePay() {
        this.annualSalary = ((this.payRate * 40)*52) - 1000;
    }
}

class PartTime extends Employee {
    constructor(payRate, hours, name, age) {
        super(name, age);
        this.payRate = payRate;
        this.hours = hours;
        this.type = "Part Time"
    }
    calculatePay() {
        this.annualSalary = ((this.payRate * this.hours)*52)
    }

}

class Main {
    constructor(){
        this.employees = [];

        // create initial employees
        const emp1 = new Manager(25, "Betty", 34);
        emp1.calculatePay();
        this.employees.push(emp1);

        const emp2 = new PartTime(12, 20, "Billy", 42);
        emp2.calculatePay();
        this.employees.push(emp2);

        const emp3 = new PartTime(13, 25, "Sally", 40);
        emp3.calculatePay();
        this.employees.push(emp3);

        // display initial employees
        this.displayEmployee();

        // start the menu
        this.displayMenu();
    }

    displayMenu(){
        // create menu
        const choice = prompt(
            "Choose an option:\n" + 
            "1. Add Employee:\n" + 
            "2. Remove Employee:\n" + 
            "3. Edit Employee:\n" + 
            "4. Display Employees:\n" + 
            "Enter choice (1-4):"
        );

        switch(choice) {
            case "1":
                this.addEmployee();
                break;
                case "2":
                    this.removeEmployee();
                    break;
                    case "3": 
                    this.editEmployee();
                    break;
                    case "4":
                        this.displayEmployee();
                        break;
                        default:
                            console.log("Invalid choice");
        }
        this.displayMenu();
    }

    addEmployee(){
        const input = prompt("To add an employee enter name, age, pay rate and weekly hours (separate by commas)");
        const parts = input.split(","); // splits into array 

        // extract each part
        const name = parts[0];
        const age = parseInt(parts[1]);
        const payRate = parseFloat(parts[2]);
        const hours = parseFloat(parts[3]);

        // decide which type of employee to create
        let newEmployee;
        if (hours >= 40) {
            newEmployee = new Manager(payRate, name, age);
            console.log("New employee added");
        } else {
            newEmployee = new PartTime(payRate, hours, name, age);
            console.log("New employee added");
        }
         
        // calculate pay
        newEmployee.calculatePay();
        // add to array
        this.employees.push(newEmployee);
       
        // show updated list
        this.displayEmployee();
    }
    removeEmployee(){
        const input = prompt("Enter the number or name of the employee you want to remove:");

        // check if input is a number or string
        if (isNaN(input)) {
            // string
            const originalLength = this.employees.length;
            this.employees = this.employees.filter(employee => employee.name !== input);
            if (this.employees.length === originalLength) {
console.log("Employee not found");
            }
            
        } else {
            // number
            const employeeNum = parseInt(input);
            const index = employeeNum - 1;

            if (index >= 0 && index < this.employees.length) {
                this.employees.splice(index, 1);
            } else {
                console.log("Invalid employee number");
            }
        }
        // show updated list
        this.displayEmployee();
    }
    editEmployee(){
        // step 1: get employee number
        const employeeNum = parseInt(prompt("Enter employee number to edit:"));
        // convert to array index
        const index = employeeNum - 1;

        // step 2: check if valid employee number
        if (index >= 0 && index < this.employees.length) {
            // step 3: get new pay rate
            const newPayRate = parseFloat(prompt("Enter new pay rate"));
            // step 4: update pay rate
            this.employees[index].payRate = newPayRate;
            // step 5: recalculate annual salary
            this.employees[index].calculatePay();
            console.log("Employee updated successfully!");
        } else {
            console.log("Invalid employee number");
        }
        // show updated list
        this.displayEmployee();
    }
    displayEmployee(){
        // step 1: clear console
        console.clear();

        console.log("Emp #\tName\tAge\tPay Rate\tHours\tAnnual Salary\tType");
        console.log("-----\t----\t---\t--------\t-----\t-------------\t----")

        // step 2: loop through each employee
        this.employees.forEach((employee, index) => {
            const empNum = index + 1;
            const hours = employee.hours || 40;

        
console.log(`${empNum}\t${employee.name}\t${employee.age}\t$${employee.payRate}\t\t${hours}\t$${employee.annualSalary}\t\t${employee.type}`);
        });
        console.log("\n")
    }
}

(()=>{
    const main = new Main();
})()