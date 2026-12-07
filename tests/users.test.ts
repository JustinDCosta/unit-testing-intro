import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

// describe groups related tests, it defines a case, and expect checks the result.
describe("users function", () => {
  // reuse one valid input when checking the successful result.
  const createTestUser = () =>
    createUser({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });

  it("should return a user with the right shape", () => {
    // a valid input should return a user with these fields and values.
    const newUser = createTestUser();

    expect(newUser).toMatchObject({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
  });

  it("should throw an error when email is undefined", () => {
    // a missing email should be rejected with the expected error.
    const newUser = {
      avatar: "somePic.jpeg",
      email: undefined,
      name: "userOne",
    };

    expect(() => createUser(newUser)).toThrow(ERROR_MESSAGES.emailError);
  });
});
