import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.API_KEY;
const secret = process.env.SECRET;

console.log("API_KEY:", apiKey, "SECRET:", secret);

if (!apiKey || !secret) {
	throw new Error("API_KEY or SECRET is not set in environment variables.");
}

export const client = new StreamClient(apiKey, secret);
