import { User } from "../types/user";
import { users } from "../data/users";
import { ID } from "../types/id";

class UserService {
    createUser = (user: User): User => {
        users.push(user);
        return user;
    };

    getUserById = (id: ID): User | undefined => {
        return users.find(user => user.id === id);
    };

    updateUser = (id: ID, data: Partial<User>): User | undefined => {
        const user = users.find(u => u.id === id);
        if (!user) return undefined;
        Object.assign(user, data);
        return user;
    };

    deleteUser = (id: ID): boolean => {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) return false;
        users.splice(index, 1);
        return true;
    }
}

export default new UserService();