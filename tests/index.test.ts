import { describe, expect, it } from 'vitest';
import { sayHello } from '../src/index.js';
import { ERROR_MESSAGES } from '../src/assets/error-msg.js';

describe("tests for sayHello function", () => {
  it("should return a 'hello name' with the name in uppercase", () => {
    const result = sayHello("goat");
    expect(result).toBe("Hello, GOAT");
  });

  it.each([
    [12, "a number"],
    [true, "a boolean"],
    [null, "null"],
    [{name: "goat"}, "an object"],
    [["x", "y"], "an array"],
  ])("throws an error if %s (%s) is passed", (input: unknown, _description: string) => {
    expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
  });
});
