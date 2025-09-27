import { Injectable, NotFoundException } from '@nestjs/common';
import { EmployeeRepository } from './employee.repository';
import { CreateEmployeeDto } from './dto/createemployee.dto';
import { Employee } from './employee.entity';
import { UpdateEmployeeDto } from './dto/update.dto';

@Injectable()
export class EmployeeService {
  constructor(private employeeRepository: EmployeeRepository) {}

  async createEmployee(craetedto: CreateEmployeeDto): Promise<void> {
    const { name, email, position } = craetedto;
    const employee = this.employeeRepository.create({
      name,
      email,
      position,
    });
    await this.employeeRepository.save(employee);
  }
  async getAllEmployees(name: string): Promise<Employee[]> {
    const query = this.employeeRepository.createQueryBuilder('employee');
    if (name) {
      query.where('employee.name LIKE :name', { name: `%${name}%` });
    }
    return await query.getMany();
  }
  async getEmployeeById(id: string): Promise<Employee> {
    // const { id } = createdto;
    const employee = await this.employeeRepository.findOne({ where: { id } });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }
  async deleteEmployee(id: string): Promise<void> {
    const employee = await this.employeeRepository.findOne({ where: { id } });
    if (!employee) {
      throw new Error('Employee not found');
    }
    await this.employeeRepository.remove(employee);
  }
  async updateEmployee(
    id: string,
    updateDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({ where: { id } });
    if (!employee) {
      throw new Error('Employee not found');
    }
    const updatedEmployee = Object.assign(employee, updateDto);
    return this.employeeRepository.save(updatedEmployee);
  }
}
