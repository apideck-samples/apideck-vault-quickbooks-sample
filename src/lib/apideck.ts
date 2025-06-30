import { Apideck } from "@apideck/unify";

const apiKey = process.env.APIDECK_API_KEY ?? "";
export const host = process.env.APIDECK_HOST ?? "https://unify.apideck.com";
export const appId = process.env.APIDECK_APP_ID ?? "";

if (!apiKey || !appId || !host) {
  throw new Error(
    "APIDECK_API_KEY, APIDECK_APP_ID, and APIDECK_HOST must be set"
  );
}

const apideck = new Apideck({
  apiKey,
  appId,
  debugLogger: console,
  serverURL: host,
});

export default apideck;
