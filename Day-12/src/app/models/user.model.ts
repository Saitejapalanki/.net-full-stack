export type Role = 'ADMIN' | 'EMPLOYEE';

export interface User {
  name: string;
  email: string;
  role: Role;
}
