// portal/src/lib/mock/user.ts
export const MOCK_USER = {
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
};

export function getInitials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}