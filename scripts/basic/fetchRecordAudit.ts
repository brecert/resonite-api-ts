import { Auth } from "@/api/base.ts";
import { OwnerID } from "@/api/base.ts";
import { writeJSONFile } from "../utils.ts";
import { fetchRecordAudit } from "@/api/fetchRecordAudit.ts";

import AUTHENTICATE from "@/.store/authenticate.json" with { type: "json" };

const API_AUTH: Auth = {
  ownerId: AUTHENTICATE.entity.userId as OwnerID,
  token: AUTHENTICATE.entity.token,
};

const json = await fetchRecordAudit(API_AUTH);
await writeJSONFile(".output/fetchRecordAudit.json", json);
