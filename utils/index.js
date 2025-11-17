export const isAdmin = (user) => user?.labels?.includes("admin");
export const isVerified = (user) => user?.emailVerification;
