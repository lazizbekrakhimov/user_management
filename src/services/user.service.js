"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var users_1 = require("../data/users");
var UserService = /** @class */ (function () {
    function UserService() {
        this.createUser = function (user) {
            users_1.users.push(user);
            return user;
        };
        this.getUserById = function (id) {
            return users_1.users.find(function (user) { return user.id === id; });
        };
        this.updateUser = function (id, data) {
            var user = users_1.users.find(function (u) { return u.id === id; });
            if (!user)
                return undefined;
            Object.assign(user, data);
            return user;
        };
        this.deleteUser = function (id) {
            var index = users_1.users.findIndex(function (u) { return u.id === id; });
            if (index === -1)
                return false;
            users_1.users.splice(index, 1);
            return true;
        };
    }
    return UserService;
}());
exports.default = new UserService();
