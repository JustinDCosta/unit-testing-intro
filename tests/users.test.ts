import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

describe("users function", () => {
  const createTestUser = () =>
    createUser({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });

  it("should return a user with the right shape", () => {
    const newUser = createTestUser();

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

  describe("core matchers", () => {
    it("uses toBe for exact name equality", () => {
      expect(createTestUser().name).toBe("userOne");
    });

    it("uses toBeTruthy for a provided email", () => {
      expect(createTestUser().email).toBeTruthy();
    });

    it("uses toContain for an email substring", () => {
      expect(createTestUser().email).toContain("@example.com");
    });
  });

  describe("shape and value matchers", () => {
    it("uses toHaveProperty to check the email", () => {
      expect(createTestUser()).toHaveProperty("email", "email@example.com");
    });

    it("uses toHaveLength for the user's name", () => {
      expect(createTestUser().name).toHaveLength(7);
    });

    it("uses toBeDefined to check the avatar", () => {
      expect(createTestUser().avatar).toBeDefined();
    });
  });
});
