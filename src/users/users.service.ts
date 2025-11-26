import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    new User({
      id: 1,
      email: 'john@example.com',
      birthDate: '1990-01-15',
      phoneNumber: '+1234567890',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
    }),
    new User({
      id: 2,
      email: 'jane@example.com',
      birthDate: '1985-05-20',
      phoneNumber: '+0987654321',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
    }),
  ];
  private idCounter = 3;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  create(dto: CreateUserDto): User {
    const user = new User({
      ...dto,
      id: this.idCounter++,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: dto.createdBy || 'system',
    });
    this.users.push(user);
    return user;
  }

  update(id: number, dto: UpdateUserDto): User {
    const user = this.findOne(id);
    Object.assign(user, dto, { updatedAt: new Date().toISOString() });
    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User ${id} not found`);
    this.users.splice(index, 1);
  }
}
