import { ERROR_MESSAGES } from "./assets/error-msg.js";

// rejects non-string input, then returns the name as an uppercase greeting.
export function sayHello(name: string): string {
  if(typeof name !== "string") {
    throw new Error(ERROR_MESSAGES.stringError);
  }
  return `Hello, ${name.toUpperCase()}`;
}

// try {
// console.log(sayHello(true));
// } catch (error) {
//   console.log({msg: error.message, 
//     dev: "not a string"});
// }


// console.log("imp stuff")

