import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/createemployee.dto';
import { Employee } from './employee.entity';
import { UpdateEmployeeDto } from './dto/update.dto';

@Controller('employee')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Post()
  async createEmployee(
    @Body() createEmployeeDto: CreateEmployeeDto,
  ): Promise<void> {
    return this.employeeService.createEmployee(createEmployeeDto);
  }
  @Get()
  async getAllEmployees(@Query('name') name: string): Promise<Employee[]> {
    return this.employeeService.getAllEmployees(name);
  }
  @Get('/:id')
  async getEmployeeById(@Param('id') id: string): Promise<Employee> {
    return this.employeeService.getEmployeeById(id);
  }
  @Delete('/:id')
  async deleteEmployee(@Param('id') id: string): Promise<void> {
    return this.employeeService.deleteEmployee(id);
  }
  @Patch('/:id')
  async updateEmployee(
    @Param('id') id: string,
    @Body() updateDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    return this.employeeService.updateEmployee(id, updateDto);
  }
}
