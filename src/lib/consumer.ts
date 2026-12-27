import { randomUUID } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "demo_consumer_id";
const PATTERN = /^demo-quickbooks-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/**
 * Every visitor gets a random consumer ID in an httpOnly cookie. The API routes
 * use the server API key, so they must never accept a consumer ID from the query
 * string: whoever picks the consumer ID can read or delete that connection.
 *
 * In production, take the consumer ID from your own authenticated user instead.
 */
export async function getConsumerId(): Promise<string> {
  const store = await cookies();
  const known = store.get(COOKIE_NAME)?.value;
  if (known && PATTERN.test(known)) return known;

  const consumerId = `demo-quickbooks-${randomUUID()}`;
  store.set(COOKIE_NAME, consumerId, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return consumerId;
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unknown error";
}
