import assert from "node:assert/strict";
import {
  addTurn,
  buildAgentInput,
  clearConversation,
  getConversation,
} from "../src/memory.js";

const firstConversation = "11111111-1111-4111-8111-111111111111";
const secondConversation = "22222222-2222-4222-8222-222222222222";

addTurn(firstConversation, "user", "I have a dog named Cookie.");
addTurn(firstConversation, "assistant", "Nice to meet Cookie!");
addTurn(firstConversation, "user", "What is my dog's name?");

assert.match(buildAgentInput(getConversation(firstConversation)), /Cookie/);
assert.deepEqual(getConversation(secondConversation), []);

clearConversation(firstConversation);
assert.deepEqual(getConversation(firstConversation), []);
console.log("Memory tests passed.");
