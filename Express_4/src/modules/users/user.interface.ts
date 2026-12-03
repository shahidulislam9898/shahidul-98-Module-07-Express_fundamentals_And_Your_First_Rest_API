// user information
export interface IUser {
  id: string;
  name: string | null;
  email: string;
  password: string;
  age?: number | null;
  roll?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// Data received form client: to create an user
export interface ICreateUser {
  name: string;
  email: string;
  password: string;
  age?: number;
}

// Data received for updating a user
// export interface IUpadeUser {
//   name?: string;
//   age?: number;
//   password?: string;
//   is_active?: boolean;
// }
