import UserService from "./services/user.service";
import { Role } from "./types/role";

const user = UserService.createUser({
  id: 1,
  name: "Lazizbek",
  email: "lazizbek@example.com",
  role: Role.ADMIN,
  isActive: true
});

console.log("Created User:", user);

const fetchedUser = UserService.getUserById(1);
console.log("Fetched User by ID:", fetchedUser);

const updatedUser = UserService.updateUser(1, { name: "Lazizbek Updated", email: "lazizbek_updated@example.com" });
console.log("Updated User:", updatedUser);

UserService.updateUser(1, { isActive: false });
console.log("After PATCH Update:", UserService.getUserById(1));

const deleteSuccess = UserService.deleteUser(1);
console.log("Delete existing User:", deleteSuccess);