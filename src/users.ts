import { ERROR_MESSAGES } from "./assets/error-msg.js";

// every completed user has these three fields.
export type User = {
  name: string;
  email: string;
  avatar: string;
};

// email is optional here so createUser can reject a missing value at runtime.
type CreateUserInput = Omit<User, "email"> & {
  email?: string;
};

// checks the email at runtime and narrows its type to string.
const checkEmail = (inputEmail: unknown): inputEmail is string =>
  typeof inputEmail === "string";

// validates the email before returning a complete user.
export function createUser(input: CreateUserInput): User {
  if (!checkEmail(input.email)) {
    throw new Error(ERROR_MESSAGES.emailError);
  }

  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name
  };
}
