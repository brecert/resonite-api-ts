import { authenticate } from "@/api/fetchUserSessions.ts";
import { randomHash, writeJSONFile } from "../utils.ts";

const [username, password] = Deno.args

const output = await authenticate({
  username: username,
  password: password,
  rememberMe: true,
  secretMachineId: crypto.randomUUID(),
  uid: await randomHash("SHA-256"),
});

await writeJSONFile(".store/authenticate.json", output);
