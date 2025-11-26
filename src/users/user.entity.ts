export class User {
  id: number;
  email: string;
  birthDate: string;
  phoneNumber: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
