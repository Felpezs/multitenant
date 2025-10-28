import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { DatabaseService } from 'src/db/database.service';

@Injectable()
export class UsersService {
  private userRepository: Repository<User>;

  constructor(private readonly databaseService: DatabaseService) {}

  async findAll() {
    const dataSource = this.databaseService.getDataSource();

    this.userRepository = dataSource.getRepository(User);
    return await this.userRepository.find();
  }
}
