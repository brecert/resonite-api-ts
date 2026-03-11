import uri from "mouri";
import { API_BASE } from "./base.ts";

export interface UserSessionsResponse {
  entity: {
    userId: string;
    token: string;
    created: Date;
    expire: Date;
    rememberMe: boolean;
    secretMachineIdHash: string;
    secretMachineIdSalt: string;
    uidHash: string;
    uidSalt: string;
    originalLoginType: string;
    originalLoginId: string;
    logoutUrlClientSide: boolean;
    sessionLoginCounter: number;
    sourceIP: string;
    userAgent: string;
    isMachineBound: boolean;
    partitionKey: string;
    rowKey: string;
    eTag: null;
  };
  configFiles: ConfigFile[];
}

export interface ConfigFile {
  path: string;
  content: string;
}

export interface UserSessionsRequest {
  uid: string;
  username: string;
  password: string;
  secretMachineId: string;
  rememberMe: boolean;
}

export const fetchUserSessions = (
  request: UserSessionsRequest,
): Promise<UserSessionsResponse> =>
  fetch(uri`${API_BASE}/userSessions`, {
    method: "POST",
    headers: {
      "UID": request.uid,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      "username": request.username,
      "authentication": {
        "$type": "password",
        "password": request.password,
      },
      "secretMachineId": request.secretMachineId,
      "rememberMe": request.rememberMe,
    }),
  }).then((res) => res.json());

export const authenticate = fetchUserSessions;