import { ERROR_MESSAGES } from "./assets/error-msg.js";

export type User = {
  name: string;
  email: string;
  avatar: string;
};

type CreateUserInput = Omit<User, "email"> & {
  email?: string;
};

const checkEmail = (inputEmail: unknown): inputEmail is string =>
  typeof inputEmail === "string";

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
