import { CohereClientV2 } from "cohere-ai";
const cohere = new CohereClientV2({ token: "dummy" });
console.log(typeof cohere.chatStream);
console.log(typeof cohere.chat);
