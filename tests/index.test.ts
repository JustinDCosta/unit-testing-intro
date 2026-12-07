import { describe, expect, it } from "vitest";
import { sayHello } from "../src/index.js";
import { ERROR_MESSAGES } from "../src/assets/error-msg.js";

// describe groups related tests, it defines a case, and expect checks the result.
describe("tests for sayHello function", () => {
  it("should return a 'hello name' with the name in uppercase", () => {
    // a valid name should be returned in uppercase.
    const result = sayHello("goat");
    expect(result).toBe("Hello, GOAT");
  });

  // it.each runs the same check once for every input in this table.
  it.each([
    [12, "a number"],
    [true, "a boolean"],
    [null, "null"],
    [{ name: "goat" }, "an object"],
    [["x", "y"], "an array"],
  ])(
    "throws an error if %s (%s) is passed",
    (input: unknown, _description: string) => {
      // every non-string input should trigger the same validation error.
      expect(() => sayHello(input as string)).toThrow(
        ERROR_MESSAGES.stringError,
      );
    },
  );
});
