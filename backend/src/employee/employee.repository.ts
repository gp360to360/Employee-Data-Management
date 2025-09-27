import { Injectable } from '@nestjs/common';
import { Employee } from './employee.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class EmployeeRepository extends Repository<Employee> {
  constructor(private dataSource: DataSource) {
    super(Employee, dataSource.createEntityManager());
  }
}
