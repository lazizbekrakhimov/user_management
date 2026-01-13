"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var user_service_1 = require("./services/user.service");
var role_1 = require("./types/role");
var user = user_service_1.default.createUser({
    id: 1,
    name: "Lazizbek",
    email: "lazizbek@example.com",
    role: role_1.Role.ADMIN,
    isActive: true
});
console.log("Created User:", user);
var fetchedUser = user_service_1.default.getUserById(1);
console.log("Fetched User by ID:", fetchedUser);
var updatedUser = user_service_1.default.updateUser(1, { name: "Lazizbek Updated", email: "lazizbek_updated@example.com" });
console.log("Updated User:", updatedUser);
user_service_1.default.updateUser(1, { isActive: false });
console.log("After PATCH Update:", user_service_1.default.getUserById(1));
var deleteSuccess = user_service_1.default.deleteUser(1);
console.log("Delete existing User:", deleteSuccess);
