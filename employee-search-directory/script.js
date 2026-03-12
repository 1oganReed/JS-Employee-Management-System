const employees = [
  {
    id: 101,
    name: "Sarah Johnson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "JavaScript",
    salary: 95000,
    yearsOfExperience: 6,
    isRemote: true,
    email: "sarah.johnson@company.com"
  },
  {
    id: 102,
    name: "Michael Chen",
    department: "Engineering",
    position: "Junior Developer",
    primarySkill: "Python",
    salary: 65000,
    yearsOfExperience: 2,
    isRemote: false,
    email: "michael.chen@company.com"
  },
  {
    id: 103,
    name: "Emily Rodriguez",
    department: "Marketing",
    position: "Marketing Manager",
    primarySkill: "SEO",
    salary: 78000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "emily.rodriguez@company.com"
  },
  {
    id: 104,
    name: "David Kim",
    department: "Engineering",
    position: "DevOps Engineer",
    primarySkill: "Docker",
    salary: 92000,
    yearsOfExperience: 7,
    isRemote: true,
    email: "david.kim@company.com"
  },
  {
    id: 105,
    name: "Lisa Anderson",
    department: "Sales",
    position: "Sales Representative",
    primarySkill: "Negotiation",
    salary: 72000,
    yearsOfExperience: 4,
    isRemote: false,
    email: "lisa.anderson@company.com"
  },
  {
    id: 106,
    name: "James Wilson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "Java",
    salary: 98000,
    yearsOfExperience: 8,
    isRemote: true,
    email: "james.wilson@company.com"
  },
  {
    id: 107,
    name: "Rachel Green",
    department: "Engineering",
    position: "Frontend Developer",
    primarySkill: "JavaScript",
    salary: 88000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "rachel.green@company.com"
  }
];





    
// start of page



