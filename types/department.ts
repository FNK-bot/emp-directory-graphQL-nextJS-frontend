export type Department = {
  id: string;
  name: string;
  floor?: number;
};

export type GetAllDepartmentsData = {
  getAllDepartments: Department[];
};

export type GetDepartmentByIdData = {
  getDepartmentById: Department;
};

export type AddDepartmentData = {
  addDepartment: Department;
};
