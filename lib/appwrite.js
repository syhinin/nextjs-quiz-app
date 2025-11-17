import { Client, Account } from "appwrite";

export const client = new Client();

console.log("-----------", process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT);

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export { ID } from "appwrite";
