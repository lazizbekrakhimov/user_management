import { ID } from "./id";
import { Role } from "./role";

export interface User {
  id: ID;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
}
