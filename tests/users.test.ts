import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

describe("users function", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });

    expect(newUser).toMatchObject({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
  });

  it("should throw an error when email is undefined", () => {
    const newUser = {
      avatar: "somePic.jpeg",
      email: undefined,
      name: "userOne",
    };

    expect(() => createUser(newUser)).toThrow(ERROR_MESSAGES.emailError);
  });
});
