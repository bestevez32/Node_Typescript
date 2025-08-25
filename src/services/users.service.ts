export type User = {id: number, name: string; role: "admin" | "user"};

let idCounter = 1;
const store = new Map<number, User>();

export function createUser(name: string, role: User["role"]) : User {
    const user = {id: idCounter++, name, role};
    store.set(user.id, user);
    return user;
}

export function listUsers(limit=50): User[] {
    return[...store.values()].slice(0, limit);
}

export function getUserById(id: number): User | null {
    return store.get(id) ?? null;
}