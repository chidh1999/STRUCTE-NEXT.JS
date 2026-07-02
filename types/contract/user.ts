/**
 * Sync: backend users JSON (User schema toJSON)
 */
export interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserInput {
  email: string;
  password: string;
  name: string;
  roles?: string[];
}

export interface UpdateUserInput {
  name?: string;
  roles?: string[];
  isActive?: boolean;
}