function question1(){
    // 1. includes() - Check if a value exists in an array
    // Create an array of all department names from the employees array
    // Then check is "Marketing" exists in that array
    const departmentNames = employees.map(employee => employee.department);
    const deptsList = (departmentNames);
    const result = departmentNames.includes("Marketing");

    let html = '';
    const grid = document.getElementById('employeesGrid');

        html += `
            <div>
                <p>Showing Q1: includes() - Marketing department exists: true</p>
            </div>
            <div>
                <h1>Q1: includes()</h1>
                <h2>Does 'Marketing' department exist? ${result}</h2>
                <p>Departments list: ${deptsList}</p>
            </div>
        `;
        grid.innerHTML = html;
    }


    function question2(){
    // 2. indexOf() - Find the position of an element in an array
    // Create an array of all employee names
    // Then find the index position of "David Kim" in that array
        const employeeNames = employees.map(employee => employee.name);
    console.log(employeeNames);
    const indexValue =  employeeNames.indexOf("David Kim");
     console.log(indexValue)

     const result = indexValue;
    
    let html = '';
    const grid = document.getElementById('employeesGrid');
        
        html += `
            <div>
                <p>Showing Q2: indexOf() - David Kim found at index: 3</p>
            </div>
            <div>
                <h1>Q2: indexOf()</h1>
                <h2>David Kim is at index: ${indexValue}</h2>
            </div>
            <div>
              <p> ${employees[result].name} </p>
              <p> ${employees[result].email} </p>
              <p> ${employees[result].department} </p>
              <p> ${employees[result].position} </p>
              <p> ${employees[result].primarySkill} </p>
              <p> ${employees[result].salary} </p>
              <p> ${employees[result].yearsOfExperience} </p>

            </div>
        `;
        grid.innerHTML = html;
    }


    function question3(){
    // 3. find() - Find the first element that matches a condition
    // Find the first employee who works in the "Marketing" department
    const found = employees.find( employee => employee.department === "Marketing");
    
    const result = found;
    console.log(result)

    let html = '';
    const grid = document.getElementById('employeesGrid');
        html += `
            <div>
                <p>Showing Q3: find() - First Marketing employee: ${found.name}</p>
            </div>
            <div>
                <h1>Q3: find()</h1>
                <h2>First Marketing employee found: ${found.name}</h2>
            </div>
            <div>
                <p>${result.name}</p>
                <p>${result.email}</p>
                <p>${result.department}</p>
                <p>${result.position}</p>
                <p>${result.primarySkill}</p>
                <p>${result.salary}</p>
                <p>${result.yearsOfExperience}</p>
            </div>
        `;
        grid.innerHTML = html;
    }
   

    function question4(){
    // 4. findIndex() - Find the index of the first element that matches a condition
    // Find the index of the employee with id 104 in the employees array
    const index = employees.findIndex(employee => employee.id === 104);
    const result = index;
    console.log(result);

    let html = '';
    const grid = document.getElementById('employeesGrid');
        html += `
            <div>
                <p>Showing: Q4: findIndex() - Employee ID 104 at index: ${index}</p>
            </div>
            <div>
                <h1>Q4: findIndex()</h1>
                <h2>Employee with ID 104 is at index: ${index}</h2>
            </div>
            <div>
                <p>${employees[result].name}</p>
                <p>${employees[result].email}</p>
                <p>${employees[result].department}</p>
                <p>${employees[result].position}</p>
                <p>${employees[result].primarySkill}</p>
                <p>${employees[result].salary}</p>
                <p>${employees[result].yearsOfExperience}</p>
            </div>
        `;
        grid.innerHTML = html;
    }


    function question5(){
    // 5. some() - Check if at least one element meets a condition
    // Check if at least one employee has more than 7 years of experience
    const experience = employees.some(employee => employee.yearsOfExperience > 7);
    const result = experience;
    console.log(result);

    let html = '';
    const grid = document.getElementById('employeesGrid');
        html += `
            <div>
                <p>Showing: Q5: some() - Employees with > 7 years: ${experience}</p>
            </div>
            <div>
                <h1>Q5: some()</h1>
                <h2>Are there any employees with > 7 years experience? ${experience}</h2>
                <p> Found  employee(s)</p>
            </div>
            <div>
                <p>${result.name}</p>
                <p>${result.email}</p>
                <p>${result.department}</p>
                <p>${result.position}</p>
                <p>${result.primarySkill}</p>
                <p>${result.salary}</p>
                <p>${result.yearsOfExperience}</p>
            </div>
        `;
        grid.innerHTML = html;
    }


    function question6(){
    // 6. every() - Check if all elements meet a condition
    // First, filter all employees who work in the Engineering department.
    // Then check if every one of those Engineering employees is a remote worker
    const filterEngineers = employees.filter(employee => employee.department === "Engineering");
    const remoteEngineer = filterEngineers.every(employee => employee.isRemote);
    const result = remoteEngineer
    console.log(result);

    let html = '';
    const grid = document.getElementById('employeesGrid');
        
        html += `
            <div>
                <p>Showing Q6: every() - All Engineering is remote: ${remoteEngineer}</p>
            </div>
            <div>
                <h1>Q6: every()</h1>
                <h2>Are all Engineering employees remote? ${result}</h2>
            </div>
        `;
        grid.innerHTML = html;
    }


    function question7(){
        // 7. filter() - Get all elements that match a condition
        // Get all employees who are remote workers AND earn more than $80,000
        const remotePlus = employees.filter(employee => employee.isRemote === true && employee.salary > 80000);
       
        console.log(remotePlus); 

        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += remotePlus.map(result =>
             `
                    <div>
                        <p>Showing: Q7: filter() - Remote employees earning > $80,000 (${remotePlus.length})</p>
                    </div>
                    <div>
                        <h1>Q7: filter()</h1>
                        <h2>Remote employees earning > $80,000: ${remotePlus.length} found</h2>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }

    function question8(){
        // 8. map() - Transform each element in an array
    // Create a new array that contains objects with only the name and email of each employee
    const newArray = employees.filter(employee => `name: ${employee.name}, email: ${employee.email}`);
    console.log(newArray);

        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += newArray.map(result =>
             `
                    <div>
                        <p>Showing: Q8: map() - Name & Email only (${newArray.length})</p>
                    </div>
                    <div>
                        <h1>Q8: map()</h1>
                        <h2>Mapped to Name & Email only: ${newArray.length} employees</h2>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }


    function question9(){
        // 9. join() - Convert an array into a string
        // Create an array of all unique departments (no duplicates) then join them into a single comma seperated string
        const departments = employees.map(employee => employee.department);
        const uniqueDepartments = departments.filter((dept,index) => departments.indexOf(dept) === index)
        const combine = uniqueDepartments.join(", ");
        console.log(combine);  

         let html = '';
        const grid = document.getElementById('employeesGrid');
        
        html += `
            <div>
                <p>Q9: join() - Departments: ${uniqueDepartments}</p>
            </div>
            <div>
                <h1>Q9: join()</h1>
                <h2>Unique departments joined: ${combine}</h2>
            </div>
        `;
        grid.innerHTML = html;
    }


    function question10(){
        // 10. concat() - Combine two or more array
    // Combine the employees array with the following new hires array
    const newHires = [
        {
            id: 108,
            name: "Anna Taylor",
            department: "HR",
            position: "HR Specialist",
            primarySkill: "Recruitment",
            salary: 68000,
            yearsOfExperience: 3,
            isRemote: false,
            email: "anna.taylor@company.com"
        },
        {
            id: 109,
            name: "Tom Brooks",
            department: "Engineering",
            position: "Bakcend Developer",
            primarySkill: "Node.js",
            salary: 85000,
            yearsOfExperience: 4,
            isRemote: true,
            email: "tom.brooks@company.com"
        }
    ];
    const concatted = employees.concat(newHires);
    console.log(concatted);

    let html = '';
        const grid = document.getElementById('employeesGrid');

        html += concatted.map(result =>
             `
                    <div>
                        <p>Showing: Q10: concat() - Total employees: ${concatted.length}</p>
                    </div>
                    <div>
                        <h1>Q10: concat()</h1>
                        <h2>Total employees after adding new hires: ${concatted.length}</h2>
                        <p>Original: ${employees.length} + New hires: ${newHires.length}</p>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }


    function bonus1(){
    // 11. Multi-method challenge 1
        // Get all JavaScript developers' names as comma-seperated string.
        // Step: filter employess by primarySkill, map to names, join into string
        const scriptDevs = employees.filter(employee => employee.primarySkill === "JavaScript");
        const devNames = scriptDevs.map(scriptDev => scriptDev.name);
        console.log(devNames.join(", "));

        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += scriptDevs.map(result =>
             `
                    <div>
                        <p>Showing: Bonus 1: JavaScript developers - ${devNames}</p>
                    </div>
                    <div>
                        <h1>Bonus 1</h1>
                        <h2>JavaScript developer ${devNames}</h2>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }


    function bonus2(){
    // 12. Multi-method Challenge 2
        // Find if every remote employee has at least 4 years of experience
        // Steps: filter remote employees, then use every() to check experience
        const remoteWorkers = employees.filter(employee => employee.isRemote === true);
        const remoteExperience = remoteWorkers.every(remoteWorker => remoteWorker.yearsOfExperience >= 4);
        console.log(remoteExperience);

        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += remoteWorkers.map(result =>
             `
                    <div>
                        <p>Showing: Bonus 2: All remote employess have 4+ years? - ${remoteExperience}</p>
                    </div>
                    <div>
                        <h1>Bonus 2</h1>
                        <h2>Do all remote employees have 4+ years experience? ${remoteExperience}</h2>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }


    function bonus3(){
    // 13. Multi-method Challenge 3
        // Create an array of all unique primary skills (no duplicates)
        // Steps: map to get all primarySkill values, filter to remove duplicates
        const primarySkills = employees.map(employee => employee.primarySkill);
        const uniqueSkills = primarySkills.filter((skill,index) => primarySkills.indexOf(skill) === index);
        console.log(uniqueSkills);  

         let html = '';
        const grid = document.getElementById('employeesGrid');
        
        html += `
            <div>
                <p>Showing: Bonus 3: Unique skills - ${uniqueSkills}</p>
            </div>
            <div>
                <h1>Bonus 3</h1>
                <h2>Unique skills: ${uniqueSkills}</h2>
            </div>
        `;
        grid.innerHTML = html;
    }


    function bonus4(){
    // 14. Multi-method Challenge 4
        // Calculate the total salary of all Engineering department employees using a for loop
        // Steps: filter Engineering employees, use a for loop to sum their salaries
        engEmp = employees.filter(emp => emp.department === "Engineering")
        let total = 0;
        for(eng of engEmp){
            total += eng.salary
        }
        console.log("$" + total);

        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += engEmp.map(result =>
             `
                    <div>
                        <p>Showing: Bonus 4: Engineering Total Salary - $${total}</p>
                    </div>
                    <div>
                        <h2>Bonus 4</h2>
                        <h1>$${total} employees | Average: </h1>
                        <h3>Engineering Department Total Salary</h3>
                        <h4>${engEmp.length}</h4>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }


    function showAllEmployees(){
        
        let html = '';
        const grid = document.getElementById('employeesGrid');

        html += employees.map(result =>
             `
                    <div>
                        <p>Showing: All Employees (${employees.length})</p>
                    </div>
                    <div>
                        <p>${result.name}</p>
                        <p>${result.email}</p>
                        <p>${result.department}</p>
                        <p>${result.position}</p>
                        <p>${result.primarySkill}</p>
                        <p>${result.salary}</p>
                        <p>${result.yearsOfExperience}</p>
                    </div>
        `);
        grid.innerHTML = html;
    }
