export type Employee = {
  id: string;
  name: string;
  position: string;
  department: string;
  salary: number;
};

export type GetAllEmployeesData = {
  getAllEmployees: Employee[];
};

export type GetEmployeesByDepartmentData = {
  getEmployeesByDepartment: Employee[];
};

export type GetEmployeeDetailsData = {
  getEmployeeDetails: Employee;
};

export type AddEmployeeData = {
  addEmployee: Employee;
};
