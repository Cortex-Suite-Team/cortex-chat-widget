/* cortex-chat-widget loader build: sdk=1.1.24 */
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/@cortex-suite/sdk/dist/browser/generated/constants.js
  var DEFAULT_AUTH_URL = "https://console.cortexsuite.app";
  var AUTH_TOKEN_PATH = "/auth/token";
  var AUTH_REFRESH_PATH = "/auth/refresh";
  var WS_SUBPROTOCOL = "cortex-sdk.v1";
  var WS_SUBPROTOCOL_JWT_PREFIX = "cortex-sdk.jwt.";
  var SCHEMA_VERSION = "1.0";
  var DEFAULT_CONNECT_TIMEOUT_MS = 1e4;
  var DEFAULT_SESSION_OPEN_TIMEOUT_MS = 1e4;
  var DEFAULT_SEND_TIMEOUT_MS = 1e4;
  var DEFAULT_RESYNC_TIMEOUT_MS = 15e3;
  var DEFAULT_PING_INTERVAL_MS = 15e3;
  var DEFAULT_PONG_TIMEOUT_MS = 5e3;
  var DEFAULT_STALE_THRESHOLD_MS = 45e3;
  var TOKEN_REFRESH_BUFFER_MS = 6e4;
  var MAX_ATTACHMENTS_PER_MESSAGE = 8;
  var CORTEX_AUTH_URL = `${DEFAULT_AUTH_URL}${AUTH_TOKEN_PATH}`;
  var CORTEX_REFRESH_URL = `${DEFAULT_AUTH_URL}${AUTH_REFRESH_PATH}`;
  var RECONNECT_BACKOFF_MS = [1e3, 2e3, 5e3, 1e4, 2e4, 3e4];

  // node_modules/@cortex-suite/sdk/dist/browser/generated/errors.js
  var GENERATED_ERROR_CATALOG = [
    { code: "auth_invalid", retryable: false, fatal: true },
    { code: "auth_expired", retryable: true, fatal: false },
    { code: "auth_refresh_failed", retryable: false, fatal: true },
    { code: "transport_connect_timeout", retryable: true, fatal: false },
    { code: "transport_send_timeout", retryable: true, fatal: false },
    { code: "transport_protocol_violation", retryable: false, fatal: true },
    { code: "unknown_session", retryable: false, fatal: true },
    { code: "session_open_timeout", retryable: true, fatal: false },
    { code: "session_terminal", retryable: false, fatal: true },
    { code: "resync_timeout", retryable: true, fatal: false },
    { code: "replay_unavailable", retryable: true, fatal: false },
    { code: "session_not_ready", retryable: true, fatal: false },
    { code: "file_api_unavailable", retryable: false, fatal: false },
    { code: "file_not_found", retryable: false, fatal: false },
    { code: "file_access_denied", retryable: false, fatal: false },
    { code: "file_expired", retryable: false, fatal: false },
    { code: "file_operation_failed", retryable: true, fatal: false },
    { code: "file_transport_unavailable", retryable: true, fatal: false },
    { code: "file_too_large", retryable: false, fatal: false },
    { code: "file_type_rejected", retryable: false, fatal: false },
    { code: "invalid_file_transfer", retryable: false, fatal: false },
    { code: "file_transfer_interrupted", retryable: true, fatal: false },
    { code: "file_upload_failed", retryable: true, fatal: false },
    { code: "file_download_failed", retryable: true, fatal: false },
    { code: "file_unavailable", retryable: true, fatal: false },
    { code: "too_many_attachments", retryable: false, fatal: false },
    { code: "invalid_attachment", retryable: false, fatal: false }
  ];

  // node_modules/@cortex-suite/sdk/dist/browser/errors.js
  var CortexError = class extends Error {
    constructor(code2, message, retryable, fatal) {
      super(message);
      this.name = "CortexError";
      this.code = code2;
      this.retryable = retryable;
      this.fatal = fatal;
    }
  };
  var CATALOG_MAP = new Map(GENERATED_ERROR_CATALOG.map((e) => [e.code, e]));
  function makeError(code2, message) {
    const entry = CATALOG_MAP.get(code2) ?? { code: code2, retryable: false, fatal: false };
    return new CortexError(entry.code, message, entry.retryable, entry.fatal);
  }
  function lookupError(code2) {
    return CATALOG_MAP.get(code2);
  }

  // node_modules/@cortex-suite/sdk/dist/browser/frontend-uuid.js
  var STORAGE_KEY = "cortex_frontend_uuid";
  var COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
  function getBrowserGlobal() {
    return globalThis;
  }
  function generateUuid() {
    const cryptoObj = getBrowserGlobal().crypto;
    if (cryptoObj && typeof cryptoObj.randomUUID === "function") {
      return cryptoObj.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === "x" ? r : r & 3 | 8;
      return v.toString(16);
    });
  }
  function readCookie(name) {
    const doc = getBrowserGlobal().document;
    if (!doc || typeof doc.cookie !== "string") {
      return null;
    }
    const prefix = `${name}=`;
    for (const part of doc.cookie.split(";")) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
    return null;
  }
  function writeCookie(name, value) {
    const doc = getBrowserGlobal().document;
    if (!doc) {
      return;
    }
    try {
      doc.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
    } catch {
    }
  }
  function ensureFrontendUuid() {
    const browserGlobal = getBrowserGlobal();
    const ls = browserGlobal.localStorage;
    if (ls) {
      try {
        const existing = ls.getItem(STORAGE_KEY);
        if (existing) {
          return existing;
        }
      } catch {
      }
    }
    const fromCookie = readCookie(STORAGE_KEY);
    if (fromCookie) {
      if (ls) {
        try {
          ls.setItem(STORAGE_KEY, fromCookie);
        } catch {
        }
      }
      return fromCookie;
    }
    if (!ls && !browserGlobal.document) {
      return void 0;
    }
    const generated = generateUuid();
    if (ls) {
      try {
        ls.setItem(STORAGE_KEY, generated);
      } catch {
      }
    }
    writeCookie(STORAGE_KEY, generated);
    return generated;
  }

  // node_modules/@cortex-suite/sdk/dist/browser/auth.js
  function parseJwtExp(token) {
    try {
      const parts = token.split(".");
      if (parts.length !== 3)
        return null;
      const payload = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const json = JSON.parse(atob(payload));
      const exp = json["exp"];
      if (typeof exp === "number")
        return exp * 1e3;
      return null;
    } catch {
      return null;
    }
  }
  function trimTrailingSlashes(value) {
    let end = value.length;
    while (end > 0 && value.charCodeAt(end - 1) === 47) {
      end--;
    }
    return value.slice(0, end);
  }
  async function exchangeApiKey(apiKey, fetchFn, authBaseUrl = DEFAULT_AUTH_URL, workerRef, frontendUuid, credentials) {
    const bodyPayload = {};
    if (workerRef)
      bodyPayload["worker_ref"] = workerRef;
    if (frontendUuid)
      bodyPayload["frontend_uuid"] = frontendUuid;
    if (credentials) {
      bodyPayload["login"] = credentials.login;
      bodyPayload["password"] = credentials.password;
    }
    const requestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `ApiKey ${apiKey}`,
        ...frontendUuid ? { "X-Cortex-Frontend-UUID": frontendUuid } : {}
      },
      ...Object.keys(bodyPayload).length ? { body: JSON.stringify(bodyPayload) } : {}
    };
    const res = await fetchFn(buildAuthEndpoint(authBaseUrl, AUTH_TOKEN_PATH), {
      ...requestInit
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const code2 = typeof body["error"] === "string" ? body["error"] : "auth_invalid";
      const message = typeof body["message"] === "string" ? body["message"] : "API key rejected";
      throw makeError(code2, message);
    }
    return res.json();
  }
  async function refreshAccessToken(refreshToken, fetchFn, authBaseUrl = DEFAULT_AUTH_URL) {
    const res = await fetchFn(buildAuthEndpoint(authBaseUrl, AUTH_REFRESH_PATH), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshToken}`
      }
    });
    if (!res.ok) {
      throw makeError("auth_refresh_failed", "Refresh token expired or invalid");
    }
    const body = await res.json();
    return body["access_token"];
  }
  function isTokenExpiringSoon(accessToken) {
    const expMs = parseJwtExp(accessToken);
    if (expMs === null)
      return false;
    return Date.now() > expMs - TOKEN_REFRESH_BUFFER_MS;
  }
  function normalizeAuthBaseUrl(authUrl) {
    let normalized = trimTrailingSlashes(authUrl);
    for (const knownPath of [AUTH_TOKEN_PATH, AUTH_REFRESH_PATH]) {
      if (normalized.endsWith(knownPath)) {
        const base2 = normalized.slice(0, -knownPath.length);
        console.warn(`[CortexSDK] authUrl must be a base URL (origin only), not a full endpoint. Received "${authUrl}" \u2014 "${knownPath}" has been stripped automatically. Pass the base URL only, e.g., "${base2}".`);
        normalized = base2;
        break;
      }
    }
    return normalized || DEFAULT_AUTH_URL;
  }
  function buildAuthEndpoint(authBaseUrl, path) {
    return `${normalizeAuthBaseUrl(authBaseUrl)}${path}`;
  }

  // node_modules/@cortex-suite/sdk/dist/browser/debug.js
  function readSdkDebugFlag() {
    try {
      return globalThis.localStorage?.getItem("cortex_debug") === "1";
    } catch {
      return false;
    }
  }
  function debugLog(enabled, message, data) {
    if (!enabled) {
      return;
    }
    if (data === void 0) {
      console.debug(message);
      return;
    }
    console.debug(message, data);
  }

  // node_modules/@cortex-suite/sdk/dist/browser/transport.js
  var BINARY_BUFFER_LIMIT = 1024 * 1024;
  function asCloseReason(reason) {
    if (typeof reason === "string")
      return reason;
    if (reason instanceof Uint8Array) {
      try {
        return new TextDecoder().decode(reason);
      } catch {
        return "";
      }
    }
    return "";
  }
  function buildOpenError(wsUrl, baseMessage, details = {}) {
    const suffix = [];
    if (typeof details.closeCode === "number")
      suffix.push(`close_code=${details.closeCode}`);
    if (details.closeReason)
      suffix.push(`close_reason=${details.closeReason}`);
    suffix.push(`ws_url=${wsUrl}`);
    const error2 = makeError("transport_open_failed", `${baseMessage} (${suffix.join(", ")})`);
    Object.assign(error2, { wsUrl, closeCode: details.closeCode, closeReason: details.closeReason, phase: details.phase });
    return error2;
  }
  function createTransport(WS, connectTimeoutMs, _isDebugEnabled = () => false) {
    let ws = null;
    let connectionGeneration = 0;
    const transport = {
      onText: null,
      onBinary: null,
      onClose: null,
      onError: null,
      open(wsUrl, accessToken) {
        return new Promise((resolve, reject) => {
          const socket = new WS(wsUrl, [WS_SUBPROTOCOL, `${WS_SUBPROTOCOL_JWT_PREFIX}${accessToken}`]);
          ws = socket;
          connectionGeneration++;
          if ("binaryType" in socket)
            socket.binaryType = "arraybuffer";
          let settled = false;
          let opened = false;
          let openErrorMessage = "WebSocket error";
          const timer = setTimeout(() => {
            socket.close();
            if (!settled) {
              settled = true;
              reject(makeError("transport_connect_timeout", `WebSocket connect timed out (ws_url=${wsUrl})`));
            }
          }, connectTimeoutMs);
          socket.onopen = () => {
            clearTimeout(timer);
            if (!settled) {
              opened = true;
              settled = true;
              resolve();
            }
          };
          socket.onerror = (event) => {
            const message = event instanceof Error ? event.message : "WebSocket error";
            openErrorMessage = message;
            if (opened)
              transport.onError?.(buildOpenError(wsUrl, message, { phase: "connected" }));
          };
          socket.onclose = (event) => {
            clearTimeout(timer);
            if (ws === socket) {
              ws = null;
              connectionGeneration++;
            }
            const reason = asCloseReason(event.reason);
            if (!opened && !settled) {
              settled = true;
              reject(buildOpenError(wsUrl, openErrorMessage, { closeCode: event.code, closeReason: reason, phase: "connect" }));
            }
            transport.onClose?.(event.code, reason);
          };
          socket.onmessage = (event) => {
            const data = event.data;
            if (typeof data === "string") {
              transport.onText?.(data);
              return;
            }
            if (data instanceof ArrayBuffer) {
              transport.onBinary?.(new Uint8Array(data));
              return;
            }
            if (ArrayBuffer.isView(data)) {
              transport.onBinary?.(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
              return;
            }
            if (typeof Blob !== "undefined" && data instanceof Blob) {
              void data.arrayBuffer().then((buffer) => transport.onBinary?.(new Uint8Array(buffer)));
            }
          };
        });
      },
      async sendJson(message, timeoutMs) {
        const socket = ws;
        if (!socket)
          throw makeError("transport_send_timeout", "No open connection");
        await sendWithTimeout(() => socket.send(JSON.stringify(message)), timeoutMs);
      },
      async sendBinary(data, timeoutMs) {
        const socket = ws;
        if (!socket)
          throw makeError("file_transfer_interrupted", "No open connection");
        const generation = connectionGeneration;
        const deadline = Date.now() + timeoutMs;
        while (socket.bufferedAmount > BINARY_BUFFER_LIMIT) {
          if (ws !== socket || generation !== connectionGeneration)
            throw makeError("file_transfer_interrupted", "Connection closed while waiting for binary backpressure");
          if (Date.now() >= deadline)
            throw makeError("transport_send_timeout", "Binary send backpressure timed out");
          await new Promise((resolve) => setTimeout(resolve, 10));
        }
        if (ws !== socket || generation !== connectionGeneration)
          throw makeError("file_transfer_interrupted", "Connection closed before binary send");
        await sendWithTimeout(() => socket.send(data), Math.max(1, deadline - Date.now()));
      },
      close(code2 = 1e3, reason = "disconnect", silent = false) {
        const socket = ws;
        ws = null;
        connectionGeneration++;
        if (socket && silent) {
          socket.onmessage = () => {
          };
          socket.onclose = () => {
          };
          socket.onerror = () => {
          };
        }
        socket?.close(code2, reason);
      }
    };
    return transport;
  }
  function sendWithTimeout(send, timeoutMs) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(makeError("transport_send_timeout", "Send timed out")), timeoutMs);
      try {
        send();
        clearTimeout(timer);
        resolve();
      } catch (error2) {
        clearTimeout(timer);
        reject(makeError("transport_send_timeout", String(error2)));
      }
    });
  }

  // node_modules/@cortex-suite/sdk/dist/browser/liveness.js
  function createLiveness(transport, pingIntervalMs, pongTimeoutMs, staleThresholdMs, callbacks) {
    let pingTimer = null;
    let pongTimer = null;
    let lastPongMs = Date.now();
    let pendingHeartbeatId = null;
    let running = false;
    function generateId() {
      return `hb_${Math.random().toString(36).slice(2, 10)}`;
    }
    function sendPing() {
      if (!running)
        return;
      if (Date.now() - lastPongMs > staleThresholdMs) {
        callbacks.onStale();
        return;
      }
      const heartbeatId = generateId();
      pendingHeartbeatId = heartbeatId;
      const sessionId = callbacks.getSessionId();
      const envelope = {
        type: "system::ping",
        schema: SCHEMA_VERSION,
        payload: {
          heartbeat_id: heartbeatId,
          channel_id: callbacks.getChannelId()
        },
        ts: (/* @__PURE__ */ new Date()).toISOString()
      };
      if (sessionId)
        envelope["session_id"] = sessionId;
      transport.sendJson(envelope, 5e3).catch(() => {
      });
      pongTimer = setTimeout(() => {
        if (pendingHeartbeatId === heartbeatId && running) {
          if (Date.now() - lastPongMs > staleThresholdMs) {
            callbacks.onStale();
          }
        }
      }, pongTimeoutMs);
      pingTimer = setTimeout(sendPing, pingIntervalMs);
    }
    return {
      start() {
        running = true;
        lastPongMs = Date.now();
        pingTimer = setTimeout(sendPing, pingIntervalMs);
      },
      stop() {
        running = false;
        if (pingTimer !== null) {
          clearTimeout(pingTimer);
          pingTimer = null;
        }
        if (pongTimer !== null) {
          clearTimeout(pongTimer);
          pongTimer = null;
        }
        pendingHeartbeatId = null;
      },
      handlePong(heartbeatId) {
        if (heartbeatId === pendingHeartbeatId) {
          pendingHeartbeatId = null;
          lastPongMs = Date.now();
          if (pongTimer !== null) {
            clearTimeout(pongTimer);
            pongTimer = null;
          }
        }
      }
    };
  }

  // node_modules/@cortex-suite/sdk/dist/browser/files.js
  var FILE_REF_PATTERN = /^sf_[A-Za-z0-9][A-Za-z0-9_-]*$/;
  var ATTACHMENT_KEYS = /* @__PURE__ */ new Set(["file_ref", "filename", "content_type", "size"]);
  var FILE_DESCRIPTOR_KEYS = [
    "filename",
    "content_type",
    "size",
    "scope_type",
    "scope_id",
    "status",
    "created_at",
    "updated_at",
    "expires_at"
  ];
  var OWNER_ROLES = /* @__PURE__ */ new Set(["user", "assistant", "operator", "system"]);
  var DIRECTIONS = /* @__PURE__ */ new Set(["inbound", "outbound", "internal"]);
  var STATES = /* @__PURE__ */ new Set(["available", "expired", "deleted", "quarantined"]);
  var MESSAGE_REF_KINDS = /* @__PURE__ */ new Set(["client_msg_id", "turn"]);
  var INTERNAL_VALUE_PREFIXES = ["fi_", "sn_"];
  function requireSessionFileRef(value, context = "file_ref") {
    if (typeof value !== "string" || !FILE_REF_PATTERN.test(value)) {
      throw makeError("file_operation_failed", `${context} must be a canonical sf_ file_ref`);
    }
    return value;
  }
  function normalizeSessionFileAttachments(attachments) {
    if (!Array.isArray(attachments)) {
      throw makeError("invalid_attachment", "attachments must be an array");
    }
    if (attachments.length > MAX_ATTACHMENTS_PER_MESSAGE) {
      throw makeError("too_many_attachments", `At most ${MAX_ATTACHMENTS_PER_MESSAGE} file(s) may be attached per message.`);
    }
    const seen = /* @__PURE__ */ new Set();
    return attachments.map((attachment, index) => {
      const normalized = normalizeAttachment(attachment, index);
      const fileRef = normalized["file_ref"];
      if (seen.has(fileRef)) {
        throw makeError("invalid_attachment", `attachments[${index}] duplicates ${fileRef}`);
      }
      seen.add(fileRef);
      return normalized;
    });
  }
  function normalizeAttachment(attachment, index) {
    if (typeof attachment === "string") {
      return { file_ref: requireAttachmentRef(attachment, `attachments[${index}]`) };
    }
    if (!attachment || typeof attachment !== "object" || Array.isArray(attachment)) {
      throw makeError("invalid_attachment", `attachments[${index}] must be a file_ref or attachment object`);
    }
    const record = attachment;
    const unsupported = Object.keys(record).filter((key) => !ATTACHMENT_KEYS.has(key));
    if (unsupported.length > 0) {
      throw makeError("invalid_attachment", `attachments[${index}] contains unsupported fields: ${unsupported.join(", ")}`);
    }
    const normalized = {
      file_ref: requireAttachmentRef(record["file_ref"], `attachments[${index}].file_ref`)
    };
    for (const key of ["filename", "content_type"]) {
      if (record[key] !== void 0) {
        if (typeof record[key] !== "string") {
          throw makeError("invalid_attachment", `attachments[${index}].${key} must be a string`);
        }
        normalized[key] = record[key];
      }
    }
    if (record["size"] !== void 0) {
      if (typeof record["size"] !== "number" || !Number.isFinite(record["size"]) || record["size"] < 0) {
        throw makeError("invalid_attachment", `attachments[${index}].size must be a non-negative number`);
      }
      normalized["size"] = record["size"];
    }
    return normalized;
  }
  function requireAttachmentRef(value, context) {
    if (typeof value !== "string" || !FILE_REF_PATTERN.test(value)) {
      throw makeError("invalid_attachment", `${context} must be a canonical sf_ file_ref`);
    }
    return value;
  }
  function parsePublicAttachment(value) {
    if (!value || typeof value !== "object" || Array.isArray(value))
      return null;
    const record = value;
    const fileRef = record["file_ref"];
    const filename = record["filename"];
    const contentType = record["content_type"];
    const size = record["size"];
    const ownerRole = record["owner_role"];
    const direction = record["direction"];
    const state = record["state"];
    if (typeof fileRef !== "string" || !FILE_REF_PATTERN.test(fileRef))
      return null;
    if (!isNonEmptyString(filename) || !isNonEmptyString(contentType))
      return null;
    if (typeof size !== "number" || !Number.isSafeInteger(size) || size < 0)
      return null;
    if (typeof ownerRole !== "string" || !OWNER_ROLES.has(ownerRole))
      return null;
    if (typeof direction !== "string" || !DIRECTIONS.has(direction))
      return null;
    if (typeof state !== "string" || !STATES.has(state))
      return null;
    const descriptor = {
      file_ref: fileRef,
      filename,
      content_type: contentType,
      size,
      owner_role: ownerRole,
      direction,
      state
    };
    const messageRef = record["message_ref"];
    const messageRefKind = record["message_ref_kind"];
    if (messageRef !== void 0 && messageRef !== null) {
      if (!isPublicIdentity(messageRef))
        return null;
      descriptor.message_ref = messageRef;
    }
    if (messageRefKind !== void 0 && messageRefKind !== null) {
      if (typeof messageRefKind !== "string" || !MESSAGE_REF_KINDS.has(messageRefKind))
        return null;
      descriptor.message_ref_kind = messageRefKind;
    }
    return descriptor;
  }
  function isNonEmptyString(value) {
    return typeof value === "string" && value.length > 0;
  }
  function isPublicIdentity(value) {
    return isNonEmptyString(value) && !INTERNAL_VALUE_PREFIXES.some((prefix) => value.startsWith(prefix));
  }
  function messageFileBinding(message) {
    const payload = message.payload ?? {};
    if (message.type === "chat::answer") {
      return {
        ownerRole: "assistant",
        direction: "outbound",
        messageRefKind: "turn",
        messageRef: turnIdentity(payload)
      };
    }
    if (message.type === "chat::echo" && payload["role"] !== "user")
      return null;
    if (message.type === "chat::echo" || message.type === "chat::message") {
      const meta = asRecord(payload["meta"]);
      const clientMsgId = meta?.["client_msg_id"];
      return {
        ownerRole: "user",
        direction: "inbound",
        messageRefKind: "client_msg_id",
        messageRef: typeof clientMsgId === "string" && clientMsgId ? clientMsgId : null
      };
    }
    return null;
  }
  function turnIdentity(payload) {
    const turn = payload["turn"];
    if (typeof turn === "number" && Number.isSafeInteger(turn) && turn >= 0)
      return String(turn);
    return null;
  }
  function parseMessageAttachments(message) {
    const meta = asRecord(message.payload?.["meta"]);
    const raw = meta?.["attachments"];
    const binding = messageFileBinding(message);
    if (!Array.isArray(raw) || !binding || binding.messageRef === null)
      return [];
    const seen = /* @__PURE__ */ new Set();
    const result = [];
    for (const item of raw) {
      if (result.length >= MAX_ATTACHMENTS_PER_MESSAGE)
        break;
      const descriptor = parsePublicAttachment(item);
      if (!descriptor || seen.has(descriptor.file_ref) || !belongsToMessage(descriptor, binding))
        continue;
      seen.add(descriptor.file_ref);
      result.push(descriptor);
    }
    return result;
  }
  function belongsToMessage(descriptor, binding) {
    return descriptor.owner_role === binding.ownerRole && descriptor.direction === binding.direction && descriptor.message_ref_kind === binding.messageRefKind && descriptor.message_ref === binding.messageRef;
  }
  function sanitizeMessageAttachments(message) {
    const meta = asRecord(message.payload?.["meta"]);
    if (meta && "attachments" in meta) {
      meta["attachments"] = parseMessageAttachments(message);
    }
    return message;
  }
  function parsePublicFileRef(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw makeError("file_operation_failed", "File API response contained an invalid descriptor");
    }
    const record = value;
    const result = {
      file_ref: requireSessionFileRef(record["file_ref"], "File API response file_ref")
    };
    for (const key of FILE_DESCRIPTOR_KEYS) {
      if (record[key] !== void 0)
        result[key] = record[key];
    }
    return result;
  }
  function parsePublicFileList(value) {
    const record = requireFileListRecord(value);
    return { files: record["files"].map(parsePublicFileRef), total: record["total"] };
  }
  function parseSessionFileList(value) {
    const record = requireFileListRecord(value);
    const files = record["files"].map((item) => {
      const descriptor = parsePublicAttachment(item);
      if (!descriptor)
        throw makeError("file_operation_failed", "File list response contained an invalid descriptor");
      return descriptor;
    });
    return { files, total: record["total"] };
  }
  function requireFileListRecord(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw makeError("file_operation_failed", "File list response must be an object");
    }
    const record = value;
    if (!Array.isArray(record["files"]) || typeof record["total"] !== "number") {
      throw makeError("file_operation_failed", "File list response is missing files or total");
    }
    return record;
  }
  function asRecord(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  }

  // node_modules/@cortex-suite/sdk/dist/browser/session.js
  var TERMINAL_STATES = /* @__PURE__ */ new Set([
    "COMPLETED",
    "FAILED",
    "STOPPED",
    "TIMEOUT",
    "CANCELLED"
  ]);
  var LIFECYCLE_STATE_MAP = {
    active: "ACTIVE",
    waiting: "WAITING",
    completed: "COMPLETED",
    failed: "FAILED",
    stopped: "STOPPED",
    timeout: "TIMEOUT",
    cancelled: "CANCELLED"
  };
  function createSession(callbacks) {
    let _sessionId = null;
    let _sessionState = "CREATED";
    let _lastSeq = 0;
    let _transport = null;
    let _sendTimeoutMs = 1e4;
    let _tenantId = null;
    let _opened = false;
    function setSessionState(next) {
      if (TERMINAL_STATES.has(_sessionState) && _sessionState !== next) {
        return;
      }
      _sessionState = next;
    }
    function updateSessionStateFromMessage(msg) {
      if (msg.type === "sandbox::snapshot") {
        const state = typeof msg.payload["state"] === "string" ? msg.payload["state"].toLowerCase() : null;
        if (state === "waiting") {
          setSessionState("WAITING");
        }
        return;
      }
      if (msg.type === "sandbox::lifecycle") {
        const status2 = typeof msg.payload["status"] === "string" ? msg.payload["status"].toLowerCase() : null;
        if (status2 && status2 in LIFECYCLE_STATE_MAP) {
          setSessionState(LIFECYCLE_STATE_MAP[status2]);
        }
        return;
      }
      if (msg.type === "system::error") {
        const code2 = typeof msg.payload["code"] === "string" ? msg.payload["code"] : "session_terminal";
        if (lookupError(code2)?.fatal) {
          setSessionState("FAILED");
        }
      }
    }
    function send(envelope) {
      if (!_transport)
        return Promise.reject(new Error("No transport"));
      return _transport.sendJson(envelope, _sendTimeoutMs);
    }
    function reset() {
      _sessionId = null;
      _sessionState = "CREATED";
      _lastSeq = 0;
      _tenantId = null;
      _opened = false;
    }
    function buildEnvelope(type, payload) {
      const env = {
        type,
        schema: SCHEMA_VERSION,
        payload,
        ts: (/* @__PURE__ */ new Date()).toISOString()
      };
      if (_sessionId)
        env["session_id"] = _sessionId;
      return env;
    }
    function makeClientMsgId2(prefix) {
      const cryptoRef = globalThis.crypto;
      if (cryptoRef && typeof cryptoRef.randomUUID === "function") {
        return `${prefix}_${cryptoRef.randomUUID()}`;
      }
      return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    }
    function buildMessagePayload(content, attachments, meta) {
      if (typeof content !== "string" && (!Array.isArray(content) || !content.every((item) => typeof item === "string"))) {
        throw makeError("transport_protocol_violation", "chat::message content must be a string or array of strings");
      }
      const payload = {
        content: typeof content === "string" ? [content] : [...content],
        role: "user"
      };
      const combinedMeta = {};
      if (meta)
        Object.assign(combinedMeta, meta);
      const requested = attachments ?? combinedMeta["attachments"];
      delete combinedMeta["attachments"];
      if (requested !== void 0 && requested !== null) {
        const normalized = normalizeSessionFileAttachments(requested);
        if (normalized.length > 0)
          combinedMeta["attachments"] = normalized;
      }
      if (Object.keys(combinedMeta).length > 0)
        payload["meta"] = combinedMeta;
      return payload;
    }
    function isPlainObject(value) {
      return typeof value === "object" && value !== null && !Array.isArray(value);
    }
    function validateEscalationReply(escalationId, waitToken, action, content) {
      if (typeof escalationId !== "string" || escalationId.trim() === "") {
        throw makeError("transport_protocol_violation", "escalationId is required");
      }
      if (typeof waitToken !== "string" || waitToken.trim() === "") {
        throw makeError("transport_protocol_violation", "waitToken is required");
      }
      if (action !== "continue" && action !== "operator_input" && action !== "reply_user") {
        throw makeError("transport_protocol_violation", `Unsupported escalation reply action: ${action}`);
      }
      if (action === "continue" && content === void 0) {
        return;
      }
      if (typeof content === "string") {
        return;
      }
      if (isPlainObject(content)) {
        return;
      }
      throw makeError("transport_protocol_violation", `content must be a string or object for escalation action ${action}`);
    }
    function buildEscalationReplyPayload(escalationId, waitToken, action, content, meta) {
      validateEscalationReply(escalationId, waitToken, action, content);
      const payload = {
        escalation_id: escalationId.trim(),
        action,
        wait_token: waitToken.trim()
      };
      if (content !== void 0) {
        payload["content"] = content;
      }
      if (meta !== void 0) {
        payload["meta"] = meta;
      }
      return payload;
    }
    function handleSystemError(payload) {
      const code2 = typeof payload["code"] === "string" ? payload["code"] : "session_terminal";
      const message = typeof payload["message"] === "string" ? payload["message"] : "Runtime error";
      const entry = lookupError(code2);
      const fatal = entry?.fatal ?? false;
      const err = makeError(code2, message);
      if (fatal) {
        callbacks.onFatalError(err);
      }
    }
    return {
      setTenantId(tenantId) {
        const normalized = typeof tenantId === "string" ? tenantId.trim() : "";
        _tenantId = normalized || null;
      },
      setTransport(transport, sendTimeoutMs) {
        _transport = transport;
        _sendTimeoutMs = sendTimeoutMs;
      },
      reset,
      get sessionId() {
        return _sessionId;
      },
      get sessionState() {
        return _sessionState;
      },
      get lastSeq() {
        return _lastSeq;
      },
      sendInit(bootstrap) {
        _sessionId = null;
        _opened = false;
        _sessionState = "INITIALIZING";
        const envelope = {
          type: "system::init",
          schema: SCHEMA_VERSION,
          payload: bootstrap,
          meta: { client_msg_id: makeClientMsgId2("cli_init") },
          ts: (/* @__PURE__ */ new Date()).toISOString()
        };
        if (_tenantId)
          envelope["tenant_id"] = _tenantId;
        return send(envelope);
      },
      sendResync() {
        return send(buildEnvelope("system::resync", { last_seq: _lastSeq }));
      },
      sendStop() {
        return send(buildEnvelope("sandbox::stop", {}));
      },
      async sendChatMessage(content, attachments, meta) {
        return send(buildEnvelope("chat::message", buildMessagePayload(content, attachments, meta)));
      },
      sendEscalationReply(escalationId, waitToken, action, content, meta) {
        return send(buildEnvelope("escalation::reply", buildEscalationReplyPayload(escalationId, waitToken, action, content, meta)));
      },
      sendHumanAssistanceReply(payload) {
        return send(buildEnvelope("human_assistance::reply", payload));
      },
      sendSystemTrigger(content, attachments) {
        const payload = { content };
        if (attachments && attachments.length > 0) {
          payload["meta"] = { attachments };
        }
        return send(buildEnvelope("system::trigger", payload));
      },
      sendTrigger(payload) {
        return send({
          type: "system::trigger",
          schema: SCHEMA_VERSION,
          payload: payload || {},
          meta: { client_msg_id: makeClientMsgId2("cli_trigger") },
          ts: (/* @__PURE__ */ new Date()).toISOString()
        });
      },
      handleIncoming(data) {
        let msg;
        try {
          msg = JSON.parse(data);
        } catch {
          return;
        }
        this.handleMessage(msg);
      },
      handleMessage(msg) {
        if (!_opened) {
          if (msg.type === "system::opened") {
            if (!msg.session_id) {
              callbacks.onFatalError(makeError("transport_protocol_violation", "system::opened requires session_id"));
              return;
            }
            _sessionId = msg.session_id;
            _opened = true;
            if (!TERMINAL_STATES.has(_sessionState)) {
              _sessionState = "ACTIVE";
            }
          } else if (msg.type !== "system::error" && msg.type !== "system::auth") {
            callbacks.onFatalError(makeError("transport_protocol_violation", `Received ${msg.type} before system::opened`));
            return;
          }
        }
        if (typeof msg.seq === "number" && msg.seq > _lastSeq) {
          _lastSeq = msg.seq;
        }
        updateSessionStateFromMessage(msg);
        if (msg.type === "system::error") {
          handleSystemError(msg.payload);
        }
        callbacks.onMessage(msg);
      }
    };
  }

  // node_modules/@cortex-suite/sdk/dist/browser/human-assistance.js
  var ID = /^[A-Za-z0-9_.:-]{1,128}$/;
  var DEADLINE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  var MAX_REQUESTS = 64;
  var TERMINAL = /* @__PURE__ */ new Set(["resolved", "expired", "revoked", "delivery_failed", "cancelled"]);
  var STATUSES = /* @__PURE__ */ new Set(["reply_accepted", "reply_rejected", ...TERMINAL]);
  var REASONS = /* @__PURE__ */ new Set(["unauthorized", "duplicate", "invalid_answer", "late", "not_admitted"]);
  function object(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function keys(value, required, optional = []) {
    return required.every((key) => key in value) && Object.keys(value).every((key) => required.includes(key) || optional.includes(key));
  }
  function id(value) {
    return typeof value === "string" && ID.test(value);
  }
  function request(value) {
    if (!object(value) || !keys(value, ["version", "request_id", "question", "options", "allow_text", "deadline_at", "status"]) || value["version"] !== 1 || !id(value["request_id"]) || value["status"] !== "pending" || typeof value["question"] !== "string" || !value["question"].trim() || value["question"].length > 4096 || typeof value["allow_text"] !== "boolean" || !Array.isArray(value["options"]) || value["options"].length > 32 || !value["options"].length && !value["allow_text"] || typeof value["deadline_at"] !== "string" || !DEADLINE.test(value["deadline_at"]) || !Number.isFinite(Date.parse(value["deadline_at"])))
      return null;
    const seen = /* @__PURE__ */ new Set();
    for (const option of value["options"]) {
      if (!object(option) || !keys(option, ["id", "label"]) || !id(option["id"]) || typeof option["label"] !== "string" || !option["label"].trim() || option["label"].length > 256 || seen.has(option["id"]))
        return null;
      seen.add(option["id"]);
    }
    return value;
  }
  function status(value) {
    if (!object(value) || !keys(value, ["version", "request_id", "status"], ["client_reply_id", "reason"]) || value["version"] !== 1 || !id(value["request_id"]) || typeof value["status"] !== "string" || !STATUSES.has(value["status"]))
      return null;
    if (value["status"] === "reply_accepted" || value["status"] === "reply_rejected") {
      if (!id(value["client_reply_id"]))
        return null;
    } else if ("client_reply_id" in value)
      return null;
    if (value["status"] === "reply_rejected") {
      if (typeof value["reason"] !== "string" || !REASONS.has(value["reason"]))
        return null;
    } else if ("reason" in value)
      return null;
    return value;
  }
  var HumanAssistanceInbox = class {
    constructor() {
      this.entries = /* @__PURE__ */ new Map();
      this.terminalBeforeRequest = /* @__PURE__ */ new Set();
      this.terminalOverflow = false;
      this.submissions = /* @__PURE__ */ new Map();
    }
    clear() {
      this.entries.clear();
      this.terminalBeforeRequest.clear();
      this.terminalOverflow = false;
      this.submissions.clear();
    }
    rememberTerminal(requestId) {
      if (this.terminalBeforeRequest.has(requestId))
        return;
      if (this.terminalBeforeRequest.size >= MAX_REQUESTS) {
        this.terminalOverflow = true;
        return;
      }
      this.terminalBeforeRequest.add(requestId);
    }
    requests() {
      return [...this.entries.values()].filter((entry) => entry.state === "pending").map((entry) => structuredClone(entry.request));
    }
    handle(msg, currentSessionId) {
      if (!currentSessionId || msg.schema !== "1.0" || msg.session_id !== void 0 && msg.session_id !== currentSessionId)
        return null;
      if (msg.type === "human_assistance::request") {
        const parsed = request(msg.payload);
        if (!parsed)
          return null;
        if (this.terminalOverflow || this.terminalBeforeRequest.has(parsed.request_id))
          return null;
        const old = this.entries.get(parsed.request_id);
        if (old)
          return null;
        if (this.entries.size >= MAX_REQUESTS) {
          const terminal = [...this.entries].find(([, entry]) => TERMINAL.has(entry.state));
          if (terminal) {
            this.rememberTerminal(terminal[0]);
            this.entries.delete(terminal[0]);
          }
        }
        if (this.entries.size >= MAX_REQUESTS)
          return null;
        this.entries.set(parsed.request_id, { request: structuredClone(parsed), state: "pending", seenStatuses: /* @__PURE__ */ new Set() });
        return { type: "human_assistance::request", payload: structuredClone(parsed) };
      }
      if (msg.type === "human_assistance::status") {
        const parsed = status(msg.payload);
        if (!parsed)
          return null;
        const entry = this.entries.get(parsed.request_id);
        if (!entry) {
          if (TERMINAL.has(parsed.status))
            this.rememberTerminal(parsed.request_id);
          return null;
        }
        if (TERMINAL.has(entry.state))
          return null;
        const signature = `${parsed.status}:${parsed.client_reply_id ?? ""}:${parsed.reason ?? ""}`;
        if (entry.seenStatuses.has(signature))
          return null;
        entry.seenStatuses.add(signature);
        if (TERMINAL.has(parsed.status))
          entry.state = parsed.status;
        return { type: "human_assistance::status", payload: { ...parsed } };
      }
      return null;
    }
    reply(options) {
      if (!object(options) || !keys(options, ["requestId", "clientReplyId", "action"], ["optionId", "text"]))
        throw makeError("transport_protocol_violation", "Invalid HA reply fields");
      const entry = this.entries.get(options.requestId);
      if (!id(options.requestId) || !id(options.clientReplyId) || !entry || entry.state !== "pending")
        throw makeError("transport_protocol_violation", "Unknown or inactive HA request");
      if (Date.now() >= Date.parse(entry.request.deadline_at))
        throw makeError("transport_protocol_violation", "HA request expired");
      const hasOption = options.optionId !== void 0;
      const hasText = options.text !== void 0;
      if (hasOption && (!id(options.optionId) || !entry.request.options.some((item) => item.id === options.optionId)) || hasText && (typeof options.text !== "string" || !options.text.trim() || options.text.length > 4096 || !entry.request.allow_text) || options.action === "answer" && !hasOption && !hasText || options.action === "refuse" && (hasOption || hasText) || options.action !== "answer" && options.action !== "refuse")
        throw makeError("transport_protocol_violation", "Invalid HA answer");
      const payload = {
        version: 1,
        request_id: options.requestId,
        client_reply_id: options.clientReplyId,
        action: options.action
      };
      if (hasOption)
        payload["option_id"] = options.optionId;
      if (hasText)
        payload["text"] = options.text;
      const fingerprint = JSON.stringify(payload);
      const old = this.submissions.get(options.clientReplyId);
      if (old && old !== fingerprint)
        throw makeError("transport_protocol_violation", "clientReplyId reused with different answer");
      this.submissions.set(options.clientReplyId, fingerprint);
      return payload;
    }
  };

  // node_modules/@cortex-suite/sdk/dist/browser/upload.js
  function createUploadSource(file, options = {}) {
    if (typeof file === "string")
      throw makeError("file_type_rejected", "File paths require the Node entry point");
    const blob = file instanceof Blob ? file : file instanceof ArrayBuffer ? new Blob([file]) : new Blob([Uint8Array.from(file).buffer]);
    const named = file;
    const fileName = typeof named.name === "string" ? named.name : void 0;
    return {
      filename: options.filename ?? fileName ?? "upload",
      contentType: blob.type || options.contentType || "application/octet-stream",
      size: blob.size,
      async *chunks(chunkBytes) {
        for (let offset = 0; offset < blob.size; offset += chunkBytes) {
          yield new Uint8Array(await blob.slice(offset, offset + chunkBytes).arrayBuffer());
        }
      },
      async cleanup() {
      }
    };
  }

  // node_modules/@cortex-suite/sdk/dist/browser/file-transfer.js
  var MAGIC = new Uint8Array([67, 70, 84, 49]);
  var HEADER_BYTES = 24;
  var TRANSFER_ID = /^ft_[0-9a-f]{32}$/;
  var SHA256 = /^[0-9a-f]{64}$/;
  var FORBIDDEN_KEYS = /* @__PURE__ */ new Set([
    "file_id",
    "snapshot_id",
    "blob_ref",
    "storage_key",
    "ticket",
    "upload_ticket",
    "delivery_ticket",
    "file_link_secret",
    "instance_id",
    "url",
    "download_url",
    "upload_url",
    "download_mint_url",
    "upload_path"
  ]);
  var IDENTITY_KEY = /(?:^|_)(?:id|ref|token|secret)$/;
  var INTERNAL_IDENTITY_PREFIXES = ["fi_", "sn_"];
  var FILE_RESPONSE_TYPES = /* @__PURE__ */ new Set(["file::upload.ready", "file::upload.complete", "file::download.ready", "file::download.complete", "file::list.result"]);
  function encodeCft1(transferId, sequence, payload) {
    if (!TRANSFER_ID.test(transferId))
      throw makeError("invalid_file_transfer", "Invalid CFT1 transfer_id");
    if (!Number.isInteger(sequence) || sequence < 0 || sequence > 4294967295)
      throw makeError("invalid_file_transfer", "Invalid CFT1 sequence");
    const frame = new Uint8Array(HEADER_BYTES + payload.byteLength);
    frame.set(MAGIC, 0);
    for (let index = 0; index < 16; index++)
      frame[4 + index] = Number.parseInt(transferId.slice(3 + index * 2, 5 + index * 2), 16);
    new DataView(frame.buffer).setUint32(20, sequence, false);
    frame.set(payload, HEADER_BYTES);
    return frame;
  }
  function decodeCft1(frame) {
    if (frame.byteLength < HEADER_BYTES)
      throw makeError("invalid_file_transfer", "CFT1 frame is shorter than its header");
    if (!MAGIC.every((value, index) => frame[index] === value))
      throw makeError("invalid_file_transfer", "Invalid CFT1 magic");
    let hex = "";
    for (const value of frame.subarray(4, 20))
      hex += value.toString(16).padStart(2, "0");
    return { transferId: `ft_${hex}`, sequence: new DataView(frame.buffer, frame.byteOffset, frame.byteLength).getUint32(20, false), payload: frame.subarray(HEADER_BYTES) };
  }
  var FileTransferManager = class {
    constructor(transport, sendTimeoutMs) {
      this.transport = transport;
      this.sendTimeoutMs = sendTimeoutMs;
      this.pending = /* @__PURE__ */ new Map();
      this.uploads = /* @__PURE__ */ new Map();
      this.downloads = /* @__PURE__ */ new Map();
    }
    async upload(sessionId, source, sha256) {
      if (sha256 !== void 0 && !SHA256.test(sha256))
        throw makeError("invalid_file_transfer", "sha256 must be 64 lowercase hex characters");
      let activeTransferId;
      try {
        const payload = { filename: source.filename, content_type: source.contentType, size: source.size };
        if (sha256)
          payload["sha256"] = sha256;
        const ready = await this.request(sessionId, "file::upload.prepare", "file::upload.ready", payload);
        assertSafePublicControl(ready.payload);
        const transferId = requireTransferId(ready.payload["transfer_id"]);
        activeTransferId = transferId;
        const chunkBytes = requirePositiveInteger(ready.payload["chunk_bytes"], "chunk_bytes");
        const maxBytes = requirePositiveInteger(ready.payload["max_bytes"], "max_bytes");
        if (source.size > 0 && chunkBytes > maxBytes)
          throw makeError("invalid_file_transfer", "chunk_bytes exceeds max_bytes");
        if (source.size > maxBytes)
          throw makeError("file_too_large", "File exceeds server max_bytes");
        this.uploads.set(transferId, null);
        let sequence = 0;
        for await (const chunk of source.chunks(chunkBytes)) {
          this.throwUploadError(transferId);
          if (chunk.byteLength === 0)
            continue;
          if (sequence > 4294967295)
            throw makeError("invalid_file_transfer", "CFT1 sequence overflow");
          await this.transport.sendBinary(encodeCft1(transferId, sequence, chunk), this.sendTimeoutMs);
          this.throwUploadError(transferId);
          sequence++;
        }
        this.throwUploadError(transferId);
        const complete = await this.request(sessionId, "file::upload.commit", "file::upload.complete", { transfer_id: transferId }, transferId);
        assertSafePublicControl(complete.payload);
        if (requireTransferId(complete.payload["transfer_id"]) !== transferId)
          throw makeError("invalid_file_transfer", "Upload completion transfer_id mismatch");
        return requireSessionFileRef(complete.payload["file_ref"], "Upload completion file_ref");
      } finally {
        if (activeTransferId)
          this.uploads.delete(activeTransferId);
        await source.cleanup();
      }
    }
    async download(sessionId, fileRef) {
      let resolveDownload;
      let rejectDownload;
      const result = new Promise((resolve, reject) => {
        resolveDownload = resolve;
        rejectDownload = reject;
      });
      await this.request(sessionId, "file::download.prepare", "file::download.ready", { file_ref: requireSessionFileRef(fileRef) }, void 0, (ready) => {
        assertSafePublicControl(ready.payload);
        const transferId = requireTransferId(ready.payload["transfer_id"]);
        const size = requireNonNegativeInteger(ready.payload["size"], "size");
        requirePositiveInteger(ready.payload["chunk_bytes"], "chunk_bytes");
        const contentType = typeof ready.payload["content_type"] === "string" ? ready.payload["content_type"] : "application/octet-stream";
        this.downloads.set(transferId, { expectedSequence: 0, declaredSize: size, receivedSize: 0, chunks: [], contentType, completeReceived: false, resolve: resolveDownload, reject: rejectDownload });
      });
      return result;
    }
    async list(sessionId) {
      const result = await this.request(sessionId, "file::list", "file::list.result", {});
      assertSafePublicControl(result.payload);
      return parseSessionFileList(result.payload);
    }
    handleMessage(message) {
      if (FILE_RESPONSE_TYPES.has(message.type)) {
        try {
          assertSafePublicControl(message.payload);
          if (message.type === "file::download.complete") {
            this.handleDownloadComplete(message.payload);
            return true;
          }
          const clientMsgId2 = message.meta?.["client_msg_id"];
          if (typeof clientMsgId2 !== "string")
            throw makeError("invalid_file_transfer", `${message.type} missing meta.client_msg_id`);
          const pending2 = this.pending.get(clientMsgId2);
          if (!pending2 || pending2.expectedType !== message.type)
            throw makeError("invalid_file_transfer", `Uncorrelated ${message.type}`);
          pending2.onResponse?.(message);
          this.pending.delete(clientMsgId2);
          clearTimeout(pending2.timer);
          pending2.resolve(message);
        } catch (error3) {
          this.rejectRelevant(message, asError(error3));
        }
        return true;
      }
      if (message.type !== "system::error")
        return false;
      const clientMsgId = message.meta?.["client_msg_id"];
      const transferId = message.payload["transfer_id"];
      const pending = typeof clientMsgId === "string" ? this.pending.get(clientMsgId) : void 0;
      const hasTransfer = typeof transferId === "string" && (this.uploads.has(transferId) || this.downloads.has(transferId));
      if (!pending && !hasTransfer)
        return false;
      if (pending?.transferId && transferId !== void 0 && pending.transferId !== transferId) {
        pending.reject(makeError("invalid_file_transfer", "Error correlation fields disagree"));
        return true;
      }
      const code2 = typeof message.payload["code"] === "string" ? message.payload["code"] : "invalid_file_transfer";
      const text3 = typeof message.payload["message"] === "string" ? message.payload["message"] : "File operation failed";
      const error2 = makeError(code2, text3);
      if (pending && typeof clientMsgId === "string") {
        this.pending.delete(clientMsgId);
        clearTimeout(pending.timer);
        pending.reject(error2);
      }
      if (typeof transferId === "string")
        this.rejectTransfer(transferId, error2);
      return true;
    }
    handleBinary(frame) {
      let decoded;
      try {
        decoded = decodeCft1(frame);
      } catch {
        this.abortAll(makeError("invalid_file_transfer", "Malformed inbound CFT1 frame"));
        return;
      }
      const state = this.downloads.get(decoded.transferId);
      if (!state) {
        this.abortAll(makeError("invalid_file_transfer", `Unknown inbound transfer_id: ${decoded.transferId}`));
        return;
      }
      if (decoded.sequence !== state.expectedSequence) {
        this.rejectTransfer(decoded.transferId, makeError("invalid_file_transfer", "Download sequence mismatch"));
        return;
      }
      if (state.receivedSize + decoded.payload.byteLength > state.declaredSize) {
        this.rejectTransfer(decoded.transferId, makeError("file_download_failed", "Download exceeds declared size"));
        return;
      }
      state.chunks.push(decoded.payload.slice());
      state.receivedSize += decoded.payload.byteLength;
      state.expectedSequence++;
      this.finishDownloadIfReady(decoded.transferId, state);
    }
    abortAll(error2 = makeError("file_transfer_interrupted", "File transfer interrupted by connection close")) {
      for (const [id2, pending] of this.pending) {
        clearTimeout(pending.timer);
        pending.reject(error2);
        this.pending.delete(id2);
      }
      for (const id2 of Array.from(this.downloads.keys()))
        this.rejectTransfer(id2, error2);
      for (const transferId of this.uploads.keys())
        this.uploads.set(transferId, error2);
    }
    request(sessionId, type, expectedType, payload, transferId, onResponse) {
      const clientMsgId = makeClientMsgId(type);
      const response = new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pending.delete(clientMsgId);
          reject(makeError("file_transport_unavailable", `${type} response timed out`));
        }, this.sendTimeoutMs);
        this.pending.set(clientMsgId, { expectedType, transferId, resolve, reject, timer, onResponse });
      });
      const envelope = { type, schema: SCHEMA_VERSION, session_id: sessionId, payload, meta: { client_msg_id: clientMsgId }, ts: (/* @__PURE__ */ new Date()).toISOString() };
      void this.transport.sendJson(envelope, this.sendTimeoutMs).catch((error2) => {
        const pending = this.pending.get(clientMsgId);
        if (!pending)
          return;
        this.pending.delete(clientMsgId);
        clearTimeout(pending.timer);
        pending.reject(asError(error2));
      });
      return response;
    }
    handleDownloadComplete(payload) {
      const transferId = requireTransferId(payload["transfer_id"]);
      const state = this.downloads.get(transferId);
      if (!state)
        return;
      state.completeReceived = true;
      this.finishDownloadIfReady(transferId, state);
    }
    finishDownloadIfReady(transferId, state) {
      if (!state.completeReceived)
        return;
      if (state.receivedSize !== state.declaredSize) {
        this.rejectTransfer(transferId, makeError("file_download_failed", "Download size mismatch"));
        return;
      }
      this.downloads.delete(transferId);
      state.resolve(new Blob(state.chunks.map((chunk) => Uint8Array.from(chunk).buffer), { type: state.contentType }));
    }
    rejectRelevant(message, error2) {
      const clientMsgId = message.meta?.["client_msg_id"];
      if (typeof clientMsgId === "string") {
        const pending = this.pending.get(clientMsgId);
        if (pending) {
          this.pending.delete(clientMsgId);
          clearTimeout(pending.timer);
          pending.reject(error2);
        }
      }
      const transferId = message.payload["transfer_id"];
      if (typeof transferId === "string")
        this.rejectTransfer(transferId, error2);
    }
    rejectTransfer(transferId, error2) {
      const download = this.downloads.get(transferId);
      if (download) {
        this.downloads.delete(transferId);
        download.reject(error2);
      }
      if (this.uploads.has(transferId))
        this.uploads.set(transferId, error2);
      for (const [clientMsgId, pending] of this.pending) {
        if (pending.transferId === transferId) {
          this.pending.delete(clientMsgId);
          clearTimeout(pending.timer);
          pending.reject(error2);
        }
      }
    }
    throwUploadError(transferId) {
      const error2 = this.uploads.get(transferId);
      if (error2)
        throw error2;
    }
  };
  function assertSafePublicControl(value, identityField = false) {
    if (typeof value === "string") {
      if (identityField && INTERNAL_IDENTITY_PREFIXES.some((prefix) => value.startsWith(prefix))) {
        throw makeError("invalid_file_transfer", "Internal File Layer identity leaked");
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => assertSafePublicControl(item, identityField));
      return;
    }
    if (!value || typeof value !== "object")
      return;
    for (const [key, nested] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(key))
        throw makeError("invalid_file_transfer", `Forbidden public field: ${key}`);
      assertSafePublicControl(nested, IDENTITY_KEY.test(key));
    }
  }
  function requireTransferId(value) {
    if (typeof value !== "string" || !TRANSFER_ID.test(value))
      throw makeError("invalid_file_transfer", "Invalid transfer_id");
    return value;
  }
  function requirePositiveInteger(value, name) {
    if (!Number.isInteger(value) || value <= 0)
      throw makeError("invalid_file_transfer", `${name} must be a positive integer`);
    return value;
  }
  function requireNonNegativeInteger(value, name) {
    if (!Number.isInteger(value) || value < 0)
      throw makeError("invalid_file_transfer", `${name} must be a non-negative integer`);
    return value;
  }
  function makeClientMsgId(type) {
    return `cli_file_${type.replace(/[^a-z]+/g, "_")}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  }
  function asError(value) {
    return value instanceof Error ? value : makeError("invalid_file_transfer", String(value));
  }

  // node_modules/@cortex-suite/sdk/dist/browser/client.js
  function summarizeSendPayload(payload) {
    return {
      contentKind: Array.isArray(payload.content) ? "array" : typeof payload.content,
      contentLength: Array.isArray(payload.content) ? payload.content.length : void 0,
      hasAttachments: Boolean(payload.attachments?.length),
      attachmentCount: payload.attachments?.length ?? 0,
      metaKeys: payload.meta ? Object.keys(payload.meta) : [],
      clientMsgId: payload.meta && typeof payload.meta.client_msg_id === "string" ? payload.meta.client_msg_id : void 0
    };
  }
  var CortexClient = class {
    constructor(options, platform) {
      this._messageHandlers = /* @__PURE__ */ new Set();
      this._humanAssistanceHandlers = /* @__PURE__ */ new Set();
      this._humanAssistance = new HumanAssistanceInbox();
      this._channelState = "CLOSED";
      this._accessToken = null;
      this._refreshToken = null;
      this._wsUrl = null;
      this._cpApiUrl = null;
      this._sessionMeta = null;
      this._sessionContext = null;
      this._bootstrapMeta = null;
      this._authRequired = false;
      this._channelId = `ch_${Math.random().toString(36).slice(2, 10)}`;
      this._reconnectAttempt = 0;
      this._disconnectRequested = false;
      this._debugEnabled = false;
      this._connectPromise = null;
      this._sessionOpenWaiter = null;
      this._sessionOpenTimer = null;
      this._suppressNextReconnect = false;
      this._loginInFlight = false;
      this._liveness = null;
      this._tokenRefreshTimer = null;
      this._pendingDelayCancels = /* @__PURE__ */ new Set();
      this._reconnectLoopPromise = null;
      const authUrl = normalizeAuthBaseUrl(options.authUrl ?? DEFAULT_AUTH_URL);
      this._options = {
        connectTimeout: DEFAULT_CONNECT_TIMEOUT_MS,
        sessionOpenTimeout: DEFAULT_SESSION_OPEN_TIMEOUT_MS,
        sendTimeout: DEFAULT_SEND_TIMEOUT_MS,
        resyncTimeout: DEFAULT_RESYNC_TIMEOUT_MS,
        pingInterval: DEFAULT_PING_INTERVAL_MS,
        pongTimeout: DEFAULT_PONG_TIMEOUT_MS,
        staleThreshold: DEFAULT_STALE_THRESHOLD_MS,
        debug: false,
        ...options,
        authUrl
      };
      this._platform = platform;
      this._debugEnabled = options.debug === true || readSdkDebugFlag();
      this._transport = createTransport(platform.WS, this._options.connectTimeout, () => this._debugEnabled);
      this._session = createSession({
        onMessage: (msg) => this._handleSessionMessage(msg),
        onFatalError: (err) => this._handleSessionFatalError(err)
      });
      this._fileTransfers = new FileTransferManager(this._transport, this._options.sendTimeout);
      this._transport.onText = (data) => {
        let message;
        try {
          message = JSON.parse(data);
        } catch {
          return;
        }
        if (!message || typeof message !== "object" || Array.isArray(message))
          return;
        if (message.type === "human_assistance::request" || message.type === "human_assistance::status") {
          const event = this._humanAssistance.handle(message, this._session.sessionId);
          if (event)
            for (const handler of this._humanAssistanceHandlers)
              handler(event);
          return;
        }
        if (!this._fileTransfers.handleMessage(message))
          this._session.handleMessage(sanitizeMessageAttachments(message));
      };
      this._transport.onBinary = (data) => this._fileTransfers.handleBinary(data);
      this._transport.onClose = (code2, reason) => this._handleClose(code2, reason);
      this._transport.onError = () => {
      };
    }
    get sessionState() {
      return this._session.sessionState;
    }
    get channelState() {
      return this._channelState;
    }
    get sessionId() {
      return this._session.sessionId;
    }
    get sessionMeta() {
      return this._sessionMeta;
    }
    get sessionContext() {
      return this._sessionContext;
    }
    get accessToken() {
      return this._accessToken;
    }
    get cpApiUrl() {
      return this._cpApiUrl;
    }
    onMessage(handler) {
      this._messageHandlers.add(handler);
      return () => {
        this._messageHandlers.delete(handler);
      };
    }
    onHumanAssistance(handler) {
      this._humanAssistanceHandlers.add(handler);
      return () => {
        this._humanAssistanceHandlers.delete(handler);
      };
    }
    get humanAssistanceRequests() {
      return this._humanAssistance.requests();
    }
    connect() {
      if (this._isSessionReady()) {
        return Promise.resolve();
      }
      if (this._connectPromise) {
        return this._connectPromise;
      }
      this._connectPromise = this._connectInternal().catch((error2) => {
        this._cleanupFailedConnect();
        throw error2;
      }).finally(() => {
        this._connectPromise = null;
      });
      return this._connectPromise;
    }
    async disconnect() {
      this._disconnectRequested = true;
      this._stopBackgroundActivity();
      this._fileTransfers.abortAll();
      this._humanAssistance.clear();
      this._resetConnectionRuntimeState();
      this._transport.close();
    }
    async sendMessage(options) {
      debugLog(this._debugEnabled, "[sdk] CortexClient.sendMessage start", summarizeSendPayload(options));
      this._requireActiveSessionId();
      await this._session.sendChatMessage(options.content, options.attachments, options.meta);
      debugLog(this._debugEnabled, "[sdk] CortexClient.sendMessage done");
    }
    /**
     * Sign in to a login_required worker over HTTPS (/auth/token); credentials never use the WebSocket.
     * Dispatches system::auth accepted/denied locally, then opens the authenticated session.
     */
    async sendLogin(credentials) {
      const preAuthRefreshToken = this._refreshToken;
      if (!this._authRequired || this._session.sessionId || !preAuthRefreshToken || this._loginInFlight) {
        throw makeError("invalid_state", "Sign-in is only valid while the worker requires it");
      }
      this._loginInFlight = true;
      try {
        let response;
        try {
          response = await exchangeApiKey(this._options.apiKey, this._platform.fetchFn, this._options.authUrl, this._options.workerRef, ensureFrontendUuid(), credentials);
        } catch (error2) {
          if (!this._isCurrentPreAuth(preAuthRefreshToken))
            throw error2;
          this._dispatchLocalAuth("denied");
          if (error2.code === "access_denied")
            return;
          throw error2;
        }
        if (!this._isCurrentPreAuth(preAuthRefreshToken)) {
          throw makeError("invalid_state", "Sign-in was superseded by a new connection");
        }
        if (response.auth_required === true || !asRecord2(response.runtime_bootstrap)) {
          this._dispatchLocalAuth("denied");
          throw makeError("transport_protocol_violation", "Sign-in did not return a runtime bootstrap");
        }
        await this._openAuthenticatedSession(response);
      } finally {
        this._loginInFlight = false;
      }
    }
    setDebugLoggingEnabled(enabled) {
      this._debugEnabled = enabled || readSdkDebugFlag();
    }
    async replyEscalation(options) {
      this._requireActiveSessionId();
      await this._session.sendEscalationReply(options.escalationId, options.waitToken, options.action, options.content, options.meta);
    }
    async replyHumanAssistance(options) {
      this._requireActiveSessionId();
      const payload = this._humanAssistance.reply(options);
      await this._session.sendHumanAssistanceReply(payload);
    }
    async uploadFile(file, options = {}) {
      return this._uploadSessionSource(createUploadSource(file, options), options);
    }
    async uploadAttachment(file) {
      return this.uploadFile(file);
    }
    async downloadFile(fileRef, options = {}) {
      if (!this._accessToken)
        throw makeError("auth_invalid", "Not connected");
      const canonicalFileRef = requireSessionFileRef(fileRef);
      const scope = options.scope ?? "session";
      if (scope === "session") {
        return this._fileTransfers.download(this._requireActiveSessionId(options.sessionId), canonicalFileRef);
      }
      let url;
      if (scope === "project") {
        if (options.projectId === void 0) {
          throw makeError("file_operation_failed", "projectId is required for project file download");
        }
        url = `${this._requireCpApiUrl()}/api/workspace/projects/${encodeURIComponent(String(options.projectId))}/files/${encodeURIComponent(canonicalFileRef)}/download/`;
      } else {
        throw makeError("file_operation_failed", `Unsupported file scope: ${scope}`);
      }
      const res = await this._request(url, "GET");
      if (typeof res.blob === "function") {
        return res.blob();
      }
      if (typeof res.arrayBuffer === "function") {
        return new Blob([await res.arrayBuffer()]);
      }
      throw makeError("file_operation_failed", "File API response does not expose bytes");
    }
    async listFiles(options = {}) {
      if (!this._accessToken)
        throw makeError("auth_invalid", "Not connected");
      const scope = options.scope ?? "session";
      if (scope === "session")
        return this._fileTransfers.list(this._requireActiveSessionId(options.sessionId));
      const query = {
        limit: options.limit ?? 50,
        offset: options.offset ?? 0,
        include_trashed: String(options.includeTrashed ?? false)
      };
      let url;
      if (scope === "project") {
        if (options.projectId === void 0) {
          throw makeError("file_operation_failed", "projectId is required for project file list");
        }
        url = `${this._requireCpApiUrl()}/api/workspace/projects/${encodeURIComponent(String(options.projectId))}/files/`;
      } else {
        throw makeError("file_operation_failed", `Unsupported file scope: ${scope}`);
      }
      const body = await this._requestJson(withQueryParams(url, query));
      return parsePublicFileList(body);
    }
    async promoteFile(fileRef, options) {
      if (!this._accessToken)
        throw makeError("auth_invalid", "Not connected");
      const canonicalFileRef = requireSessionFileRef(fileRef);
      const url = `${this._requireCpApiUrl()}/api/workspace/projects/${encodeURIComponent(String(options.projectId))}/files/${encodeURIComponent(canonicalFileRef)}/promote/`;
      const body = await this._requestJson(url, "POST");
      return parsePublicFileRef(body);
    }
    async stop() {
      this._requireActiveSessionId();
      await this._session.sendStop();
    }
    async _connectInternal() {
      this._disconnectRequested = false;
      this._reconnectAttempt = 0;
      this._stopBackgroundActivity();
      this._resetSessionRuntimeState();
      this._channelState = "CLOSED";
      const authResponse = await exchangeApiKey(this._options.apiKey, this._platform.fetchFn, this._options.authUrl, this._options.workerRef, ensureFrontendUuid());
      this._accessToken = authResponse.access_token;
      this._refreshToken = authResponse.refresh_token;
      this._wsUrl = authResponse.ws_url;
      this._cpApiUrl = normalizeOptionalBaseUrl(authResponse.cp_api_url);
      if (authResponse.auth_required === true) {
        this._authRequired = true;
        await this._openChannel();
        this._session.setTransport(this._transport, this._options.sendTimeout);
        this._startLiveness();
        this._scheduleTokenRefresh();
        return;
      }
      const normalResponse = authResponse;
      this._bootstrapMeta = asRecord2(asRecord2(normalResponse.runtime_bootstrap?.trigger_payload)?.meta);
      this._sessionMeta = this._bootstrapMeta;
      await this._openChannel();
      this._session.setTransport(this._transport, this._options.sendTimeout);
      const openWaiter = this._createSessionOpenWaiter();
      await this._session.sendInit(normalResponse.runtime_bootstrap);
      await openWaiter;
      this._startLiveness();
      this._scheduleTokenRefresh();
    }
    _isCurrentPreAuth(preAuthRefreshToken) {
      return !this._disconnectRequested && this._authRequired && !this._session.sessionId && this._refreshToken === preAuthRefreshToken;
    }
    _dispatchLocalAuth(state) {
      this._dispatchMessage({ type: "system::auth", schema: "1.0", payload: { state }, ts: (/* @__PURE__ */ new Date()).toISOString() });
    }
    async _openAuthenticatedSession(response) {
      this._stopBackgroundActivity();
      this._accessToken = response.access_token;
      this._refreshToken = response.refresh_token;
      this._wsUrl = response.ws_url;
      this._cpApiUrl = normalizeOptionalBaseUrl(response.cp_api_url) ?? this._cpApiUrl;
      this._authRequired = false;
      this._fileTransfers.abortAll();
      this._transport.close(1e3, "reauthenticated", true);
      this._channelState = "CLOSED";
      this._dispatchLocalAuth("accepted");
      this._bootstrapMeta = asRecord2(asRecord2(response.runtime_bootstrap.trigger_payload)?.meta);
      this._sessionMeta = this._bootstrapMeta;
      try {
        await this._openChannel();
        this._session.setTransport(this._transport, this._options.sendTimeout);
        const openWaiter = this._createSessionOpenWaiter();
        await this._session.sendInit(response.runtime_bootstrap);
        await openWaiter;
      } catch (error2) {
        this._cleanupFailedConnect();
        throw error2;
      }
      this._startLiveness();
      this._scheduleTokenRefresh();
    }
    async _openChannel() {
      if (!this._wsUrl || !this._accessToken)
        throw new Error("Auth not completed");
      this._suppressNextReconnect = false;
      this._channelState = "CONNECTING";
      await this._transport.open(this._wsUrl, this._accessToken);
      this._channelState = "OPEN";
      this._reconnectAttempt = 0;
    }
    _startLiveness() {
      this._liveness?.stop();
      this._liveness = createLiveness(this._transport, this._options.pingInterval, this._options.pongTimeout, this._options.staleThreshold, {
        onStale: () => this._handleStale(),
        getSessionId: () => this._session.sessionId,
        getChannelId: () => this._channelId
      });
      this._liveness.start();
    }
    _createSessionOpenWaiter() {
      const waiter = createDeferred();
      this._sessionOpenWaiter = waiter;
      this._clearSessionOpenTimer();
      this._sessionOpenTimer = setTimeout(() => {
        this._rejectSessionOpen(makeError("session_open_timeout", "Session did not open after system::init"));
        this._closeTransportWithoutReconnect(1e3, "session_open_timeout");
      }, this._options.sessionOpenTimeout);
      return waiter.promise;
    }
    _clearSessionOpenTimer() {
      if (this._sessionOpenTimer !== null) {
        clearTimeout(this._sessionOpenTimer);
        this._sessionOpenTimer = null;
      }
    }
    _clearSessionOpenWaiter() {
      this._clearSessionOpenTimer();
      this._sessionOpenWaiter = null;
    }
    _resolveSessionOpen() {
      if (!this._sessionOpenWaiter) {
        return;
      }
      const waiter = this._sessionOpenWaiter;
      this._clearSessionOpenWaiter();
      waiter.resolve();
    }
    _rejectSessionOpen(error2) {
      if (!this._sessionOpenWaiter) {
        return;
      }
      const waiter = this._sessionOpenWaiter;
      this._clearSessionOpenWaiter();
      waiter.reject(error2);
    }
    _handleStale() {
      if (this._channelState === "STALE" || this._channelState === "RECONNECTING")
        return;
      this._channelState = "STALE";
      this._liveness?.stop();
      this._transport.close(1001, "stale");
    }
    _handleClose(code2, reason) {
      this._fileTransfers.abortAll();
      if (this._disconnectRequested)
        return;
      if (this._channelState === "AUTH_FAILED")
        return;
      if (this._suppressNextReconnect) {
        this._suppressNextReconnect = false;
        this._channelState = "CLOSED";
        return;
      }
      if (this._authRequired && !this._session.sessionId) {
        this._authRequired = false;
        this._channelState = "CLOSED";
        this._stopBackgroundActivity();
        return;
      }
      if (this._sessionOpenWaiter) {
        this._rejectSessionOpen(code2 === 4001 ? makeError("auth_invalid", "Session open failed during authentication") : makeError("transport_protocol_violation", reason ? `Connection closed before session opened (${reason})` : "Connection closed before session opened"));
        this._channelState = code2 === 4001 ? "AUTH_FAILED" : "CLOSED";
        this._stopBackgroundActivity();
        return;
      }
      if (code2 === 4001) {
        this._channelState = "AUTH_FAILED";
        this._stopBackgroundActivity();
        return;
      }
      this._channelState = "RECONNECTING";
      if (!this._reconnectLoopPromise) {
        this._reconnectLoopPromise = this._reconnectLoop().finally(() => {
          this._reconnectLoopPromise = null;
        });
      }
    }
    _handleSessionMessage(msg) {
      if (msg.type === "system::pong" && typeof msg.payload["heartbeat_id"] === "string") {
        this._liveness?.handlePong(msg.payload["heartbeat_id"]);
        return;
      }
      if (msg.type === "system::opened") {
        const sessionContext = extractSessionContext(msg);
        this._sessionContext = sessionContext;
        this._sessionMeta = mergeLegacySessionMeta(this._bootstrapMeta, sessionContext);
        this._resolveSessionOpen();
      } else if (msg.type === "system::error" && this._sessionOpenWaiter) {
        const code2 = typeof msg.payload["code"] === "string" ? msg.payload["code"] : "session_not_ready";
        const message = typeof msg.payload["message"] === "string" ? msg.payload["message"] : "Session open failed";
        this._rejectSessionOpen(makeError(code2, message));
      }
      this._dispatchMessage(msg);
    }
    _handleSessionFatalError(err) {
      this._fileTransfers.abortAll();
      this._rejectSessionOpen(err);
      this._channelState = "AUTH_FAILED";
      this._stopBackgroundActivity();
      this._transport.close();
      this._dispatchMessage({
        type: "system::error",
        schema: "1.0",
        session_id: this._session.sessionId ?? "",
        payload: { code: err.code ?? "transport_protocol_violation", message: err.message },
        ts: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    async _reconnectLoop() {
      while (!this._shouldStopReconnect()) {
        const backoffMs = RECONNECT_BACKOFF_MS[Math.min(this._reconnectAttempt, RECONNECT_BACKOFF_MS.length - 1)] ?? 3e4;
        this._reconnectAttempt++;
        const backoffDelay = this._createCancelableDelay(backoffMs);
        const backoffElapsed = await backoffDelay.promise;
        if (backoffElapsed === CANCELLED || this._shouldStopReconnect()) {
          break;
        }
        try {
          await this._maybeRefreshToken();
        } catch {
          this._channelState = "AUTH_FAILED";
          return;
        }
        try {
          await this._openChannel();
        } catch {
          continue;
        }
        this._session.setTransport(this._transport, this._options.sendTimeout);
        const resyncTimeout = this._createCancelableDelay(this._options.resyncTimeout);
        try {
          const resyncOutcome = await Promise.race([
            this._session.sendResync().then(() => "resynced"),
            resyncTimeout.promise.then((outcome) => outcome === CANCELLED ? "cancelled" : "timed_out")
          ]);
          if (resyncOutcome === "cancelled") {
            return;
          }
          if (resyncOutcome === "timed_out") {
            throw makeError("resync_timeout", "Resync timed out");
          }
        } catch {
          this._transport.close();
          continue;
        } finally {
          resyncTimeout.cancel();
        }
        this._startLiveness();
        this._scheduleTokenRefresh();
        return;
      }
    }
    async _maybeRefreshToken() {
      const refreshToken = this._refreshToken;
      if (!refreshToken)
        throw makeError("auth_refresh_failed", "No refresh token");
      if (!this._accessToken || isTokenExpiringSoon(this._accessToken)) {
        const accessToken = await refreshAccessToken(refreshToken, this._platform.fetchFn, this._options.authUrl);
        if (this._refreshToken === refreshToken)
          this._accessToken = accessToken;
      }
    }
    _scheduleTokenRefresh() {
      this._stopTokenRefreshTimer();
      if (!this._accessToken)
        return;
      this._tokenRefreshTimer = setInterval(async () => {
        const refreshToken = this._refreshToken;
        if (this._accessToken && isTokenExpiringSoon(this._accessToken) && refreshToken) {
          try {
            const accessToken = await refreshAccessToken(refreshToken, this._platform.fetchFn, this._options.authUrl);
            if (this._refreshToken === refreshToken)
              this._accessToken = accessToken;
          } catch {
          }
        }
      }, TOKEN_REFRESH_BUFFER_MS / 2);
    }
    _stopTokenRefreshTimer() {
      if (this._tokenRefreshTimer !== null) {
        clearInterval(this._tokenRefreshTimer);
        this._tokenRefreshTimer = null;
      }
    }
    _stopBackgroundActivity() {
      this._liveness?.stop();
      this._stopTokenRefreshTimer();
      this._cancelPendingDelays();
    }
    _dispatchMessage(message) {
      try {
        this._options.onMessage(message);
      } catch {
      }
      const handlers = Array.from(this._messageHandlers);
      for (const handler of handlers) {
        try {
          handler(message);
        } catch {
        }
      }
    }
    _cleanupFailedConnect() {
      this._stopBackgroundActivity();
      this._resetConnectionRuntimeState();
      this._closeTransportWithoutReconnect();
    }
    _isSessionReady() {
      return this._channelState === "OPEN" && this._sessionContext !== null && this._session.sessionId !== null;
    }
    _shouldStopReconnect() {
      return this._disconnectRequested || this._channelState === "AUTH_FAILED";
    }
    _createCancelableDelay(ms) {
      let settled = false;
      let resolveDelay = () => {
      };
      const promise = new Promise((resolve) => {
        resolveDelay = resolve;
      });
      const cancel = () => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        this._pendingDelayCancels.delete(cancel);
        resolveDelay(CANCELLED);
      };
      const timer = setTimeout(() => {
        if (settled)
          return;
        settled = true;
        this._pendingDelayCancels.delete(cancel);
        resolveDelay(true);
      }, ms);
      this._pendingDelayCancels.add(cancel);
      return { promise, cancel };
    }
    _cancelPendingDelays() {
      for (const cancel of Array.from(this._pendingDelayCancels)) {
        cancel();
      }
    }
    _resetSessionRuntimeState() {
      this._clearSessionOpenWaiter();
      this._session.reset();
      this._sessionContext = null;
      this._sessionMeta = null;
      this._bootstrapMeta = null;
      this._authRequired = false;
    }
    _resetConnectionRuntimeState() {
      this._resetSessionRuntimeState();
      this._channelState = "CLOSED";
      this._accessToken = null;
      this._refreshToken = null;
      this._wsUrl = null;
      this._cpApiUrl = null;
    }
    _closeTransportWithoutReconnect(code2, reason) {
      this._suppressNextReconnect = true;
      this._transport.close(code2, reason);
    }
    _requireActiveSessionId(sessionId) {
      const effectiveSessionId = sessionId ?? this.sessionId;
      if (!effectiveSessionId || !this._isSessionReady()) {
        throw makeError("session_not_ready", "Session is not ready");
      }
      return effectiveSessionId;
    }
    _requireSessionId(sessionId) {
      const effectiveSessionId = sessionId ?? this.sessionId;
      if (!effectiveSessionId) {
        throw makeError("session_not_ready", "Session is not ready");
      }
      return effectiveSessionId;
    }
    _requireCpApiUrl() {
      if (!this._cpApiUrl) {
        throw makeError("file_api_unavailable", "Control Plane file API is unavailable");
      }
      return this._cpApiUrl;
    }
    async _uploadSessionSource(source, options = {}) {
      let delegated = false;
      try {
        if (!this._accessToken)
          throw makeError("auth_invalid", "Not connected");
        const sessionId = this._requireActiveSessionId(options.sessionId);
        delegated = true;
        return await this._fileTransfers.upload(sessionId, source, options.sha256);
      } finally {
        if (!delegated)
          await source.cleanup();
      }
    }
    async _requestJson(url, method = "GET") {
      const res = await this._request(url, method);
      const body = await res.json();
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw makeError("file_operation_failed", "File API returned a non-object response");
      }
      return body;
    }
    async _request(url, method) {
      if (!this._accessToken)
        throw makeError("auth_invalid", "Not connected");
      const res = await this._platform.fetchFn(url, {
        method,
        headers: { Authorization: `Bearer ${this._accessToken}` }
      });
      if (!res.ok) {
        throw mapFileResponseError(res.status);
      }
      return res;
    }
  };
  var CANCELLED = Symbol("cancelled");
  function normalizeOptionalBaseUrl(url) {
    if (typeof url !== "string" || url.trim() === "")
      return null;
    return url.replace(/\/$/, "");
  }
  function asRecord2(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return null;
    }
    return value;
  }
  function asNullableString(value) {
    if (typeof value !== "string") {
      return null;
    }
    const normalized = value.trim();
    return normalized === "" ? null : normalized;
  }
  function extractSessionContext(message) {
    const payload = asRecord2(message.payload) ?? {};
    const identity = asRecord2(payload["identity"]);
    const correspondent = asRecord2(payload["correspondent"]);
    const sessionId = message.session_id;
    if (!sessionId) {
      throw makeError("transport_protocol_violation", "system::opened missing session_id");
    }
    return {
      sessionId,
      status: asNullableString(payload["status"]) ?? "initializing",
      executionMode: asNullableString(payload["execution_mode"]) ?? "production",
      artifactId: asNullableString(payload["artifact_id"]),
      artifactKind: asNullableString(payload["artifact_kind"]),
      runMode: asNullableString(payload["run_mode"]),
      identity: identity ? {
        tenantId: asNullableString(identity["tenant_id"]),
        projectId: asNullableString(identity["project_id"]),
        deploymentId: asNullableString(identity["deployment_id"]),
        releaseId: asNullableString(identity["release_id"]),
        userId: asNullableString(identity["user_id"]),
        userUuid: asNullableString(identity["user_uuid"]),
        actorKind: asNullableString(identity["actor_kind"]),
        actorRef: asNullableString(identity["actor_ref"])
      } : null,
      correspondent: correspondent && asNullableString(correspondent["name"]) ? {
        kind: asNullableString(correspondent["kind"]),
        id: asNullableString(correspondent["id"]),
        name: asNullableString(correspondent["name"]),
        title: asNullableString(correspondent["title"]),
        subtitle: asNullableString(correspondent["subtitle"]),
        avatarUrl: asNullableString(correspondent["avatar_url"])
      } : null
    };
  }
  function mergeLegacySessionMeta(bootstrapMeta, sessionContext) {
    const merged = { ...bootstrapMeta ?? {} };
    if (sessionContext.correspondent) {
      merged["chat_correspondent"] = {
        kind: sessionContext.correspondent.kind ?? void 0,
        id: sessionContext.correspondent.id ?? void 0,
        name: sessionContext.correspondent.name,
        title: sessionContext.correspondent.title ?? void 0,
        subtitle: sessionContext.correspondent.subtitle ?? void 0,
        avatar_url: sessionContext.correspondent.avatarUrl ?? void 0
      };
    }
    if (sessionContext.identity) {
      merged["identity"] = {
        tenant_id: sessionContext.identity.tenantId,
        project_id: sessionContext.identity.projectId,
        deployment_id: sessionContext.identity.deploymentId,
        release_id: sessionContext.identity.releaseId,
        user_id: sessionContext.identity.userId,
        user_uuid: sessionContext.identity.userUuid,
        actor_kind: sessionContext.identity.actorKind,
        actor_ref: sessionContext.identity.actorRef
      };
    }
    return merged;
  }
  function withQueryParams(url, params) {
    const parsed = new URL(url);
    for (const [key, value] of Object.entries(params)) {
      parsed.searchParams.set(key, String(value));
    }
    return parsed.toString();
  }
  function mapFileResponseError(status2) {
    if (status2 === 401)
      return makeError("auth_invalid", "File API authentication failed");
    if (status2 === 403)
      return makeError("file_access_denied", "File access denied");
    if (status2 === 404)
      return makeError("file_not_found", "File not found");
    if (status2 === 410)
      return makeError("file_expired", "File expired");
    return makeError("file_operation_failed", `File operation failed with status ${status2}`);
  }
  function createDeferred() {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }

  // node_modules/@cortex-suite/sdk/dist/browser/index.js
  function makePlatform(_options) {
    return {
      WS: WebSocket,
      fetchFn: (url, init) => fetch(url, init)
    };
  }
  var CortexBrowserClient = class extends CortexClient {
    constructor(options) {
      super(options, makePlatform(options));
    }
  };

  // src/errors.ts
  var WidgetError = class extends Error {
    constructor(code2, message, cause) {
      super(message);
      this.name = "WidgetError";
      this.code = code2;
      this.cause = cause;
    }
  };
  function createWidgetError(code2, message, cause) {
    return new WidgetError(code2, message, cause);
  }
  function toWidgetError(error2, fallbackCode = "widget_error", fallbackMessage = "Unexpected widget error") {
    if (error2 instanceof WidgetError) {
      return {
        code: error2.code,
        message: error2.message,
        cause: error2.cause
      };
    }
    if (error2 instanceof Error) {
      const carriedCode = readStringProp(error2, "code");
      return {
        code: carriedCode ?? fallbackCode,
        message: error2.message,
        cause: error2
      };
    }
    return {
      code: fallbackCode,
      message: fallbackMessage,
      cause: error2
    };
  }
  function readStringProp(obj, key) {
    if (obj && typeof obj === "object" && key in obj) {
      const value = obj[key];
      if (typeof value === "string" && value.trim()) {
        return value;
      }
    }
    return void 0;
  }

  // src/icons.ts
  var ICONS = {
    "paperclip": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4.5 3a2.5 2.5 0 0 1 5 0v9a1.5 1.5 0 0 1-3 0V5a.5.5 0 0 1 1 0v7a.5.5 0 0 0 1 0V3a1.5 1.5 0 1 0-3 0v9a2.5 2.5 0 0 0 5 0V5a.5.5 0 0 1 1 0v7a3.5 3.5 0 1 1-7 0z"/></svg>`,
    "send-fill": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471z"/></svg>`,
    "arrow-up": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5"/></svg>`,
    "arrow-up-short": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5"/></svg>`,
    "reply-fill": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.921 11.9 1.353 8.62a.719.719 0 0 1 0-1.238L5.921 4.1A.716.716 0 0 1 7 4.719V6c1.5 0 6 0 7 8-2.5-4.5-7-4-7-4v1.281c0 .56-.606.898-1.079.62z"/></svg>`,
    "arrow-clockwise": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/></svg>`,
    "plus-lg": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 2.5a.5.5 0 0 1 .5.5v4.5H13a.5.5 0 0 1 0 1H8.5V13a.5.5 0 0 1-1 0V8.5H3a.5.5 0 0 1 0-1h4.5V3a.5.5 0 0 1 .5-.5"/></svg>`,
    "three-dots": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/></svg>`,
    "pin": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.174-.646 1.479-.126.125-.25.224-.354.298v4.431l.078.048c.203.127.476.314.751.555C12.36 7.775 13 8.527 13 9.5a.5.5 0 0 1-.5.5h-4v4.5c0 .276-.224 1.5-.5 1.5s-.5-1.224-.5-1.5V10h-4a.5.5 0 0 1-.5-.5c0-.973.64-1.725 1.17-2.189.276-.24.548-.428.752-.555L5 6.708V2.277a3 3 0 0 1-.354-.298C4.342 1.674 4 1.179 4 .5a.5.5 0 0 1 .146-.354M5.08 1c.07.162.186.329.334.477.17.17.37.294.586.365V7.3l-.318.16a3 3 0 0 0-.852.577c-.247.216-.505.504-.667.858h7.674c-.162-.354-.42-.642-.667-.858a3 3 0 0 0-.852-.578L10 7.3V1.842a1.8 1.8 0 0 0 .586-.365c.148-.148.264-.315.334-.477z"/></svg>`,
    "pin-fill": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.174-.646 1.479-.126.125-.25.224-.354.298v4.431l.078.048c.203.127.476.314.751.555C12.36 7.775 13 8.527 13 9.5a.5.5 0 0 1-.5.5h-4v4.5c0 .276-.224 1.5-.5 1.5s-.5-1.224-.5-1.5V10h-4a.5.5 0 0 1-.5-.5c0-.973.64-1.725 1.17-2.189.276-.24.548-.428.752-.555L5 6.708V2.277a3 3 0 0 1-.354-.298C4.342 1.674 4 1.179 4 .5a.5.5 0 0 1 .146-.354"/></svg>`,
    "pin-angle": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a3 3 0 0 1 .04.46c0 .43-.108 1.022-.589 1.503a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.536-1.414.34s.145-1.218.34-1.413l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.48-.48 1.072-.588 1.503-.588.177 0 .335.018.46.039L7.145 1.05a3 3 0 0 1-.04-.46c0-.43.108-1.022.588-1.503a.5.5 0 0 1 .707 0l4.95 4.95a.5.5 0 0 1 .146.354m-3.182 6.01.707.707L4.172 10.62a.5.5 0 0 0-.354.146l-.178.178a1.6 1.6 0 0 0-.35.556l6.01-6.01a1.6 1.6 0 0 0-.556.35l-.178.178a.5.5 0 0 0-.146.354"/></svg>`,
    "pin-angle-fill": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a3 3 0 0 1 .04.46c0 .43-.108 1.022-.589 1.503a.5.5 0 0 1-.707 0L6.646 10.04l-3.182 3.182c-.195.195-1.219.536-1.414.34s.145-1.218.34-1.413l3.182-3.182-2.121-2.122a.5.5 0 0 1 0-.707c.48-.48 1.072-.588 1.503-.588.177 0 .335.018.46.039L8.548 2.456a3 3 0 0 1-.04-.46c0-.43.108-1.022.588-1.503a.5.5 0 0 1 .707 0"/></svg>`,
    "pencil-square": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.502 1.94a.5.5 0 0 1 0 .706l-1 1a.5.5 0 0 1-.707 0l-2.121-2.121a.5.5 0 0 1 0-.707l1-1a.5.5 0 0 1 .707 0zm-1.75 2.456-2.121-2.121L4.939 8.967a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12zm-2.828 2.828L8.354 4.646l-1.414 1.414 2.57 2.57z"/><path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/></svg>`,
    "trash": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1 0-2H5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1h2.5a1 1 0 0 1 1 1M4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg>`,
    "check": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check" viewBox="0 0 16 16"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/></svg>`,
    "check2": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/></svg>`,
    "check2-all": `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check2-all" viewBox="0 0 16 16"><path d="M12.354 4.354a.5.5 0 0 0-.708-.708L5 10.293 1.854 7.146a.5.5 0 1 0-.708.708l3.5 3.5a.5.5 0 0 0 .708 0zm-4.208 7-.896-.897.707-.707.543.543 6.646-6.647a.5.5 0 0 1 .708.708l-7 7a.5.5 0 0 1-.708 0"/><path d="m5.354 7.146.896.897-.707.707-.897-.896a.5.5 0 1 1 .708-.708"/></svg>`
  };
  function getIconSvg(name) {
    return ICONS[name];
  }

  // src/styles/auth.ts
  var authStyles = `
.cortex-widget__auth-gate {
  display: none;
  flex-direction: column;
  gap: 10px;
  padding: 14px 12px 12px;
  border-top: 1px solid var(--cortex-border-color);
  background: color-mix(in srgb, var(--cortex-composer-bg) 92%, #ffffff 8%);
  flex: 0 0 auto;
}

.cortex-widget__auth-gate[data-visible="true"] {
  display: flex;
}

.cortex-widget__composer[hidden] {
  display: none !important;
}

.cortex-widget__auth-message {
  margin: 0;
  font-size: 0.875rem;
  color: var(--cortex-subtle-text);
}

.cortex-widget__auth-gate[data-state="denied"] .cortex-widget__auth-message {
  color: #ef4444;
}

.cortex-widget__auth-fields {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cortex-widget__auth-login,
.cortex-widget__auth-password {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--cortex-border-color);
  border-radius: 8px;
  font: inherit;
  font-size: 0.875rem;
  background: var(--cortex-control-bg);
  color: var(--cortex-text-color);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.cortex-widget__auth-login:focus,
.cortex-widget__auth-password:focus {
  border-color: var(--cortex-accent-color);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cortex-accent-color) 20%, transparent);
}

.cortex-widget__auth-login:disabled,
.cortex-widget__auth-password:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cortex-widget__auth-submit {
  align-self: flex-end;
  padding: 8px 20px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--cortex-accent-color), color-mix(in srgb, var(--cortex-accent-color) 52%, #0f172a 48%));
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.1s ease;
}

.cortex-widget__auth-submit:hover:not(:disabled) {
  opacity: 0.9;
}

.cortex-widget__auth-submit:active:not(:disabled) {
  transform: scale(0.97);
}

.cortex-widget__auth-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
`;

  // src/styles/history.ts
  var historyStyles = `
.cortex-widget-history {
  --cortex-accent-color: #2563eb;
  --cortex-background-color: #0f172a;
  --cortex-surface-color: #111827;
  --cortex-border-color: rgba(148, 163, 184, 0.2);
  --cortex-muted-text: rgba(226, 232, 240, 0.64);
  --cortex-text-color: #e5eefb;
  display: block;
  height: 100%;
  min-height: 0;
  color: var(--cortex-text-color);
  line-height: 1.4;
}

.cortex-widget-history__panel {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  padding: 8px;
}

.cortex-widget-history__header {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}

.cortex-widget-history__status {
  min-height: 18px;
  font-size: 12px;
  color: var(--cortex-muted-text);
}

.cortex-widget-history__search {
  border: 1px dashed rgba(226, 232, 240, 0.18);
  border-radius: 8px;
  padding: 7px 9px;
  color: var(--cortex-muted-text);
  font-size: 12px;
}

.cortex-widget-history__new-chat {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--cortex-accent-color), color-mix(in srgb, var(--cortex-accent-color) 78%, #0f172a 22%));
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  padding: 8px 12px;
  cursor: pointer;
}

.cortex-widget-history__list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-right: 2px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, #ffffff 28%, transparent) transparent;
}

.cortex-widget-history__list::-webkit-scrollbar {
  width: 8px;
}

.cortex-widget-history__list::-webkit-scrollbar-track {
  background: transparent;
}

.cortex-widget-history__list::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, #ffffff 24%, transparent);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}

.cortex-widget-history__list::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, #ffffff 38%, transparent);
  background-clip: content-box;
}

.cortex-widget-history__empty,
.cortex-widget-history__error {
  border-radius: 14px;
  padding: 14px;
  font-size: 13px;
  text-align: center;
}

.cortex-widget-history__empty {
  color: var(--cortex-muted-text);
  background: rgba(255, 255, 255, 0.05);
}

.cortex-widget-history__error {
  color: #9f1239;
  background: color-mix(in srgb, #fff1f2 88%, var(--cortex-background-color) 12%);
  border: 1px solid color-mix(in srgb, #e11d48 22%, transparent);
}

.cortex-widget-history__row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 4px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.cortex-widget-history__row:hover {
  background: color-mix(in srgb, #ffffff 7%, transparent);
}

.cortex-widget-history__row[data-active="true"] {
  border-color: color-mix(in srgb, var(--cortex-accent-color) 38%, transparent);
  background: color-mix(in srgb, var(--cortex-accent-color) 18%, transparent);
}

.cortex-widget-history__row[data-pinned="true"] {
  color: color-mix(in srgb, #ffffff 92%, var(--cortex-accent-color) 8%);
}

.cortex-widget-history__row-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cortex-widget-history__row-pin {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--cortex-accent-color);
  opacity: 0.9;
}

.cortex-widget-history__row-pin:empty {
  display: none;
}

.cortex-widget-history__row-pin svg {
  width: 14px;
  height: 14px;
}

.cortex-widget-history__menu-toggle {
  margin-left: auto;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--cortex-muted-text);
  cursor: pointer;
  opacity: 0;
}

.cortex-widget-history__row:hover .cortex-widget-history__menu-toggle,
.cortex-widget-history__row[data-menu-open="true"] .cortex-widget-history__menu-toggle {
  opacity: 1;
}

.cortex-widget-history__menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 10px;
  z-index: 2;
  min-width: 140px;
  padding: 4px;
  border-radius: 8px;
  border: 1px solid var(--cortex-border-color);
  background: #111827;
  box-shadow: var(--cortex-shadow-md);
  display: none;
  flex-direction: column;
  gap: 2px;
}

.cortex-widget-history__row[data-menu-open="true"] .cortex-widget-history__menu {
  display: flex;
}

.cortex-widget-history__menu-action {
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  padding: 6px 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.cortex-widget-history__menu-action-icon {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--cortex-muted-text);
}

.cortex-widget-history__menu-action-label {
  min-width: 0;
}

.cortex-widget-history__menu-action:hover {
  background: color-mix(in srgb, var(--cortex-background-color) 80%, #e2e8f0 20%);
}
`;

  // src/styles/human-assistance.ts
  var humanAssistanceStyles = `
.cortex-widget__human-assistance {
  flex: 0 1 auto;
  max-height: 45%;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 14px;
  border-top: 1px solid var(--cortex-border-color);
}
.cortex-widget__human-assistance[hidden] { display: none; }
.cortex-widget__ha-card {
  padding: 10px;
  margin: 0 0 8px;
  border: 1px solid var(--cortex-border-color);
  border-radius: 10px;
  background: var(--cortex-background-color);
  color: var(--cortex-text-color);
}
.cortex-widget__ha-heading { margin: 0 0 4px; font-size: 13px; }
.cortex-widget__ha-prompt { margin: 0 0 8px; white-space: pre-wrap; overflow-wrap: anywhere; }
.cortex-widget__ha-label { display: block; margin: 8px 0; font-size: 12px; }
.cortex-widget__ha-select, .cortex-widget__ha-text {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 7px;
  border: 1px solid var(--cortex-border-color);
  border-radius: 6px;
  background: var(--cortex-surface-color);
  color: var(--cortex-text-color);
  font: inherit;
}
.cortex-widget__ha-text { min-height: 56px; resize: vertical; }
.cortex-widget__ha-status { margin: 8px 0 0; font-size: 12px; }
.cortex-widget__ha-error { margin: 4px 0 0; color: #b91c1c; font-size: 12px; }
.cortex-widget__ha-error[hidden] { display: none; }
.cortex-widget__ha-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.cortex-widget__ha-button {
  padding: 6px 10px;
  border: 1px solid var(--cortex-border-color);
  border-radius: 6px;
  background: var(--cortex-surface-color);
  color: var(--cortex-text-color);
  cursor: pointer;
  font: inherit;
}
.cortex-widget__ha-button:disabled { opacity: .5; cursor: default; }
.cortex-widget__ha-button[hidden] { display: none; }
`;

  // src/styles/layout.ts
  var layoutStyles = `
.cortex-widget *,
.cortex-widget *::before,
.cortex-widget *::after,
.cortex-widget-history,
.cortex-widget-history *,
.cortex-widget-history *::before,
.cortex-widget-history *::after {
  box-sizing: border-box;
}

.cortex-widget {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  line-height: 1.4;
}

.cortex-widget[data-mode="embedded"] {
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.cortex-widget[data-mode="floating"] {
  position: fixed;
  bottom: 20px;
  z-index: 2147483000;
}

.cortex-widget[data-position="bottom-right"] {
  right: 20px;
}

.cortex-widget[data-position="bottom-left"] {
  left: 20px;
}

.cortex-widget__launcher {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 56px;
  height: 56px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--cortex-accent-color), color-mix(in srgb, var(--cortex-accent-color) 52%, #0f172a 48%));
  color: #ffffff;
  box-shadow: var(--cortex-shadow-md);
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  padding: 0 18px;
}

.cortex-widget__panel {
  display: flex;
  flex-direction: row;
  min-height: 0;
  overflow: hidden;
  gap: 0;
  padding: 4px;
  border-radius: 6px;
  border: 1px solid var(--cortex-border-color);
  background: var(--cortex-surface-color);
  box-shadow: var(--cortex-shadow-lg);
  container-type: inline-size;
}

.cortex-widget-shell {
  --cortex-shell-nav-bg: color-mix(in srgb, #0f172a 88%, var(--cortex-accent-color) 12%);
  --cortex-shell-chat-bg: linear-gradient(180deg, color-mix(in srgb, var(--cortex-background-color) 97%, #ffffff 3%), var(--cortex-surface-color));
}

.cortex-widget-shell__rail {
  flex: 0 0 10px;
  min-width: 10px;
  border-radius: 6px 0 0 6px;
  background: var(--cortex-shell-chat-bg);
}

.cortex-widget-shell__history {
  min-width: 0;
  overflow: hidden;
}

.cortex-widget-shell[data-has-history="false"] .cortex-widget-shell__history {
  flex: 0 0 0;
  width: 0;
  min-width: 0;
  max-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.cortex-widget-shell[data-has-history="true"] .cortex-widget-shell__rail,
.cortex-widget-shell[data-has-history="true"] .cortex-widget-shell__history {
  background: var(--cortex-shell-nav-bg);
}

.cortex-widget-shell[data-has-history="true"] .cortex-widget-shell__history {
  flex: 0 0 clamp(236px, 30%, 340px);
}

.cortex-widget-shell__chat {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 0 6px 6px 0;
  background: var(--cortex-shell-chat-bg);
}

.cortex-widget[data-mode="embedded"] .cortex-widget__panel {
  width: 100%;
  height: 100%;
  min-height: 0;
  max-height: 100%;
}

.cortex-widget[data-mode="floating"] .cortex-widget__panel {
  width: min(400px, calc(100vw - 24px));
  height: min(680px, calc(100vh - 96px));
  margin-bottom: 12px;
}

.cortex-widget__panel[hidden] {
  display: none;
}

.cortex-widget__header {
  flex: 0 0 auto;
  padding: 14px 16px 12px;
  border-bottom: 1px solid var(--cortex-border-color);
  background: color-mix(in srgb, var(--cortex-background-color) 92%, #ffffff 8%);
  backdrop-filter: blur(12px);
}

.cortex-widget__header-main {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.cortex-widget__avatar {
  width: 38px;
  height: 38px;
  min-width: 38px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--cortex-avatar-bg);
  color: var(--cortex-avatar-text);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, #ffffff 12%, transparent);
}

.cortex-widget__avatar img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
  display: block;
}

.cortex-widget__header-text {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cortex-widget__status-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.cortex-widget__status-dot {
  width: 7px;
  height: 7px;
  min-width: 7px;
  border-radius: 999px;
  background: var(--cortex-status-idle);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cortex-background-color) 92%, transparent);
}

.cortex-widget__status-dot[data-state="online"] {
  background: var(--cortex-status-online);
}

.cortex-widget__status-dot[data-state="active"] {
  background: var(--cortex-status-active);
}

.cortex-widget__status-dot[data-state="history"] {
  background: var(--cortex-status-history);
}

.cortex-widget__body {
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.cortex-widget__error {
  display: none;
  margin: 10px 14px 0;
  padding: 9px 12px;
  border-radius: 12px;
}

.cortex-widget__error[data-visible="true"] {
  display: block;
}

.cortex-widget__history-notice:not([hidden]) {
  margin: 10px 14px 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(148, 163, 184, 0.12);
  color: inherit;
  font-size: 12px;
}

.cortex-widget__transcript {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 14px 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.cortex-widget__virtual-spacer {
  flex: 0 0 auto;
  width: 1px;
  min-height: 0;
  pointer-events: none;
}

.cortex-widget__virtual-rows {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
}

.cortex-widget__virtual-rows > .cortex-widget__message {
  margin-bottom: 8px;
}

.cortex-widget__message {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.cortex-widget__message[data-role="user"] {
  align-items: flex-end;
}

.cortex-widget__message[data-role="assistant"],
.cortex-widget__message[data-role="system"],
.cortex-widget__message[data-role="error"],
.cortex-widget__message[data-role="operator"],
.cortex-widget__message[data-role="escalation"] {
  align-items: flex-start;
}

.cortex-widget__bubble {
  max-width: min(82%, 560px);
  padding: 9px 12px;
  border-radius: 16px;
  white-space: pre-wrap;
  word-break: break-word;
}

.cortex-widget__bubble.cortex-widget__bubble--markdown {
  white-space: normal;
}

.cortex-widget__message[data-role="assistant"] .cortex-widget__bubble,
.cortex-widget__message[data-role="system"] .cortex-widget__bubble,
.cortex-widget__message[data-role="operator"] .cortex-widget__bubble {
  border-bottom-left-radius: 4px;
}

.cortex-widget__message[data-role="user"] .cortex-widget__bubble {
  border-bottom-right-radius: 4px;
}

.cortex-widget__meta,
.cortex-widget__message-status {
  padding: 0 4px;
}

.cortex-widget__worker-status,
.cortex-widget__typing,
.cortex-widget__escalation {
  display: none;
  margin: 0 14px 10px;
  padding: 8px 12px;
  border-radius: 12px;
}

.cortex-widget__worker-status[data-visible="true"],
.cortex-widget__typing[data-visible="true"],
.cortex-widget__escalation[data-visible="true"] {
  display: block;
}

.cortex-widget__composer {
  flex: 0 0 auto;
  padding: 10px 12px 12px;
  border-top: 1px solid var(--cortex-border-color);
  background: color-mix(in srgb, var(--cortex-composer-bg) 92%, #ffffff 8%);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cortex-widget__composer-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.cortex-widget__textarea {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 38px;
  max-height: 112px;
  overflow-y: hidden;
  resize: none;
}

.cortex-widget__actions {
  min-height: 14px;
}

.cortex-widget__attach-wrap {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
}

.cortex-widget__attach,
.cortex-widget__send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity 0.15s ease, transform 0.1s ease, background-color 0.15s ease;
}

.cortex-widget__attach:active:not(:disabled),
.cortex-widget__send:active:not(:disabled) {
  transform: scale(0.94);
}

.cortex-widget__file-input {
  display: none;
}

.cortex-widget__file-chips {
  display: none;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cortex-widget__file-chips[data-visible="true"] {
  display: flex;
}

.cortex-widget__file-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 14px;
}

.cortex-widget__file-chip-main {
  flex: 1;
  min-width: 0;
}

.cortex-widget__file-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 12px;
}

.cortex-widget__file-card-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cortex-widget__question-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}

.cortex-widget__message-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.cortex-widget__question-form {
  display: grid;
  gap: 10px;
  margin-top: 10px;
}

.cortex-widget__question-field {
  display: grid;
  gap: 5px;
}

@container (max-width: 339px) {
  .cortex-widget__header {
    padding: 12px 12px 10px;
  }

  .cortex-widget__transcript {
    padding: 12px 10px 8px;
  }

  .cortex-widget__bubble {
    max-width: 92%;
    padding: 8px 10px;
  }

  .cortex-widget__composer {
    padding: 9px 10px 10px;
  }

  .cortex-widget__composer-row {
    gap: 6px;
  }

  .cortex-widget__avatar {
    width: 34px;
    height: 34px;
    min-width: 34px;
  }
}

@container (min-width: 560px) {
  .cortex-widget__header {
    padding: 16px 18px 12px;
  }

  .cortex-widget__transcript {
    padding: 16px 18px 12px;
  }

  .cortex-widget__bubble {
    max-width: min(74%, 620px);
  }

  .cortex-widget__composer {
    padding: 12px 16px 14px;
  }
}

@media (max-width: 520px) {
  .cortex-widget[data-mode="floating"] {
    left: 12px;
    right: 12px;
    bottom: 12px;
  }

  .cortex-widget[data-mode="floating"][data-position="bottom-left"],
  .cortex-widget[data-mode="floating"][data-position="bottom-right"] {
    left: 12px;
    right: 12px;
  }

  .cortex-widget[data-mode="floating"] .cortex-widget__panel {
    width: 100%;
    height: min(74vh, 640px);
  }

  .cortex-widget__launcher {
    width: 100%;
  }
}
`;

  // src/styles/messages.ts
  var messageStyles = `
.cortex-widget__error {
  background: color-mix(in srgb, #fff1f2 88%, var(--cortex-background-color) 12%);
  border: 1px solid color-mix(in srgb, #e11d48 22%, transparent);
  color: #9f1239;
  font-size: 12px;
}

.cortex-widget__message[data-role="assistant"] .cortex-widget__bubble[data-status="streaming"]::after {
  content: " \xB7\xB7\xB7";
  opacity: 0.75;
}

.cortex-widget__message[data-role="assistant"] .cortex-widget__bubble,
.cortex-widget__message[data-role="system"] .cortex-widget__bubble,
.cortex-widget__message[data-role="operator"] .cortex-widget__bubble {
  background: var(--cortex-bubble-in-bg);
  border: 1px solid var(--cortex-bubble-in-border);
  color: var(--cortex-text-color);
}

.cortex-widget__message[data-role="user"] .cortex-widget__bubble {
  background: linear-gradient(135deg, var(--cortex-bubble-out-bg), color-mix(in srgb, var(--cortex-bubble-out-bg) 72%, #0f172a 28%));
  color: var(--cortex-bubble-out-text);
}

.cortex-widget__message[data-role="error"] .cortex-widget__bubble {
  border: 1px solid color-mix(in srgb, #e11d48 20%, transparent);
  background: color-mix(in srgb, #fff1f2 88%, var(--cortex-background-color) 12%);
  color: #9f1239;
}

.cortex-widget__message[data-role="escalation"] .cortex-widget__bubble {
  border: 1px solid color-mix(in srgb, #f59e0b 25%, transparent);
  background: color-mix(in srgb, #fffbeb 88%, var(--cortex-background-color) 12%);
  color: #92400e;
}

.cortex-widget__message-attachment,
.cortex-widget__file-card {
  background: color-mix(in srgb, var(--cortex-background-color) 82%, #dfe8f8 18%);
  border: 1px solid var(--cortex-bubble-in-border);
}

.cortex-widget__message[data-role="user"] .cortex-widget__message-attachment {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.cortex-widget__worker-status {
  background: color-mix(in srgb, var(--cortex-background-color) 88%, #eef2ff 12%);
  color: var(--cortex-subtle-text);
  font-size: 12px;
}

.cortex-widget__worker-status[data-state="error"] {
  background: color-mix(in srgb, #fff1f2 88%, var(--cortex-background-color) 12%);
  color: #dc2626;
}

.cortex-widget__typing {
  background: color-mix(in srgb, var(--cortex-background-color) 88%, #eff6ff 12%);
  color: color-mix(in srgb, var(--cortex-accent-color) 84%, #1d4ed8 16%);
  font-size: 12px;
}

.cortex-widget__escalation {
  background: color-mix(in srgb, #fffbeb 88%, var(--cortex-background-color) 12%);
  border: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
  color: #92400e;
  font-size: 12px;
}
`;

  // src/styles/theme.ts
  var themeStyles = `
:host {
  color-scheme: light;
}

.cortex-widget,
.cortex-widget-history {
  --cortex-accent-color: #2563eb;
  --cortex-background-color: #ffffff;
  --cortex-text-color: #172033;
  --cortex-border-radius: 18px;
  --cortex-surface-color: color-mix(in srgb, var(--cortex-background-color) 94%, #ffffff 6%);
  --cortex-surface-muted: color-mix(in srgb, var(--cortex-background-color) 82%, #eef2ff 18%);
  --cortex-border-color: color-mix(in srgb, var(--cortex-text-color) 12%, transparent);
  --cortex-subtle-text: color-mix(in srgb, var(--cortex-text-color) 68%, transparent);
  --cortex-muted-text: color-mix(in srgb, var(--cortex-text-color) 48%, transparent);
  --cortex-bubble-in-bg: color-mix(in srgb, var(--cortex-background-color) 88%, #e9eef8 12%);
  --cortex-bubble-in-border: color-mix(in srgb, var(--cortex-text-color) 10%, transparent);
  --cortex-bubble-out-bg: var(--cortex-accent-color);
  --cortex-bubble-out-text: #ffffff;
  --cortex-avatar-bg: color-mix(in srgb, var(--cortex-accent-color) 86%, #0f172a 14%);
  --cortex-avatar-text: #ffffff;
  --cortex-composer-bg: color-mix(in srgb, var(--cortex-background-color) 97%, #ffffff 3%);
  --cortex-control-bg: color-mix(in srgb, var(--cortex-background-color) 90%, #eff4fb 10%);
  --cortex-shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.18);
  --cortex-shadow-md: 0 12px 28px rgba(15, 23, 42, 0.08);
  --cortex-status-online: #22c55e;
  --cortex-status-active: color-mix(in srgb, var(--cortex-accent-color) 74%, #34d399 26%);
  --cortex-status-idle: color-mix(in srgb, var(--cortex-text-color) 22%, transparent);
  --cortex-status-history: #f59e0b;
  color: var(--cortex-text-color);
  font-family: "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif;
}

.cortex-widget--dark,
.cortex-widget-history--dark {
  --cortex-surface-color: color-mix(in srgb, var(--cortex-background-color) 92%, #111827 8%);
  --cortex-surface-muted: color-mix(in srgb, var(--cortex-background-color) 82%, #0f172a 18%);
  --cortex-border-color: color-mix(in srgb, #ffffff 10%, transparent);
  --cortex-subtle-text: color-mix(in srgb, #ffffff 74%, transparent);
  --cortex-muted-text: color-mix(in srgb, #ffffff 54%, transparent);
  --cortex-bubble-in-bg: color-mix(in srgb, var(--cortex-background-color) 80%, #1e293b 20%);
  --cortex-bubble-in-border: color-mix(in srgb, #ffffff 7%, transparent);
  --cortex-control-bg: color-mix(in srgb, var(--cortex-background-color) 78%, #1e293b 22%);
  --cortex-shadow-lg: 0 24px 60px rgba(2, 6, 23, 0.45);
  --cortex-shadow-md: 0 14px 30px rgba(2, 6, 23, 0.24);
}
`;

  // src/styles/typography.ts
  var typographyStyles = `
.cortex-widget__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cortex-widget__subtitle {
  margin: 0;
  font-size: 11px;
  font-weight: 400;
  line-height: 1.2;
  color: var(--cortex-subtle-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cortex-widget__status {
  margin: 0;
  min-width: 0;
  font-size: 10.5px;
  line-height: 1.25;
  color: var(--cortex-muted-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cortex-widget__avatar {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.cortex-widget__empty {
  color: var(--cortex-muted-text);
  font-size: 13px;
  text-align: center;
  padding: 28px 16px;
}

.cortex-widget__bubble {
  font-size: 13px;
  line-height: 1.55;
}

.cortex-widget__bubble-text {
  text-wrap: pretty;
}

.cortex-widget__bubble-text:not(.cortex-widget__markdown) {
  white-space: pre-wrap;
}

.cortex-widget__bubble-text.cortex-widget__markdown {
  white-space: normal;
  line-height: 1.35;
}

.cortex-widget__bubble-text.cortex-widget__markdown > :first-child {
  margin-top: 0;
}

.cortex-widget__bubble-text.cortex-widget__markdown > :last-child {
  margin-bottom: 0;
}

.cortex-widget__bubble-text.cortex-widget__markdown p {
  margin: 0 0 0.45em;
}

.cortex-widget__bubble-text.cortex-widget__markdown h1,
.cortex-widget__bubble-text.cortex-widget__markdown h2,
.cortex-widget__bubble-text.cortex-widget__markdown h3,
.cortex-widget__bubble-text.cortex-widget__markdown h4 {
  margin: 0 0 0.45em;
  font-size: 1em;
  line-height: 1.35;
  font-weight: 700;
}

.cortex-widget__bubble-text.cortex-widget__markdown ul,
.cortex-widget__bubble-text.cortex-widget__markdown ol {
  margin: 0.35em 0 0.45em;
  padding-left: 1.15em;
}

.cortex-widget__bubble-text.cortex-widget__markdown li {
  margin: 0;
  padding-left: 0.05em;
}

.cortex-widget__bubble-text.cortex-widget__markdown li + li {
  margin-top: 0.2em;
}

.cortex-widget__bubble-text.cortex-widget__markdown a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.14em;
}

.cortex-widget__bubble-text.cortex-widget__markdown blockquote {
  margin: 0.45em 0;
  padding-left: 0.75em;
  border-left: 2px solid currentColor;
  opacity: 0.85;
}

.cortex-widget__bubble-text.cortex-widget__markdown code,
.cortex-widget__bubble-text.cortex-widget__markdown pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}

.cortex-widget__bubble-text.cortex-widget__markdown code {
  font-size: 0.92em;
  padding: 0.1em 0.32em;
  border-radius: 0.35rem;
  background: color-mix(in srgb, var(--cortex-text-color) 8%, transparent);
}

.cortex-widget__bubble-text.cortex-widget__markdown pre {
  margin: 0.45em 0;
  white-space: pre-wrap;
  padding: 0.55em 0.7em;
  border-radius: 0.8rem;
  overflow-x: auto;
  background: color-mix(in srgb, var(--cortex-text-color) 6%, transparent);
}

.cortex-widget__bubble-text.cortex-widget__markdown pre code {
  font-size: 0.9em;
  padding: 0;
  border-radius: 0;
  background: transparent;
}

.cortex-widget__meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  color: var(--cortex-muted-text);
}

.cortex-widget__meta-text {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.cortex-widget__meta-text[data-provisional="true"] {
  opacity: 0.68;
}

.cortex-widget__formatted {
  margin: 0;
  white-space: pre-wrap;
  font-size: 12px;
  line-height: 1.5;
  font-family: Consolas, "Courier New", monospace;
}

.cortex-widget__message-attachments {
  list-style: none;
  margin-bottom: 0;
  padding: 0;
}

.cortex-widget__message-attachment {
  max-width: 100%;
  padding: 6px 10px;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.35;
  overflow: hidden;
}

.cortex-widget__message-attachment-link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: inherit;
  text-decoration: none;
}

.cortex-widget__message-attachment-link:hover {
  text-decoration: underline;
}

.cortex-widget__message-attachment-label {
  font-weight: 600;
}

.cortex-widget__message-attachment-details {
  font-size: 11px;
  opacity: 0.82;
}

.cortex-widget__actor {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 3px;
}

.cortex-widget__actor-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.cortex-widget__actor-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.cortex-widget__actor-name {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--cortex-subtle-text);
}

.cortex-widget__actor-title {
  font-size: 10px;
  color: var(--cortex-muted-text);
}

.cortex-widget__error,
.cortex-widget__worker-status,
.cortex-widget__typing,
.cortex-widget__escalation,
.cortex-widget__textarea,
.cortex-widget__question-option,
.cortex-widget__file-chip,
.cortex-widget__file-remove,
.cortex-widget__file-retry,
.cortex-widget__file-card-download,
.cortex-widget__attach,
.cortex-widget__send,
.cortex-widget__launcher {
  font: inherit;
}

.cortex-widget__textarea {
  resize: none;
  padding: 8px 12px;
  border-radius: 18px;
  border: 1px solid var(--cortex-border-color);
  outline: none;
  overflow-y: auto;
  background: var(--cortex-background-color);
  color: var(--cortex-text-color);
  font-size: 13px;
  line-height: 1.5;
}

.cortex-widget__textarea::placeholder {
  color: var(--cortex-muted-text);
}

.cortex-widget__textarea:focus {
  border-color: color-mix(in srgb, var(--cortex-accent-color) 56%, transparent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--cortex-accent-color) 14%, transparent);
}

.cortex-widget__textarea:disabled {
  background: color-mix(in srgb, var(--cortex-background-color) 86%, #e2e8f0 14%);
  color: var(--cortex-muted-text);
}

.cortex-widget__attach {
  background: var(--cortex-control-bg);
  color: var(--cortex-subtle-text);
}

.cortex-widget__attach:hover:not(:disabled) {
  background: color-mix(in srgb, var(--cortex-control-bg) 72%, #cbd5e1 28%);
}

.cortex-widget__send {
  background: linear-gradient(135deg, var(--cortex-accent-color), color-mix(in srgb, var(--cortex-accent-color) 78%, #0f172a 22%));
  color: #ffffff;
}

.cortex-widget__send:hover:not(:disabled) {
  opacity: 0.9;
}

.cortex-widget__attach:disabled,
.cortex-widget__send:disabled,
.cortex-widget__file-remove:disabled,
.cortex-widget__file-retry:disabled,
.cortex-widget__file-card-download:disabled,
.cortex-widget__launcher:disabled,
.cortex-widget__question-option:disabled {
  cursor: not-allowed;
  opacity: 0.42;
  pointer-events: none;
}

.cortex-widget__attach svg,
.cortex-widget__send svg {
  width: 16px;
  height: 16px;
  pointer-events: none;
}

.cortex-widget__file-hint {
  display: block;
  font-size: 11px;
  color: var(--cortex-muted-text);
}

.cortex-widget__file-chip {
  border: 1px solid var(--cortex-border-color);
  background: color-mix(in srgb, var(--cortex-background-color) 84%, #eef2ff 16%);
}

.cortex-widget__file-chip-name {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cortex-widget__file-chip[data-status="failed"] {
  border-color: #d14343;
}

.cortex-widget__file-chip-status,
.cortex-widget__file-card-status {
  display: block;
  font-size: 11px;
  color: var(--cortex-muted-text);
}

.cortex-widget__file-chip-status:empty,
.cortex-widget__file-card-status:empty {
  display: none;
}

.cortex-widget__file-chip[data-status="failed"] .cortex-widget__file-chip-status,
.cortex-widget__file-card[data-download-status="failed"] .cortex-widget__file-card-status {
  color: #d14343;
}

.cortex-widget__file-chip-progress {
  display: block;
  width: 100%;
  height: 4px;
  margin-top: 4px;
}

.cortex-widget__file-chip-progress[hidden] {
  display: none;
}

.cortex-widget__file-card-name {
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cortex-widget__file-card-details {
  font-size: 11px;
  opacity: 0.82;
}

.cortex-widget__file-retry,
.cortex-widget__file-card-download {
  flex-shrink: 0;
  border: 1px solid var(--cortex-border-color);
  border-radius: 999px;
  padding: 4px 10px;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}

.cortex-widget__file-retry[hidden] {
  display: none;
}

.cortex-widget__file-chip-meta {
  display: block;
  font-size: 11px;
  color: var(--cortex-muted-text);
}

.cortex-widget__file-remove {
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--cortex-subtle-text);
  cursor: pointer;
}

.cortex-widget__question-option {
  width: 100%;
  padding: 8px 12px;
  border-radius: 2px;
  border: 1px solid color-mix(in srgb, var(--cortex-accent-color) 36%, transparent);
  background: color-mix(in srgb, var(--cortex-accent-color) 9%, var(--cortex-background-color) 91%);
  color: var(--cortex-accent-color);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.cortex-widget__question-option:hover:not(:disabled) {
  background: color-mix(in srgb, var(--cortex-accent-color) 15%, var(--cortex-background-color) 85%);
}

.cortex-widget__question-option:active:not(:disabled) {
  background: color-mix(in srgb, var(--cortex-accent-color) 22%, var(--cortex-background-color) 78%);
}

.cortex-widget__question-label {
  font-size: 12px;
  color: var(--cortex-subtle-text);
}

.cortex-widget__question-control {
  min-height: 34px;
  padding: 7px 10px;
  border: 1px solid var(--cortex-border-color);
  border-radius: 8px;
  background: var(--cortex-background-color);
  color: var(--cortex-text-color);
  font: inherit;
  font-size: 12px;
}

.cortex-widget__question-control[type="checkbox"] {
  min-height: auto;
  width: 18px;
  height: 18px;
  padding: 0;
}

.cortex-widget__message-status {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: var(--cortex-muted-text);
}

.cortex-widget__message-status-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.cortex-widget__message-status-icon svg {
  width: 13px;
  height: 13px;
  pointer-events: none;
}

.cortex-widget__message-status[data-status="failed"] {
  color: #dc2626;
}

.cortex-widget__message-status[data-status="sending"] {
  opacity: 0.72;
}

.cortex-widget__message-status[data-status="sent"],
.cortex-widget__message-status[data-status="delivered"] {
  color: var(--cortex-muted-text);
}

.cortex-widget__message-status[data-status="processed"] {
  color: color-mix(in srgb, var(--cortex-accent-color) 72%, #38bdf8 28%);
}

.cortex-widget__message-retry {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.cortex-widget__message-retry:hover {
  background: rgba(220, 38, 38, 0.1);
}

.cortex-widget__message-retry svg {
  width: 12px;
  height: 12px;
  pointer-events: none;
}
`;

  // src/styles/index.ts
  var widgetStyles = [
    themeStyles,
    layoutStyles,
    typographyStyles,
    messageStyles,
    historyStyles,
    humanAssistanceStyles,
    authStyles
  ].join("\n");

  // src/dom.ts
  function createElement(tagName, className, textContent) {
    const element2 = document.createElement(tagName);
    if (className) {
      element2.className = className;
    }
    if (textContent !== void 0) {
      element2.textContent = textContent;
    }
    return element2;
  }
  function createWidgetDom(options) {
    const host = createElement("div");
    if (options.mode === "embedded") {
      host.style.width = "100%";
      host.style.height = "100%";
      host.style.minHeight = "0";
      host.style.overflow = "hidden";
      host.style.display = "block";
    }
    const shadowRoot = host.attachShadow({ mode: "open" });
    const style = createElement("style");
    style.textContent = widgetStyles;
    const root = createElement("div", "cortex-widget");
    root.dataset.mode = options.mode;
    root.dataset.position = options.position;
    root.classList.add("cortex-widget--light");
    const launcher = createElement("button", "cortex-widget__launcher", options.launcherLabel);
    launcher.type = "button";
    launcher.setAttribute("data-testid", "launcher");
    const panel = createElement("section", "cortex-widget__panel cortex-widget-shell");
    panel.setAttribute("data-testid", "panel");
    panel.setAttribute("data-has-history", "false");
    const shellRail = createElement("div", "cortex-widget-shell__rail");
    shellRail.setAttribute("aria-hidden", "true");
    shellRail.setAttribute("data-testid", "widget-shell-rail");
    const historySlot = createElement("div", "cortex-widget-shell__history");
    historySlot.setAttribute("data-testid", "widget-history-slot");
    const chatSlot = createElement("div", "cortex-widget-shell__chat");
    chatSlot.setAttribute("data-testid", "widget-chat-slot");
    const header = createElement("header", "cortex-widget__header");
    const headerMain = createElement("div", "cortex-widget__header-main");
    const avatar = createElement("div", "cortex-widget__avatar");
    avatar.setAttribute("aria-hidden", "true");
    avatar.setAttribute("data-testid", "header-avatar");
    const headerText = createElement("div", "cortex-widget__header-text");
    const title = createElement("h2", "cortex-widget__title", options.title);
    const subtitle = createElement("p", "cortex-widget__subtitle", options.subtitle);
    const status2 = createElement("p", "cortex-widget__status", "");
    const statusWrap = createElement("div", "cortex-widget__status-wrap");
    const statusDot = createElement("span", "cortex-widget__status-dot");
    statusDot.setAttribute("aria-hidden", "true");
    statusWrap.append(statusDot, status2);
    const body = createElement("div", "cortex-widget__body");
    const errorBanner = createElement("div", "cortex-widget__error");
    errorBanner.setAttribute("role", "alert");
    errorBanner.setAttribute("data-testid", "error-banner");
    const historyNotice = createElement("div", "cortex-widget__history-notice");
    historyNotice.setAttribute("data-testid", "history-audit-notice");
    const transcript = createElement("div", "cortex-widget__transcript");
    transcript.setAttribute("data-testid", "transcript");
    const workerStatus = createElement("div", "cortex-widget__worker-status");
    workerStatus.setAttribute("data-testid", "worker-status");
    const typing = createElement("div", "cortex-widget__typing");
    typing.setAttribute("data-testid", "typing-indicator");
    const escalation = createElement("div", "cortex-widget__escalation");
    escalation.setAttribute("data-testid", "escalation-card");
    const humanAssistance = createElement("section", "cortex-widget__human-assistance");
    humanAssistance.setAttribute("aria-label", "Human assistance requests");
    humanAssistance.setAttribute("data-testid", "human-assistance");
    humanAssistance.hidden = true;
    const authGate = createElement("div", "cortex-widget__auth-gate");
    authGate.setAttribute("data-testid", "auth-gate");
    authGate.setAttribute("role", "form");
    authGate.setAttribute("aria-label", "Sign in");
    const authMessage = createElement("p", "cortex-widget__auth-message");
    authMessage.setAttribute("data-testid", "auth-message");
    const authFields = createElement("div", "cortex-widget__auth-fields");
    const authLoginInput = createElement("input", "cortex-widget__auth-login");
    authLoginInput.type = "text";
    authLoginInput.autocomplete = "username";
    authLoginInput.placeholder = "Username";
    authLoginInput.setAttribute("data-testid", "auth-login-input");
    const authPasswordInput = createElement("input", "cortex-widget__auth-password");
    authPasswordInput.type = "password";
    authPasswordInput.autocomplete = "current-password";
    authPasswordInput.placeholder = "Password";
    authPasswordInput.setAttribute("data-testid", "auth-password-input");
    const authSubmitButton = createElement("button", "cortex-widget__auth-submit");
    authSubmitButton.type = "button";
    authSubmitButton.textContent = "Sign in";
    authSubmitButton.setAttribute("data-testid", "auth-submit-button");
    authFields.append(authLoginInput, authPasswordInput);
    authGate.append(authMessage, authFields, authSubmitButton);
    const composer = createElement("form", "cortex-widget__composer");
    composer.setAttribute("data-testid", "composer");
    const composerRow = createElement("div", "cortex-widget__composer-row");
    const attachWrap = createElement("div", "cortex-widget__attach-wrap");
    const textarea = createElement("textarea", "cortex-widget__textarea");
    textarea.placeholder = options.placeholder;
    textarea.setAttribute("data-testid", "composer-textarea");
    const fileChips = createElement("ul", "cortex-widget__file-chips");
    fileChips.setAttribute("aria-label", "Selected files");
    fileChips.setAttribute("data-testid", "selected-files");
    fileChips.dataset.visible = "false";
    const actions = createElement("div", "cortex-widget__actions");
    const fileInput = createElement("input", "cortex-widget__file-input");
    fileInput.type = "file";
    fileInput.multiple = true;
    fileInput.setAttribute("data-testid", "file-input");
    const attachButton = createElement("button", "cortex-widget__attach");
    attachButton.type = "button";
    attachButton.setAttribute("aria-label", "Attach files");
    attachButton.setAttribute("title", "Attach files");
    attachButton.setAttribute("data-testid", "attach-button");
    attachButton.innerHTML = getIconSvg("paperclip");
    const fileHint = createElement("span", "cortex-widget__file-hint");
    fileHint.setAttribute("data-testid", "file-hint");
    const sendButton = createElement("button", "cortex-widget__send");
    sendButton.type = "submit";
    sendButton.setAttribute("aria-label", "Send message");
    sendButton.setAttribute("title", "Send message");
    sendButton.setAttribute("data-testid", "send-button");
    sendButton.innerHTML = getIconSvg("arrow-up");
    attachWrap.append(fileInput, attachButton);
    actions.append(fileHint);
    composerRow.append(attachWrap, textarea, sendButton);
    composer.append(fileChips, composerRow, actions);
    headerText.append(title, subtitle, statusWrap);
    headerMain.append(avatar, headerText);
    header.append(headerMain);
    body.append(errorBanner, historyNotice, transcript, workerStatus, typing, escalation, humanAssistance, authGate, composer);
    chatSlot.append(header, body);
    panel.append(shellRail, historySlot, chatSlot);
    if (options.mode === "floating") {
      root.append(panel, launcher);
    } else {
      root.append(panel);
    }
    shadowRoot.append(style, root);
    return {
      host,
      shadowRoot,
      root,
      launcher,
      panel,
      shell: panel,
      shellRail,
      historySlot,
      chatSlot,
      title,
      subtitle,
      status: status2,
      avatar,
      statusDot,
      errorBanner,
      historyNotice,
      transcript,
      workerStatus,
      typing,
      escalation,
      humanAssistance,
      authGate,
      authMessage,
      authLoginInput,
      authPasswordInput,
      authSubmitButton,
      composer,
      textarea,
      sendButton,
      attachButton,
      fileInput,
      fileHint,
      fileChips
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/utils.js
  var TERMINAL_SESSION_STATES = /* @__PURE__ */ new Set([
    "COMPLETED",
    "FAILED",
    "STOPPED",
    "TIMEOUT",
    "CANCELLED"
  ]);
  function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function asPayload(message) {
    return isRecord(message.payload) ? message.payload : {};
  }
  function asNonEmptyString(value) {
    if (typeof value !== "string") {
      return null;
    }
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  }
  function asStringArray(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.map((entry) => typeof entry === "string" ? entry.trim() : "").filter((entry) => entry !== "");
  }
  function turnRef(payload) {
    const turn = payload["turn"];
    return typeof turn === "number" && Number.isSafeInteger(turn) && turn >= 0 ? String(turn) : null;
  }
  function buildMessageId(message, fallbackPrefix) {
    const payload = asPayload(message);
    const turnId = asNonEmptyString(payload["turn_id"]) ?? turnRef(payload);
    if (turnId && (message.type === "chat::partial" || message.type === "chat::answer")) {
      return `turn:${turnId}`;
    }
    const escalationId = asNonEmptyString(payload["escalation_id"]);
    if (escalationId && message.type === "escalation::request") {
      return `escalation:${escalationId}`;
    }
    if (escalationId && message.type === "escalation::reply") {
      const action = asNonEmptyString(payload["action"]) ?? "reply";
      const seqSuffix = typeof message.seq === "number" ? String(message.seq) : asNonEmptyString(message.ts) ?? "unknown";
      return `escalation-reply:${escalationId}:${action}:${seqSuffix}`;
    }
    if (typeof message.seq === "number") {
      return `seq:${message.seq}`;
    }
    if (asNonEmptyString(message.session_id) && asNonEmptyString(message.ts)) {
      return `${message.session_id}:${message.type}:${message.ts}`;
    }
    if (asNonEmptyString(message.ts)) {
      return `${message.type}:${message.ts}`;
    }
    return `${fallbackPrefix ?? message.type}:unknown`;
  }
  function mapRole(value, fallback) {
    switch (value) {
      case "user":
      case "assistant":
      case "system":
      case "operator":
      case "escalation":
      case "error":
        return value;
      default:
        return fallback;
    }
  }
  function cloneMessage(message) {
    const clones = /* @__PURE__ */ new WeakMap();
    function cloneValue(value) {
      if (value === null || typeof value !== "object")
        return value;
      const cached = clones.get(value);
      if (cached !== void 0)
        return cached;
      if (value instanceof Date)
        return new Date(value.getTime());
      if (Array.isArray(value)) {
        const clone2 = [];
        clones.set(value, clone2);
        for (const entry of value)
          clone2.push(cloneValue(entry));
        return clone2;
      }
      const prototype = Object.getPrototypeOf(value);
      if (prototype === Object.prototype || prototype === null) {
        const clone2 = {};
        clones.set(value, clone2);
        for (const key of Reflect.ownKeys(value)) {
          clone2[key] = cloneValue(value[key]);
        }
        return clone2;
      }
      return value;
    }
    return cloneValue(message);
  }
  function cloneEscalation(state) {
    if (!state) {
      return null;
    }
    return {
      ...state,
      allowedActions: [...state.allowedActions]
    };
  }
  function toEscalationActions(value) {
    return asStringArray(value).filter((action) => action === "continue" || action === "operator_input" || action === "reply_user");
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/attachments.js
  var FILE_REF_PATTERN2 = /^sf_[A-Za-z0-9][A-Za-z0-9_-]*$/;
  var OWNER_ROLES2 = /* @__PURE__ */ new Set(["user", "assistant", "operator", "system"]);
  var DIRECTIONS2 = /* @__PURE__ */ new Set(["inbound", "outbound", "internal"]);
  var STATES2 = /* @__PURE__ */ new Set(["available", "expired", "deleted", "quarantined"]);
  var MESSAGE_REF_KINDS2 = /* @__PURE__ */ new Set(["client_msg_id", "turn"]);
  var MAX_ATTACHMENTS_PER_MESSAGE2 = 8;
  var INTERNAL_VALUE_PREFIXES2 = ["fi_", "sn_"];
  function isNonEmptyString2(value) {
    return typeof value === "string" && value.length > 0;
  }
  function isPublicIdentity2(value) {
    return isNonEmptyString2(value) && !INTERNAL_VALUE_PREFIXES2.some((prefix) => value.startsWith(prefix));
  }
  function isSize(value) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
  }
  function parsePublicAttachment2(value) {
    if (!isRecord(value))
      return null;
    const { file_ref: fileRef, filename, content_type: contentType, size, owner_role: ownerRole, direction, state, message_ref: messageRef, message_ref_kind: messageRefKind } = value;
    if (typeof fileRef !== "string" || !FILE_REF_PATTERN2.test(fileRef))
      return null;
    if (!isNonEmptyString2(filename) || !isNonEmptyString2(contentType) || !isSize(size))
      return null;
    if (typeof ownerRole !== "string" || !OWNER_ROLES2.has(ownerRole))
      return null;
    if (typeof direction !== "string" || !DIRECTIONS2.has(direction))
      return null;
    if (typeof state !== "string" || !STATES2.has(state))
      return null;
    const attachment = {
      file_ref: fileRef,
      filename,
      content_type: contentType,
      size,
      owner_role: ownerRole,
      direction,
      state
    };
    if (messageRef !== void 0 && messageRef !== null) {
      if (!isPublicIdentity2(messageRef))
        return null;
      attachment.message_ref = messageRef;
    }
    if (messageRefKind !== void 0 && messageRefKind !== null) {
      if (typeof messageRefKind !== "string" || !MESSAGE_REF_KINDS2.has(messageRefKind))
        return null;
      attachment.message_ref_kind = messageRefKind;
    }
    return attachment;
  }
  function parsePendingAttachment(value) {
    if (typeof value === "string")
      return FILE_REF_PATTERN2.test(value) ? { file_ref: value } : null;
    if (!isRecord(value))
      return null;
    if (value["owner_role"] !== void 0)
      return parsePublicAttachment2(value);
    const fileRef = value["file_ref"];
    if (typeof fileRef !== "string" || !FILE_REF_PATTERN2.test(fileRef))
      return null;
    const attachment = { file_ref: fileRef };
    if (isNonEmptyString2(value["filename"]))
      attachment.filename = value["filename"];
    if (isNonEmptyString2(value["content_type"]))
      attachment.content_type = value["content_type"];
    if (isSize(value["size"]))
      attachment.size = value["size"];
    return attachment;
  }
  function belongsTo(attachment, binding) {
    return binding !== null && binding.messageRef !== null && attachment.owner_role === binding.ownerRole && attachment.direction === binding.direction && attachment.message_ref_kind === binding.messageRefKind && attachment.message_ref === binding.messageRef;
  }
  function project(raw, parse, accept) {
    if (!Array.isArray(raw))
      return [];
    const seen = /* @__PURE__ */ new Set();
    const result = [];
    for (const item of raw) {
      if (result.length >= MAX_ATTACHMENTS_PER_MESSAGE2)
        break;
      const attachment = parse(item);
      if (!attachment || seen.has(attachment.file_ref) || !accept(attachment))
        continue;
      seen.add(attachment.file_ref);
      result.push(attachment);
    }
    return result;
  }
  function transportBinding(message) {
    const payload = asPayload(message);
    if (message.type === "chat::answer") {
      return { ownerRole: "assistant", direction: "outbound", messageRefKind: "turn", messageRef: turnRef(payload) };
    }
    if (message.type === "chat::echo" && payload["role"] !== "user")
      return null;
    if (message.type === "chat::echo" || message.type === "chat::message") {
      const meta = isRecord(payload["meta"]) ? payload["meta"] : {};
      return {
        ownerRole: "user",
        direction: "inbound",
        messageRefKind: "client_msg_id",
        messageRef: asNonEmptyString(meta["client_msg_id"])
      };
    }
    return null;
  }
  function projectTransportAttachments(message) {
    const payload = asPayload(message);
    const meta = isRecord(payload["meta"]) ? payload["meta"] : {};
    const binding = transportBinding(message);
    return project(meta["attachments"], parsePublicAttachment2, (attachment) => belongsTo(attachment, binding));
  }
  function viewBinding(message) {
    const meta = message.meta ?? {};
    if (message.type === "chat::answer") {
      return { ownerRole: "assistant", direction: "outbound", messageRefKind: "turn", messageRef: asNonEmptyString(meta["turnRef"]) };
    }
    if (message.type === "chat::echo" && message.role !== "user")
      return null;
    if (message.type === "chat::echo" || message.type === "chat::message") {
      return {
        ownerRole: "user",
        direction: "inbound",
        messageRefKind: "client_msg_id",
        messageRef: message.clientMsgId ?? asNonEmptyString(meta["client_msg_id"])
      };
    }
    return null;
  }
  function projectViewAttachments(message) {
    const meta = message.meta;
    if (!meta || !("attachments" in meta))
      return message;
    const binding = viewBinding(message);
    const pendingAllowed = message.type === "chat::message" && message.role === "user";
    const attachments = project(meta["attachments"], pendingAllowed ? parsePendingAttachment : parsePublicAttachment2, (attachment) => pendingAllowed && attachment.owner_role === void 0 || belongsTo(attachment, binding));
    const nextMeta = { ...meta };
    if (attachments.length > 0)
      nextMeta["attachments"] = attachments;
    else
      delete nextMeta["attachments"];
    return { ...message, meta: nextMeta };
  }
  function pendingAttachments(attachments) {
    return project(attachments, parsePendingAttachment, () => true);
  }
  function mergeAttachments(existing, incoming) {
    const merged = Array.isArray(existing) ? [...existing] : [];
    const positions = new Map(merged.map((attachment, index) => [attachment.file_ref, index]));
    for (const attachment of Array.isArray(incoming) ? incoming : []) {
      const index = positions.get(attachment.file_ref);
      if (index === void 0) {
        positions.set(attachment.file_ref, merged.length);
        merged.push(attachment);
      } else {
        merged[index] = attachment;
      }
    }
    return merged;
  }
  function mergeMessageMeta(existing, incoming) {
    const merged = { ...existing ?? {}, ...incoming ?? {} };
    const attachments = mergeAttachments(existing?.["attachments"], incoming?.["attachments"]);
    if (attachments.length > 0)
      merged["attachments"] = attachments;
    else
      delete merged["attachments"];
    return merged;
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/errors.js
  var ControllerError = class extends Error {
    constructor(code2, message, details) {
      super(message);
      this.name = "ControllerError";
      this.code = code2;
      this.details = details;
    }
  };
  function createChatError(code2, message, source, details) {
    return { code: code2, message, source, details };
  }
  function createControllerError(code2, message, source, details) {
    return new ControllerError(code2, message, {
      ...source ? { source } : {},
      ...details ?? {}
    });
  }
  function errorFromUnknown(error2, fallbackCode = "controller_error", source) {
    if (error2 instanceof ControllerError) {
      return createChatError(error2.code, error2.message, source, error2.details);
    }
    if (error2 instanceof Error) {
      return createChatError(fallbackCode, error2.message, source);
    }
    return createChatError(fallbackCode, "Unknown controller error", source, {
      value: error2
    });
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/debug.js
  function createDebugLogger(enabled) {
    return {
      enabled: enabled === true,
      log(message, data) {
        if (enabled !== true) {
          return;
        }
        if (data === void 0) {
          console.debug(message);
          return;
        }
        console.debug(message, data);
      }
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/normalize.js
  var INTERNAL_FILE_KEYS = [
    "file_id",
    "snapshot_id",
    "blob_ref",
    "storage_key",
    "delivery_ticket",
    "upload_ticket",
    "file_link_secret",
    "download_mint_url"
  ];
  function buildAttachmentMeta(message) {
    const attachments = projectTransportAttachments(message);
    return attachments.length > 0 ? { attachments } : {};
  }
  function getClientMsgId(meta) {
    return asNonEmptyString(meta["client_msg_id"]) ?? void 0;
  }
  function canonicalChatContent(payload) {
    const content = payload["content"];
    if (!Array.isArray(content) || !content.every((part) => typeof part === "string") || "message" in payload) {
      throw new TypeError("Text chat transport requires payload.content: string[] without payload.message.");
    }
    return content;
  }
  function withoutInternalRefs(meta) {
    const cleaned = { ...meta };
    delete cleaned["resume_event_ref"];
    delete cleaned["attachments"];
    for (const key of INTERNAL_FILE_KEYS) {
      delete cleaned[key];
    }
    return cleaned;
  }
  function resolveActorKind(raw) {
    if (raw === "operator" || raw === "human_operator")
      return "operator";
    if (raw === "digital_worker")
      return "digital_worker";
    if (raw === "user")
      return "user";
    if (raw === "system")
      return "system";
    return null;
  }
  function parseRawActor(raw) {
    if (!isRecord(raw))
      return null;
    const kindRaw = asNonEmptyString(raw["kind"]);
    const name = asNonEmptyString(raw["name"]);
    const resolvedKind = kindRaw ? resolveActorKind(kindRaw) : null;
    if (!resolvedKind || !name)
      return null;
    return {
      kind: resolvedKind,
      id: asNonEmptyString(raw["id"]) ?? null,
      name,
      title: asNonEmptyString(raw["title"]) ?? null,
      subtitle: asNonEmptyString(raw["subtitle"]) ?? null,
      avatarUrl: asNonEmptyString(raw["avatarUrl"]) ?? asNonEmptyString(raw["avatar_url"]) ?? null
    };
  }
  function extractActor(message, payload) {
    const payloadMeta = isRecord(payload["meta"]) ? payload["meta"] : void 0;
    const messageMeta = isRecord(message.meta) ? message.meta : void 0;
    const raw = (isRecord(payloadMeta?.["actor"]) ? payloadMeta["actor"] : null) ?? (isRecord(payload["actor"]) ? payload["actor"] : null) ?? (isRecord(messageMeta?.["actor"]) ? messageMeta["actor"] : null);
    return parseRawActor(raw);
  }
  function normalizeCortexMessage(message) {
    const payload = asPayload(message);
    const payloadMeta = isRecord(payload["meta"]) ? payload["meta"] : void 0;
    const mergedMeta = withoutInternalRefs({
      ...isRecord(message.meta) ? message.meta : {},
      ...payloadMeta ?? {}
    });
    switch (message.type) {
      case "chat::message":
        return {
          id: buildMessageId(message),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "user"),
          content: payload["content"],
          status: "final",
          ts: message.ts ?? null,
          actor: null,
          clientMsgId: getClientMsgId(mergedMeta),
          meta: {
            ...mergedMeta,
            ...buildAttachmentMeta(message)
          }
        };
      case "chat::echo":
        return {
          id: buildMessageId(message, "echo"),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "user"),
          content: canonicalChatContent(payload),
          status: "final",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          clientMsgId: getClientMsgId(mergedMeta),
          meta: {
            ...mergedMeta,
            ...buildAttachmentMeta(message),
            ...asNonEmptyString(payload["turn_id"]) ? { turnId: asNonEmptyString(payload["turn_id"]) } : {}
          }
        };
      case "chat::partial":
        return {
          id: buildMessageId(message, "partial"),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "assistant"),
          content: payload["content"],
          status: "streaming",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          meta: {
            ...mergedMeta,
            ...buildAttachmentMeta(message),
            ...asNonEmptyString(payload["turn_id"]) ? { turnId: asNonEmptyString(payload["turn_id"]) } : {},
            ...turnRef(payload) ? { turnRef: turnRef(payload) } : {}
          }
        };
      case "chat::answer":
        return {
          id: buildMessageId(message, "answer"),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "assistant"),
          content: payload["content"],
          status: "final",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          meta: {
            ...mergedMeta,
            ...buildAttachmentMeta(message),
            ...asNonEmptyString(payload["turn_id"]) ? { turnId: asNonEmptyString(payload["turn_id"]) } : {},
            ...turnRef(payload) ? { turnRef: turnRef(payload) } : {},
            ...asNonEmptyString(payload["answer_kind"]) ? { answerKind: asNonEmptyString(payload["answer_kind"]) } : {}
          }
        };
      case "chat::forward":
      case "chat::hail":
        return {
          id: buildMessageId(message, message.type === "chat::forward" ? "forward" : "hail"),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "assistant"),
          content: canonicalChatContent(payload),
          status: "final",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          clientMsgId: getClientMsgId(mergedMeta),
          meta: {
            ...mergedMeta,
            ...buildAttachmentMeta(message),
            ...asNonEmptyString(payload["turn_id"]) ? { turnId: asNonEmptyString(payload["turn_id"]) } : {}
          }
        };
      case "escalation::request":
        return {
          id: buildMessageId(message, "escalation"),
          seq: message.seq ?? null,
          type: message.type,
          role: "escalation",
          content: payload["content"] ?? payload["message"] ?? payload["reason"] ?? payload,
          status: "final",
          ts: message.ts ?? null,
          actor: null,
          meta: {
            ...mergedMeta,
            escalationId: asNonEmptyString(payload["escalation_id"]),
            reason: asNonEmptyString(payload["reason"]) ?? void 0,
            message: asNonEmptyString(payload["message"]) ?? void 0,
            waitToken: asNonEmptyString(payload["wait_token"]) ?? void 0,
            allowedActions: toEscalationActions(payload["allowed_actions"])
          }
        };
      case "escalation::reply":
        return {
          id: buildMessageId(message, "escalation-reply"),
          seq: message.seq ?? null,
          type: message.type,
          role: "operator",
          content: payload["content"] ?? payload,
          status: "final",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          meta: {
            ...mergedMeta,
            escalationId: asNonEmptyString(payload["escalation_id"]),
            action: asNonEmptyString(payload["action"]) ?? void 0,
            waitToken: asNonEmptyString(payload["wait_token"]) ?? void 0
          }
        };
      case "system::error":
        return {
          id: buildMessageId(message, "system-error"),
          seq: message.seq ?? null,
          type: message.type,
          role: "error",
          content: asNonEmptyString(payload["message"]) ?? "Runtime error",
          status: "error",
          ts: message.ts ?? null,
          actor: null,
          meta: {
            ...mergedMeta,
            code: asNonEmptyString(payload["code"]) ?? void 0
          }
        };
      case "chat::question":
        return {
          id: buildMessageId(message, "question"),
          seq: message.seq ?? null,
          type: message.type,
          role: mapRole(payload["role"], "assistant"),
          content: payload["content"],
          status: "final",
          ts: message.ts ?? null,
          actor: extractActor(message, payload),
          meta: {
            ...mergedMeta,
            ...asNonEmptyString(payload["turn_id"]) ? { turnId: asNonEmptyString(payload["turn_id"]) } : {}
          }
        };
      case "sandbox::snapshot":
      case "sandbox::lifecycle":
        return {
          id: buildMessageId(message),
          seq: message.seq ?? null,
          type: message.type,
          role: "system",
          content: payload,
          status: "final",
          ts: message.ts ?? null,
          actor: null,
          meta: mergedMeta
        };
      default:
        return {
          id: buildMessageId(message, "unknown"),
          seq: message.seq ?? null,
          type: message.type,
          role: "system",
          content: payload,
          status: "final",
          ts: message.ts ?? null,
          actor: null,
          meta: {
            ...mergedMeta,
            rawType: message.type
          }
        };
    }
  }
  function normalizeEscalationState(message) {
    if (message.type !== "escalation::request") {
      return null;
    }
    const payload = asPayload(message);
    const escalationId = asNonEmptyString(payload["escalation_id"]);
    if (!escalationId) {
      return null;
    }
    return {
      escalationId,
      reason: asNonEmptyString(payload["reason"]) ?? void 0,
      message: asNonEmptyString(payload["message"]) ?? void 0,
      content: payload["content"],
      allowedActions: toEscalationActions(payload["allowed_actions"]),
      waitToken: asNonEmptyString(payload["wait_token"]) ?? void 0,
      status: "pending"
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/escalation-controller.js
  function createEscalationController(options) {
    let state = cloneEscalation(options.initialState ?? null);
    function emit(event) {
      options.onEvent?.(event);
    }
    function emitError(error2) {
      emit({ type: "error", error: error2 });
    }
    function requireEscalation() {
      if (!state) {
        throw createControllerError("escalation_missing", "No pending escalation is available.", "escalation");
      }
      return state;
    }
    function validateAction(current, action) {
      if (!current.allowedActions.includes(action)) {
        throw createControllerError("action_not_allowed", `Escalation action ${action} is not allowed.`, "escalation", {
          escalationId: current.escalationId,
          allowedActions: current.allowedActions
        });
      }
    }
    function buildReplyRequest(current, action, content) {
      if (options.replyRequestBuilder) {
        return options.replyRequestBuilder({ escalation: current, action, content });
      }
      if (!current.waitToken) {
        throw createControllerError("wait_token_missing", "Current escalation has no waitToken. Provide replyRequestBuilder for server-side wait-token handling.", "escalation", {
          escalationId: current.escalationId,
          action
        });
      }
      return {
        escalationId: current.escalationId,
        waitToken: current.waitToken,
        action,
        ...content !== void 0 ? { content } : {}
      };
    }
    async function reply(action, content) {
      try {
        const current = requireEscalation();
        validateAction(current, action);
        if (!options.client.replyEscalation) {
          throw createControllerError("reply_escalation_missing", "Client does not implement replyEscalation().", "escalation");
        }
        const request2 = buildReplyRequest(current, action, content);
        await options.client.replyEscalation(request2);
        state = {
          ...current,
          status: "replied"
        };
        emit({ type: "escalation_replied", action });
      } catch (error2) {
        const viewModel = errorFromUnknown(error2, "escalation_reply_failed", "escalation");
        emitError(viewModel);
        throw error2;
      }
    }
    return {
      getState() {
        return cloneEscalation(state);
      },
      setState(nextState) {
        state = cloneEscalation(nextState);
      },
      clearEscalation() {
        state = null;
      },
      ingest(message) {
        if (message.type === "escalation::request") {
          state = normalizeEscalationState(message);
          return cloneEscalation(state);
        }
        if (message.type === "escalation::reply" && state) {
          const payload = asPayload(message);
          const escalationId = asNonEmptyString(payload["escalation_id"]);
          if (escalationId && escalationId === state.escalationId) {
            state = {
              ...state,
              status: "replied"
            };
          }
        }
        return cloneEscalation(state);
      },
      async replyToUser(content) {
        await reply("reply_user", content);
      },
      async returnToWorker(content) {
        await reply("operator_input", content);
      },
      async continueWorker(content) {
        await reply("continue", content);
      }
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/transcript-store.js
  function isUserSafeSystemError(message) {
    const payload = asPayload(message);
    const meta = isRecord(payload["meta"]) ? payload["meta"] : null;
    return meta?.["user_safe"] === true;
  }
  function shouldStoreInTranscript(message) {
    if (message.type === "system::error") {
      return isUserSafeSystemError(message);
    }
    return !message.type.startsWith("system::");
  }
  function streamedText(content) {
    if (typeof content === "string")
      return content;
    if (Array.isArray(content) && content.every((block2) => typeof block2 === "string"))
      return content.join("");
    return null;
  }
  function accumulatePartialContent(existing, incoming) {
    if (typeof existing === "string" && typeof incoming === "string")
      return `${existing}${incoming}`;
    const previous = streamedText(existing);
    const next = streamedText(incoming);
    if (previous === null || next === null)
      return incoming;
    return [`${previous}${next}`];
  }
  function firstPartialContent(content) {
    return Array.isArray(content) ? accumulatePartialContent([], content) : content;
  }
  function isReplayedDelivery(existing, incoming) {
    return typeof existing.seq === "number" && typeof incoming.seq === "number" && incoming.seq <= existing.seq;
  }
  function createTranscriptStore(options = {}) {
    function freezeOwnedValue(value, seen = /* @__PURE__ */ new WeakSet()) {
      if (value === null || typeof value !== "object" || seen.has(value))
        return value;
      seen.add(value);
      if (Array.isArray(value)) {
        for (const entry of value)
          freezeOwnedValue(entry, seen);
        return Object.freeze(value);
      }
      const prototype = Object.getPrototypeOf(value);
      if (prototype === Object.prototype || prototype === null) {
        for (const entry of Object.values(value))
          freezeOwnedValue(entry, seen);
        return Object.freeze(value);
      }
      return value;
    }
    function createOwnedMessage(message) {
      return freezeOwnedValue(projectViewAttachments(cloneMessage(message)));
    }
    const transcript = (options.initialTranscript ?? []).map(createOwnedMessage);
    const readonlyTranscript = new Proxy(transcript, {
      set() {
        throw new TypeError("Transcript view is read-only");
      },
      deleteProperty() {
        throw new TypeError("Transcript view is read-only");
      },
      defineProperty() {
        throw new TypeError("Transcript view is read-only");
      },
      setPrototypeOf() {
        throw new TypeError("Transcript view is read-only");
      }
    });
    const indexById = /* @__PURE__ */ new Map();
    const indexByClientMsgId = /* @__PURE__ */ new Map();
    const listeners = /* @__PURE__ */ new Set();
    let revision = 0;
    for (const [index, message] of transcript.entries()) {
      indexById.set(message.id, index);
      if (message.clientMsgId)
        indexByClientMsgId.set(message.clientMsgId, index);
    }
    function snapshot() {
      return transcript.map((message) => cloneMessage(message));
    }
    function notify(mutation) {
      for (const listener of Array.from(listeners)) {
        listener(mutation);
      }
    }
    function addMessage(message) {
      const ownedMessage = createOwnedMessage(message);
      transcript.push(ownedMessage);
      const index = transcript.length - 1;
      indexById.set(ownedMessage.id, index);
      if (ownedMessage.clientMsgId)
        indexByClientMsgId.set(ownedMessage.clientMsgId, index);
      revision += 1;
      const mutation = {
        type: "message_added",
        index,
        message: ownedMessage
      };
      notify(mutation);
      return {
        mutation
      };
    }
    function updateMessage(index, message) {
      const previous = transcript[index];
      const ownedMessage = createOwnedMessage(message);
      transcript[index] = ownedMessage;
      if (previous && previous.id !== ownedMessage.id) {
        indexById.delete(previous.id);
      }
      if (previous?.clientMsgId && previous.clientMsgId !== ownedMessage.clientMsgId) {
        indexByClientMsgId.delete(previous.clientMsgId);
      }
      indexById.set(ownedMessage.id, index);
      if (ownedMessage.clientMsgId)
        indexByClientMsgId.set(ownedMessage.clientMsgId, index);
      revision += 1;
      const mutation = {
        type: "message_updated",
        index,
        message: ownedMessage
      };
      notify(mutation);
      return {
        mutation
      };
    }
    function isReconcileableOutgoingUserMessage(message, clientMsgId) {
      return message.id.startsWith("client:") && message.type === "chat::message" && message.role === "user" && message.clientMsgId === clientMsgId && (message.deliveryStatus === "sending" || message.deliveryStatus === "sent" || message.deliveryStatus === "failed") && message.meta?.["client_msg_id"] === clientMsgId && (message.originalPayload !== void 0 || message.meta?.["persisted_outgoing"] === true);
    }
    function findReconcileableOutgoingUserMessageIndex(clientMsgId) {
      if (!clientMsgId) {
        return void 0;
      }
      const index = indexByClientMsgId.get(clientMsgId);
      return index !== void 0 && isReconcileableOutgoingUserMessage(transcript[index], clientMsgId) ? index : void 0;
    }
    function findEchoConfirmedUserMessageIndex(clientMsgId) {
      if (!clientMsgId)
        return void 0;
      const index = indexByClientMsgId.get(clientMsgId);
      const message = index === void 0 ? void 0 : transcript[index];
      return message && message.role === "user" && message.clientMsgId === clientMsgId && message.deliveryStatus === "processed" && (message.type === "chat::echo" || message.meta?.["echo_type"] === "chat::echo") ? index : void 0;
    }
    function mergeRepeatedUserEcho(existing, normalized) {
      return {
        ...existing,
        seq: existing.seq ?? normalized.seq ?? null,
        ts: existing.ts ?? normalized.ts ?? null,
        meta: mergeMessageMeta(existing.meta, normalized.meta)
      };
    }
    function reconcileOptimisticUserMessage(existing, normalized) {
      const hasServerTs = normalized.ts !== null && normalized.ts !== void 0;
      const nextMeta = {
        ...mergeMessageMeta(existing.meta, normalized.meta),
        timestamp_source: hasServerTs ? "server" : existing.meta?.["timestamp_source"],
        echo_seq: normalized.seq ?? existing.meta?.["echo_seq"],
        echo_type: "chat::echo",
        echo_ts: normalized.ts ?? existing.meta?.["echo_ts"]
      };
      return {
        ...existing,
        id: existing.id,
        type: existing.type,
        role: "user",
        content: existing.content,
        seq: normalized.seq ?? existing.seq ?? null,
        ts: normalized.ts ?? existing.ts ?? null,
        clientMsgId: existing.clientMsgId ?? normalized.clientMsgId,
        deliveryStatus: "processed",
        retryable: false,
        sendError: void 0,
        originalPayload: existing.originalPayload,
        meta: nextMeta
      };
    }
    function buildMalformedPartialMessage(message) {
      const error2 = createChatError("partial_missing_turn_id", "chat::partial is missing payload.turn_id", "chat::partial", { type: message.type });
      const fallbackMessage = {
        id: normalizeCortexMessage({
          ...message,
          type: "system::error",
          payload: {
            code: error2.code,
            message: error2.message
          }
        }).id,
        seq: message.seq ?? null,
        type: message.type,
        role: "error",
        content: error2.message,
        status: "error",
        ts: message.ts ?? null,
        meta: {
          code: error2.code,
          rawType: message.type
        }
      };
      const result = addMessage(fallbackMessage);
      return {
        ...result,
        error: error2
      };
    }
    return {
      getSnapshot() {
        return snapshot();
      },
      getView() {
        return readonlyTranscript;
      },
      getEntry(id2) {
        const index = indexById.get(id2);
        if (index === void 0)
          return null;
        return { index, message: transcript[index] };
      },
      getRevision() {
        return revision;
      },
      subscribe(listener) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      ingest(message) {
        if (!shouldStoreInTranscript(message)) {
          return {};
        }
        const payload = asPayload(message);
        if (message.type === "chat::partial" && !asNonEmptyString(payload["turn_id"]) && turnRef(payload) === null) {
          return buildMalformedPartialMessage(message);
        }
        const normalized = normalizeCortexMessage(message);
        const optimisticIndex = message.type === "chat::echo" && normalized.role === "user" ? findReconcileableOutgoingUserMessageIndex(normalized.clientMsgId) : void 0;
        const existingIndex = indexById.get(normalized.id);
        if (message.type === "chat::echo" && normalized.role === "user") {
          if (optimisticIndex !== void 0) {
            const existing = transcript[optimisticIndex];
            return updateMessage(optimisticIndex, reconcileOptimisticUserMessage(existing, normalized));
          }
          const processedIndex = findEchoConfirmedUserMessageIndex(normalized.clientMsgId);
          if (processedIndex !== void 0) {
            return updateMessage(processedIndex, mergeRepeatedUserEcho(transcript[processedIndex], normalized));
          }
          return addMessage({
            ...normalized,
            role: "user",
            deliveryStatus: "processed",
            retryable: false
          });
        }
        if (message.type === "chat::partial" && existingIndex !== void 0) {
          const existing = transcript[existingIndex];
          if (existing.status === "final" || isReplayedDelivery(existing, normalized)) {
            return {};
          }
          const nextMessage = {
            ...existing,
            seq: normalized.seq,
            type: normalized.type,
            role: normalized.role,
            status: "streaming",
            ts: normalized.ts,
            content: accumulatePartialContent(existing.content, normalized.content),
            meta: mergeMessageMeta(existing.meta, normalized.meta)
          };
          return updateMessage(existingIndex, nextMessage);
        }
        if (message.type === "chat::partial") {
          return addMessage({ ...normalized, content: firstPartialContent(normalized.content) });
        }
        if (message.type === "chat::answer" && existingIndex !== void 0) {
          const existing = transcript[existingIndex];
          const nextMessage = {
            ...existing,
            seq: normalized.seq,
            type: normalized.type,
            role: normalized.role,
            content: normalized.content,
            status: "final",
            ts: normalized.ts,
            meta: mergeMessageMeta(existing.meta, normalized.meta)
          };
          return updateMessage(existingIndex, nextMessage);
        }
        if (existingIndex !== void 0) {
          const attachments = mergeAttachments(transcript[existingIndex].meta?.["attachments"], normalized.meta?.["attachments"]);
          return updateMessage(existingIndex, attachments.length > 0 ? { ...normalized, meta: { ...normalized.meta ?? {}, attachments } } : normalized);
        }
        return addMessage(normalized);
      },
      reset() {
        transcript.length = 0;
        indexById.clear();
        indexByClientMsgId.clear();
        revision += 1;
        notify(null);
      },
      upsertLocalMessage(message) {
        const existingIndex = indexById.get(message.id);
        if (existingIndex !== void 0) {
          return updateMessage(existingIndex, message);
        }
        return addMessage(message);
      }
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/transcript-persistence.js
  var DEFAULT_TRANSCRIPT_TTL_MS = 7 * 24 * 60 * 60 * 1e3;
  var DATABASE_NAME = "cortex-sdk-ui";
  var DATABASE_VERSION = 1;
  var SESSIONS_STORE = "transcript-sessions";
  var MESSAGES_STORE = "transcript-messages";
  var SENSITIVE_KEY = /^(?:access_token|refresh_token|token|api_key|authorization|credentials?|password|secret|private.*file|file.*private|file_id|snapshot_id|storage_id|storage_key|file_layer_id|blob_ref|delivery_ticket|upload_ticket|file_link_secret|download_mint_url)$/;
  function sanitizeValue(value) {
    if (Array.isArray(value))
      return value.map(sanitizeValue);
    if (!isRecord(value))
      return value;
    const result = {};
    for (const [key, child] of Object.entries(value)) {
      const normalizedKey = key.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/-/g, "_").toLowerCase();
      if (!SENSITIVE_KEY.test(normalizedKey))
        result[key] = sanitizeValue(child);
    }
    return result;
  }
  function sanitizeTranscriptMessage(message) {
    const safe = sanitizeValue(projectViewAttachments(cloneMessage(message)));
    if (message.originalPayload && message.id.startsWith("client:")) {
      safe.meta = { ...safe.meta ?? {}, persisted_outgoing: true };
    }
    delete safe.originalPayload;
    return safe;
  }
  function requestResult(request2) {
    return new Promise((resolve, reject) => {
      request2.onsuccess = () => resolve(request2.result);
      request2.onerror = () => reject(request2.error ?? new Error("IndexedDB request failed"));
    });
  }
  function transactionDone(transaction) {
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("IndexedDB transaction failed"));
      transaction.onabort = () => reject(transaction.error ?? new Error("IndexedDB transaction aborted"));
    });
  }
  function openDatabase(factory) {
    return new Promise((resolve, reject) => {
      const request2 = factory.open(DATABASE_NAME, DATABASE_VERSION);
      request2.onupgradeneeded = () => {
        const database = request2.result;
        if (!database.objectStoreNames.contains(SESSIONS_STORE)) {
          database.createObjectStore(SESSIONS_STORE, { keyPath: "sessionKey" });
        }
        if (!database.objectStoreNames.contains(MESSAGES_STORE)) {
          const messages = database.createObjectStore(MESSAGES_STORE, { keyPath: "storageKey" });
          messages.createIndex("sessionKey", "sessionKey", { unique: false });
        }
      };
      request2.onsuccess = () => resolve(request2.result);
      request2.onerror = () => reject(request2.error ?? new Error("Unable to open transcript database"));
    });
  }
  async function deleteMessagesForSession(store, sessionKey) {
    const index = store.index("sessionKey");
    const keys2 = await requestResult(index.getAllKeys(IDBKeyRange.only(sessionKey)));
    for (const key of keys2)
      store.delete(key);
  }
  function createIndexedDbTranscriptPersistence(factory = typeof indexedDB === "undefined" ? void 0 : indexedDB) {
    if (!factory)
      return null;
    const databasePromise = openDatabase(factory);
    return {
      async load(sessionKey) {
        const database = await databasePromise;
        const transaction = database.transaction([SESSIONS_STORE, MESSAGES_STORE], "readonly");
        const done = transactionDone(transaction);
        const session = await requestResult(transaction.objectStore(SESSIONS_STORE).get(sessionKey));
        if (!session)
          return null;
        const rows = await requestResult(transaction.objectStore(MESSAGES_STORE).index("sessionKey").getAll(IDBKeyRange.only(sessionKey)));
        await done;
        rows.sort((left, right) => left.order - right.order);
        return {
          version: session.version,
          sessionKey,
          updatedAt: session.updatedAt,
          expiresAt: session.expiresAt,
          messages: rows.map((row) => cloneMessage(row.message))
        };
      },
      async save(sessionKey, transcript, changedMessages) {
        const database = await databasePromise;
        const transaction = database.transaction([SESSIONS_STORE, MESSAGES_STORE], "readwrite");
        const done = transactionDone(transaction);
        const sessions = transaction.objectStore(SESSIONS_STORE);
        const messages = transaction.objectStore(MESSAGES_STORE);
        sessions.put({
          sessionKey,
          version: transcript.version,
          updatedAt: transcript.updatedAt,
          expiresAt: transcript.expiresAt
        });
        for (const { order, message } of changedMessages) {
          messages.put({
            storageKey: `${sessionKey}\0${message.id}`,
            sessionKey,
            order,
            message: sanitizeTranscriptMessage(message)
          });
        }
        await done;
      },
      async delete(sessionKey) {
        const database = await databasePromise;
        const transaction = database.transaction([SESSIONS_STORE, MESSAGES_STORE], "readwrite");
        const done = transactionDone(transaction);
        transaction.objectStore(SESSIONS_STORE).delete(sessionKey);
        await deleteMessagesForSession(transaction.objectStore(MESSAGES_STORE), sessionKey);
        await done;
      },
      async purgeExpired(now) {
        const database = await databasePromise;
        const read = database.transaction(SESSIONS_STORE, "readonly");
        const done = transactionDone(read);
        const sessions = await requestResult(read.objectStore(SESSIONS_STORE).getAll());
        await done;
        for (const session of sessions) {
          if (session.expiresAt <= now)
            await this.delete(session.sessionKey);
        }
      }
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/types.js
  var TRANSCRIPT_SCHEMA_VERSION = 1;

  // node_modules/@cortex-suite/sdk-ui/dist/src/chat-controller.js
  var MESSAGE_SEND_TIMEOUT_MS = 15e3;
  var TRANSCRIPT_SAVE_DEBOUNCE_MS = 250;
  var LIFECYCLE_SESSION_STATE_MAP = {
    active: "ACTIVE",
    waiting: "WAITING",
    completed: "COMPLETED",
    failed: "FAILED",
    stopped: "STOPPED",
    timeout: "TIMEOUT",
    cancelled: "CANCELLED"
  };
  async function withTimeout(promise, timeoutMs, msg) {
    let timer;
    try {
      return await Promise.race([
        promise,
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error(msg)), timeoutMs);
          unrefTimer(timer);
        })
      ]);
    } finally {
      if (timer !== void 0)
        clearTimeout(timer);
    }
  }
  function unrefTimer(timer) {
    if (timer && typeof timer.unref === "function") {
      timer.unref();
    }
  }
  function generateClientMsgId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `msg_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }
  function normalizeQuestionOptions(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.filter((item) => isRecord(item)).map((item) => ({
      id: String(item["id"] ?? ""),
      label: String(item["label"] ?? "")
    })).filter((option) => option.id !== "" && option.label !== "");
  }
  function normalizeQuestionFields(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    const supportedTypes = /* @__PURE__ */ new Set(["select", "radio", "text", "boolean", "date", "email"]);
    return value.filter((item) => isRecord(item)).map((item) => {
      const key = asNonEmptyString(item["key"]);
      const rawType = asNonEmptyString(item["type"]);
      if (!key || !rawType || !supportedTypes.has(rawType)) {
        return null;
      }
      return {
        key,
        label: asNonEmptyString(item["label"]) ?? key,
        type: rawType,
        required: item["required"] === true,
        options: normalizeQuestionOptions(item["options"])
      };
    }).filter((item) => item !== null);
  }
  function choiceOptionsFromQuestions(questions) {
    if (questions.length !== 1) {
      return [];
    }
    const [question] = questions;
    if (question.type !== "select" && question.type !== "radio") {
      return [];
    }
    return question.options;
  }
  function buildAskUserOptions(rawQuestions) {
    if (!Array.isArray(rawQuestions)) {
      return [];
    }
    const options = [];
    for (const item of rawQuestions) {
      if (!isRecord(item) || item["type"] != null) {
        return [];
      }
      const id2 = asNonEmptyString(item["key"]);
      const label = asNonEmptyString(item["label"]) ?? id2;
      if (id2 && label) {
        options.push({ id: id2, label });
      }
    }
    return options;
  }
  function getSessionContextCorrespondent(client) {
    const rawSessionContext = client.sessionContext;
    if (isRecord(rawSessionContext) && isRecord(rawSessionContext["correspondent"])) {
      const contextCorrespondent = rawSessionContext["correspondent"];
      const name = asNonEmptyString(contextCorrespondent["name"]);
      if (name) {
        return {
          kind: asNonEmptyString(contextCorrespondent["kind"]) ?? void 0,
          id: asNonEmptyString(contextCorrespondent["id"]) ?? null,
          name,
          title: asNonEmptyString(contextCorrespondent["title"]) ?? null,
          subtitle: asNonEmptyString(contextCorrespondent["subtitle"]) ?? null,
          avatarUrl: asNonEmptyString(contextCorrespondent["avatarUrl"]) ?? asNonEmptyString(contextCorrespondent["avatar_url"]) ?? null
        };
      }
    }
    return null;
  }
  function summarizeSendPayload2(payload) {
    return {
      contentKind: Array.isArray(payload.content) ? "array" : typeof payload.content,
      contentLength: Array.isArray(payload.content) ? payload.content.length : void 0,
      hasAttachments: Boolean(payload.attachments?.length),
      attachmentCount: payload.attachments?.length ?? 0,
      metaKeys: payload.meta ? Object.keys(payload.meta) : [],
      clientMsgId: payload.meta && typeof payload.meta.client_msg_id === "string" ? payload.meta.client_msg_id : void 0
    };
  }
  function createChatController(options) {
    const listeners = /* @__PURE__ */ new Set();
    const transcriptStore = createTranscriptStore();
    const debug = createDebugLogger(options.debug);
    let transcriptPersistence = options.transcriptPersistence === void 0 ? createIndexedDbTranscriptPersistence() : options.transcriptPersistence;
    const transcriptTtlMs = options.transcriptTtlMs ?? DEFAULT_TRANSCRIPT_TTL_MS;
    let persistenceSessionKey = null;
    let restoredSessionKey = null;
    let persistenceTimer = null;
    let persistenceOperation = Promise.resolve();
    const pendingPersistedMessages = /* @__PURE__ */ new Map();
    let unsubscribeFromClient = null;
    let destroyed = false;
    let lastError = null;
    let activeQuestion = null;
    let workerState = { state: "idle" };
    let workerStateTtlTimer = null;
    let awaitingAnswer = false;
    let sessionCorrespondent = null;
    let sessionStateOverride = null;
    let authState = { state: "none" };
    const escalationController = createEscalationController({
      client: options.client,
      replyRequestBuilder: options.replyRequestBuilder,
      onEvent: (event) => {
        if (event.type === "error") {
          lastError = event.error;
        }
        emit(event);
        emitStateChanged();
      }
    });
    function getChannelState() {
      return options.client.channelState ?? "CLOSED";
    }
    function getSessionState() {
      return sessionStateOverride ?? options.client.sessionState ?? "CREATED";
    }
    function getSessionId() {
      return options.client.sessionId ?? options.client.sessionContext?.sessionId ?? null;
    }
    function getPersistenceSessionKey() {
      const sessionId = getSessionId();
      return sessionId ? `session:${sessionId}` : null;
    }
    function disablePersistence(error2) {
      debug.log("[sdk-ui] transcript persistence disabled", {
        error: error2 instanceof Error ? error2.message : String(error2)
      });
      transcriptPersistence = null;
      if (persistenceTimer !== null)
        clearTimeout(persistenceTimer);
      persistenceTimer = null;
      pendingPersistedMessages.clear();
      persistenceSessionKey = null;
    }
    async function flushTranscriptPersistence() {
      if (persistenceTimer !== null)
        clearTimeout(persistenceTimer);
      persistenceTimer = null;
      const persistence = transcriptPersistence;
      const sessionKey = persistenceSessionKey;
      if (!persistence || !sessionKey || pendingPersistedMessages.size === 0)
        return;
      const changedMessages = Array.from(pendingPersistedMessages.values());
      pendingPersistedMessages.clear();
      const now = Date.now();
      persistenceOperation = persistenceOperation.then(() => persistence.save(sessionKey, {
        version: TRANSCRIPT_SCHEMA_VERSION,
        sessionKey,
        updatedAt: now,
        expiresAt: now + transcriptTtlMs
      }, changedMessages)).catch(disablePersistence);
      await persistenceOperation;
    }
    function queueTranscriptPersistence(mutation) {
      if (!mutation || !transcriptPersistence || !persistenceSessionKey)
        return;
      pendingPersistedMessages.set(mutation.message.id, {
        order: mutation.index,
        message: sanitizeTranscriptMessage(mutation.message)
      });
      if (persistenceTimer !== null)
        return;
      persistenceTimer = setTimeout(() => {
        void flushTranscriptPersistence();
      }, TRANSCRIPT_SAVE_DEBOUNCE_MS);
      unrefTimer(persistenceTimer);
    }
    async function restoreTranscript() {
      const persistence = transcriptPersistence;
      const sessionKey = getPersistenceSessionKey();
      persistenceSessionKey = sessionKey;
      if (!persistence || !sessionKey || restoredSessionKey === sessionKey)
        return;
      if (restoredSessionKey !== null && restoredSessionKey !== sessionKey)
        transcriptStore.reset();
      restoredSessionKey = sessionKey;
      try {
        const now = Date.now();
        await persistence.purgeExpired(now);
        const persisted = await persistence.load(sessionKey);
        if (!persisted)
          return;
        const valid = persisted.version === TRANSCRIPT_SCHEMA_VERSION && persisted.sessionKey === sessionKey && persisted.expiresAt > now && Array.isArray(persisted.messages) && persisted.messages.every((message) => isRecord(message) && typeof message.id === "string" && typeof message.type === "string" && typeof message.role === "string");
        if (!valid) {
          await persistence.delete(sessionKey);
          return;
        }
        const existingIds = new Set(transcriptStore.getSnapshot().map((message) => message.id));
        for (const message of persisted.messages) {
          if (!existingIds.has(message.id))
            transcriptStore.upsertLocalMessage(message);
        }
      } catch (error2) {
        disablePersistence(error2);
      }
    }
    function deletePersistedTranscript() {
      const persistence = transcriptPersistence;
      const sessionKey = persistenceSessionKey ?? getPersistenceSessionKey();
      if (!persistence || !sessionKey)
        return;
      if (persistenceTimer !== null)
        clearTimeout(persistenceTimer);
      persistenceTimer = null;
      pendingPersistedMessages.clear();
      persistenceSessionKey = null;
      persistenceOperation = persistenceOperation.then(() => persistence.delete(sessionKey)).catch(disablePersistence);
    }
    function isSessionReady() {
      return getChannelState() === "OPEN" && getSessionId() !== null;
    }
    function defaultInputLockPolicy() {
      if (authState.state === "required" || authState.state === "submitting" || authState.state === "denied") {
        return { locked: true, reason: "auth_required" };
      }
      const sessionState = getSessionState();
      const escalation = escalationController.getState();
      if (getChannelState() === "CONNECTING" || getChannelState() === "RECONNECTING") {
        return {
          locked: true,
          reason: "session_opening"
        };
      }
      if (!isSessionReady()) {
        return {
          locked: true,
          reason: "session_not_ready"
        };
      }
      if (TERMINAL_SESSION_STATES.has(sessionState)) {
        return {
          locked: true,
          reason: `session_${sessionState.toLowerCase()}`
        };
      }
      if (awaitingAnswer) {
        return {
          locked: true,
          reason: "awaiting_answer"
        };
      }
      if (options.mode !== "operator" && escalation?.status === "pending") {
        return {
          locked: true,
          reason: "pending_escalation"
        };
      }
      return { locked: false };
    }
    function computeState(transcript, transcriptMutation) {
      const channelState = getChannelState();
      const sessionState = getSessionState();
      const sessionId = getSessionId();
      const sessionReady = isSessionReady();
      const escalation = escalationController.getState();
      const input = options.inputLockPolicy ? options.inputLockPolicy({
        mode: options.mode ?? "end_user",
        channelState,
        sessionState,
        sessionId,
        isSessionReady: sessionReady,
        escalation
      }) : defaultInputLockPolicy();
      return {
        session: {
          correspondent: sessionCorrespondent ? { ...sessionCorrespondent } : null
        },
        connection: {
          channelState,
          sessionState,
          sessionId,
          isSessionReady: sessionReady,
          isConnected: channelState === "OPEN",
          isStale: channelState === "STALE" || channelState === "RECONNECTING"
        },
        transcript,
        transcriptRevision: transcriptStore.getRevision(),
        transcriptMutation,
        input,
        auth: { ...authState },
        escalation: cloneEscalation(escalation),
        lastError,
        activeQuestion: activeQuestion ? {
          ...activeQuestion,
          questions: (activeQuestion.questions ?? []).map((question) => ({
            ...question,
            options: [...question.options]
          })),
          options: [...activeQuestion.options]
        } : null,
        workerState: { ...workerState }
      };
    }
    function emit(event) {
      options.onEvent?.(event);
    }
    function emitStateChanged(transcriptMutation = null) {
      const state = computeState(transcriptStore.getView(), transcriptMutation);
      for (const listener of Array.from(listeners)) {
        listener(state);
      }
      options.onStateChange?.(state);
      emit({ type: "state_changed", state });
    }
    function setError(error2) {
      lastError = error2;
      emit({ type: "error", error: error2 });
    }
    function clearWorkerStateTtl() {
      if (workerStateTtlTimer !== null) {
        clearTimeout(workerStateTtlTimer);
        workerStateTtlTimer = null;
      }
    }
    function applyWorkerState(next) {
      clearWorkerStateTtl();
      workerState = next;
      if (next.expiresAt !== void 0) {
        const remaining = next.expiresAt - Date.now();
        if (remaining <= 0) {
          workerState = { state: "idle" };
          return;
        }
        workerStateTtlTimer = setTimeout(() => {
          workerState = { state: "idle" };
          workerStateTtlTimer = null;
          emitStateChanged();
        }, remaining);
        unrefTimer(workerStateTtlTimer);
      }
    }
    function resetWorkerStateToIdle() {
      clearWorkerStateTtl();
      workerState = { state: "idle" };
    }
    function applySessionStateOverride(nextState) {
      if (nextState === null) {
        sessionStateOverride = null;
        return;
      }
      if (TERMINAL_SESSION_STATES.has(getSessionState()) && getSessionState() !== nextState) {
        return;
      }
      sessionStateOverride = nextState;
    }
    function resolveLifecycleStatus(message) {
      const payload = asPayload(message);
      const payloadMeta = isRecord(payload["meta"]) ? payload["meta"] : null;
      return (asNonEmptyString(payload["status"]) ?? asNonEmptyString(payload["state"]) ?? asNonEmptyString(payloadMeta?.["status"]) ?? asNonEmptyString(payloadMeta?.["state"]))?.toLowerCase() ?? null;
    }
    function handleSystemOpened() {
      const openedCorrespondent = getSessionContextCorrespondent(options.client);
      if (openedCorrespondent) {
        sessionCorrespondent = openedCorrespondent;
      }
      applySessionStateOverride("ACTIVE");
    }
    function handleSystemLifecycle(message) {
      const status2 = resolveLifecycleStatus(message);
      if (!status2) {
        return false;
      }
      const nextSessionState = LIFECYCLE_SESSION_STATE_MAP[status2] ?? null;
      if (nextSessionState) {
        applySessionStateOverride(nextSessionState);
      }
      if (status2 === "active") {
        resetWorkerStateToIdle();
        return true;
      }
      if (status2 === "busy") {
        applyWorkerState({ state: "working" });
        return true;
      }
      if (status2 === "idle") {
        resetWorkerStateToIdle();
        escalationController.clearEscalation();
        return true;
      }
      if (status2 === "waiting") {
        applyWorkerState({ state: "waiting" });
        return true;
      }
      if (TERMINAL_SESSION_STATES.has((nextSessionState ?? "").toUpperCase())) {
        awaitingAnswer = false;
        resetWorkerStateToIdle();
        deletePersistedTranscript();
        return true;
      }
      return nextSessionState !== null;
    }
    function ensureClientSubscription() {
      if (destroyed || unsubscribeFromClient) {
        return;
      }
      unsubscribeFromClient = options.client.onMessage(handleMessage);
    }
    function teardownClientSubscription() {
      if (!unsubscribeFromClient) {
        return;
      }
      unsubscribeFromClient();
      unsubscribeFromClient = null;
    }
    function shouldClearEscalationOnVisibleTranscriptMessage(message) {
      if (!escalationController.getState())
        return false;
      if (message.type === "escalation::request")
        return false;
      if (message.role === "user")
        return false;
      return true;
    }
    function handleMessage(message) {
      if (message.type === "system::opened") {
        handleSystemOpened();
        emitStateChanged();
        return;
      }
      if (message.type === "system::lifecycle") {
        if (handleSystemLifecycle(message)) {
          emitStateChanged();
        }
        return;
      }
      if (message.type === "system::state") {
        const payload = asPayload(message);
        const meta = isRecord(payload["meta"]) ? payload["meta"] : null;
        const stateName = asNonEmptyString(meta?.["state"]) ?? "idle";
        const label = asNonEmptyString(meta?.["label"]) ?? void 0;
        const ttlMs = typeof meta?.["ttl_ms"] === "number" ? meta["ttl_ms"] : void 0;
        const correlationId = asNonEmptyString(meta?.["correlation_id"]) ?? void 0;
        const expiresAt = ttlMs !== void 0 ? Date.now() + ttlMs : void 0;
        applyWorkerState({ state: stateName, label, expiresAt, correlation_id: correlationId });
        if (stateName === "idle") {
          escalationController.clearEscalation();
        }
        emitStateChanged();
        return;
      }
      if (message.type === "system::pong" || message.type === "system::telemetry" || message.type === "system::billing") {
        return;
      }
      if (message.type === "system::auth") {
        const payload = asPayload(message);
        const state = asNonEmptyString(payload["state"]);
        if (state === "required" || state === "denied" || state === "accepted") {
          const msg = asNonEmptyString(payload["message"]) ?? void 0;
          const method = asNonEmptyString(payload["method"]);
          authState = {
            state,
            message: msg,
            method: method === "login_password" ? "login_password" : void 0
          };
          emitStateChanged();
        }
        return;
      }
      const result = transcriptStore.ingest(message);
      queueTranscriptPersistence(result.mutation);
      if (result.mutation) {
        emit({
          type: result.mutation.type,
          message: cloneMessage(result.mutation.message)
        });
      }
      if (result.error) {
        lastError = result.error;
        emit({ type: "error", error: result.error });
      }
      const escalation = escalationController.ingest(message);
      if (message.type === "escalation::request" && escalation) {
        emit({ type: "escalation_opened", escalation: cloneEscalation(escalation) });
      }
      if (result.mutation && shouldClearEscalationOnVisibleTranscriptMessage(result.mutation.message)) {
        escalationController.clearEscalation();
      }
      if (message.type === "chat::question") {
        awaitingAnswer = false;
        resetWorkerStateToIdle();
        const payload = asPayload(message);
        const meta = isRecord(payload["meta"]) ? payload["meta"] : null;
        const questionRef = meta ? asNonEmptyString(meta["question_ref"]) ?? asNonEmptyString(meta["question_id"]) : null;
        const legacyQuestionId = questionRef && meta && !asNonEmptyString(meta["question_ref"]) ? asNonEmptyString(meta["question_id"]) : null;
        if (questionRef) {
          const questions = normalizeQuestionFields(meta?.["questions"]);
          const options2 = questions.length > 0 ? choiceOptionsFromQuestions(questions) : buildAskUserOptions(meta?.["questions"]);
          activeQuestion = {
            question_ref: questionRef,
            ...legacyQuestionId ? { question_id: legacyQuestionId } : {},
            input_type: asNonEmptyString(meta?.["input_type"]) ?? "radio",
            allow_reply: meta?.["allow_reply"] === true,
            questions,
            options: options2,
            turn_id: asNonEmptyString(payload["turn_id"]) ?? null
          };
        }
      }
      if (message.type === "chat::answer" || message.type === "system::error") {
        awaitingAnswer = false;
        activeQuestion = null;
        resetWorkerStateToIdle();
        if (message.type === "system::error") {
          escalationController.clearEscalation();
        }
      }
      if (message.type === "sandbox::lifecycle") {
        const payload = asPayload(message);
        const status2 = asNonEmptyString(payload["status"])?.toLowerCase() ?? null;
        if (status2 && ["completed", "failed", "stopped", "timeout", "cancelled"].includes(status2)) {
          awaitingAnswer = false;
        }
      }
      if (message.type === "system::error") {
        const payload = asPayload(message);
        lastError = createChatError(typeof payload["code"] === "string" ? payload["code"] : "system_error", typeof payload["message"] === "string" ? payload["message"] : "Runtime error", "system::error");
      }
      emitStateChanged(result.mutation ?? null);
    }
    async function runAction(action) {
      try {
        await action();
      } catch (error2) {
        if (!(error2 instanceof Error)) {
          setError(errorFromUnknown(error2));
        }
        throw error2;
      }
    }
    return {
      getState() {
        return computeState(transcriptStore.getSnapshot(), null);
      },
      subscribe(listener) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      async connect() {
        ensureClientSubscription();
        await restoreTranscript();
        emitStateChanged();
        await options.client.connect();
        await restoreTranscript();
        emitStateChanged();
      },
      async disconnect() {
        awaitingAnswer = false;
        sessionStateOverride = null;
        authState = { state: "none" };
        if (options.client.disconnect) {
          await flushTranscriptPersistence();
          await options.client.disconnect();
        }
        teardownClientSubscription();
        emitStateChanged();
      },
      async sendMessage(message) {
        ensureClientSubscription();
        const clientMsgId = generateClientMsgId();
        const id2 = `client:${clientMsgId}`;
        const sendPayload = {
          content: message.content,
          attachments: message.attachments,
          meta: {
            ...message.meta ?? {},
            client_msg_id: clientMsgId
          }
        };
        const optimistic = {
          id: id2,
          type: "chat::message",
          role: "user",
          content: message.content,
          status: "final",
          deliveryStatus: "sending",
          ts: (/* @__PURE__ */ new Date()).toISOString(),
          clientMsgId,
          retryable: false,
          meta: {
            ...message.meta ?? {},
            ...message.attachments ? { attachments: pendingAttachments(message.attachments) } : {},
            client_msg_id: clientMsgId,
            timestamp_source: "client"
          },
          originalPayload: sendPayload
        };
        const optimisticResult = transcriptStore.upsertLocalMessage(optimistic);
        queueTranscriptPersistence(optimisticResult.mutation);
        emitStateChanged(optimisticResult.mutation ?? null);
        try {
          debug.log("[sdk-ui] sendMessage -> client.sendMessage start", summarizeSendPayload2(sendPayload));
          await withTimeout(options.client.sendMessage(sendPayload), MESSAGE_SEND_TIMEOUT_MS, "Message was not sent");
          const sentResult = transcriptStore.upsertLocalMessage({
            ...optimistic,
            deliveryStatus: "sent",
            retryable: false,
            sendError: void 0
          });
          queueTranscriptPersistence(sentResult.mutation);
          awaitingAnswer = true;
          debug.log("[sdk-ui] sendMessage -> client.sendMessage done", {
            clientMsgId,
            ok: true
          });
          emitStateChanged(sentResult.mutation ?? null);
          return { ok: true, messageId: id2, clientMsgId };
        } catch (err) {
          awaitingAnswer = false;
          debug.log("[sdk-ui] sendMessage -> client.sendMessage failed", {
            clientMsgId,
            error: err instanceof Error ? err.message : String(err)
          });
          const sendError = err instanceof Error ? err.message : "Message was not sent";
          const failedResult = transcriptStore.upsertLocalMessage({ ...optimistic, deliveryStatus: "failed", retryable: true, sendError });
          queueTranscriptPersistence(failedResult.mutation);
          emitStateChanged(failedResult.mutation ?? null);
          return { ok: false, messageId: id2, clientMsgId, error: sendError };
        }
      },
      async retryMessage(messageId) {
        const entry = transcriptStore.getEntry(messageId);
        const msg = entry?.message && entry.message.role === "user" && entry.message.retryable === true && entry.message.originalPayload !== void 0 ? cloneMessage(entry.message) : null;
        if (!msg?.originalPayload || !msg.clientMsgId)
          return null;
        const clientMsgId = msg.clientMsgId;
        const updated = {
          ...msg,
          deliveryStatus: "sending",
          retryable: false,
          sendError: void 0
        };
        const retryingResult = transcriptStore.upsertLocalMessage(updated);
        queueTranscriptPersistence(retryingResult.mutation);
        emitStateChanged(retryingResult.mutation ?? null);
        try {
          debug.log("[sdk-ui] retryMessage -> client.sendMessage start", summarizeSendPayload2(msg.originalPayload));
          await withTimeout(options.client.sendMessage(msg.originalPayload), MESSAGE_SEND_TIMEOUT_MS, "Message was not sent");
          const sentResult = transcriptStore.upsertLocalMessage({
            ...updated,
            deliveryStatus: "sent",
            retryable: false,
            sendError: void 0
          });
          queueTranscriptPersistence(sentResult.mutation);
          awaitingAnswer = true;
          debug.log("[sdk-ui] retryMessage -> client.sendMessage done", {
            clientMsgId,
            ok: true
          });
          emitStateChanged(sentResult.mutation ?? null);
          return { ok: true, messageId, clientMsgId };
        } catch (err) {
          awaitingAnswer = false;
          debug.log("[sdk-ui] retryMessage -> client.sendMessage failed", {
            clientMsgId,
            error: err instanceof Error ? err.message : String(err)
          });
          const sendError = err instanceof Error ? err.message : "Message was not sent";
          const failedResult = transcriptStore.upsertLocalMessage({ ...updated, deliveryStatus: "failed", retryable: true, sendError });
          queueTranscriptPersistence(failedResult.mutation);
          emitStateChanged(failedResult.mutation ?? null);
          return { ok: false, messageId, clientMsgId, error: sendError };
        }
      },
      async submitLogin(credentials) {
        if (!options.client.sendLogin) {
          return { ok: false, error: "auth_not_supported" };
        }
        authState = { ...authState, state: "submitting" };
        emitStateChanged();
        try {
          await options.client.sendLogin(credentials);
          return { ok: true };
        } catch (err) {
          authState = {
            state: "denied",
            message: "Login failed",
            method: authState.method
          };
          emitStateChanged();
          return { ok: false, error: err instanceof Error ? err.message : "Login failed" };
        }
      },
      async replyToUser(content) {
        ensureClientSubscription();
        await runAction(() => escalationController.replyToUser(content));
      },
      async returnToWorker(content) {
        ensureClientSubscription();
        await runAction(() => escalationController.returnToWorker(content));
      },
      async continueWorker(content) {
        ensureClientSubscription();
        await runAction(() => escalationController.continueWorker(content));
      },
      destroy() {
        if (destroyed) {
          return;
        }
        destroyed = true;
        clearWorkerStateTtl();
        teardownClientSubscription();
        listeners.clear();
      }
    };
  }

  // node_modules/@cortex-suite/sdk-ui/dist/src/human-assistance-controller.js
  var MAX_REQUESTS2 = 64;
  var TERMINAL2 = /* @__PURE__ */ new Set(["resolved", "expired", "revoked", "delivery_failed", "cancelled"]);
  function fields(request2) {
    const result = [];
    if (request2.options.length) {
      result.push({
        key: "option_id",
        label: request2.question,
        type: "select",
        required: !request2.allow_text,
        options: [
          ...request2.options.map((option) => ({ ...option })),
          ...request2.allow_text ? [{ id: "", label: "Other\u2026" }] : []
        ]
      });
    }
    if (request2.allow_text) {
      result.push({
        key: "text",
        label: request2.question,
        type: "text",
        required: !request2.options.length,
        options: []
      });
    }
    return result;
  }
  function copyCard(card) {
    return {
      ...card,
      request: { ...card.request, options: card.request.options.map((option) => ({ ...option })) },
      fields: card.fields.map((field) => ({ ...field, options: field.options.map((option) => ({ ...option })) }))
    };
  }
  function createHumanAssistanceController(options) {
    const entries2 = /* @__PURE__ */ new Map();
    const tombstones = /* @__PURE__ */ new Set();
    const listeners = /* @__PURE__ */ new Set();
    const createId = options.createClientReplyId ?? (() => crypto.randomUUID());
    let overflow = false;
    let destroyed = false;
    function cards() {
      return [...entries2.values()].map((entry) => copyCard(entry.card));
    }
    function emit() {
      const snapshot = cards();
      for (const listener of listeners)
        listener(snapshot.map(copyCard));
    }
    function rememberTerminal(requestId) {
      if (tombstones.has(requestId))
        return;
      if (tombstones.size >= MAX_REQUESTS2) {
        overflow = true;
        return;
      }
      tombstones.add(requestId);
    }
    function ingestRequest(request2) {
      if (overflow || tombstones.has(request2.request_id) || entries2.has(request2.request_id))
        return;
      if (entries2.size >= MAX_REQUESTS2) {
        const terminal = [...entries2].find(([, entry]) => TERMINAL2.has(entry.card.status));
        if (terminal) {
          rememberTerminal(terminal[0]);
          entries2.delete(terminal[0]);
        }
      }
      if (overflow || entries2.size >= MAX_REQUESTS2)
        return;
      const owned = { ...request2, options: request2.options.map((option) => ({ ...option })) };
      entries2.set(request2.request_id, {
        card: { request: owned, fields: fields(owned), optionId: null, text: "", status: "pending", clientReplyId: null },
        submission: null,
        inFlight: false
      });
      emit();
    }
    function ingest(event) {
      if (destroyed)
        return;
      if (event.type === "human_assistance::request") {
        ingestRequest(event.payload);
        return;
      }
      const status2 = event.payload;
      const entry = entries2.get(status2.request_id);
      if (!entry) {
        if (TERMINAL2.has(status2.status))
          rememberTerminal(status2.request_id);
        return;
      }
      if (TERMINAL2.has(entry.card.status))
        return;
      if (status2.status === "resolved" || status2.status === "expired" || status2.status === "revoked" || status2.status === "delivery_failed" || status2.status === "cancelled") {
        entry.card.status = status2.status;
        entry.card.error = void 0;
        emit();
        return;
      }
      if (!entry.submission || entry.submission.clientReplyId !== status2.client_reply_id)
        return;
      if (entry.card.status === "accepted" || entry.card.status === "rejected")
        return;
      entry.card.status = status2.status === "reply_accepted" ? "accepted" : "rejected";
      entry.card.reason = status2.reason;
      entry.card.error = status2.status === "reply_rejected" ? status2.reason : void 0;
      emit();
    }
    function pending(requestId) {
      const entry = entries2.get(requestId);
      if (!entry || entry.card.status !== "pending")
        throw createControllerError("ha_request_inactive", "Human Assistance request is not pending.", "human_assistance");
      if (Date.now() >= Date.parse(entry.card.request.deadline_at)) {
        entry.card.error = "Human Assistance request has expired.";
        emit();
        throw createControllerError("ha_request_expired", "Human Assistance request has expired.", "human_assistance");
      }
      return entry;
    }
    async function send(entry) {
      if (!entry.submission || entry.inFlight)
        throw createControllerError("ha_send_unavailable", "Human Assistance reply cannot be sent.", "human_assistance");
      entry.inFlight = true;
      entry.card.error = void 0;
      entry.card.status = "sent";
      emit();
      try {
        await options.client.replyHumanAssistance({ ...entry.submission });
      } catch (error2) {
        if (entry.card.status === "sent")
          entry.card.error = error2 instanceof Error ? error2.message : "HA reply failed";
        emit();
        throw error2;
      } finally {
        entry.inFlight = false;
      }
    }
    function begin(requestId, action) {
      const entry = pending(requestId);
      const optionId = entry.card.optionId;
      const text3 = entry.card.text.trim();
      if (action === "answer" && !optionId && !text3) {
        entry.card.error = "Choose an option or enter text.";
        emit();
        throw createControllerError("ha_answer_empty", "Choose an option or enter text.", "human_assistance");
      }
      const clientReplyId = createId();
      entry.submission = {
        requestId,
        clientReplyId,
        action,
        ...action === "answer" && optionId ? { optionId } : {},
        ...action === "answer" && text3 ? { text: text3 } : {}
      };
      entry.card.clientReplyId = clientReplyId;
      return send(entry);
    }
    const unsubscribe = options.client.onHumanAssistance(ingest);
    for (const request2 of options.client.humanAssistanceRequests)
      ingestRequest(request2);
    return {
      getCards: cards,
      subscribe(listener) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      sync() {
        if (!destroyed)
          for (const request2 of options.client.humanAssistanceRequests)
            ingestRequest(request2);
      },
      selectOption(requestId, optionId) {
        const entry = pending(requestId);
        const selected = optionId === "" && entry.card.request.allow_text ? null : optionId;
        if (selected !== null && !entry.card.request.options.some((option) => option.id === selected)) {
          entry.card.error = "Unknown Human Assistance option.";
          emit();
          throw createControllerError("ha_option_invalid", "Unknown Human Assistance option.", "human_assistance");
        }
        entry.card.optionId = selected;
        entry.card.error = void 0;
        emit();
      },
      setText(requestId, text3) {
        const entry = pending(requestId);
        if (!entry.card.request.allow_text || typeof text3 !== "string" || text3.length > 4096) {
          entry.card.error = "Text is not allowed or is too long.";
          emit();
          throw createControllerError("ha_text_invalid", "Text is not allowed or is too long.", "human_assistance");
        }
        entry.card.text = text3;
        entry.card.error = void 0;
        emit();
      },
      submit(requestId) {
        return begin(requestId, "answer");
      },
      refuse(requestId) {
        return begin(requestId, "refuse");
      },
      retry(requestId) {
        const entry = entries2.get(requestId);
        if (!entry?.submission || entry.card.status !== "sent" || entry.inFlight)
          throw createControllerError("ha_retry_unavailable", "Human Assistance reply cannot be retried.", "human_assistance");
        if (Date.now() >= Date.parse(entry.card.request.deadline_at)) {
          entry.card.error = "Human Assistance request has expired.";
          emit();
          throw createControllerError("ha_request_expired", "Human Assistance request has expired.", "human_assistance");
        }
        return send(entry);
      },
      reset() {
        entries2.clear();
        tombstones.clear();
        overflow = false;
        emit();
      },
      destroy() {
        if (destroyed)
          return;
        destroyed = true;
        unsubscribe();
        entries2.clear();
        tombstones.clear();
        listeners.clear();
      }
    };
  }

  // node_modules/dompurify/dist/purify.es.mjs
  function _OverloadYield(e, d) {
    this.v = e, this.k = d;
  }
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _iterableToArrayLimit(r, t) {
    var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      var l, n, i, a, u = [], o = true, f = false;
      try {
        if (i = (e = e.call(r)).next, 0 === t) {
          if (Object(e) !== e) return;
          o = false;
        } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = true) ;
      } catch (r2) {
        f = true, n = r2;
      } finally {
        try {
          if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
        } finally {
          if (f) throw n;
        }
      }
      return u;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  function AsyncGenerator(e) {
    var t, n;
    function resume(t2, n2) {
      try {
        var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
        Promise.resolve(u ? o.v : o).then(function(n3) {
          if (u) {
            var i = "return" === t2 && o.k ? t2 : "next";
            if (!o.k || n3.done) return resume(i, n3);
            n3 = e[i](n3).value;
          }
          settle(!!r.done, n3);
        }, function(e2) {
          resume("throw", e2);
        });
      } catch (e2) {
        settle(2, e2);
      }
    }
    function settle(e2, r) {
      2 === e2 ? t.reject(r) : t.resolve({
        value: r,
        done: e2
      }), (t = t.next) ? resume(t.key, t.arg) : n = null;
    }
    this._invoke = function(e2, r) {
      return new Promise(function(o, u) {
        var i = {
          key: e2,
          arg: r,
          resolve: o,
          reject: u,
          next: null
        };
        n ? n = n.next = i : (t = n = i, resume(e2, r));
      });
    }, "function" != typeof e.return && (this.return = void 0);
  }
  AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
    return this;
  }, AsyncGenerator.prototype.next = function(e) {
    return this._invoke("next", e);
  }, AsyncGenerator.prototype.throw = function(e) {
    return this._invoke("throw", e);
  }, AsyncGenerator.prototype.return = function(e) {
    return this._invoke("return", e);
  };
  var entries = Object.entries;
  var objectKeys = Object.keys;
  var setPrototypeOf = Object.setPrototypeOf;
  var isFrozen = Object.isFrozen;
  var getPrototypeOf = Object.getPrototypeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var freeze = Object.freeze;
  var seal = Object.seal;
  var create = Object.create;
  var _ref = typeof Reflect !== "undefined" && Reflect;
  var apply = _ref.apply;
  var construct = _ref.construct;
  if (!freeze) freeze = function freeze2(x) {
    return x;
  };
  if (!seal) seal = function seal2(x) {
    return x;
  };
  if (!apply) apply = function apply2(func, thisArg) {
    for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
    return func.apply(thisArg, args);
  };
  if (!construct) construct = function construct2(Func) {
    for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
    return new Func(...args);
  };
  var arrayForEach = unapply(Array.prototype.forEach);
  var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
  var arrayPop = unapply(Array.prototype.pop);
  var arrayPush = unapply(Array.prototype.push);
  var arraySlice = unapply(Array.prototype.slice);
  var arraySplice = unapply(Array.prototype.splice);
  var arrayIsArray = Array.isArray;
  var setCreate = unconstruct(Set);
  var setAdd = unapply(Set.prototype.add);
  var setHas = unapply(Set.prototype.has);
  var setDelete = unapply(Set.prototype.delete);
  var mapCreate = unconstruct(Map);
  var mapGet = unapply(Map.prototype.get);
  var mapSet = unapply(Map.prototype.set);
  var stringToLowerCase = unapply(String.prototype.toLowerCase);
  var stringToString = unapply(String.prototype.toString);
  var stringMatch = unapply(String.prototype.match);
  var stringReplace = unapply(String.prototype.replace);
  var stringIndexOf = unapply(String.prototype.indexOf);
  var stringTrim = unapply(String.prototype.trim);
  var numberToString = unapply(Number.prototype.toString);
  var booleanToString = unapply(Boolean.prototype.toString);
  var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
  var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
  var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
  var objectToString = unapply(Object.prototype.toString);
  var regExpTestRaw = RegExp.prototype.test;
  var regExpTest = function regExpTest2(regExp, value) {
    if (regExp instanceof RegExp) regExp.lastIndex = 0;
    return apply(regExpTestRaw, regExp, [value]);
  };
  var typeErrorCreate = unconstruct(TypeError);
  function unapply(func) {
    return function(thisArg) {
      for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
      return apply(func, thisArg, args);
    };
  }
  function unconstruct(Func) {
    return function() {
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
      return construct(Func, args);
    };
  }
  function addToSet(set2, array) {
    let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
    if (setPrototypeOf) setPrototypeOf(set2, null);
    if (!arrayIsArray(array)) return set2;
    let l = array.length;
    while (l--) {
      let element2 = array[l];
      if (typeof element2 === "string") {
        const lcElement = transformCaseFunc(element2);
        if (lcElement !== element2) {
          if (!isFrozen(array)) array[l] = lcElement;
          element2 = lcElement;
        }
      }
      set2[element2] = true;
    }
    return set2;
  }
  function cleanArray(array) {
    for (let index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
    return array;
  }
  function clone(object2) {
    const newObject = create(null);
    for (const _ref2 of entries(object2)) {
      var _ref3 = _slicedToArray(_ref2, 2);
      const property = _ref3[0];
      const value = _ref3[1];
      if (objectHasOwnProperty(object2, property)) {
        if (arrayIsArray(value)) newObject[property] = cleanArray(value);
        else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
        else newObject[property] = value;
      }
    }
    return newObject;
  }
  function cloneSet(set2) {
    const newSet = create(null);
    const keys2 = objectKeys(set2);
    let l = keys2.length;
    while (l--) newSet[keys2[l]] = set2[keys2[l]];
    return newSet;
  }
  function stringifyValue(value) {
    switch (typeof value) {
      case "string":
        return value;
      case "number":
        return numberToString(value);
      case "boolean":
        return booleanToString(value);
      case "bigint":
        return bigintToString ? bigintToString(value) : "0";
      case "symbol":
        return symbolToString ? symbolToString(value) : "Symbol()";
      case "undefined":
        return objectToString(value);
      case "function":
      case "object": {
        if (value === null) return objectToString(value);
        const valueAsRecord = value;
        const valueToString = lookupGetter(valueAsRecord, "toString");
        if (typeof valueToString === "function") {
          const stringified = valueToString(valueAsRecord);
          return typeof stringified === "string" ? stringified : objectToString(stringified);
        }
        return objectToString(value);
      }
      default:
        return objectToString(value);
    }
  }
  function lookupGetter(object2, prop) {
    while (object2 !== null) {
      const desc = getOwnPropertyDescriptor(object2, prop);
      if (desc) {
        if (desc.get) return unapply(desc.get);
        if (typeof desc.value === "function") return unapply(desc.value);
      }
      object2 = getPrototypeOf(object2);
    }
    function fallbackValue() {
      return null;
    }
    return fallbackValue;
  }
  function lookupAccessor(object2, prop) {
    while (object2 !== null) {
      const desc = getOwnPropertyDescriptor(object2, prop);
      if (desc) return desc.get ? unapply(desc.get) : null;
      object2 = getPrototypeOf(object2);
    }
    return null;
  }
  function isRegex(value) {
    if (!value) return false;
    try {
      regExpTest(value, "");
      return true;
    } catch (_unused) {
      return false;
    }
  }
  var html$1 = freeze([
    "a",
    "abbr",
    "acronym",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "bdi",
    "bdo",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "decorator",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "element",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meter",
    "nav",
    "nobr",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "search",
    "section",
    "select",
    "shadow",
    "slot",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr"
  ]);
  var svg$1 = freeze([
    "svg",
    "a",
    "altglyph",
    "altglyphdef",
    "altglyphitem",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "circle",
    "clippath",
    "defs",
    "desc",
    "ellipse",
    "filter",
    "font",
    "g",
    "glyph",
    "glyphref",
    "hkern",
    "image",
    "line",
    "lineargradient",
    "marker",
    "mask",
    "metadata",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialgradient",
    "rect",
    "stop",
    "style",
    "switch",
    "symbol",
    "text",
    "textpath",
    "title",
    "tref",
    "tspan",
    "view",
    "vkern"
  ]);
  var svgFilters = freeze([
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feDropShadow",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence"
  ]);
  var svgDisallowed = freeze([
    "animate",
    "color-profile",
    "cursor",
    "discard",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignobject",
    "hatch",
    "hatchpath",
    "mesh",
    "meshgradient",
    "meshpatch",
    "meshrow",
    "missing-glyph",
    "script",
    "set",
    "solidcolor",
    "unknown",
    "use"
  ]);
  var mathMl$1 = freeze([
    "math",
    "menclose",
    "merror",
    "mfenced",
    "mfrac",
    "mglyph",
    "mi",
    "mlabeledtr",
    "mmultiscripts",
    "mn",
    "mo",
    "mover",
    "mpadded",
    "mphantom",
    "mroot",
    "mrow",
    "ms",
    "mspace",
    "msqrt",
    "mstyle",
    "msub",
    "msup",
    "msubsup",
    "mtable",
    "mtd",
    "mtext",
    "mtr",
    "munder",
    "munderover",
    "mprescripts"
  ]);
  var mathMlDisallowed = freeze([
    "maction",
    "maligngroup",
    "malignmark",
    "mlongdiv",
    "mscarries",
    "mscarry",
    "msgroup",
    "mstack",
    "msline",
    "msrow",
    "semantics",
    "annotation",
    "annotation-xml",
    "mprescripts",
    "none"
  ]);
  var text = freeze(["#text"]);
  var html = freeze([
    "accept",
    "action",
    "align",
    "alt",
    "autocapitalize",
    "autocomplete",
    "autopictureinpicture",
    "autoplay",
    "background",
    "bgcolor",
    "border",
    "capture",
    "cellpadding",
    "cellspacing",
    "checked",
    "cite",
    "class",
    "clear",
    "color",
    "cols",
    "colspan",
    "command",
    "commandfor",
    "controls",
    "controlslist",
    "coords",
    "crossorigin",
    "datetime",
    "decoding",
    "default",
    "dir",
    "disabled",
    "disablepictureinpicture",
    "disableremoteplayback",
    "download",
    "draggable",
    "enctype",
    "enterkeyhint",
    "exportparts",
    "face",
    "for",
    "headers",
    "height",
    "hidden",
    "high",
    "href",
    "hreflang",
    "id",
    "inert",
    "inputmode",
    "integrity",
    "ismap",
    "kind",
    "label",
    "lang",
    "list",
    "loading",
    "loop",
    "low",
    "max",
    "maxlength",
    "media",
    "method",
    "min",
    "minlength",
    "multiple",
    "muted",
    "name",
    "nonce",
    "noshade",
    "novalidate",
    "nowrap",
    "open",
    "optimum",
    "part",
    "pattern",
    "placeholder",
    "playsinline",
    "popover",
    "popovertarget",
    "popovertargetaction",
    "poster",
    "preload",
    "pubdate",
    "radiogroup",
    "readonly",
    "rel",
    "required",
    "rev",
    "reversed",
    "role",
    "rows",
    "rowspan",
    "spellcheck",
    "scope",
    "selected",
    "shape",
    "size",
    "sizes",
    "slot",
    "span",
    "srclang",
    "start",
    "src",
    "srcset",
    "step",
    "style",
    "summary",
    "tabindex",
    "title",
    "translate",
    "type",
    "usemap",
    "valign",
    "value",
    "width",
    "wrap",
    "xmlns"
  ]);
  var svg = freeze([
    "accent-height",
    "accumulate",
    "additive",
    "alignment-baseline",
    "amplitude",
    "ascent",
    "attributename",
    "attributetype",
    "azimuth",
    "basefrequency",
    "baseline-shift",
    "begin",
    "bias",
    "by",
    "class",
    "clip",
    "clippathunits",
    "clip-path",
    "clip-rule",
    "color",
    "color-interpolation",
    "color-interpolation-filters",
    "color-profile",
    "color-rendering",
    "cx",
    "cy",
    "d",
    "dx",
    "dy",
    "diffuseconstant",
    "direction",
    "display",
    "divisor",
    "dominant-baseline",
    "dur",
    "edgemode",
    "elevation",
    "end",
    "exponent",
    "fill",
    "fill-opacity",
    "fill-rule",
    "filter",
    "filterunits",
    "flood-color",
    "flood-opacity",
    "font-family",
    "font-size",
    "font-size-adjust",
    "font-stretch",
    "font-style",
    "font-variant",
    "font-weight",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyph-name",
    "glyphref",
    "gradientunits",
    "gradienttransform",
    "height",
    "href",
    "id",
    "image-rendering",
    "in",
    "in2",
    "intercept",
    "k",
    "k1",
    "k2",
    "k3",
    "k4",
    "kerning",
    "keypoints",
    "keysplines",
    "keytimes",
    "lang",
    "lengthadjust",
    "letter-spacing",
    "kernelmatrix",
    "kernelunitlength",
    "lighting-color",
    "local",
    "marker-end",
    "marker-mid",
    "marker-start",
    "markerheight",
    "markerunits",
    "markerwidth",
    "maskcontentunits",
    "maskunits",
    "max",
    "mask",
    "mask-type",
    "media",
    "method",
    "mode",
    "min",
    "name",
    "numoctaves",
    "offset",
    "operator",
    "opacity",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "paint-order",
    "path",
    "pathlength",
    "patterncontentunits",
    "patterntransform",
    "patternunits",
    "pointer-events",
    "points",
    "preservealpha",
    "preserveaspectratio",
    "primitiveunits",
    "r",
    "rx",
    "ry",
    "radius",
    "refx",
    "refy",
    "repeatcount",
    "repeatdur",
    "restart",
    "result",
    "rotate",
    "scale",
    "seed",
    "shape-rendering",
    "slope",
    "specularconstant",
    "specularexponent",
    "spreadmethod",
    "startoffset",
    "stddeviation",
    "stitchtiles",
    "stop-color",
    "stop-opacity",
    "stroke-dasharray",
    "stroke-dashoffset",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-opacity",
    "stroke",
    "stroke-width",
    "style",
    "surfacescale",
    "systemlanguage",
    "tabindex",
    "tablevalues",
    "targetx",
    "targety",
    "transform",
    "transform-origin",
    "text-anchor",
    "text-decoration",
    "text-orientation",
    "text-rendering",
    "textlength",
    "type",
    "u1",
    "u2",
    "unicode",
    "values",
    "vector-effect",
    "viewbox",
    "visibility",
    "version",
    "vert-adv-y",
    "vert-origin-x",
    "vert-origin-y",
    "width",
    "word-spacing",
    "wrap",
    "writing-mode",
    "xchannelselector",
    "ychannelselector",
    "x",
    "x1",
    "x2",
    "xmlns",
    "y",
    "y1",
    "y2",
    "z",
    "zoomandpan"
  ]);
  var mathMl = freeze([
    "accent",
    "accentunder",
    "align",
    "bevelled",
    "close",
    "columnalign",
    "columnlines",
    "columnspacing",
    "columnspan",
    "denomalign",
    "depth",
    "dir",
    "display",
    "displaystyle",
    "encoding",
    "fence",
    "frame",
    "height",
    "href",
    "id",
    "largeop",
    "length",
    "linethickness",
    "lquote",
    "lspace",
    "mathbackground",
    "mathcolor",
    "mathsize",
    "mathvariant",
    "maxsize",
    "minsize",
    "movablelimits",
    "notation",
    "numalign",
    "open",
    "rowalign",
    "rowlines",
    "rowspacing",
    "rowspan",
    "rspace",
    "rquote",
    "scriptlevel",
    "scriptminsize",
    "scriptsizemultiplier",
    "selection",
    "separator",
    "separators",
    "stretchy",
    "subscriptshift",
    "supscriptshift",
    "symmetric",
    "voffset",
    "width",
    "xmlns"
  ]);
  var xml = freeze([
    "xlink:href",
    "xml:id",
    "xlink:title",
    "xml:space",
    "xmlns:xlink"
  ]);
  var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
  var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
  var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
  var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
  var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
  var NUL = seal(/\u0000/g);
  var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
  var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
  var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
  var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
  var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
  var DOCTYPE_NAME = seal(/^html$/i);
  var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
  var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
  var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
  var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
  var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
  var SELF_CLOSING_TAG = seal(/\/>/i);
  var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
  var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
  var NODE_TYPE = {
    element: 1,
    text: 3,
    processingInstruction: 7,
    comment: 8,
    document: 9,
    documentFragment: 11
  };
  var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
    "style",
    "script",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
    "plaintext",
    "noscript"
  ]));
  var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
  var VOID_ELEMENTS = freeze(addToSet({}, [
    "area",
    "base",
    "basefont",
    "bgsound",
    "br",
    "col",
    "embed",
    "frame",
    "hr",
    "img",
    "input",
    "keygen",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr"
  ]));
  var getGlobal = function getGlobal2() {
    return typeof window === "undefined" ? null : window;
  };
  var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
    if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
    let suffix = null;
    const ATTR_NAME = "data-tt-policy-suffix";
    if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
    const policyName = "dompurify" + (suffix ? "#" + suffix : "");
    try {
      return trustedTypes.createPolicy(policyName, {
        createHTML(html2) {
          return html2;
        },
        createScriptURL(scriptUrl) {
          return scriptUrl;
        }
      });
    } catch (_) {
      console.warn("TrustedTypes policy " + policyName + " could not be created.");
      return null;
    }
  };
  var _createHooksMap = function _createHooksMap2() {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: []
    };
  };
  var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
    return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
  };
  var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
    const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
    return value && typeof value === "object" ? clone(value) : fallback;
  };
  function createDOMPurify() {
    let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
    const DOMPurify = (root) => createDOMPurify(root);
    DOMPurify.version = "3.5.1";
    DOMPurify.removed = [];
    if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
      DOMPurify.isSupported = false;
      return DOMPurify;
    }
    let document2 = window2.document;
    const originalDocument = document2;
    const currentScript2 = originalDocument.currentScript;
    const HTMLTemplateElement = window2.HTMLTemplateElement, Node2 = window2.Node, Element = window2.Element, NodeFilter = window2.NodeFilter, DOMParser = window2.DOMParser, MutationObserver = window2.MutationObserver, trustedTypes = window2.trustedTypes;
    const ElementPrototype = Element.prototype;
    const remove = lookupGetter(ElementPrototype, "remove");
    const removeChild = lookupGetter(ElementPrototype, "removeChild");
    const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
    const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
    const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
    const getParentNode = lookupGetter(ElementPrototype, "parentNode");
    const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
    const getAttributes = lookupGetter(ElementPrototype, "attributes");
    const getNodeType = Node2 && Node2.prototype ? lookupGetter(Node2.prototype, "nodeType") : null;
    const getNodeName = Node2 && Node2.prototype ? lookupGetter(Node2.prototype, "nodeName") : null;
    const getOwnerDocument = Node2 && Node2.prototype ? lookupGetter(Node2.prototype, "ownerDocument") : null;
    const _readNodeType = function _readNodeType2(node) {
      return getNodeType ? getNodeType(node) : node.nodeType;
    };
    const _readNodeName = function _readNodeName2(node) {
      return getNodeName ? getNodeName(node) : node.nodeName;
    };
    const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
    const _readNamespaceURI = function _readNamespaceURI2(element2) {
      return getNamespaceURI ? getNamespaceURI(element2) : element2.namespaceURI;
    };
    const _readAttributes = function _readAttributes2(node) {
      return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
    };
    if (typeof HTMLTemplateElement === "function") {
      const template = document2.createElement("template");
      if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
    }
    let trustedTypesPolicy;
    let emptyHTML = "";
    let defaultTrustedTypesPolicy;
    let defaultTrustedTypesPolicyResolved = false;
    let IN_TRUSTED_TYPES_POLICY = 0;
    const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
      if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
    };
    const _createTrustedHTML = function _createTrustedHTML2(html2) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy.createHTML(html2);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _signOutput = function _signOutput2(html2) {
      return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
    };
    const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy.createScriptURL(scriptUrl);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
      if (!defaultTrustedTypesPolicyResolved) {
        defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript2);
        defaultTrustedTypesPolicyResolved = true;
      }
      return defaultTrustedTypesPolicy;
    };
    const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
    const importNode = originalDocument.importNode;
    let hooks = _createHooksMap();
    DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
    const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
    let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
    let ALLOWED_TAGS = null;
    const DEFAULT_ALLOWED_TAGS = addToSet({}, [
      ...html$1,
      ...svg$1,
      ...svgFilters,
      ...mathMl$1,
      ...text
    ]);
    let ALLOWED_ATTR = null;
    const DEFAULT_ALLOWED_ATTR = addToSet({}, [
      ...html,
      ...svg,
      ...mathMl,
      ...xml
    ]);
    let CUSTOM_ELEMENT_HANDLING = null;
    let FORBID_TAGS = null;
    let FORBID_ATTR = null;
    const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
      tagCheck: {
        writable: true,
        configurable: false,
        enumerable: true,
        value: null
      },
      attributeCheck: {
        writable: true,
        configurable: false,
        enumerable: true,
        value: null
      }
    }));
    let ALLOW_ARIA_ATTR = true;
    let ALLOW_DATA_ATTR = true;
    let ALLOW_UNKNOWN_PROTOCOLS = false;
    let ALLOW_SELF_CLOSE_IN_ATTR = true;
    let SAFE_FOR_TEMPLATES = false;
    let SAFE_FOR_XML = true;
    let WHOLE_DOCUMENT = false;
    let SET_CONFIG = false;
    let SET_CONFIG_ALLOWED_TAGS = null;
    let SET_CONFIG_ALLOWED_ATTR = null;
    let FORCE_BODY = false;
    let RETURN_DOM = false;
    let RETURN_DOM_FRAGMENT = false;
    let RETURN_TRUSTED_TYPE = false;
    let SANITIZE_DOM = true;
    let SANITIZE_NAMED_PROPS = false;
    const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
    let KEEP_CONTENT = true;
    let IN_PLACE = false;
    let IN_PLACE_VISITED = null;
    let IN_PLACE_RETURNS = null;
    let USE_PROFILES = false;
    let FORBID_CONTENTS = null;
    const DEFAULT_FORBID_CONTENTS = addToSet({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "selectedcontent",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp"
    ]);
    let DATA_URI_TAGS = null;
    const DEFAULT_DATA_URI_TAGS = addToSet({}, [
      "audio",
      "video",
      "img",
      "source",
      "image",
      "track"
    ]);
    let URI_SAFE_ATTRIBUTES = null;
    const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns"
    ]);
    const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
    const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
    let NAMESPACE = HTML_NAMESPACE;
    let IS_EMPTY_INPUT = false;
    let ALLOWED_NAMESPACES = null;
    const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
      MATHML_NAMESPACE,
      SVG_NAMESPACE,
      HTML_NAMESPACE
    ], stringToString);
    const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
      "mi",
      "mo",
      "mn",
      "ms",
      "mtext"
    ]));
    let MATHML_TEXT_INTEGRATION_POINTS = null;
    const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
    let HTML_INTEGRATION_POINTS = null;
    const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
    const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
      "title",
      "style",
      "font",
      "a",
      "script"
    ]);
    let PARSER_MEDIA_TYPE = null;
    const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
    const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
    let transformCaseFunc = null;
    let CONFIG = null;
    let ACTIVE_CONFIG = null;
    const formElement = document2.createElement("form");
    const isRegexOrFunction = function isRegexOrFunction2(testValue) {
      return testValue instanceof RegExp || testValue instanceof Function;
    };
    const _parseConfig = function _parseConfig2() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!cfg || typeof cfg !== "object") cfg = {};
      cfg = clone(cfg);
      PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
      transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
      ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
      ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
      ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
      URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
        transform: transformCaseFunc,
        base: DEFAULT_URI_SAFE_ATTRIBUTES
      });
      DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
        transform: transformCaseFunc,
        base: DEFAULT_DATA_URI_TAGS
      });
      FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
      FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
      FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
      USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
      ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
      ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
      ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
      ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
      SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
      SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
      WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
      RETURN_DOM = cfg.RETURN_DOM || false;
      RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
      RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
      FORCE_BODY = cfg.FORCE_BODY || false;
      SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
      SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
      KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
      IN_PLACE = cfg.IN_PLACE || false;
      IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
      NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
      MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
      HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
      const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
      CUSTOM_ELEMENT_HANDLING = create(null);
      if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
      if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
      if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
      seal(CUSTOM_ELEMENT_HANDLING);
      if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
      if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
      if (USE_PROFILES) {
        if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
        ALLOWED_TAGS = addToSet({}, text);
        ALLOWED_ATTR = create(null);
        if (USE_PROFILES.html === true) {
          addToSet(ALLOWED_TAGS, html$1);
          addToSet(ALLOWED_ATTR, html);
        }
        if (USE_PROFILES.svg === true) {
          addToSet(ALLOWED_TAGS, svg$1);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.svgFilters === true) {
          addToSet(ALLOWED_TAGS, svgFilters);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.mathMl === true) {
          addToSet(ALLOWED_TAGS, mathMl$1);
          addToSet(ALLOWED_ATTR, mathMl);
          addToSet(ALLOWED_ATTR, xml);
        }
      }
      EXTRA_ELEMENT_HANDLING.tagCheck = null;
      EXTRA_ELEMENT_HANDLING.attributeCheck = null;
      if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
        if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
        else if (arrayIsArray(cfg.ADD_TAGS)) {
          if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
          addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
        if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
        else if (arrayIsArray(cfg.ADD_ATTR)) {
          if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
          addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
        if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
        addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
      }
      if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
      if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
        "html",
        "head",
        "body"
      ]);
      if (ALLOWED_TAGS.table) {
        ALLOWED_TAGS.tbody = true;
        delete FORBID_TAGS.tbody;
      }
      if (cfg.TRUSTED_TYPES_POLICY) {
        if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        const previousTrustedTypesPolicy = trustedTypesPolicy;
        trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
        try {
          emptyHTML = _createTrustedHTML("");
        } catch (error2) {
          trustedTypesPolicy = previousTrustedTypesPolicy;
          throw error2;
        }
      } else if (cfg.TRUSTED_TYPES_POLICY === null) {
        trustedTypesPolicy = void 0;
        emptyHTML = "";
      } else {
        if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
        if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
      }
      CONFIG = freeze(cfg);
    };
    const ALL_SVG_TAGS = addToSet({}, [
      ...svg$1,
      ...svgFilters,
      ...svgDisallowed
    ]);
    const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
    const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
      if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
      return Boolean(ALL_SVG_TAGS[tagName]);
    };
    const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
      if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
      return Boolean(ALL_MATHML_TAGS[tagName]);
    };
    const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
      if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
      return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
    };
    const _checkValidNamespace = function _checkValidNamespace2(element2) {
      const elementNamespace = _readNamespaceURI(element2);
      const tagName = stringToLowerCase(_readNodeName(element2));
      const parentNode = getParentNode(element2);
      let parentNamespace = NAMESPACE;
      let parentTagName = "template";
      if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
        parentNamespace = _readNamespaceURI(parentNode);
        parentTagName = stringToLowerCase(_readNodeName(parentNode));
      }
      if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
      if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
      return PARSER_MEDIA_TYPE === "application/xhtml+xml";
    };
    const _forceRemove = function _forceRemove2(node) {
      arrayPush(DOMPurify.removed, { element: node });
      _unmarkVisited(node);
      try {
        getParentNode(node).removeChild(node);
      } catch (_) {
        remove(node);
        if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
      }
    };
    const _stripAttributeNode = function _stripAttributeNode2(element2, attribute2, name) {
      try {
        removeAttributeNode(element2, attribute2);
      } catch (_) {
        try {
          element2.removeAttribute(name);
        } catch (_2) {
        }
      }
    };
    const _neutralizeRoot = function _neutralizeRoot2(root) {
      _neutralizeSubtree(root);
      const childNodes = getChildNodes(root);
      if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
        try {
          removeChild(root, child);
        } catch (_) {
        }
      });
      if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
    };
    const _removeAttribute = function _removeAttribute2(name, element2, attr) {
      if (!attr) try {
        attr = element2.getAttributeNode(name);
      } catch (_) {
        attr = null;
      }
      arrayPush(DOMPurify.removed, {
        attribute: attr || null,
        from: element2
      });
      if (attr) _stripAttributeNode(element2, attr, name);
      else try {
        element2.removeAttribute(name);
      } catch (_) {
      }
      if (name === "is") {
        if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
          _forceRemove(element2);
        } catch (_) {
        }
        else try {
          element2.setAttribute(name, "");
        } catch (_) {
        }
      }
    };
    const _stripAttributes = function _stripAttributes2(element2, keepAllowed) {
      const attributes = getAttributes(element2);
      if (!attributes) return;
      for (let i = attributes.length - 1; i >= 0; --i) {
        const attribute2 = attributes[i];
        const name = attribute2 && attribute2.name;
        if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)])) _stripAttributeNode(element2, attribute2, name);
      }
    };
    const _walkTree = function _walkTree2(root, visit) {
      let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
      const stack = [root];
      while (stack.length > 0) {
        const node = stack.pop();
        if (visit(node) === false) continue;
        if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
          const shadowRoot = getShadowRoot(node);
          if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
        }
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
      }
    };
    const _neutralizeSubtree = function _neutralizeSubtree2(root) {
      _walkTree(root, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
      });
    };
    const _collectLiveNodes = function _collectLiveNodes2(root) {
      const nodes = [];
      _walkTree(root, (node) => {
        nodes.push(node);
      }, true);
      return nodes;
    };
    const _observeMirrorTargets = function _observeMirrorTargets2(before) {
      let observer = null;
      if (!MutationObserver) return observer;
      arrayForEach(before, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element && transformCaseFunc(_readNodeName(node)) === "selectedcontent") {
          observer = observer || new MutationObserver(() => void 0);
          observer.observe(node, { childList: true });
        }
      });
      return observer;
    };
    const _neutralizeMirrorCopies = function _neutralizeMirrorCopies2(observer) {
      arrayForEach(observer.takeRecords(), (record) => {
        arrayForEach(record.addedNodes, _neutralizeSubtree);
        arrayForEach(record.removedNodes, _neutralizeSubtree);
      });
      observer.disconnect();
    };
    const _neutralizeEscapedElements = function _neutralizeEscapedElements2(root, before) {
      const reachable = setCreate();
      arrayForEach(_collectLiveNodes(root), (node) => {
        if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
      });
      arrayForEach(before, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) _stripAttributes(node, true);
      });
    };
    const _neutralizeDiscarded = function _neutralizeDiscarded2(root, before) {
      let rootRemoved = false;
      arrayForEach(DOMPurify.removed, (entry) => {
        if (entry.element) {
          rootRemoved = rootRemoved || entry.element === root;
          _neutralizeSubtree(entry.element);
        }
      });
      _neutralizeEscapedElements(root, before);
      return rootRemoved;
    };
    const _failClosed = function _failClosed2(root, before) {
      _neutralizeRoot(root);
      _neutralizeDiscarded(root, before);
    };
    const MAX_UNVISITED_ROUNDS = 8;
    const _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes2(root, before) {
      const visited = IN_PLACE_VISITED;
      let original = null;
      const getOriginal = () => {
        if (!original) {
          original = setCreate();
          arrayForEach(before, (beforeNode) => {
            setAdd(original, beforeNode);
          });
        }
        return original;
      };
      for (let round = 0; ; round++) {
        const live = _collectLiveNodes(root);
        const containers = [root];
        let pending = false;
        arrayForEach(live, (node) => {
          if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
          else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
        });
        if (!pending) return;
        if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
        arrayForEach(containers, (container, index) => {
          _sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
        });
      }
    };
    const _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn2(container, inShadow, root, original) {
      const iterator = _createNodeIterator(container);
      let node;
      while (node = iterator.nextNode()) {
        if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
        if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
        _sanitizeNode(node, root);
      }
    };
    const _markVisited = function _markVisited2(node) {
      if (!IN_PLACE_VISITED) return;
      setAdd(IN_PLACE_VISITED, node);
      const returns = mapGet(IN_PLACE_RETURNS, node);
      if (returns === void 0) return;
      if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
      mapSet(IN_PLACE_RETURNS, node, returns + 1);
    };
    const _unmarkVisited = function _unmarkVisited2(node) {
      if (!IN_PLACE_VISITED) return;
      setDelete(IN_PLACE_VISITED, node);
      if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
    };
    const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
      if (!SAFE_FOR_XML) return false;
      if (lcName === "patchsrc") return true;
      return lcName === "for" && lcTag !== "label" && lcTag !== "output";
    };
    const _neutralizePatchLinkage = function _neutralizePatchLinkage2(root) {
      if (!SAFE_FOR_XML) return;
      _walkTree(root, (node) => {
        const nodeType = _readNodeType(node);
        if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
          try {
            remove(node);
          } catch (_) {
          }
          return false;
        }
        if (nodeType === NODE_TYPE.element) {
          const element2 = node;
          const lcTag = transformCaseFunc(_readNodeName(node));
          try {
            if (element2.hasAttribute && element2.hasAttribute("patchsrc")) element2.removeAttribute("patchsrc");
            if (element2.hasAttribute && element2.hasAttribute("for") && _isPatchLinkageAttribute("for", lcTag)) element2.removeAttribute("for");
          } catch (_) {
          }
        }
        return true;
      });
    };
    const _initDocument = function _initDocument2(dirty) {
      let doc = null;
      let leadingWhitespace = null;
      if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
      else {
        const matches = stringMatch(dirty, LEADING_WHITESPACE);
        leadingWhitespace = matches && matches[0];
      }
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
      const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
      if (NAMESPACE === HTML_NAMESPACE) try {
        doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
      } catch (_) {
      }
      if (!doc || !doc.documentElement) {
        doc = implementation.createDocument(NAMESPACE, "template", null);
        try {
          doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
        } catch (_) {
        }
      }
      const body = doc.body || doc.documentElement;
      if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
      if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
      return WHOLE_DOCUMENT ? doc.documentElement : body;
    };
    const _createNodeIterator = function _createNodeIterator2(root) {
      let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
      return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
    };
    const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
      value = stringReplace(value, MUSTACHE_EXPR$1, " ");
      value = stringReplace(value, ERB_EXPR$1, " ");
      value = stringReplace(value, TMPLIT_EXPR$1, " ");
      return value;
    };
    const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
      var _node$querySelectorAl;
      _scrubOwnCharacterData(node);
      const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
      if (templates) arrayForEach(templates, (tmpl) => {
        if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
      });
    };
    const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
    const TABLE_CONTENT = addToSet({}, [
      "caption",
      "colgroup",
      "col",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "td",
      "th",
      "style",
      "script",
      "template"
    ]);
    const _fosterTableContent = function _fosterTableContent2(root) {
      var _root$querySelectorAl;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
      const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
      if (!structures || structures.length === 0) return;
      arrayForEach(structures, (structure) => {
        arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
          const nodeType = _readNodeType(child);
          if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
          let table2 = structure;
          while (table2 && stringToLowerCase(_readNodeName(table2)) !== "table") table2 = table2 === root ? null : getParentNode(table2);
          const tableParent = table2 && table2 !== root ? getParentNode(table2) : null;
          if (tableParent) try {
            tableParent.insertBefore(child, table2);
          } catch (_) {
          }
        });
      });
    };
    const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
      _fosterTableContent(node);
      node.normalize();
      const walker = _createNodeIterator(node, true);
      let previousText = null;
      let currentNode = walker.nextNode();
      while (currentNode) {
        let data = currentNode.data;
        if (regExpTest(NUL, data)) {
          data = stringReplace(data, NUL, "");
          currentNode.data = data;
        }
        if (regExpTest(TMPL_MARKER, data)) {
          data = _stripTemplateExpressions(data);
          currentNode.data = data;
        }
        if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
          if (previousText) {
            const tail = previousText.data;
            const boundary = tail[tail.length - 1] + data[0];
            if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
          }
          previousText = currentNode;
        }
        currentNode = walker.nextNode();
      }
    };
    const _isClobbered = function _isClobbered2(element2) {
      const realTagName = getNodeName ? getNodeName(element2) : null;
      if (typeof realTagName !== "string") return false;
      if (transformCaseFunc(realTagName) !== "form") return false;
      return typeof element2.nodeName !== "string" || typeof element2.textContent !== "string" || typeof element2.removeChild !== "function" || element2.attributes !== getAttributes(element2) || typeof element2.removeAttribute !== "function" || typeof element2.removeAttributeNode !== "function" || typeof element2.getAttributeNode !== "function" || typeof element2.setAttribute !== "function" || typeof element2.namespaceURI !== "string" || typeof element2.insertBefore !== "function" || typeof element2.hasChildNodes !== "function" || element2.nodeType !== getNodeType(element2) || element2.childNodes !== getChildNodes(element2);
    };
    const _nodeTypeOf = function _nodeTypeOf2(value) {
      if (!getNodeType || typeof value !== "object" || value === null) return null;
      try {
        const nodeType = getNodeType(value);
        return typeof nodeType === "number" ? nodeType : null;
      } catch (_) {
        return null;
      }
    };
    const _isDocumentFragment = function _isDocumentFragment2(value) {
      return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
    };
    const _isNode = function _isNode2(value) {
      return _nodeTypeOf(value) !== null;
    };
    function _executeHooks(hooks2, currentNode, data) {
      if (hooks2.length === 0) return;
      arrayForEach(hooks2, (hook) => {
        hook.call(DOMPurify, currentNode, data, CONFIG);
      });
    }
    const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
      const isVoid = Boolean(VOID_ELEMENTS[tagName]);
      const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
      if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
      if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
      if (isVoid) return currentNode.hasChildNodes();
      if (_isNode(currentNode.firstElementChild)) return true;
      return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
    };
    const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
      if (nodeType === NODE_TYPE.processingInstruction) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
      return false;
    };
    const _matchesNameCheck = function _matchesNameCheck2(check, name) {
      if (check instanceof RegExp) return regExpTest(check, name);
      if (check instanceof Function) {
        for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
        return Boolean(check(name, ...args));
      }
      return false;
    };
    const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
      if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
      if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
        const parentNode = getParentNode(currentNode);
        const childNodes = getChildNodes(currentNode);
        if (childNodes && parentNode && currentNode !== root) {
          const childCount = childNodes.length;
          for (let i = childCount - 1; i >= 0; --i) parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
        }
      }
      _forceRemove(currentNode);
      return true;
    };
    const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set2, defaultSet, setConfigSet) {
      if (hookList.length === 0) return set2;
      return set2 === defaultSet || set2 === setConfigSet ? cloneSet(set2) : set2;
    };
    const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
      if (currentNode === root || getParentNode(currentNode) !== null) return false;
      if (IN_PLACE) _neutralizeSubtree(currentNode);
      _unmarkVisited(currentNode);
      return true;
    };
    const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
      _markVisited(currentNode);
      _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      const tagName = transformCaseFunc(_readNodeName(currentNode));
      const nodeType = _readNodeType(currentNode);
      ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
      _executeHooks(hooks.uponSanitizeElement, currentNode, {
        tagName,
        allowedTags: ALLOWED_TAGS
      });
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
      if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
        _forceRemove(currentNode);
        return true;
      }
      if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
        const text3 = currentNode.textContent;
        const content = _stripTemplateExpressions(text3);
        if (text3 !== content) {
          arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
          currentNode.textContent = content;
        }
      }
      _executeHooks(hooks.afterSanitizeElements, currentNode, null);
      return _handleHookDetachedNode(currentNode, root);
    };
    const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
      if (FORBID_ATTR[lcName]) return false;
      if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
      if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
      const nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
      if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
      if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
      if (!nameIsPermitted) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
      if (URI_SAFE_ATTRIBUTES[lcName]) return true;
      const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
      if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
      if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
      if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
      return !value;
    };
    const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
      "annotation-xml",
      "color-profile",
      "font-face",
      "font-face-format",
      "font-face-name",
      "font-face-src",
      "font-face-uri",
      "missing-glyph"
    ]);
    const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
      return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
    };
    const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
      if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
        case "TrustedHTML":
          return _createTrustedHTML(value);
        case "TrustedScriptURL":
          return _createTrustedScriptURL(value);
      }
      return value;
    };
    const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
      try {
        if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
        else currentNode.setAttribute(name, value);
        if (_isClobbered(currentNode)) {
          _forceRemove(currentNode);
          return false;
        }
        return true;
      } catch (_) {
        _removeAttribute(name, currentNode);
        return false;
      }
    };
    const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
      if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
      return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
    };
    const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
      _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return;
      const attributes = _readAttributes(currentNode);
      if (!attributes || _isClobbered(currentNode)) return;
      ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
      const hookEvent = {
        attrName: "",
        attrValue: "",
        keepAttr: true,
        allowedAttributes: ALLOWED_ATTR,
        forceKeepAttr: void 0
      };
      let l = attributes.length;
      const lcTag = transformCaseFunc(_readNodeName(currentNode));
      while (l--) {
        const attr = attributes[l];
        if (!attr) continue;
        const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
        const lcName = transformCaseFunc(name);
        const initValue = attrValue;
        let value = name === "value" ? initValue : stringTrim(initValue);
        let recreatedNamedProp = false;
        hookEvent.attrName = lcName;
        hookEvent.attrValue = value;
        hookEvent.keepAttr = true;
        hookEvent.forceKeepAttr = void 0;
        _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
        value = hookEvent.attrValue;
        if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
          _removeAttribute(name, currentNode, attr);
          value = SANITIZE_NAMED_PROPS_PREFIX + value;
          recreatedNamedProp = true;
        }
        if (_isUnsafeAttributeValue(name, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (hookEvent.forceKeepAttr) continue;
        if (!hookEvent.keepAttr) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
        if (!_isValidAttribute(lcTag, lcName, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
        if (value !== initValue) {
          if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
        }
      }
      _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
      _handleHookDetachedNode(currentNode, root);
    };
    const _sanitizeNode = function _sanitizeNode2(node, root) {
      _sanitizeElements(node, root);
      _sanitizeAttributes(node, root);
      if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
    };
    const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
      let shadowNode = null;
      const shadowIterator = _createNodeIterator(fragment);
      _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
      while (shadowNode = shadowIterator.nextNode()) {
        _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
        _sanitizeNode(shadowNode, fragment);
        if (_readNodeType(shadowNode) === NODE_TYPE.element) {
          const innerSr = getShadowRoot(shadowNode);
          if (_isDocumentFragment(innerSr)) {
            _sanitizeAttachedShadowRoots(innerSr);
            _sanitizeShadowDOM2(innerSr);
          }
        }
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
      _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
    };
    const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
      const stack = [{
        node: root,
        shadow: null
      }];
      while (stack.length > 0) {
        const item = stack.pop();
        if (item.shadow) {
          _sanitizeShadowDOM2(item.shadow);
          continue;
        }
        const node = item.node;
        const isElement = _readNodeType(node) === NODE_TYPE.element;
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
          node: childNodes[i],
          shadow: null
        });
        if (isElement) {
          const rootName = getNodeName ? getNodeName(node) : null;
          if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
            const content = node.content;
            if (_isDocumentFragment(content)) stack.push({
              node: content,
              shadow: null
            });
          }
        }
        if (isElement) {
          const sr = getShadowRoot(node);
          if (_isDocumentFragment(sr)) stack.push({
            node: null,
            shadow: sr
          }, {
            node: sr,
            shadow: null
          });
        }
      }
    };
    const _sanitize = function _sanitize2(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      let body = null;
      let importedNode = null;
      let currentNode = null;
      let returnNode = null;
      IS_EMPTY_INPUT = !dirty;
      if (IS_EMPTY_INPUT) dirty = "<!-->";
      if (typeof dirty !== "string" && !_isNode(dirty)) {
        dirty = stringifyValue(dirty);
        if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
      }
      if (!DOMPurify.isSupported) return dirty;
      if (SET_CONFIG) {
        ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
        ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
      } else _parseConfig(cfg);
      ACTIVE_CONFIG = CONFIG;
      DOMPurify.removed = [];
      const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
      let inPlaceNodes = [];
      const outerVisited = IN_PLACE_VISITED;
      const outerReturns = IN_PLACE_RETURNS;
      if (inPlace) {
        _neutralizePatchLinkage(dirty);
        inPlaceNodes = _collectLiveNodes(dirty);
        const nn = _readNodeName(dirty);
        if (typeof nn === "string") {
          const tagName = transformCaseFunc(nn);
          if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
            _failClosed(dirty, inPlaceNodes);
            throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
          }
        }
        if (_isClobbered(dirty)) {
          _failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
        }
        IN_PLACE_VISITED = setCreate();
        IN_PLACE_RETURNS = mapCreate();
      } else if (_isNode(dirty)) {
        body = _initDocument("<!---->");
        const scratchDocument = body.ownerDocument;
        importedNode = scratchDocument.importNode(dirty, true);
        const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
        if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
          scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
          body = importedNode;
        } else if (isHtmlElement && importedNode.nodeName === "HTML") {
          scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
          body = importedNode;
        } else body.appendChild(importedNode);
        _sanitizeAttachedShadowRoots(body);
      } else {
        if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
        body = _initDocument(dirty);
        if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
      }
      if (body && FORCE_BODY) _forceRemove(body.firstChild);
      const walkRoot = inPlace ? dirty : body;
      let mirrorObserver = null;
      try {
        if (inPlace) {
          mirrorObserver = _observeMirrorTargets(inPlaceNodes);
          _sanitizeAttachedShadowRoots(dirty);
        }
        const nodeIterator = _createNodeIterator(walkRoot);
        while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
        if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
      } catch (error2) {
        if (inPlace) _failClosed(dirty, inPlaceNodes);
        throw error2;
      } finally {
        if (mirrorObserver) _neutralizeMirrorCopies(mirrorObserver);
        IN_PLACE_VISITED = outerVisited;
        IN_PLACE_RETURNS = outerReturns;
      }
      if (inPlace) {
        if (_neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
        return dirty;
      }
      if (RETURN_DOM) {
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
        if (RETURN_DOM_FRAGMENT) {
          returnNode = createDocumentFragment.call(body.ownerDocument);
          while (body.firstChild) returnNode.appendChild(body.firstChild);
        } else returnNode = body;
        if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
        return returnNode;
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
      let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
      if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
      return _signOutput(serializedHTML);
    };
    DOMPurify.sanitize = function(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      const outerConfig = ACTIVE_CONFIG;
      const outerTags = ALLOWED_TAGS;
      const outerAttr = ALLOWED_ATTR;
      const outerRemoved = DOMPurify.removed;
      ACTIVE_CONFIG = null;
      try {
        return _sanitize(dirty, cfg);
      } finally {
        ACTIVE_CONFIG = outerConfig;
        if (outerConfig) {
          if (!SET_CONFIG) _parseConfig(outerConfig);
          ALLOWED_TAGS = outerTags;
          ALLOWED_ATTR = outerAttr;
          DOMPurify.removed = outerRemoved;
        }
      }
    };
    DOMPurify.setConfig = function() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      _parseConfig(cfg);
      SET_CONFIG = true;
      SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
      SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
    };
    DOMPurify.clearConfig = function() {
      CONFIG = null;
      SET_CONFIG = false;
      SET_CONFIG_ALLOWED_TAGS = null;
      SET_CONFIG_ALLOWED_ATTR = null;
      trustedTypesPolicy = defaultTrustedTypesPolicy;
      emptyHTML = "";
    };
    DOMPurify.isValidAttribute = function(tag, attr, value) {
      if (!CONFIG) _parseConfig({});
      const lcTag = transformCaseFunc(tag);
      const lcName = transformCaseFunc(attr);
      if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
      return _isValidAttribute(lcTag, lcName, value);
    };
    DOMPurify.addHook = function(entryPoint, hookFunction) {
      if (typeof hookFunction !== "function") return;
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      arrayPush(hooks[entryPoint], hookFunction);
    };
    DOMPurify.removeHook = function(entryPoint, hookFunction) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      if (hookFunction !== void 0) {
        const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
        return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
      }
      return arrayPop(hooks[entryPoint]);
    };
    DOMPurify.removeHooks = function(entryPoint) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      hooks[entryPoint] = [];
    };
    DOMPurify.removeAllHooks = function() {
      hooks = _createHooksMap();
    };
    return DOMPurify;
  }
  var purify_default = createDOMPurify();

  // node_modules/markdown-it/lib/common/utils.mjs
  var utils_exports = {};
  __export(utils_exports, {
    arrayReplaceAt: () => arrayReplaceAt,
    asciiTrim: () => asciiTrim,
    assign: () => assign,
    escapeHtml: () => escapeHtml,
    escapeRE: () => escapeRE,
    fromCodePoint: () => fromCodePoint2,
    has: () => has,
    isMdAsciiPunct: () => isMdAsciiPunct,
    isPunctChar: () => isPunctChar,
    isPunctCharCode: () => isPunctCharCode,
    isSpace: () => isSpace,
    isString: () => isString,
    isValidEntityCode: () => isValidEntityCode,
    isWhiteSpace: () => isWhiteSpace,
    lib: () => lib,
    normalizeReference: () => normalizeReference,
    unescapeAll: () => unescapeAll,
    unescapeMd: () => unescapeMd
  });

  // node_modules/mdurl/index.mjs
  var mdurl_exports = {};
  __export(mdurl_exports, {
    decode: () => decode_default,
    encode: () => encode_default,
    format: () => format,
    parse: () => parse_default
  });

  // node_modules/mdurl/lib/decode.mjs
  var decodeCache = {};
  function getDecodeCache(exclude) {
    let cache = decodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = decodeCache[exclude] = [];
    for (let i = 0; i < 128; i++) {
      const ch = String.fromCharCode(i);
      cache.push(ch);
    }
    for (let i = 0; i < exclude.length; i++) {
      const ch = exclude.charCodeAt(i);
      cache[ch] = "%" + ("0" + ch.toString(16).toUpperCase()).slice(-2);
    }
    return cache;
  }
  function decode(string, exclude) {
    if (typeof exclude !== "string") {
      exclude = decode.defaultChars;
    }
    const cache = getDecodeCache(exclude);
    return string.replace(/(%[a-f0-9]{2})+/gi, function(seq) {
      let result = "";
      for (let i = 0, l = seq.length; i < l; i += 3) {
        const b1 = parseInt(seq.slice(i + 1, i + 3), 16);
        if (b1 < 128) {
          result += cache[b1];
          continue;
        }
        if ((b1 & 224) === 192 && i + 3 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          if ((b2 & 192) === 128) {
            const chr = b1 << 6 & 1984 | b2 & 63;
            if (chr < 128) {
              result += "\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i += 3;
            continue;
          }
        }
        if ((b1 & 240) === 224 && i + 6 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128) {
            const chr = b1 << 12 & 61440 | b2 << 6 & 4032 | b3 & 63;
            if (chr < 2048 || chr >= 55296 && chr <= 57343) {
              result += "\uFFFD\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i += 6;
            continue;
          }
        }
        if ((b1 & 248) === 240 && i + 9 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
          const b4 = parseInt(seq.slice(i + 10, i + 12), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128 && (b4 & 192) === 128) {
            let chr = b1 << 18 & 1835008 | b2 << 12 & 258048 | b3 << 6 & 4032 | b4 & 63;
            if (chr < 65536 || chr > 1114111) {
              result += "\uFFFD\uFFFD\uFFFD\uFFFD";
            } else {
              chr -= 65536;
              result += String.fromCharCode(55296 + (chr >> 10), 56320 + (chr & 1023));
            }
            i += 9;
            continue;
          }
        }
        result += "\uFFFD";
      }
      return result;
    });
  }
  decode.defaultChars = ";/?:@&=+$,#";
  decode.componentChars = "";
  var decode_default = decode;

  // node_modules/mdurl/lib/encode.mjs
  var encodeCache = {};
  function getEncodeCache(exclude) {
    let cache = encodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = encodeCache[exclude] = [];
    for (let i = 0; i < 128; i++) {
      const ch = String.fromCharCode(i);
      if (/^[0-9a-z]$/i.test(ch)) {
        cache.push(ch);
      } else {
        cache.push("%" + ("0" + i.toString(16).toUpperCase()).slice(-2));
      }
    }
    for (let i = 0; i < exclude.length; i++) {
      cache[exclude.charCodeAt(i)] = exclude[i];
    }
    return cache;
  }
  function encode(string, exclude, keepEscaped) {
    if (typeof exclude !== "string") {
      keepEscaped = exclude;
      exclude = encode.defaultChars;
    }
    if (typeof keepEscaped === "undefined") {
      keepEscaped = true;
    }
    const cache = getEncodeCache(exclude);
    let result = "";
    for (let i = 0, l = string.length; i < l; i++) {
      const code2 = string.charCodeAt(i);
      if (keepEscaped && code2 === 37 && i + 2 < l) {
        if (/^[0-9a-f]{2}$/i.test(string.slice(i + 1, i + 3))) {
          result += string.slice(i, i + 3);
          i += 2;
          continue;
        }
      }
      if (code2 < 128) {
        result += cache[code2];
        continue;
      }
      if (code2 >= 55296 && code2 <= 57343) {
        if (code2 >= 55296 && code2 <= 56319 && i + 1 < l) {
          const nextCode = string.charCodeAt(i + 1);
          if (nextCode >= 56320 && nextCode <= 57343) {
            result += encodeURIComponent(string[i] + string[i + 1]);
            i++;
            continue;
          }
        }
        result += "%EF%BF%BD";
        continue;
      }
      result += encodeURIComponent(string[i]);
    }
    return result;
  }
  encode.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  encode.componentChars = "-_.!~*'()";
  var encode_default = encode;

  // node_modules/mdurl/lib/format.mjs
  function format(url) {
    let result = "";
    result += url.protocol || "";
    result += url.slashes ? "//" : "";
    result += url.auth ? url.auth + "@" : "";
    if (url.hostname && url.hostname.indexOf(":") !== -1) {
      result += "[" + url.hostname + "]";
    } else {
      result += url.hostname || "";
    }
    result += url.port ? ":" + url.port : "";
    result += url.pathname || "";
    result += url.search || "";
    result += url.hash || "";
    return result;
  }

  // node_modules/mdurl/lib/parse.mjs
  function Url() {
    this.protocol = null;
    this.slashes = null;
    this.auth = null;
    this.port = null;
    this.hostname = null;
    this.hash = null;
    this.search = null;
    this.pathname = null;
  }
  var protocolPattern = /^([a-z0-9.+-]+:)/i;
  var portPattern = /:[0-9]*$/;
  var simplePathPattern = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/;
  var delims = ["<", ">", '"', "`", " ", "\r", "\n", "	"];
  var unwise = ["{", "}", "|", "\\", "^", "`"].concat(delims);
  var autoEscape = ["'"].concat(unwise);
  var nonHostChars = ["%", "/", "?", ";", "#"].concat(autoEscape);
  var hostEndingChars = ["/", "?", "#"];
  var hostnameMaxLen = 255;
  var hostnamePartPattern = /^[+a-z0-9A-Z_-]{0,63}$/;
  var hostnamePartStart = /^([+a-z0-9A-Z_-]{0,63})(.*)$/;
  var hostlessProtocol = {
    javascript: true,
    "javascript:": true
  };
  var slashedProtocol = {
    http: true,
    https: true,
    ftp: true,
    gopher: true,
    file: true,
    "http:": true,
    "https:": true,
    "ftp:": true,
    "gopher:": true,
    "file:": true
  };
  function urlParse(url, slashesDenoteHost) {
    if (url && url instanceof Url) return url;
    const u = new Url();
    u.parse(url, slashesDenoteHost);
    return u;
  }
  Url.prototype.parse = function(url, slashesDenoteHost) {
    let lowerProto, hec, slashes;
    let rest = url;
    rest = rest.trim();
    if (!slashesDenoteHost && url.split("#").length === 1) {
      const simplePath = simplePathPattern.exec(rest);
      if (simplePath) {
        this.pathname = simplePath[1];
        if (simplePath[2]) {
          this.search = simplePath[2];
        }
        return this;
      }
    }
    let proto = protocolPattern.exec(rest);
    if (proto) {
      proto = proto[0];
      lowerProto = proto.toLowerCase();
      this.protocol = proto;
      rest = rest.substr(proto.length);
    }
    if (slashesDenoteHost || proto || rest.match(/^\/\/[^@\/]+@[^@\/]+/)) {
      slashes = rest.substr(0, 2) === "//";
      if (slashes && !(proto && hostlessProtocol[proto])) {
        rest = rest.substr(2);
        this.slashes = true;
      }
    }
    if (!hostlessProtocol[proto] && (slashes || proto && !slashedProtocol[proto])) {
      let hostEnd = -1;
      for (let i = 0; i < hostEndingChars.length; i++) {
        hec = rest.indexOf(hostEndingChars[i]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      let auth, atSign;
      if (hostEnd === -1) {
        atSign = rest.lastIndexOf("@");
      } else {
        atSign = rest.lastIndexOf("@", hostEnd);
      }
      if (atSign !== -1) {
        auth = rest.slice(0, atSign);
        rest = rest.slice(atSign + 1);
        this.auth = auth;
      }
      hostEnd = -1;
      for (let i = 0; i < nonHostChars.length; i++) {
        hec = rest.indexOf(nonHostChars[i]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      if (hostEnd === -1) {
        hostEnd = rest.length;
      }
      if (rest[hostEnd - 1] === ":") {
        hostEnd--;
      }
      const host = rest.slice(0, hostEnd);
      rest = rest.slice(hostEnd);
      this.parseHost(host);
      this.hostname = this.hostname || "";
      const ipv6Hostname = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!ipv6Hostname) {
        const hostparts = this.hostname.split(/\./);
        for (let i = 0, l = hostparts.length; i < l; i++) {
          const part = hostparts[i];
          if (!part) {
            continue;
          }
          if (!part.match(hostnamePartPattern)) {
            let newpart = "";
            for (let j = 0, k = part.length; j < k; j++) {
              if (part.charCodeAt(j) > 127) {
                newpart += "x";
              } else {
                newpart += part[j];
              }
            }
            if (!newpart.match(hostnamePartPattern)) {
              const validParts = hostparts.slice(0, i);
              const notHost = hostparts.slice(i + 1);
              const bit = part.match(hostnamePartStart);
              if (bit) {
                validParts.push(bit[1]);
                notHost.unshift(bit[2]);
              }
              if (notHost.length) {
                rest = notHost.join(".") + rest;
              }
              this.hostname = validParts.join(".");
              break;
            }
          }
        }
      }
      if (this.hostname.length > hostnameMaxLen) {
        this.hostname = "";
      }
      if (ipv6Hostname) {
        this.hostname = this.hostname.substr(1, this.hostname.length - 2);
      }
    }
    const hash = rest.indexOf("#");
    if (hash !== -1) {
      this.hash = rest.substr(hash);
      rest = rest.slice(0, hash);
    }
    const qm = rest.indexOf("?");
    if (qm !== -1) {
      this.search = rest.substr(qm);
      rest = rest.slice(0, qm);
    }
    if (rest) {
      this.pathname = rest;
    }
    if (slashedProtocol[lowerProto] && this.hostname && !this.pathname) {
      this.pathname = "";
    }
    return this;
  };
  Url.prototype.parseHost = function(host) {
    let port = portPattern.exec(host);
    if (port) {
      port = port[0];
      if (port !== ":") {
        this.port = port.substr(1);
      }
      host = host.substr(0, host.length - port.length);
    }
    if (host) {
      this.hostname = host;
    }
  };
  var parse_default = urlParse;

  // node_modules/uc.micro/index.mjs
  var uc_exports = {};
  __export(uc_exports, {
    Any: () => regex_default,
    Cc: () => regex_default2,
    Cf: () => regex_default3,
    P: () => regex_default4,
    S: () => regex_default5,
    Z: () => regex_default6
  });

  // node_modules/uc.micro/properties/Any/regex.mjs
  var regex_default = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;

  // node_modules/uc.micro/categories/Cc/regex.mjs
  var regex_default2 = /[\0-\x1F\x7F-\x9F]/;

  // node_modules/uc.micro/categories/Cf/regex.mjs
  var regex_default3 = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;

  // node_modules/uc.micro/categories/P/regex.mjs
  var regex_default4 = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;

  // node_modules/uc.micro/categories/S/regex.mjs
  var regex_default5 = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/;

  // node_modules/uc.micro/categories/Z/regex.mjs
  var regex_default6 = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;

  // node_modules/entities/lib/esm/generated/decode-data-html.js
  var decode_data_html_default = new Uint16Array(
    // prettier-ignore
    '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map((c) => c.charCodeAt(0))
  );

  // node_modules/entities/lib/esm/generated/decode-data-xml.js
  var decode_data_xml_default = new Uint16Array(
    // prettier-ignore
    "\u0200aglq	\x1B\u026D\0\0p;\u4026os;\u4027t;\u403Et;\u403Cuot;\u4022".split("").map((c) => c.charCodeAt(0))
  );

  // node_modules/entities/lib/esm/decode_codepoint.js
  var _a;
  var decodeMap = /* @__PURE__ */ new Map([
    [0, 65533],
    // C1 Unicode control character reference replacements
    [128, 8364],
    [130, 8218],
    [131, 402],
    [132, 8222],
    [133, 8230],
    [134, 8224],
    [135, 8225],
    [136, 710],
    [137, 8240],
    [138, 352],
    [139, 8249],
    [140, 338],
    [142, 381],
    [145, 8216],
    [146, 8217],
    [147, 8220],
    [148, 8221],
    [149, 8226],
    [150, 8211],
    [151, 8212],
    [152, 732],
    [153, 8482],
    [154, 353],
    [155, 8250],
    [156, 339],
    [158, 382],
    [159, 376]
  ]);
  var fromCodePoint = (
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, node/no-unsupported-features/es-builtins
    (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
      let output = "";
      if (codePoint > 65535) {
        codePoint -= 65536;
        output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
        codePoint = 56320 | codePoint & 1023;
      }
      output += String.fromCharCode(codePoint);
      return output;
    }
  );
  function replaceCodePoint(codePoint) {
    var _a2;
    if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
      return 65533;
    }
    return (_a2 = decodeMap.get(codePoint)) !== null && _a2 !== void 0 ? _a2 : codePoint;
  }

  // node_modules/entities/lib/esm/decode.js
  var CharCodes;
  (function(CharCodes2) {
    CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
    CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
    CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
    CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
    CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
    CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
    CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
    CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
    CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
    CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
    CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
    CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
  })(CharCodes || (CharCodes = {}));
  var TO_LOWER_BIT = 32;
  var BinTrieFlags;
  (function(BinTrieFlags2) {
    BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
    BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
    BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
  })(BinTrieFlags || (BinTrieFlags = {}));
  function isNumber(code2) {
    return code2 >= CharCodes.ZERO && code2 <= CharCodes.NINE;
  }
  function isHexadecimalCharacter(code2) {
    return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_F || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_F;
  }
  function isAsciiAlphaNumeric(code2) {
    return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_Z || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_Z || isNumber(code2);
  }
  function isEntityInAttributeInvalidEnd(code2) {
    return code2 === CharCodes.EQUALS || isAsciiAlphaNumeric(code2);
  }
  var EntityDecoderState;
  (function(EntityDecoderState2) {
    EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
    EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
    EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
    EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
    EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
  })(EntityDecoderState || (EntityDecoderState = {}));
  var DecodingMode;
  (function(DecodingMode2) {
    DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
    DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
    DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
  })(DecodingMode || (DecodingMode = {}));
  var EntityDecoder = class {
    constructor(decodeTree, emitCodePoint, errors2) {
      this.decodeTree = decodeTree;
      this.emitCodePoint = emitCodePoint;
      this.errors = errors2;
      this.state = EntityDecoderState.EntityStart;
      this.consumed = 1;
      this.result = 0;
      this.treeIndex = 0;
      this.excess = 1;
      this.decodeMode = DecodingMode.Strict;
    }
    /** Resets the instance to make it reusable. */
    startEntity(decodeMode) {
      this.decodeMode = decodeMode;
      this.state = EntityDecoderState.EntityStart;
      this.result = 0;
      this.treeIndex = 0;
      this.excess = 1;
      this.consumed = 1;
    }
    /**
     * Write an entity to the decoder. This can be called multiple times with partial entities.
     * If the entity is incomplete, the decoder will return -1.
     *
     * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
     * entity is incomplete, and resume when the next string is written.
     *
     * @param string The string containing the entity (or a continuation of the entity).
     * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    write(str, offset) {
      switch (this.state) {
        case EntityDecoderState.EntityStart: {
          if (str.charCodeAt(offset) === CharCodes.NUM) {
            this.state = EntityDecoderState.NumericStart;
            this.consumed += 1;
            return this.stateNumericStart(str, offset + 1);
          }
          this.state = EntityDecoderState.NamedEntity;
          return this.stateNamedEntity(str, offset);
        }
        case EntityDecoderState.NumericStart: {
          return this.stateNumericStart(str, offset);
        }
        case EntityDecoderState.NumericDecimal: {
          return this.stateNumericDecimal(str, offset);
        }
        case EntityDecoderState.NumericHex: {
          return this.stateNumericHex(str, offset);
        }
        case EntityDecoderState.NamedEntity: {
          return this.stateNamedEntity(str, offset);
        }
      }
    }
    /**
     * Switches between the numeric decimal and hexadecimal states.
     *
     * Equivalent to the `Numeric character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericStart(str, offset) {
      if (offset >= str.length) {
        return -1;
      }
      if ((str.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
        this.state = EntityDecoderState.NumericHex;
        this.consumed += 1;
        return this.stateNumericHex(str, offset + 1);
      }
      this.state = EntityDecoderState.NumericDecimal;
      return this.stateNumericDecimal(str, offset);
    }
    addToNumericResult(str, start, end, base2) {
      if (start !== end) {
        const digitCount = end - start;
        this.result = this.result * Math.pow(base2, digitCount) + parseInt(str.substr(start, digitCount), base2);
        this.consumed += digitCount;
      }
    }
    /**
     * Parses a hexadecimal numeric entity.
     *
     * Equivalent to the `Hexademical character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericHex(str, offset) {
      const startIdx = offset;
      while (offset < str.length) {
        const char = str.charCodeAt(offset);
        if (isNumber(char) || isHexadecimalCharacter(char)) {
          offset += 1;
        } else {
          this.addToNumericResult(str, startIdx, offset, 16);
          return this.emitNumericEntity(char, 3);
        }
      }
      this.addToNumericResult(str, startIdx, offset, 16);
      return -1;
    }
    /**
     * Parses a decimal numeric entity.
     *
     * Equivalent to the `Decimal character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericDecimal(str, offset) {
      const startIdx = offset;
      while (offset < str.length) {
        const char = str.charCodeAt(offset);
        if (isNumber(char)) {
          offset += 1;
        } else {
          this.addToNumericResult(str, startIdx, offset, 10);
          return this.emitNumericEntity(char, 2);
        }
      }
      this.addToNumericResult(str, startIdx, offset, 10);
      return -1;
    }
    /**
     * Validate and emit a numeric entity.
     *
     * Implements the logic from the `Hexademical character reference start
     * state` and `Numeric character reference end state` in the HTML spec.
     *
     * @param lastCp The last code point of the entity. Used to see if the
     *               entity was terminated with a semicolon.
     * @param expectedLength The minimum number of characters that should be
     *                       consumed. Used to validate that at least one digit
     *                       was consumed.
     * @returns The number of characters that were consumed.
     */
    emitNumericEntity(lastCp, expectedLength) {
      var _a2;
      if (this.consumed <= expectedLength) {
        (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
        return 0;
      }
      if (lastCp === CharCodes.SEMI) {
        this.consumed += 1;
      } else if (this.decodeMode === DecodingMode.Strict) {
        return 0;
      }
      this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
      if (this.errors) {
        if (lastCp !== CharCodes.SEMI) {
          this.errors.missingSemicolonAfterCharacterReference();
        }
        this.errors.validateNumericCharacterReference(this.result);
      }
      return this.consumed;
    }
    /**
     * Parses a named entity.
     *
     * Equivalent to the `Named character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNamedEntity(str, offset) {
      const { decodeTree } = this;
      let current = decodeTree[this.treeIndex];
      let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      for (; offset < str.length; offset++, this.excess++) {
        const char = str.charCodeAt(offset);
        this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
        if (this.treeIndex < 0) {
          return this.result === 0 || // If we are parsing an attribute
          this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
          (valueLength === 0 || // And there should be no invalid characters.
          isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
        }
        current = decodeTree[this.treeIndex];
        valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
        if (valueLength !== 0) {
          if (char === CharCodes.SEMI) {
            return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
          }
          if (this.decodeMode !== DecodingMode.Strict) {
            this.result = this.treeIndex;
            this.consumed += this.excess;
            this.excess = 0;
          }
        }
      }
      return -1;
    }
    /**
     * Emit a named entity that was not terminated with a semicolon.
     *
     * @returns The number of characters consumed.
     */
    emitNotTerminatedNamedEntity() {
      var _a2;
      const { result, decodeTree } = this;
      const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
      this.emitNamedEntityData(result, valueLength, this.consumed);
      (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.missingSemicolonAfterCharacterReference();
      return this.consumed;
    }
    /**
     * Emit a named entity.
     *
     * @param result The index of the entity in the decode tree.
     * @param valueLength The number of bytes in the entity.
     * @param consumed The number of characters consumed.
     *
     * @returns The number of characters consumed.
     */
    emitNamedEntityData(result, valueLength, consumed) {
      const { decodeTree } = this;
      this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
      if (valueLength === 3) {
        this.emitCodePoint(decodeTree[result + 2], consumed);
      }
      return consumed;
    }
    /**
     * Signal to the parser that the end of the input was reached.
     *
     * Remaining data will be emitted and relevant errors will be produced.
     *
     * @returns The number of characters consumed.
     */
    end() {
      var _a2;
      switch (this.state) {
        case EntityDecoderState.NamedEntity: {
          return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
        }
        // Otherwise, emit a numeric entity if we have one.
        case EntityDecoderState.NumericDecimal: {
          return this.emitNumericEntity(0, 2);
        }
        case EntityDecoderState.NumericHex: {
          return this.emitNumericEntity(0, 3);
        }
        case EntityDecoderState.NumericStart: {
          (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
          return 0;
        }
        case EntityDecoderState.EntityStart: {
          return 0;
        }
      }
    }
  };
  function getDecoder(decodeTree) {
    let ret = "";
    const decoder = new EntityDecoder(decodeTree, (str) => ret += fromCodePoint(str));
    return function decodeWithTrie(str, decodeMode) {
      let lastIndex = 0;
      let offset = 0;
      while ((offset = str.indexOf("&", offset)) >= 0) {
        ret += str.slice(lastIndex, offset);
        decoder.startEntity(decodeMode);
        const len = decoder.write(
          str,
          // Skip the "&"
          offset + 1
        );
        if (len < 0) {
          lastIndex = offset + decoder.end();
          break;
        }
        lastIndex = offset + len;
        offset = len === 0 ? lastIndex + 1 : lastIndex;
      }
      const result = ret + str.slice(lastIndex);
      ret = "";
      return result;
    };
  }
  function determineBranch(decodeTree, current, nodeIdx, char) {
    const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
    const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
    if (branchCount === 0) {
      return jumpOffset !== 0 && char === jumpOffset ? nodeIdx : -1;
    }
    if (jumpOffset) {
      const value = char - jumpOffset;
      return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIdx + value] - 1;
    }
    let lo = nodeIdx;
    let hi = lo + branchCount - 1;
    while (lo <= hi) {
      const mid = lo + hi >>> 1;
      const midVal = decodeTree[mid];
      if (midVal < char) {
        lo = mid + 1;
      } else if (midVal > char) {
        hi = mid - 1;
      } else {
        return decodeTree[mid + branchCount];
      }
    }
    return -1;
  }
  var htmlDecoder = getDecoder(decode_data_html_default);
  var xmlDecoder = getDecoder(decode_data_xml_default);
  function decodeHTML(str, mode = DecodingMode.Legacy) {
    return htmlDecoder(str, mode);
  }
  function decodeHTMLStrict(str) {
    return htmlDecoder(str, DecodingMode.Strict);
  }

  // node_modules/entities/lib/esm/generated/encode-html.js
  function restoreDiff(arr) {
    for (let i = 1; i < arr.length; i++) {
      arr[i][0] += arr[i - 1][0] + 1;
    }
    return arr;
  }
  var encode_html_default = new Map(/* @__PURE__ */ restoreDiff([[9, "&Tab;"], [0, "&NewLine;"], [22, "&excl;"], [0, "&quot;"], [0, "&num;"], [0, "&dollar;"], [0, "&percnt;"], [0, "&amp;"], [0, "&apos;"], [0, "&lpar;"], [0, "&rpar;"], [0, "&ast;"], [0, "&plus;"], [0, "&comma;"], [1, "&period;"], [0, "&sol;"], [10, "&colon;"], [0, "&semi;"], [0, { v: "&lt;", n: 8402, o: "&nvlt;" }], [0, { v: "&equals;", n: 8421, o: "&bne;" }], [0, { v: "&gt;", n: 8402, o: "&nvgt;" }], [0, "&quest;"], [0, "&commat;"], [26, "&lbrack;"], [0, "&bsol;"], [0, "&rbrack;"], [0, "&Hat;"], [0, "&lowbar;"], [0, "&DiacriticalGrave;"], [5, { n: 106, o: "&fjlig;" }], [20, "&lbrace;"], [0, "&verbar;"], [0, "&rbrace;"], [34, "&nbsp;"], [0, "&iexcl;"], [0, "&cent;"], [0, "&pound;"], [0, "&curren;"], [0, "&yen;"], [0, "&brvbar;"], [0, "&sect;"], [0, "&die;"], [0, "&copy;"], [0, "&ordf;"], [0, "&laquo;"], [0, "&not;"], [0, "&shy;"], [0, "&circledR;"], [0, "&macr;"], [0, "&deg;"], [0, "&PlusMinus;"], [0, "&sup2;"], [0, "&sup3;"], [0, "&acute;"], [0, "&micro;"], [0, "&para;"], [0, "&centerdot;"], [0, "&cedil;"], [0, "&sup1;"], [0, "&ordm;"], [0, "&raquo;"], [0, "&frac14;"], [0, "&frac12;"], [0, "&frac34;"], [0, "&iquest;"], [0, "&Agrave;"], [0, "&Aacute;"], [0, "&Acirc;"], [0, "&Atilde;"], [0, "&Auml;"], [0, "&angst;"], [0, "&AElig;"], [0, "&Ccedil;"], [0, "&Egrave;"], [0, "&Eacute;"], [0, "&Ecirc;"], [0, "&Euml;"], [0, "&Igrave;"], [0, "&Iacute;"], [0, "&Icirc;"], [0, "&Iuml;"], [0, "&ETH;"], [0, "&Ntilde;"], [0, "&Ograve;"], [0, "&Oacute;"], [0, "&Ocirc;"], [0, "&Otilde;"], [0, "&Ouml;"], [0, "&times;"], [0, "&Oslash;"], [0, "&Ugrave;"], [0, "&Uacute;"], [0, "&Ucirc;"], [0, "&Uuml;"], [0, "&Yacute;"], [0, "&THORN;"], [0, "&szlig;"], [0, "&agrave;"], [0, "&aacute;"], [0, "&acirc;"], [0, "&atilde;"], [0, "&auml;"], [0, "&aring;"], [0, "&aelig;"], [0, "&ccedil;"], [0, "&egrave;"], [0, "&eacute;"], [0, "&ecirc;"], [0, "&euml;"], [0, "&igrave;"], [0, "&iacute;"], [0, "&icirc;"], [0, "&iuml;"], [0, "&eth;"], [0, "&ntilde;"], [0, "&ograve;"], [0, "&oacute;"], [0, "&ocirc;"], [0, "&otilde;"], [0, "&ouml;"], [0, "&div;"], [0, "&oslash;"], [0, "&ugrave;"], [0, "&uacute;"], [0, "&ucirc;"], [0, "&uuml;"], [0, "&yacute;"], [0, "&thorn;"], [0, "&yuml;"], [0, "&Amacr;"], [0, "&amacr;"], [0, "&Abreve;"], [0, "&abreve;"], [0, "&Aogon;"], [0, "&aogon;"], [0, "&Cacute;"], [0, "&cacute;"], [0, "&Ccirc;"], [0, "&ccirc;"], [0, "&Cdot;"], [0, "&cdot;"], [0, "&Ccaron;"], [0, "&ccaron;"], [0, "&Dcaron;"], [0, "&dcaron;"], [0, "&Dstrok;"], [0, "&dstrok;"], [0, "&Emacr;"], [0, "&emacr;"], [2, "&Edot;"], [0, "&edot;"], [0, "&Eogon;"], [0, "&eogon;"], [0, "&Ecaron;"], [0, "&ecaron;"], [0, "&Gcirc;"], [0, "&gcirc;"], [0, "&Gbreve;"], [0, "&gbreve;"], [0, "&Gdot;"], [0, "&gdot;"], [0, "&Gcedil;"], [1, "&Hcirc;"], [0, "&hcirc;"], [0, "&Hstrok;"], [0, "&hstrok;"], [0, "&Itilde;"], [0, "&itilde;"], [0, "&Imacr;"], [0, "&imacr;"], [2, "&Iogon;"], [0, "&iogon;"], [0, "&Idot;"], [0, "&imath;"], [0, "&IJlig;"], [0, "&ijlig;"], [0, "&Jcirc;"], [0, "&jcirc;"], [0, "&Kcedil;"], [0, "&kcedil;"], [0, "&kgreen;"], [0, "&Lacute;"], [0, "&lacute;"], [0, "&Lcedil;"], [0, "&lcedil;"], [0, "&Lcaron;"], [0, "&lcaron;"], [0, "&Lmidot;"], [0, "&lmidot;"], [0, "&Lstrok;"], [0, "&lstrok;"], [0, "&Nacute;"], [0, "&nacute;"], [0, "&Ncedil;"], [0, "&ncedil;"], [0, "&Ncaron;"], [0, "&ncaron;"], [0, "&napos;"], [0, "&ENG;"], [0, "&eng;"], [0, "&Omacr;"], [0, "&omacr;"], [2, "&Odblac;"], [0, "&odblac;"], [0, "&OElig;"], [0, "&oelig;"], [0, "&Racute;"], [0, "&racute;"], [0, "&Rcedil;"], [0, "&rcedil;"], [0, "&Rcaron;"], [0, "&rcaron;"], [0, "&Sacute;"], [0, "&sacute;"], [0, "&Scirc;"], [0, "&scirc;"], [0, "&Scedil;"], [0, "&scedil;"], [0, "&Scaron;"], [0, "&scaron;"], [0, "&Tcedil;"], [0, "&tcedil;"], [0, "&Tcaron;"], [0, "&tcaron;"], [0, "&Tstrok;"], [0, "&tstrok;"], [0, "&Utilde;"], [0, "&utilde;"], [0, "&Umacr;"], [0, "&umacr;"], [0, "&Ubreve;"], [0, "&ubreve;"], [0, "&Uring;"], [0, "&uring;"], [0, "&Udblac;"], [0, "&udblac;"], [0, "&Uogon;"], [0, "&uogon;"], [0, "&Wcirc;"], [0, "&wcirc;"], [0, "&Ycirc;"], [0, "&ycirc;"], [0, "&Yuml;"], [0, "&Zacute;"], [0, "&zacute;"], [0, "&Zdot;"], [0, "&zdot;"], [0, "&Zcaron;"], [0, "&zcaron;"], [19, "&fnof;"], [34, "&imped;"], [63, "&gacute;"], [65, "&jmath;"], [142, "&circ;"], [0, "&caron;"], [16, "&breve;"], [0, "&DiacriticalDot;"], [0, "&ring;"], [0, "&ogon;"], [0, "&DiacriticalTilde;"], [0, "&dblac;"], [51, "&DownBreve;"], [127, "&Alpha;"], [0, "&Beta;"], [0, "&Gamma;"], [0, "&Delta;"], [0, "&Epsilon;"], [0, "&Zeta;"], [0, "&Eta;"], [0, "&Theta;"], [0, "&Iota;"], [0, "&Kappa;"], [0, "&Lambda;"], [0, "&Mu;"], [0, "&Nu;"], [0, "&Xi;"], [0, "&Omicron;"], [0, "&Pi;"], [0, "&Rho;"], [1, "&Sigma;"], [0, "&Tau;"], [0, "&Upsilon;"], [0, "&Phi;"], [0, "&Chi;"], [0, "&Psi;"], [0, "&ohm;"], [7, "&alpha;"], [0, "&beta;"], [0, "&gamma;"], [0, "&delta;"], [0, "&epsi;"], [0, "&zeta;"], [0, "&eta;"], [0, "&theta;"], [0, "&iota;"], [0, "&kappa;"], [0, "&lambda;"], [0, "&mu;"], [0, "&nu;"], [0, "&xi;"], [0, "&omicron;"], [0, "&pi;"], [0, "&rho;"], [0, "&sigmaf;"], [0, "&sigma;"], [0, "&tau;"], [0, "&upsi;"], [0, "&phi;"], [0, "&chi;"], [0, "&psi;"], [0, "&omega;"], [7, "&thetasym;"], [0, "&Upsi;"], [2, "&phiv;"], [0, "&piv;"], [5, "&Gammad;"], [0, "&digamma;"], [18, "&kappav;"], [0, "&rhov;"], [3, "&epsiv;"], [0, "&backepsilon;"], [10, "&IOcy;"], [0, "&DJcy;"], [0, "&GJcy;"], [0, "&Jukcy;"], [0, "&DScy;"], [0, "&Iukcy;"], [0, "&YIcy;"], [0, "&Jsercy;"], [0, "&LJcy;"], [0, "&NJcy;"], [0, "&TSHcy;"], [0, "&KJcy;"], [1, "&Ubrcy;"], [0, "&DZcy;"], [0, "&Acy;"], [0, "&Bcy;"], [0, "&Vcy;"], [0, "&Gcy;"], [0, "&Dcy;"], [0, "&IEcy;"], [0, "&ZHcy;"], [0, "&Zcy;"], [0, "&Icy;"], [0, "&Jcy;"], [0, "&Kcy;"], [0, "&Lcy;"], [0, "&Mcy;"], [0, "&Ncy;"], [0, "&Ocy;"], [0, "&Pcy;"], [0, "&Rcy;"], [0, "&Scy;"], [0, "&Tcy;"], [0, "&Ucy;"], [0, "&Fcy;"], [0, "&KHcy;"], [0, "&TScy;"], [0, "&CHcy;"], [0, "&SHcy;"], [0, "&SHCHcy;"], [0, "&HARDcy;"], [0, "&Ycy;"], [0, "&SOFTcy;"], [0, "&Ecy;"], [0, "&YUcy;"], [0, "&YAcy;"], [0, "&acy;"], [0, "&bcy;"], [0, "&vcy;"], [0, "&gcy;"], [0, "&dcy;"], [0, "&iecy;"], [0, "&zhcy;"], [0, "&zcy;"], [0, "&icy;"], [0, "&jcy;"], [0, "&kcy;"], [0, "&lcy;"], [0, "&mcy;"], [0, "&ncy;"], [0, "&ocy;"], [0, "&pcy;"], [0, "&rcy;"], [0, "&scy;"], [0, "&tcy;"], [0, "&ucy;"], [0, "&fcy;"], [0, "&khcy;"], [0, "&tscy;"], [0, "&chcy;"], [0, "&shcy;"], [0, "&shchcy;"], [0, "&hardcy;"], [0, "&ycy;"], [0, "&softcy;"], [0, "&ecy;"], [0, "&yucy;"], [0, "&yacy;"], [1, "&iocy;"], [0, "&djcy;"], [0, "&gjcy;"], [0, "&jukcy;"], [0, "&dscy;"], [0, "&iukcy;"], [0, "&yicy;"], [0, "&jsercy;"], [0, "&ljcy;"], [0, "&njcy;"], [0, "&tshcy;"], [0, "&kjcy;"], [1, "&ubrcy;"], [0, "&dzcy;"], [7074, "&ensp;"], [0, "&emsp;"], [0, "&emsp13;"], [0, "&emsp14;"], [1, "&numsp;"], [0, "&puncsp;"], [0, "&ThinSpace;"], [0, "&hairsp;"], [0, "&NegativeMediumSpace;"], [0, "&zwnj;"], [0, "&zwj;"], [0, "&lrm;"], [0, "&rlm;"], [0, "&dash;"], [2, "&ndash;"], [0, "&mdash;"], [0, "&horbar;"], [0, "&Verbar;"], [1, "&lsquo;"], [0, "&CloseCurlyQuote;"], [0, "&lsquor;"], [1, "&ldquo;"], [0, "&CloseCurlyDoubleQuote;"], [0, "&bdquo;"], [1, "&dagger;"], [0, "&Dagger;"], [0, "&bull;"], [2, "&nldr;"], [0, "&hellip;"], [9, "&permil;"], [0, "&pertenk;"], [0, "&prime;"], [0, "&Prime;"], [0, "&tprime;"], [0, "&backprime;"], [3, "&lsaquo;"], [0, "&rsaquo;"], [3, "&oline;"], [2, "&caret;"], [1, "&hybull;"], [0, "&frasl;"], [10, "&bsemi;"], [7, "&qprime;"], [7, { v: "&MediumSpace;", n: 8202, o: "&ThickSpace;" }], [0, "&NoBreak;"], [0, "&af;"], [0, "&InvisibleTimes;"], [0, "&ic;"], [72, "&euro;"], [46, "&tdot;"], [0, "&DotDot;"], [37, "&complexes;"], [2, "&incare;"], [4, "&gscr;"], [0, "&hamilt;"], [0, "&Hfr;"], [0, "&Hopf;"], [0, "&planckh;"], [0, "&hbar;"], [0, "&imagline;"], [0, "&Ifr;"], [0, "&lagran;"], [0, "&ell;"], [1, "&naturals;"], [0, "&numero;"], [0, "&copysr;"], [0, "&weierp;"], [0, "&Popf;"], [0, "&Qopf;"], [0, "&realine;"], [0, "&real;"], [0, "&reals;"], [0, "&rx;"], [3, "&trade;"], [1, "&integers;"], [2, "&mho;"], [0, "&zeetrf;"], [0, "&iiota;"], [2, "&bernou;"], [0, "&Cayleys;"], [1, "&escr;"], [0, "&Escr;"], [0, "&Fouriertrf;"], [1, "&Mellintrf;"], [0, "&order;"], [0, "&alefsym;"], [0, "&beth;"], [0, "&gimel;"], [0, "&daleth;"], [12, "&CapitalDifferentialD;"], [0, "&dd;"], [0, "&ee;"], [0, "&ii;"], [10, "&frac13;"], [0, "&frac23;"], [0, "&frac15;"], [0, "&frac25;"], [0, "&frac35;"], [0, "&frac45;"], [0, "&frac16;"], [0, "&frac56;"], [0, "&frac18;"], [0, "&frac38;"], [0, "&frac58;"], [0, "&frac78;"], [49, "&larr;"], [0, "&ShortUpArrow;"], [0, "&rarr;"], [0, "&darr;"], [0, "&harr;"], [0, "&updownarrow;"], [0, "&nwarr;"], [0, "&nearr;"], [0, "&LowerRightArrow;"], [0, "&LowerLeftArrow;"], [0, "&nlarr;"], [0, "&nrarr;"], [1, { v: "&rarrw;", n: 824, o: "&nrarrw;" }], [0, "&Larr;"], [0, "&Uarr;"], [0, "&Rarr;"], [0, "&Darr;"], [0, "&larrtl;"], [0, "&rarrtl;"], [0, "&LeftTeeArrow;"], [0, "&mapstoup;"], [0, "&map;"], [0, "&DownTeeArrow;"], [1, "&hookleftarrow;"], [0, "&hookrightarrow;"], [0, "&larrlp;"], [0, "&looparrowright;"], [0, "&harrw;"], [0, "&nharr;"], [1, "&lsh;"], [0, "&rsh;"], [0, "&ldsh;"], [0, "&rdsh;"], [1, "&crarr;"], [0, "&cularr;"], [0, "&curarr;"], [2, "&circlearrowleft;"], [0, "&circlearrowright;"], [0, "&leftharpoonup;"], [0, "&DownLeftVector;"], [0, "&RightUpVector;"], [0, "&LeftUpVector;"], [0, "&rharu;"], [0, "&DownRightVector;"], [0, "&dharr;"], [0, "&dharl;"], [0, "&RightArrowLeftArrow;"], [0, "&udarr;"], [0, "&LeftArrowRightArrow;"], [0, "&leftleftarrows;"], [0, "&upuparrows;"], [0, "&rightrightarrows;"], [0, "&ddarr;"], [0, "&leftrightharpoons;"], [0, "&Equilibrium;"], [0, "&nlArr;"], [0, "&nhArr;"], [0, "&nrArr;"], [0, "&DoubleLeftArrow;"], [0, "&DoubleUpArrow;"], [0, "&DoubleRightArrow;"], [0, "&dArr;"], [0, "&DoubleLeftRightArrow;"], [0, "&DoubleUpDownArrow;"], [0, "&nwArr;"], [0, "&neArr;"], [0, "&seArr;"], [0, "&swArr;"], [0, "&lAarr;"], [0, "&rAarr;"], [1, "&zigrarr;"], [6, "&larrb;"], [0, "&rarrb;"], [15, "&DownArrowUpArrow;"], [7, "&loarr;"], [0, "&roarr;"], [0, "&hoarr;"], [0, "&forall;"], [0, "&comp;"], [0, { v: "&part;", n: 824, o: "&npart;" }], [0, "&exist;"], [0, "&nexist;"], [0, "&empty;"], [1, "&Del;"], [0, "&Element;"], [0, "&NotElement;"], [1, "&ni;"], [0, "&notni;"], [2, "&prod;"], [0, "&coprod;"], [0, "&sum;"], [0, "&minus;"], [0, "&MinusPlus;"], [0, "&dotplus;"], [1, "&Backslash;"], [0, "&lowast;"], [0, "&compfn;"], [1, "&radic;"], [2, "&prop;"], [0, "&infin;"], [0, "&angrt;"], [0, { v: "&ang;", n: 8402, o: "&nang;" }], [0, "&angmsd;"], [0, "&angsph;"], [0, "&mid;"], [0, "&nmid;"], [0, "&DoubleVerticalBar;"], [0, "&NotDoubleVerticalBar;"], [0, "&and;"], [0, "&or;"], [0, { v: "&cap;", n: 65024, o: "&caps;" }], [0, { v: "&cup;", n: 65024, o: "&cups;" }], [0, "&int;"], [0, "&Int;"], [0, "&iiint;"], [0, "&conint;"], [0, "&Conint;"], [0, "&Cconint;"], [0, "&cwint;"], [0, "&ClockwiseContourIntegral;"], [0, "&awconint;"], [0, "&there4;"], [0, "&becaus;"], [0, "&ratio;"], [0, "&Colon;"], [0, "&dotminus;"], [1, "&mDDot;"], [0, "&homtht;"], [0, { v: "&sim;", n: 8402, o: "&nvsim;" }], [0, { v: "&backsim;", n: 817, o: "&race;" }], [0, { v: "&ac;", n: 819, o: "&acE;" }], [0, "&acd;"], [0, "&VerticalTilde;"], [0, "&NotTilde;"], [0, { v: "&eqsim;", n: 824, o: "&nesim;" }], [0, "&sime;"], [0, "&NotTildeEqual;"], [0, "&cong;"], [0, "&simne;"], [0, "&ncong;"], [0, "&ap;"], [0, "&nap;"], [0, "&ape;"], [0, { v: "&apid;", n: 824, o: "&napid;" }], [0, "&backcong;"], [0, { v: "&asympeq;", n: 8402, o: "&nvap;" }], [0, { v: "&bump;", n: 824, o: "&nbump;" }], [0, { v: "&bumpe;", n: 824, o: "&nbumpe;" }], [0, { v: "&doteq;", n: 824, o: "&nedot;" }], [0, "&doteqdot;"], [0, "&efDot;"], [0, "&erDot;"], [0, "&Assign;"], [0, "&ecolon;"], [0, "&ecir;"], [0, "&circeq;"], [1, "&wedgeq;"], [0, "&veeeq;"], [1, "&triangleq;"], [2, "&equest;"], [0, "&ne;"], [0, { v: "&Congruent;", n: 8421, o: "&bnequiv;" }], [0, "&nequiv;"], [1, { v: "&le;", n: 8402, o: "&nvle;" }], [0, { v: "&ge;", n: 8402, o: "&nvge;" }], [0, { v: "&lE;", n: 824, o: "&nlE;" }], [0, { v: "&gE;", n: 824, o: "&ngE;" }], [0, { v: "&lnE;", n: 65024, o: "&lvertneqq;" }], [0, { v: "&gnE;", n: 65024, o: "&gvertneqq;" }], [0, { v: "&ll;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nLtv;"], [7577, "&nLt;"]])) }], [0, { v: "&gg;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nGtv;"], [7577, "&nGt;"]])) }], [0, "&between;"], [0, "&NotCupCap;"], [0, "&nless;"], [0, "&ngt;"], [0, "&nle;"], [0, "&nge;"], [0, "&lesssim;"], [0, "&GreaterTilde;"], [0, "&nlsim;"], [0, "&ngsim;"], [0, "&LessGreater;"], [0, "&gl;"], [0, "&NotLessGreater;"], [0, "&NotGreaterLess;"], [0, "&pr;"], [0, "&sc;"], [0, "&prcue;"], [0, "&sccue;"], [0, "&PrecedesTilde;"], [0, { v: "&scsim;", n: 824, o: "&NotSucceedsTilde;" }], [0, "&NotPrecedes;"], [0, "&NotSucceeds;"], [0, { v: "&sub;", n: 8402, o: "&NotSubset;" }], [0, { v: "&sup;", n: 8402, o: "&NotSuperset;" }], [0, "&nsub;"], [0, "&nsup;"], [0, "&sube;"], [0, "&supe;"], [0, "&NotSubsetEqual;"], [0, "&NotSupersetEqual;"], [0, { v: "&subne;", n: 65024, o: "&varsubsetneq;" }], [0, { v: "&supne;", n: 65024, o: "&varsupsetneq;" }], [1, "&cupdot;"], [0, "&UnionPlus;"], [0, { v: "&sqsub;", n: 824, o: "&NotSquareSubset;" }], [0, { v: "&sqsup;", n: 824, o: "&NotSquareSuperset;" }], [0, "&sqsube;"], [0, "&sqsupe;"], [0, { v: "&sqcap;", n: 65024, o: "&sqcaps;" }], [0, { v: "&sqcup;", n: 65024, o: "&sqcups;" }], [0, "&CirclePlus;"], [0, "&CircleMinus;"], [0, "&CircleTimes;"], [0, "&osol;"], [0, "&CircleDot;"], [0, "&circledcirc;"], [0, "&circledast;"], [1, "&circleddash;"], [0, "&boxplus;"], [0, "&boxminus;"], [0, "&boxtimes;"], [0, "&dotsquare;"], [0, "&RightTee;"], [0, "&dashv;"], [0, "&DownTee;"], [0, "&bot;"], [1, "&models;"], [0, "&DoubleRightTee;"], [0, "&Vdash;"], [0, "&Vvdash;"], [0, "&VDash;"], [0, "&nvdash;"], [0, "&nvDash;"], [0, "&nVdash;"], [0, "&nVDash;"], [0, "&prurel;"], [1, "&LeftTriangle;"], [0, "&RightTriangle;"], [0, { v: "&LeftTriangleEqual;", n: 8402, o: "&nvltrie;" }], [0, { v: "&RightTriangleEqual;", n: 8402, o: "&nvrtrie;" }], [0, "&origof;"], [0, "&imof;"], [0, "&multimap;"], [0, "&hercon;"], [0, "&intcal;"], [0, "&veebar;"], [1, "&barvee;"], [0, "&angrtvb;"], [0, "&lrtri;"], [0, "&bigwedge;"], [0, "&bigvee;"], [0, "&bigcap;"], [0, "&bigcup;"], [0, "&diam;"], [0, "&sdot;"], [0, "&sstarf;"], [0, "&divideontimes;"], [0, "&bowtie;"], [0, "&ltimes;"], [0, "&rtimes;"], [0, "&leftthreetimes;"], [0, "&rightthreetimes;"], [0, "&backsimeq;"], [0, "&curlyvee;"], [0, "&curlywedge;"], [0, "&Sub;"], [0, "&Sup;"], [0, "&Cap;"], [0, "&Cup;"], [0, "&fork;"], [0, "&epar;"], [0, "&lessdot;"], [0, "&gtdot;"], [0, { v: "&Ll;", n: 824, o: "&nLl;" }], [0, { v: "&Gg;", n: 824, o: "&nGg;" }], [0, { v: "&leg;", n: 65024, o: "&lesg;" }], [0, { v: "&gel;", n: 65024, o: "&gesl;" }], [2, "&cuepr;"], [0, "&cuesc;"], [0, "&NotPrecedesSlantEqual;"], [0, "&NotSucceedsSlantEqual;"], [0, "&NotSquareSubsetEqual;"], [0, "&NotSquareSupersetEqual;"], [2, "&lnsim;"], [0, "&gnsim;"], [0, "&precnsim;"], [0, "&scnsim;"], [0, "&nltri;"], [0, "&NotRightTriangle;"], [0, "&nltrie;"], [0, "&NotRightTriangleEqual;"], [0, "&vellip;"], [0, "&ctdot;"], [0, "&utdot;"], [0, "&dtdot;"], [0, "&disin;"], [0, "&isinsv;"], [0, "&isins;"], [0, { v: "&isindot;", n: 824, o: "&notindot;" }], [0, "&notinvc;"], [0, "&notinvb;"], [1, { v: "&isinE;", n: 824, o: "&notinE;" }], [0, "&nisd;"], [0, "&xnis;"], [0, "&nis;"], [0, "&notnivc;"], [0, "&notnivb;"], [6, "&barwed;"], [0, "&Barwed;"], [1, "&lceil;"], [0, "&rceil;"], [0, "&LeftFloor;"], [0, "&rfloor;"], [0, "&drcrop;"], [0, "&dlcrop;"], [0, "&urcrop;"], [0, "&ulcrop;"], [0, "&bnot;"], [1, "&profline;"], [0, "&profsurf;"], [1, "&telrec;"], [0, "&target;"], [5, "&ulcorn;"], [0, "&urcorn;"], [0, "&dlcorn;"], [0, "&drcorn;"], [2, "&frown;"], [0, "&smile;"], [9, "&cylcty;"], [0, "&profalar;"], [7, "&topbot;"], [6, "&ovbar;"], [1, "&solbar;"], [60, "&angzarr;"], [51, "&lmoustache;"], [0, "&rmoustache;"], [2, "&OverBracket;"], [0, "&bbrk;"], [0, "&bbrktbrk;"], [37, "&OverParenthesis;"], [0, "&UnderParenthesis;"], [0, "&OverBrace;"], [0, "&UnderBrace;"], [2, "&trpezium;"], [4, "&elinters;"], [59, "&blank;"], [164, "&circledS;"], [55, "&boxh;"], [1, "&boxv;"], [9, "&boxdr;"], [3, "&boxdl;"], [3, "&boxur;"], [3, "&boxul;"], [3, "&boxvr;"], [7, "&boxvl;"], [7, "&boxhd;"], [7, "&boxhu;"], [7, "&boxvh;"], [19, "&boxH;"], [0, "&boxV;"], [0, "&boxdR;"], [0, "&boxDr;"], [0, "&boxDR;"], [0, "&boxdL;"], [0, "&boxDl;"], [0, "&boxDL;"], [0, "&boxuR;"], [0, "&boxUr;"], [0, "&boxUR;"], [0, "&boxuL;"], [0, "&boxUl;"], [0, "&boxUL;"], [0, "&boxvR;"], [0, "&boxVr;"], [0, "&boxVR;"], [0, "&boxvL;"], [0, "&boxVl;"], [0, "&boxVL;"], [0, "&boxHd;"], [0, "&boxhD;"], [0, "&boxHD;"], [0, "&boxHu;"], [0, "&boxhU;"], [0, "&boxHU;"], [0, "&boxvH;"], [0, "&boxVh;"], [0, "&boxVH;"], [19, "&uhblk;"], [3, "&lhblk;"], [3, "&block;"], [8, "&blk14;"], [0, "&blk12;"], [0, "&blk34;"], [13, "&square;"], [8, "&blacksquare;"], [0, "&EmptyVerySmallSquare;"], [1, "&rect;"], [0, "&marker;"], [2, "&fltns;"], [1, "&bigtriangleup;"], [0, "&blacktriangle;"], [0, "&triangle;"], [2, "&blacktriangleright;"], [0, "&rtri;"], [3, "&bigtriangledown;"], [0, "&blacktriangledown;"], [0, "&dtri;"], [2, "&blacktriangleleft;"], [0, "&ltri;"], [6, "&loz;"], [0, "&cir;"], [32, "&tridot;"], [2, "&bigcirc;"], [8, "&ultri;"], [0, "&urtri;"], [0, "&lltri;"], [0, "&EmptySmallSquare;"], [0, "&FilledSmallSquare;"], [8, "&bigstar;"], [0, "&star;"], [7, "&phone;"], [49, "&female;"], [1, "&male;"], [29, "&spades;"], [2, "&clubs;"], [1, "&hearts;"], [0, "&diamondsuit;"], [3, "&sung;"], [2, "&flat;"], [0, "&natural;"], [0, "&sharp;"], [163, "&check;"], [3, "&cross;"], [8, "&malt;"], [21, "&sext;"], [33, "&VerticalSeparator;"], [25, "&lbbrk;"], [0, "&rbbrk;"], [84, "&bsolhsub;"], [0, "&suphsol;"], [28, "&LeftDoubleBracket;"], [0, "&RightDoubleBracket;"], [0, "&lang;"], [0, "&rang;"], [0, "&Lang;"], [0, "&Rang;"], [0, "&loang;"], [0, "&roang;"], [7, "&longleftarrow;"], [0, "&longrightarrow;"], [0, "&longleftrightarrow;"], [0, "&DoubleLongLeftArrow;"], [0, "&DoubleLongRightArrow;"], [0, "&DoubleLongLeftRightArrow;"], [1, "&longmapsto;"], [2, "&dzigrarr;"], [258, "&nvlArr;"], [0, "&nvrArr;"], [0, "&nvHarr;"], [0, "&Map;"], [6, "&lbarr;"], [0, "&bkarow;"], [0, "&lBarr;"], [0, "&dbkarow;"], [0, "&drbkarow;"], [0, "&DDotrahd;"], [0, "&UpArrowBar;"], [0, "&DownArrowBar;"], [2, "&Rarrtl;"], [2, "&latail;"], [0, "&ratail;"], [0, "&lAtail;"], [0, "&rAtail;"], [0, "&larrfs;"], [0, "&rarrfs;"], [0, "&larrbfs;"], [0, "&rarrbfs;"], [2, "&nwarhk;"], [0, "&nearhk;"], [0, "&hksearow;"], [0, "&hkswarow;"], [0, "&nwnear;"], [0, "&nesear;"], [0, "&seswar;"], [0, "&swnwar;"], [8, { v: "&rarrc;", n: 824, o: "&nrarrc;" }], [1, "&cudarrr;"], [0, "&ldca;"], [0, "&rdca;"], [0, "&cudarrl;"], [0, "&larrpl;"], [2, "&curarrm;"], [0, "&cularrp;"], [7, "&rarrpl;"], [2, "&harrcir;"], [0, "&Uarrocir;"], [0, "&lurdshar;"], [0, "&ldrushar;"], [2, "&LeftRightVector;"], [0, "&RightUpDownVector;"], [0, "&DownLeftRightVector;"], [0, "&LeftUpDownVector;"], [0, "&LeftVectorBar;"], [0, "&RightVectorBar;"], [0, "&RightUpVectorBar;"], [0, "&RightDownVectorBar;"], [0, "&DownLeftVectorBar;"], [0, "&DownRightVectorBar;"], [0, "&LeftUpVectorBar;"], [0, "&LeftDownVectorBar;"], [0, "&LeftTeeVector;"], [0, "&RightTeeVector;"], [0, "&RightUpTeeVector;"], [0, "&RightDownTeeVector;"], [0, "&DownLeftTeeVector;"], [0, "&DownRightTeeVector;"], [0, "&LeftUpTeeVector;"], [0, "&LeftDownTeeVector;"], [0, "&lHar;"], [0, "&uHar;"], [0, "&rHar;"], [0, "&dHar;"], [0, "&luruhar;"], [0, "&ldrdhar;"], [0, "&ruluhar;"], [0, "&rdldhar;"], [0, "&lharul;"], [0, "&llhard;"], [0, "&rharul;"], [0, "&lrhard;"], [0, "&udhar;"], [0, "&duhar;"], [0, "&RoundImplies;"], [0, "&erarr;"], [0, "&simrarr;"], [0, "&larrsim;"], [0, "&rarrsim;"], [0, "&rarrap;"], [0, "&ltlarr;"], [1, "&gtrarr;"], [0, "&subrarr;"], [1, "&suplarr;"], [0, "&lfisht;"], [0, "&rfisht;"], [0, "&ufisht;"], [0, "&dfisht;"], [5, "&lopar;"], [0, "&ropar;"], [4, "&lbrke;"], [0, "&rbrke;"], [0, "&lbrkslu;"], [0, "&rbrksld;"], [0, "&lbrksld;"], [0, "&rbrkslu;"], [0, "&langd;"], [0, "&rangd;"], [0, "&lparlt;"], [0, "&rpargt;"], [0, "&gtlPar;"], [0, "&ltrPar;"], [3, "&vzigzag;"], [1, "&vangrt;"], [0, "&angrtvbd;"], [6, "&ange;"], [0, "&range;"], [0, "&dwangle;"], [0, "&uwangle;"], [0, "&angmsdaa;"], [0, "&angmsdab;"], [0, "&angmsdac;"], [0, "&angmsdad;"], [0, "&angmsdae;"], [0, "&angmsdaf;"], [0, "&angmsdag;"], [0, "&angmsdah;"], [0, "&bemptyv;"], [0, "&demptyv;"], [0, "&cemptyv;"], [0, "&raemptyv;"], [0, "&laemptyv;"], [0, "&ohbar;"], [0, "&omid;"], [0, "&opar;"], [1, "&operp;"], [1, "&olcross;"], [0, "&odsold;"], [1, "&olcir;"], [0, "&ofcir;"], [0, "&olt;"], [0, "&ogt;"], [0, "&cirscir;"], [0, "&cirE;"], [0, "&solb;"], [0, "&bsolb;"], [3, "&boxbox;"], [3, "&trisb;"], [0, "&rtriltri;"], [0, { v: "&LeftTriangleBar;", n: 824, o: "&NotLeftTriangleBar;" }], [0, { v: "&RightTriangleBar;", n: 824, o: "&NotRightTriangleBar;" }], [11, "&iinfin;"], [0, "&infintie;"], [0, "&nvinfin;"], [4, "&eparsl;"], [0, "&smeparsl;"], [0, "&eqvparsl;"], [5, "&blacklozenge;"], [8, "&RuleDelayed;"], [1, "&dsol;"], [9, "&bigodot;"], [0, "&bigoplus;"], [0, "&bigotimes;"], [1, "&biguplus;"], [1, "&bigsqcup;"], [5, "&iiiint;"], [0, "&fpartint;"], [2, "&cirfnint;"], [0, "&awint;"], [0, "&rppolint;"], [0, "&scpolint;"], [0, "&npolint;"], [0, "&pointint;"], [0, "&quatint;"], [0, "&intlarhk;"], [10, "&pluscir;"], [0, "&plusacir;"], [0, "&simplus;"], [0, "&plusdu;"], [0, "&plussim;"], [0, "&plustwo;"], [1, "&mcomma;"], [0, "&minusdu;"], [2, "&loplus;"], [0, "&roplus;"], [0, "&Cross;"], [0, "&timesd;"], [0, "&timesbar;"], [1, "&smashp;"], [0, "&lotimes;"], [0, "&rotimes;"], [0, "&otimesas;"], [0, "&Otimes;"], [0, "&odiv;"], [0, "&triplus;"], [0, "&triminus;"], [0, "&tritime;"], [0, "&intprod;"], [2, "&amalg;"], [0, "&capdot;"], [1, "&ncup;"], [0, "&ncap;"], [0, "&capand;"], [0, "&cupor;"], [0, "&cupcap;"], [0, "&capcup;"], [0, "&cupbrcap;"], [0, "&capbrcup;"], [0, "&cupcup;"], [0, "&capcap;"], [0, "&ccups;"], [0, "&ccaps;"], [2, "&ccupssm;"], [2, "&And;"], [0, "&Or;"], [0, "&andand;"], [0, "&oror;"], [0, "&orslope;"], [0, "&andslope;"], [1, "&andv;"], [0, "&orv;"], [0, "&andd;"], [0, "&ord;"], [1, "&wedbar;"], [6, "&sdote;"], [3, "&simdot;"], [2, { v: "&congdot;", n: 824, o: "&ncongdot;" }], [0, "&easter;"], [0, "&apacir;"], [0, { v: "&apE;", n: 824, o: "&napE;" }], [0, "&eplus;"], [0, "&pluse;"], [0, "&Esim;"], [0, "&Colone;"], [0, "&Equal;"], [1, "&ddotseq;"], [0, "&equivDD;"], [0, "&ltcir;"], [0, "&gtcir;"], [0, "&ltquest;"], [0, "&gtquest;"], [0, { v: "&leqslant;", n: 824, o: "&nleqslant;" }], [0, { v: "&geqslant;", n: 824, o: "&ngeqslant;" }], [0, "&lesdot;"], [0, "&gesdot;"], [0, "&lesdoto;"], [0, "&gesdoto;"], [0, "&lesdotor;"], [0, "&gesdotol;"], [0, "&lap;"], [0, "&gap;"], [0, "&lne;"], [0, "&gne;"], [0, "&lnap;"], [0, "&gnap;"], [0, "&lEg;"], [0, "&gEl;"], [0, "&lsime;"], [0, "&gsime;"], [0, "&lsimg;"], [0, "&gsiml;"], [0, "&lgE;"], [0, "&glE;"], [0, "&lesges;"], [0, "&gesles;"], [0, "&els;"], [0, "&egs;"], [0, "&elsdot;"], [0, "&egsdot;"], [0, "&el;"], [0, "&eg;"], [2, "&siml;"], [0, "&simg;"], [0, "&simlE;"], [0, "&simgE;"], [0, { v: "&LessLess;", n: 824, o: "&NotNestedLessLess;" }], [0, { v: "&GreaterGreater;", n: 824, o: "&NotNestedGreaterGreater;" }], [1, "&glj;"], [0, "&gla;"], [0, "&ltcc;"], [0, "&gtcc;"], [0, "&lescc;"], [0, "&gescc;"], [0, "&smt;"], [0, "&lat;"], [0, { v: "&smte;", n: 65024, o: "&smtes;" }], [0, { v: "&late;", n: 65024, o: "&lates;" }], [0, "&bumpE;"], [0, { v: "&PrecedesEqual;", n: 824, o: "&NotPrecedesEqual;" }], [0, { v: "&sce;", n: 824, o: "&NotSucceedsEqual;" }], [2, "&prE;"], [0, "&scE;"], [0, "&precneqq;"], [0, "&scnE;"], [0, "&prap;"], [0, "&scap;"], [0, "&precnapprox;"], [0, "&scnap;"], [0, "&Pr;"], [0, "&Sc;"], [0, "&subdot;"], [0, "&supdot;"], [0, "&subplus;"], [0, "&supplus;"], [0, "&submult;"], [0, "&supmult;"], [0, "&subedot;"], [0, "&supedot;"], [0, { v: "&subE;", n: 824, o: "&nsubE;" }], [0, { v: "&supE;", n: 824, o: "&nsupE;" }], [0, "&subsim;"], [0, "&supsim;"], [2, { v: "&subnE;", n: 65024, o: "&varsubsetneqq;" }], [0, { v: "&supnE;", n: 65024, o: "&varsupsetneqq;" }], [2, "&csub;"], [0, "&csup;"], [0, "&csube;"], [0, "&csupe;"], [0, "&subsup;"], [0, "&supsub;"], [0, "&subsub;"], [0, "&supsup;"], [0, "&suphsub;"], [0, "&supdsub;"], [0, "&forkv;"], [0, "&topfork;"], [0, "&mlcp;"], [8, "&Dashv;"], [1, "&Vdashl;"], [0, "&Barv;"], [0, "&vBar;"], [0, "&vBarv;"], [1, "&Vbar;"], [0, "&Not;"], [0, "&bNot;"], [0, "&rnmid;"], [0, "&cirmid;"], [0, "&midcir;"], [0, "&topcir;"], [0, "&nhpar;"], [0, "&parsim;"], [9, { v: "&parsl;", n: 8421, o: "&nparsl;" }], [44343, { n: new Map(/* @__PURE__ */ restoreDiff([[56476, "&Ascr;"], [1, "&Cscr;"], [0, "&Dscr;"], [2, "&Gscr;"], [2, "&Jscr;"], [0, "&Kscr;"], [2, "&Nscr;"], [0, "&Oscr;"], [0, "&Pscr;"], [0, "&Qscr;"], [1, "&Sscr;"], [0, "&Tscr;"], [0, "&Uscr;"], [0, "&Vscr;"], [0, "&Wscr;"], [0, "&Xscr;"], [0, "&Yscr;"], [0, "&Zscr;"], [0, "&ascr;"], [0, "&bscr;"], [0, "&cscr;"], [0, "&dscr;"], [1, "&fscr;"], [1, "&hscr;"], [0, "&iscr;"], [0, "&jscr;"], [0, "&kscr;"], [0, "&lscr;"], [0, "&mscr;"], [0, "&nscr;"], [1, "&pscr;"], [0, "&qscr;"], [0, "&rscr;"], [0, "&sscr;"], [0, "&tscr;"], [0, "&uscr;"], [0, "&vscr;"], [0, "&wscr;"], [0, "&xscr;"], [0, "&yscr;"], [0, "&zscr;"], [52, "&Afr;"], [0, "&Bfr;"], [1, "&Dfr;"], [0, "&Efr;"], [0, "&Ffr;"], [0, "&Gfr;"], [2, "&Jfr;"], [0, "&Kfr;"], [0, "&Lfr;"], [0, "&Mfr;"], [0, "&Nfr;"], [0, "&Ofr;"], [0, "&Pfr;"], [0, "&Qfr;"], [1, "&Sfr;"], [0, "&Tfr;"], [0, "&Ufr;"], [0, "&Vfr;"], [0, "&Wfr;"], [0, "&Xfr;"], [0, "&Yfr;"], [1, "&afr;"], [0, "&bfr;"], [0, "&cfr;"], [0, "&dfr;"], [0, "&efr;"], [0, "&ffr;"], [0, "&gfr;"], [0, "&hfr;"], [0, "&ifr;"], [0, "&jfr;"], [0, "&kfr;"], [0, "&lfr;"], [0, "&mfr;"], [0, "&nfr;"], [0, "&ofr;"], [0, "&pfr;"], [0, "&qfr;"], [0, "&rfr;"], [0, "&sfr;"], [0, "&tfr;"], [0, "&ufr;"], [0, "&vfr;"], [0, "&wfr;"], [0, "&xfr;"], [0, "&yfr;"], [0, "&zfr;"], [0, "&Aopf;"], [0, "&Bopf;"], [1, "&Dopf;"], [0, "&Eopf;"], [0, "&Fopf;"], [0, "&Gopf;"], [1, "&Iopf;"], [0, "&Jopf;"], [0, "&Kopf;"], [0, "&Lopf;"], [0, "&Mopf;"], [1, "&Oopf;"], [3, "&Sopf;"], [0, "&Topf;"], [0, "&Uopf;"], [0, "&Vopf;"], [0, "&Wopf;"], [0, "&Xopf;"], [0, "&Yopf;"], [1, "&aopf;"], [0, "&bopf;"], [0, "&copf;"], [0, "&dopf;"], [0, "&eopf;"], [0, "&fopf;"], [0, "&gopf;"], [0, "&hopf;"], [0, "&iopf;"], [0, "&jopf;"], [0, "&kopf;"], [0, "&lopf;"], [0, "&mopf;"], [0, "&nopf;"], [0, "&oopf;"], [0, "&popf;"], [0, "&qopf;"], [0, "&ropf;"], [0, "&sopf;"], [0, "&topf;"], [0, "&uopf;"], [0, "&vopf;"], [0, "&wopf;"], [0, "&xopf;"], [0, "&yopf;"], [0, "&zopf;"]])) }], [8906, "&fflig;"], [0, "&filig;"], [0, "&fllig;"], [0, "&ffilig;"], [0, "&ffllig;"]]));

  // node_modules/entities/lib/esm/escape.js
  var xmlCodeMap = /* @__PURE__ */ new Map([
    [34, "&quot;"],
    [38, "&amp;"],
    [39, "&apos;"],
    [60, "&lt;"],
    [62, "&gt;"]
  ]);
  var getCodePoint = (
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    String.prototype.codePointAt != null ? (str, index) => str.codePointAt(index) : (
      // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
      (c, index) => (c.charCodeAt(index) & 64512) === 55296 ? (c.charCodeAt(index) - 55296) * 1024 + c.charCodeAt(index + 1) - 56320 + 65536 : c.charCodeAt(index)
    )
  );
  function getEscaper(regex, map2) {
    return function escape3(data) {
      let match2;
      let lastIdx = 0;
      let result = "";
      while (match2 = regex.exec(data)) {
        if (lastIdx !== match2.index) {
          result += data.substring(lastIdx, match2.index);
        }
        result += map2.get(match2[0].charCodeAt(0));
        lastIdx = match2.index + 1;
      }
      return result + data.substring(lastIdx);
    };
  }
  var escapeUTF8 = getEscaper(/[&<>'"]/g, xmlCodeMap);
  var escapeAttribute = getEscaper(/["&\u00A0]/g, /* @__PURE__ */ new Map([
    [34, "&quot;"],
    [38, "&amp;"],
    [160, "&nbsp;"]
  ]));
  var escapeText = getEscaper(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([
    [38, "&amp;"],
    [60, "&lt;"],
    [62, "&gt;"],
    [160, "&nbsp;"]
  ]));

  // node_modules/entities/lib/esm/index.js
  var EntityLevel;
  (function(EntityLevel2) {
    EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
    EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
  })(EntityLevel || (EntityLevel = {}));
  var EncodingMode;
  (function(EncodingMode2) {
    EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
    EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
    EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
    EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
    EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
  })(EncodingMode || (EncodingMode = {}));

  // node_modules/markdown-it/lib/common/utils.mjs
  function _class(obj) {
    return Object.prototype.toString.call(obj);
  }
  function isString(obj) {
    return _class(obj) === "[object String]";
  }
  var _hasOwnProperty = Object.prototype.hasOwnProperty;
  function has(object2, key) {
    return _hasOwnProperty.call(object2, key);
  }
  function assign(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    sources.forEach(function(source) {
      if (!source) {
        return;
      }
      if (typeof source !== "object") {
        throw new TypeError(source + "must be object");
      }
      Object.keys(source).forEach(function(key) {
        obj[key] = source[key];
      });
    });
    return obj;
  }
  function arrayReplaceAt(src, pos, newElements) {
    return [].concat(src.slice(0, pos), newElements, src.slice(pos + 1));
  }
  function isValidEntityCode(c) {
    if (c >= 55296 && c <= 57343) {
      return false;
    }
    if (c >= 64976 && c <= 65007) {
      return false;
    }
    if ((c & 65535) === 65535 || (c & 65535) === 65534) {
      return false;
    }
    if (c >= 0 && c <= 8) {
      return false;
    }
    if (c === 11) {
      return false;
    }
    if (c >= 14 && c <= 31) {
      return false;
    }
    if (c >= 127 && c <= 159) {
      return false;
    }
    if (c > 1114111) {
      return false;
    }
    return true;
  }
  function fromCodePoint2(c) {
    if (c > 65535) {
      c -= 65536;
      const surrogate1 = 55296 + (c >> 10);
      const surrogate2 = 56320 + (c & 1023);
      return String.fromCharCode(surrogate1, surrogate2);
    }
    return String.fromCharCode(c);
  }
  var UNESCAPE_MD_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g;
  var ENTITY_RE = /&([a-z#][a-z0-9]{1,31});/gi;
  var UNESCAPE_ALL_RE = new RegExp(UNESCAPE_MD_RE.source + "|" + ENTITY_RE.source, "gi");
  var DIGITAL_ENTITY_TEST_RE = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
  function replaceEntityPattern(match2, name) {
    if (name.charCodeAt(0) === 35 && DIGITAL_ENTITY_TEST_RE.test(name)) {
      const code2 = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      if (isValidEntityCode(code2)) {
        return fromCodePoint2(code2);
      }
      return match2;
    }
    const decoded = decodeHTML(match2);
    if (decoded !== match2) {
      return decoded;
    }
    return match2;
  }
  function unescapeMd(str) {
    if (str.indexOf("\\") < 0) {
      return str;
    }
    return str.replace(UNESCAPE_MD_RE, "$1");
  }
  function unescapeAll(str) {
    if (str.indexOf("\\") < 0 && str.indexOf("&") < 0) {
      return str;
    }
    return str.replace(UNESCAPE_ALL_RE, function(match2, escaped, entity2) {
      if (escaped) {
        return escaped;
      }
      return replaceEntityPattern(match2, entity2);
    });
  }
  var HTML_ESCAPE_TEST_RE = /[&<>"]/;
  var HTML_ESCAPE_REPLACE_RE = /[&<>"]/g;
  var HTML_REPLACEMENTS = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  };
  function replaceUnsafeChar(ch) {
    return HTML_REPLACEMENTS[ch];
  }
  function escapeHtml(str) {
    if (HTML_ESCAPE_TEST_RE.test(str)) {
      return str.replace(HTML_ESCAPE_REPLACE_RE, replaceUnsafeChar);
    }
    return str;
  }
  var REGEXP_ESCAPE_RE = /[.?*+^$[\]\\(){}|-]/g;
  function escapeRE(str) {
    return str.replace(REGEXP_ESCAPE_RE, "\\$&");
  }
  function isSpace(code2) {
    switch (code2) {
      case 9:
      case 32:
        return true;
    }
    return false;
  }
  function isWhiteSpace(code2) {
    if (code2 >= 8192 && code2 <= 8202) {
      return true;
    }
    switch (code2) {
      case 9:
      // \t
      case 10:
      // \n
      case 11:
      // \v
      case 12:
      // \f
      case 13:
      // \r
      case 32:
      case 160:
      case 5760:
      case 8239:
      case 8287:
      case 12288:
        return true;
    }
    return false;
  }
  function isPunctChar(ch) {
    return regex_default4.test(ch) || regex_default5.test(ch);
  }
  function isPunctCharCode(code2) {
    return isPunctChar(fromCodePoint2(code2));
  }
  function isMdAsciiPunct(ch) {
    switch (ch) {
      case 33:
      case 34:
      case 35:
      case 36:
      case 37:
      case 38:
      case 39:
      case 40:
      case 41:
      case 42:
      case 43:
      case 44:
      case 45:
      case 46:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 124:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function normalizeReference(str) {
    str = str.trim().replace(/\s+/g, " ");
    if ("\u1E9E".toLowerCase() === "\u1E7E") {
      str = str.replace(/ẞ/g, "\xDF");
    }
    return str.toLowerCase().toUpperCase();
  }
  function isAsciiTrimmable(c) {
    return c === 32 || c === 9 || c === 10 || c === 13;
  }
  function asciiTrim(str) {
    let start = 0;
    for (; start < str.length; start++) {
      if (!isAsciiTrimmable(str.charCodeAt(start))) {
        break;
      }
    }
    let end = str.length - 1;
    for (; end >= start; end--) {
      if (!isAsciiTrimmable(str.charCodeAt(end))) {
        break;
      }
    }
    return str.slice(start, end + 1);
  }
  var lib = { mdurl: mdurl_exports, ucmicro: uc_exports };

  // node_modules/markdown-it/lib/helpers/index.mjs
  var helpers_exports = {};
  __export(helpers_exports, {
    parseLinkDestination: () => parseLinkDestination,
    parseLinkLabel: () => parseLinkLabel,
    parseLinkTitle: () => parseLinkTitle
  });

  // node_modules/markdown-it/lib/helpers/parse_link_label.mjs
  function parseLinkLabel(state, start, disableNested) {
    let level, found, marker, prevPos;
    const max = state.posMax;
    const oldPos = state.pos;
    state.pos = start + 1;
    level = 1;
    while (state.pos < max) {
      marker = state.src.charCodeAt(state.pos);
      if (marker === 93) {
        level--;
        if (level === 0) {
          found = true;
          break;
        }
      }
      prevPos = state.pos;
      state.md.inline.skipToken(state);
      if (marker === 91) {
        if (prevPos === state.pos - 1) {
          level++;
        } else if (disableNested) {
          state.pos = oldPos;
          return -1;
        }
      }
    }
    let labelEnd = -1;
    if (found) {
      labelEnd = state.pos;
    }
    state.pos = oldPos;
    return labelEnd;
  }

  // node_modules/markdown-it/lib/helpers/parse_link_destination.mjs
  function parseLinkDestination(str, start, max) {
    let code2;
    let pos = start;
    const result = {
      ok: false,
      pos: 0,
      str: ""
    };
    if (str.charCodeAt(pos) === 60) {
      pos++;
      while (pos < max) {
        code2 = str.charCodeAt(pos);
        if (code2 === 10) {
          return result;
        }
        if (code2 === 60) {
          return result;
        }
        if (code2 === 62) {
          result.pos = pos + 1;
          result.str = unescapeAll(str.slice(start + 1, pos));
          result.ok = true;
          return result;
        }
        if (code2 === 92 && pos + 1 < max) {
          pos += 2;
          continue;
        }
        pos++;
      }
      return result;
    }
    let level = 0;
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === 32) {
        break;
      }
      if (code2 < 32 || code2 === 127) {
        break;
      }
      if (code2 === 92 && pos + 1 < max) {
        if (str.charCodeAt(pos + 1) === 32) {
          pos++;
          continue;
        }
        pos += 2;
        continue;
      }
      if (code2 === 40) {
        level++;
        if (level > 32) {
          return result;
        }
      }
      if (code2 === 41) {
        if (level === 0) {
          break;
        }
        level--;
      }
      pos++;
    }
    if (start === pos) {
      return result;
    }
    if (level !== 0) {
      return result;
    }
    result.str = unescapeAll(str.slice(start, pos));
    result.pos = pos;
    result.ok = true;
    return result;
  }

  // node_modules/markdown-it/lib/helpers/parse_link_title.mjs
  function parseLinkTitle(str, start, max, prev_state) {
    let code2;
    let pos = start;
    const state = {
      // if `true`, this is a valid link title
      ok: false,
      // if `true`, this link can be continued on the next line
      can_continue: false,
      // if `ok`, it's the position of the first character after the closing marker
      pos: 0,
      // if `ok`, it's the unescaped title
      str: "",
      // expected closing marker character code
      marker: 0
    };
    if (prev_state) {
      state.str = prev_state.str;
      state.marker = prev_state.marker;
    } else {
      if (pos >= max) {
        return state;
      }
      let marker = str.charCodeAt(pos);
      if (marker !== 34 && marker !== 39 && marker !== 40) {
        return state;
      }
      start++;
      pos++;
      if (marker === 40) {
        marker = 41;
      }
      state.marker = marker;
    }
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === state.marker) {
        state.pos = pos + 1;
        state.str += unescapeAll(str.slice(start, pos));
        state.ok = true;
        return state;
      } else if (code2 === 40 && state.marker === 41) {
        return state;
      } else if (code2 === 92 && pos + 1 < max) {
        pos++;
      }
      pos++;
    }
    state.can_continue = true;
    state.str += unescapeAll(str.slice(start, pos));
    return state;
  }

  // node_modules/markdown-it/lib/renderer.mjs
  var default_rules = {};
  default_rules.code_inline = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return "<code" + slf.renderAttrs(token) + ">" + escapeHtml(token.content) + "</code>";
  };
  default_rules.code_block = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return "<pre" + slf.renderAttrs(token) + "><code>" + escapeHtml(tokens[idx].content) + "</code></pre>\n";
  };
  default_rules.fence = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    const info = token.info ? unescapeAll(token.info).trim() : "";
    let langName = "";
    let langAttrs = "";
    if (info) {
      const arr = info.split(/(\s+)/g);
      langName = arr[0];
      langAttrs = arr.slice(2).join("");
    }
    let highlighted;
    if (options.highlight) {
      highlighted = options.highlight(token.content, langName, langAttrs) || escapeHtml(token.content);
    } else {
      highlighted = escapeHtml(token.content);
    }
    if (highlighted.indexOf("<pre") === 0) {
      return highlighted + "\n";
    }
    if (info) {
      const i = token.attrIndex("class");
      const tmpAttrs = token.attrs ? token.attrs.slice() : [];
      if (i < 0) {
        tmpAttrs.push(["class", options.langPrefix + langName]);
      } else {
        tmpAttrs[i] = tmpAttrs[i].slice();
        tmpAttrs[i][1] += " " + options.langPrefix + langName;
      }
      const tmpToken = {
        attrs: tmpAttrs
      };
      return `<pre><code${slf.renderAttrs(tmpToken)}>${highlighted}</code></pre>
`;
    }
    return `<pre><code${slf.renderAttrs(token)}>${highlighted}</code></pre>
`;
  };
  default_rules.image = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    token.attrs[token.attrIndex("alt")][1] = slf.renderInlineAsText(token.children, options, env);
    return slf.renderToken(tokens, idx, options);
  };
  default_rules.hardbreak = function(tokens, idx, options) {
    return options.xhtmlOut ? "<br />\n" : "<br>\n";
  };
  default_rules.softbreak = function(tokens, idx, options) {
    return options.breaks ? options.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
  };
  default_rules.text = function(tokens, idx) {
    return escapeHtml(tokens[idx].content);
  };
  default_rules.html_block = function(tokens, idx) {
    return tokens[idx].content;
  };
  default_rules.html_inline = function(tokens, idx) {
    return tokens[idx].content;
  };
  function Renderer() {
    this.rules = assign({}, default_rules);
  }
  Renderer.prototype.renderAttrs = function renderAttrs(token) {
    let i, l, result;
    if (!token.attrs) {
      return "";
    }
    result = "";
    for (i = 0, l = token.attrs.length; i < l; i++) {
      result += " " + escapeHtml(token.attrs[i][0]) + '="' + escapeHtml(token.attrs[i][1]) + '"';
    }
    return result;
  };
  Renderer.prototype.renderToken = function renderToken(tokens, idx, options) {
    const token = tokens[idx];
    let result = "";
    if (token.hidden) {
      return "";
    }
    if (token.block && token.nesting !== -1 && idx && tokens[idx - 1].hidden) {
      result += "\n";
    }
    result += (token.nesting === -1 ? "</" : "<") + token.tag;
    result += this.renderAttrs(token);
    if (token.nesting === 0 && options.xhtmlOut) {
      result += " /";
    }
    let needLf = false;
    if (token.block) {
      needLf = true;
      if (token.nesting === 1) {
        if (idx + 1 < tokens.length) {
          const nextToken = tokens[idx + 1];
          if (nextToken.type === "inline" || nextToken.hidden) {
            needLf = false;
          } else if (nextToken.nesting === -1 && nextToken.tag === token.tag) {
            needLf = false;
          }
        }
      }
    }
    result += needLf ? ">\n" : ">";
    return result;
  };
  Renderer.prototype.renderInline = function(tokens, options, env) {
    let result = "";
    const rules = this.rules;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const type = tokens[i].type;
      if (typeof rules[type] !== "undefined") {
        result += rules[type](tokens, i, options, env, this);
      } else {
        result += this.renderToken(tokens, i, options);
      }
    }
    return result;
  };
  Renderer.prototype.renderInlineAsText = function(tokens, options, env) {
    let result = "";
    for (let i = 0, len = tokens.length; i < len; i++) {
      switch (tokens[i].type) {
        case "text":
          result += tokens[i].content;
          break;
        case "image":
          result += this.renderInlineAsText(tokens[i].children, options, env);
          break;
        case "html_inline":
        case "html_block":
          result += tokens[i].content;
          break;
        case "softbreak":
        case "hardbreak":
          result += "\n";
          break;
        default:
      }
    }
    return result;
  };
  Renderer.prototype.render = function(tokens, options, env) {
    let result = "";
    const rules = this.rules;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const type = tokens[i].type;
      if (type === "inline") {
        result += this.renderInline(tokens[i].children, options, env);
      } else if (typeof rules[type] !== "undefined") {
        result += rules[type](tokens, i, options, env, this);
      } else {
        result += this.renderToken(tokens, i, options, env);
      }
    }
    return result;
  };
  var renderer_default = Renderer;

  // node_modules/markdown-it/lib/ruler.mjs
  function Ruler() {
    this.__rules__ = [];
    this.__cache__ = null;
  }
  Ruler.prototype.__find__ = function(name) {
    for (let i = 0; i < this.__rules__.length; i++) {
      if (this.__rules__[i].name === name) {
        return i;
      }
    }
    return -1;
  };
  Ruler.prototype.__compile__ = function() {
    const self = this;
    const chains = [""];
    self.__rules__.forEach(function(rule) {
      if (!rule.enabled) {
        return;
      }
      rule.alt.forEach(function(altName) {
        if (chains.indexOf(altName) < 0) {
          chains.push(altName);
        }
      });
    });
    self.__cache__ = {};
    chains.forEach(function(chain) {
      self.__cache__[chain] = [];
      self.__rules__.forEach(function(rule) {
        if (!rule.enabled) {
          return;
        }
        if (chain && rule.alt.indexOf(chain) < 0) {
          return;
        }
        self.__cache__[chain].push(rule.fn);
      });
    });
  };
  Ruler.prototype.at = function(name, fn, options) {
    const index = this.__find__(name);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + name);
    }
    this.__rules__[index].fn = fn;
    this.__rules__[index].alt = opt.alt || [];
    this.__cache__ = null;
  };
  Ruler.prototype.before = function(beforeName, ruleName, fn, options) {
    const index = this.__find__(beforeName);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + beforeName);
    }
    this.__rules__.splice(index, 0, {
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.after = function(afterName, ruleName, fn, options) {
    const index = this.__find__(afterName);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + afterName);
    }
    this.__rules__.splice(index + 1, 0, {
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.push = function(ruleName, fn, options) {
    const opt = options || {};
    this.__rules__.push({
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.enable = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    const result = [];
    list2.forEach(function(name) {
      const idx = this.__find__(name);
      if (idx < 0) {
        if (ignoreInvalid) {
          return;
        }
        throw new Error("Rules manager: invalid rule name " + name);
      }
      this.__rules__[idx].enabled = true;
      result.push(name);
    }, this);
    this.__cache__ = null;
    return result;
  };
  Ruler.prototype.enableOnly = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    this.__rules__.forEach(function(rule) {
      rule.enabled = false;
    });
    this.enable(list2, ignoreInvalid);
  };
  Ruler.prototype.disable = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    const result = [];
    list2.forEach(function(name) {
      const idx = this.__find__(name);
      if (idx < 0) {
        if (ignoreInvalid) {
          return;
        }
        throw new Error("Rules manager: invalid rule name " + name);
      }
      this.__rules__[idx].enabled = false;
      result.push(name);
    }, this);
    this.__cache__ = null;
    return result;
  };
  Ruler.prototype.getRules = function(chainName) {
    if (this.__cache__ === null) {
      this.__compile__();
    }
    return this.__cache__[chainName] || [];
  };
  var ruler_default = Ruler;

  // node_modules/markdown-it/lib/token.mjs
  function Token(type, tag, nesting) {
    this.type = type;
    this.tag = tag;
    this.attrs = null;
    this.map = null;
    this.nesting = nesting;
    this.level = 0;
    this.children = null;
    this.content = "";
    this.markup = "";
    this.info = "";
    this.meta = null;
    this.block = false;
    this.hidden = false;
  }
  Token.prototype.attrIndex = function attrIndex(name) {
    if (!this.attrs) {
      return -1;
    }
    const attrs = this.attrs;
    for (let i = 0, len = attrs.length; i < len; i++) {
      if (attrs[i][0] === name) {
        return i;
      }
    }
    return -1;
  };
  Token.prototype.attrPush = function attrPush(attrData) {
    if (this.attrs) {
      this.attrs.push(attrData);
    } else {
      this.attrs = [attrData];
    }
  };
  Token.prototype.attrSet = function attrSet(name, value) {
    const idx = this.attrIndex(name);
    const attrData = [name, value];
    if (idx < 0) {
      this.attrPush(attrData);
    } else {
      this.attrs[idx] = attrData;
    }
  };
  Token.prototype.attrGet = function attrGet(name) {
    const idx = this.attrIndex(name);
    let value = null;
    if (idx >= 0) {
      value = this.attrs[idx][1];
    }
    return value;
  };
  Token.prototype.attrJoin = function attrJoin(name, value) {
    const idx = this.attrIndex(name);
    if (idx < 0) {
      this.attrPush([name, value]);
    } else {
      this.attrs[idx][1] = this.attrs[idx][1] + " " + value;
    }
  };
  var token_default = Token;

  // node_modules/markdown-it/lib/rules_core/state_core.mjs
  function StateCore(src, md, env) {
    this.src = src;
    this.env = env;
    this.tokens = [];
    this.inlineMode = false;
    this.md = md;
  }
  StateCore.prototype.Token = token_default;
  var state_core_default = StateCore;

  // node_modules/markdown-it/lib/rules_core/normalize.mjs
  var NEWLINES_RE = /\r\n?|\n/g;
  var NULL_RE = /\0/g;
  function normalize(state) {
    let str;
    str = state.src.replace(NEWLINES_RE, "\n");
    str = str.replace(NULL_RE, "\uFFFD");
    state.src = str;
  }

  // node_modules/markdown-it/lib/rules_core/block.mjs
  function block(state) {
    let token;
    if (state.inlineMode) {
      token = new state.Token("inline", "", 0);
      token.content = state.src;
      token.map = [0, 1];
      token.children = [];
      state.tokens.push(token);
    } else {
      state.md.block.parse(state.src, state.md, state.env, state.tokens);
    }
  }

  // node_modules/markdown-it/lib/rules_core/inline.mjs
  function inline(state) {
    const tokens = state.tokens;
    for (let i = 0, l = tokens.length; i < l; i++) {
      const tok = tokens[i];
      if (tok.type === "inline") {
        state.md.inline.parse(tok.content, state.md, state.env, tok.children);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/linkify.mjs
  function isLinkOpen(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function linkify(state) {
    const blockTokens = state.tokens;
    if (!state.md.options.linkify) {
      return;
    }
    for (let j = 0, l = blockTokens.length; j < l; j++) {
      if (blockTokens[j].type !== "inline" || !state.md.linkify.pretest(blockTokens[j].content)) {
        continue;
      }
      const tokens = blockTokens[j].children;
      const replacements = [];
      let htmlLinkLevel = 0;
      for (let i = tokens.length - 1; i >= 0; i--) {
        const currentToken = tokens[i];
        if (currentToken.type === "link_close") {
          i--;
          while (tokens[i].level !== currentToken.level && tokens[i].type !== "link_open") {
            i--;
          }
          continue;
        }
        if (currentToken.type === "html_inline") {
          if (isLinkOpen(currentToken.content) && htmlLinkLevel > 0) {
            htmlLinkLevel--;
          }
          if (isLinkClose(currentToken.content)) {
            htmlLinkLevel++;
          }
        }
        if (htmlLinkLevel > 0) {
          continue;
        }
        if (currentToken.type === "text" && state.md.linkify.test(currentToken.content)) {
          const text3 = currentToken.content;
          let links = state.md.linkify.match(text3);
          const nodes = [];
          let level = currentToken.level;
          let lastPos = 0;
          if (links.length > 0 && links[0].index === 0 && i > 0 && tokens[i - 1].type === "text_special") {
            links = links.slice(1);
          }
          for (let ln = 0; ln < links.length; ln++) {
            const url = links[ln].url;
            const fullUrl = state.md.normalizeLink(url);
            if (!state.md.validateLink(fullUrl)) {
              continue;
            }
            let urlText = links[ln].text;
            if (!links[ln].schema) {
              urlText = state.md.normalizeLinkText("http://" + urlText).replace(/^http:\/\//, "");
            } else if (links[ln].schema === "mailto:" && !/^mailto:/i.test(urlText)) {
              urlText = state.md.normalizeLinkText("mailto:" + urlText).replace(/^mailto:/, "");
            } else {
              urlText = state.md.normalizeLinkText(urlText);
            }
            const pos = links[ln].index;
            if (pos > lastPos) {
              const token = new state.Token("text", "", 0);
              token.content = text3.slice(lastPos, pos);
              token.level = level;
              nodes.push(token);
            }
            const token_o = new state.Token("link_open", "a", 1);
            token_o.attrs = [["href", fullUrl]];
            token_o.level = level++;
            token_o.markup = "linkify";
            token_o.info = "auto";
            nodes.push(token_o);
            const token_t = new state.Token("text", "", 0);
            token_t.content = urlText;
            token_t.level = level;
            nodes.push(token_t);
            const token_c = new state.Token("link_close", "a", -1);
            token_c.level = --level;
            token_c.markup = "linkify";
            token_c.info = "auto";
            nodes.push(token_c);
            lastPos = links[ln].lastIndex;
          }
          if (lastPos < text3.length) {
            const token = new state.Token("text", "", 0);
            token.content = text3.slice(lastPos);
            token.level = level;
            nodes.push(token);
          }
          replacements.push({ index: i, nodes });
        }
      }
      if (replacements.length > 0) {
        let newTokensLength = tokens.length;
        for (const replacement of replacements) {
          newTokensLength += replacement.nodes.length - 1;
        }
        const newTokens = new Array(newTokensLength);
        let replacementIndex = 0;
        let newTokenIndex = 0;
        replacements.reverse();
        for (let i = 0; i < tokens.length; i++) {
          const replacement = replacements[replacementIndex];
          if (replacement?.index === i) {
            for (const node of replacement.nodes) {
              newTokens[newTokenIndex++] = node;
            }
            replacementIndex++;
          } else {
            newTokens[newTokenIndex++] = tokens[i];
          }
        }
        blockTokens[j].children = newTokens;
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/replacements.mjs
  var RARE_RE = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/;
  var SCOPED_ABBR_TEST_RE = /\((c|tm|r)\)/i;
  var SCOPED_ABBR_RE = /\((c|tm|r)\)/ig;
  var SCOPED_ABBR = {
    c: "\xA9",
    r: "\xAE",
    tm: "\u2122"
  };
  function replaceFn(match2, name) {
    return SCOPED_ABBR[name.toLowerCase()];
  }
  function replace_scoped(inlineTokens) {
    let inside_autolink = 0;
    for (let i = inlineTokens.length - 1; i >= 0; i--) {
      const token = inlineTokens[i];
      if (token.type === "text" && !inside_autolink) {
        token.content = token.content.replace(SCOPED_ABBR_RE, replaceFn);
      }
      if (token.type === "link_open" && token.info === "auto") {
        inside_autolink--;
      }
      if (token.type === "link_close" && token.info === "auto") {
        inside_autolink++;
      }
    }
  }
  function replace_rare(inlineTokens) {
    let inside_autolink = 0;
    for (let i = inlineTokens.length - 1; i >= 0; i--) {
      const token = inlineTokens[i];
      if (token.type === "text" && !inside_autolink) {
        if (RARE_RE.test(token.content)) {
          token.content = token.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013");
        }
      }
      if (token.type === "link_open" && token.info === "auto") {
        inside_autolink--;
      }
      if (token.type === "link_close" && token.info === "auto") {
        inside_autolink++;
      }
    }
  }
  function replace(state) {
    let blkIdx;
    if (!state.md.options.typographer) {
      return;
    }
    for (blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline") {
        continue;
      }
      if (SCOPED_ABBR_TEST_RE.test(state.tokens[blkIdx].content)) {
        replace_scoped(state.tokens[blkIdx].children);
      }
      if (RARE_RE.test(state.tokens[blkIdx].content)) {
        replace_rare(state.tokens[blkIdx].children);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/smartquotes.mjs
  var QUOTE_TEST_RE = /['"]/;
  var QUOTE_RE = /['"]/g;
  var APOSTROPHE = "\u2019";
  var MAX_OPENERS = 1e3;
  function truncateStack(stack, heads, length) {
    while (stack.length > length) {
      const item = stack.pop();
      if (item.isSingleQuote) {
        heads.single = item.prevSameQuoteIdx;
      } else {
        heads.double = item.prevSameQuoteIdx;
      }
    }
  }
  function addReplacement(replacements, tokenIdx, pos, ch) {
    if (!replacements[tokenIdx]) {
      replacements[tokenIdx] = [];
    }
    replacements[tokenIdx].push({ pos, ch });
  }
  function applyReplacements(str, replacements) {
    let result = "";
    let lastPos = 0;
    replacements.sort((a, b) => a.pos - b.pos);
    for (let i = 0; i < replacements.length; i++) {
      const replacement = replacements[i];
      result += str.slice(lastPos, replacement.pos) + replacement.ch;
      lastPos = replacement.pos + 1;
    }
    return result + str.slice(lastPos);
  }
  function process_inlines(tokens, state) {
    let j;
    const stack = [];
    const heads = { single: -1, double: -1 };
    const replacements = {};
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      const thisLevel = tokens[i].level;
      for (j = stack.length - 1; j >= 0; j--) {
        if (stack[j].level <= thisLevel) {
          break;
        }
      }
      truncateStack(stack, heads, j + 1);
      if (token.type !== "text") {
        continue;
      }
      const text3 = token.content;
      let pos = 0;
      const max = text3.length;
      OUTER:
        while (pos < max) {
          QUOTE_RE.lastIndex = pos;
          const t = QUOTE_RE.exec(text3);
          if (!t) {
            break;
          }
          let canOpen = true;
          let canClose = true;
          pos = t.index + 1;
          const isSingle = t[0] === "'";
          let lastChar = 32;
          if (t.index - 1 >= 0) {
            lastChar = text3.charCodeAt(t.index - 1);
          } else {
            for (j = i - 1; j >= 0; j--) {
              if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
              if (!tokens[j].content) continue;
              lastChar = tokens[j].content.charCodeAt(tokens[j].content.length - 1);
              break;
            }
          }
          let nextChar = 32;
          if (pos < max) {
            nextChar = text3.charCodeAt(pos);
          } else {
            for (j = i + 1; j < tokens.length; j++) {
              if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
              if (!tokens[j].content) continue;
              nextChar = tokens[j].content.charCodeAt(0);
              break;
            }
          }
          const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
          const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
          const isLastWhiteSpace = isWhiteSpace(lastChar);
          const isNextWhiteSpace = isWhiteSpace(nextChar);
          if (isNextWhiteSpace) {
            canOpen = false;
          } else if (isNextPunctChar) {
            if (!(isLastWhiteSpace || isLastPunctChar)) {
              canOpen = false;
            }
          }
          if (isLastWhiteSpace) {
            canClose = false;
          } else if (isLastPunctChar) {
            if (!(isNextWhiteSpace || isNextPunctChar)) {
              canClose = false;
            }
          }
          if (nextChar === 34 && t[0] === '"') {
            if (lastChar >= 48 && lastChar <= 57) {
              canClose = canOpen = false;
            }
          }
          if (canOpen && canClose) {
            canOpen = isLastPunctChar;
            canClose = isNextPunctChar;
          }
          if (!canOpen && !canClose) {
            if (isSingle) {
              addReplacement(replacements, i, t.index, APOSTROPHE);
            }
            continue;
          }
          if (canClose) {
            j = isSingle ? heads.single : heads.double;
            if (j >= 0 && stack[j].level === thisLevel) {
              const item = stack[j];
              let openQuote;
              let closeQuote;
              if (isSingle) {
                openQuote = state.md.options.quotes[2];
                closeQuote = state.md.options.quotes[3];
              } else {
                openQuote = state.md.options.quotes[0];
                closeQuote = state.md.options.quotes[1];
              }
              addReplacement(replacements, i, t.index, closeQuote);
              addReplacement(replacements, item.tokenIdx, item.contentPos, openQuote);
              truncateStack(stack, heads, j);
              continue OUTER;
            }
          }
          if (canOpen) {
            if (stack.length >= MAX_OPENERS) {
              return;
            }
            stack.push({
              tokenIdx: i,
              contentPos: t.index,
              isSingleQuote: isSingle,
              level: thisLevel,
              // stack index of the previous opener of the same quote type, -1 if none
              prevSameQuoteIdx: isSingle ? heads.single : heads.double
            });
            if (isSingle) {
              heads.single = stack.length - 1;
            } else {
              heads.double = stack.length - 1;
            }
          } else if (canClose && isSingle) {
            addReplacement(replacements, i, t.index, APOSTROPHE);
          }
        }
    }
    Object.keys(replacements).forEach(function(tokenIdx) {
      tokens[tokenIdx].content = applyReplacements(tokens[tokenIdx].content, replacements[tokenIdx]);
    });
  }
  function smartquotes(state) {
    if (!state.md.options.typographer) {
      return;
    }
    for (let blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline" || !QUOTE_TEST_RE.test(state.tokens[blkIdx].content)) {
        continue;
      }
      process_inlines(state.tokens[blkIdx].children, state);
    }
  }

  // node_modules/markdown-it/lib/rules_core/text_join.mjs
  function text_join(state) {
    let curr, last;
    const blockTokens = state.tokens;
    const l = blockTokens.length;
    for (let j = 0; j < l; j++) {
      if (blockTokens[j].type !== "inline") continue;
      const tokens = blockTokens[j].children;
      const max = tokens.length;
      for (curr = 0; curr < max; curr++) {
        if (tokens[curr].type === "text_special") {
          tokens[curr].type = "text";
        }
      }
      for (curr = last = 0; curr < max; curr++) {
        if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") {
          tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
        } else {
          if (curr !== last) {
            tokens[last] = tokens[curr];
          }
          last++;
        }
      }
      if (curr !== last) {
        tokens.length = last;
      }
    }
  }

  // node_modules/markdown-it/lib/parser_core.mjs
  var _rules = [
    ["normalize", normalize],
    ["block", block],
    ["inline", inline],
    ["linkify", linkify],
    ["replacements", replace],
    ["smartquotes", smartquotes],
    // `text_join` finds `text_special` tokens (for escape sequences)
    // and joins them with the rest of the text
    ["text_join", text_join]
  ];
  function Core() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules.length; i++) {
      this.ruler.push(_rules[i][0], _rules[i][1]);
    }
  }
  Core.prototype.process = function(state) {
    const rules = this.ruler.getRules("");
    for (let i = 0, l = rules.length; i < l; i++) {
      rules[i](state);
    }
  };
  Core.prototype.State = state_core_default;
  var parser_core_default = Core;

  // node_modules/markdown-it/lib/rules_block/state_block.mjs
  function StateBlock(src, md, env, tokens) {
    this.src = src;
    this.md = md;
    this.env = env;
    this.tokens = tokens;
    this.bMarks = [];
    this.eMarks = [];
    this.tShift = [];
    this.sCount = [];
    this.bsCount = [];
    this.blkIndent = 0;
    this.line = 0;
    this.lineMax = 0;
    this.tight = false;
    this.ddIndent = -1;
    this.listIndent = -1;
    this.parentType = "root";
    this.level = 0;
    const s = this.src;
    for (let start = 0, pos = 0, indent = 0, offset = 0, len = s.length, indent_found = false; pos < len; pos++) {
      const ch = s.charCodeAt(pos);
      if (!indent_found) {
        if (isSpace(ch)) {
          indent++;
          if (ch === 9) {
            offset += 4 - offset % 4;
          } else {
            offset++;
          }
          continue;
        } else {
          indent_found = true;
        }
      }
      if (ch === 10 || pos === len - 1) {
        if (ch !== 10) {
          pos++;
        }
        this.bMarks.push(start);
        this.eMarks.push(pos);
        this.tShift.push(indent);
        this.sCount.push(offset);
        this.bsCount.push(0);
        indent_found = false;
        indent = 0;
        offset = 0;
        start = pos + 1;
      }
    }
    this.bMarks.push(s.length);
    this.eMarks.push(s.length);
    this.tShift.push(0);
    this.sCount.push(0);
    this.bsCount.push(0);
    this.lineMax = this.bMarks.length - 1;
  }
  StateBlock.prototype.push = function(type, tag, nesting) {
    const token = new token_default(type, tag, nesting);
    token.block = true;
    if (nesting < 0) this.level--;
    token.level = this.level;
    if (nesting > 0) this.level++;
    this.tokens.push(token);
    return token;
  };
  StateBlock.prototype.isEmpty = function isEmpty(line) {
    return this.bMarks[line] + this.tShift[line] >= this.eMarks[line];
  };
  StateBlock.prototype.skipEmptyLines = function skipEmptyLines(from) {
    for (let max = this.lineMax; from < max; from++) {
      if (this.bMarks[from] + this.tShift[from] < this.eMarks[from]) {
        break;
      }
    }
    return from;
  };
  StateBlock.prototype.skipSpaces = function skipSpaces(pos) {
    for (let max = this.src.length; pos < max; pos++) {
      const ch = this.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        break;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipSpacesBack = function skipSpacesBack(pos, min) {
    if (pos <= min) {
      return pos;
    }
    while (pos > min) {
      if (!isSpace(this.src.charCodeAt(--pos))) {
        return pos + 1;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipChars = function skipChars(pos, code2) {
    for (let max = this.src.length; pos < max; pos++) {
      if (this.src.charCodeAt(pos) !== code2) {
        break;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipCharsBack = function skipCharsBack(pos, code2, min) {
    if (pos <= min) {
      return pos;
    }
    while (pos > min) {
      if (code2 !== this.src.charCodeAt(--pos)) {
        return pos + 1;
      }
    }
    return pos;
  };
  StateBlock.prototype.getLines = function getLines(begin, end, indent, keepLastLF) {
    if (begin >= end) {
      return "";
    }
    const queue = new Array(end - begin);
    for (let i = 0, line = begin; line < end; line++, i++) {
      let lineIndent = 0;
      const lineStart = this.bMarks[line];
      let first = lineStart;
      let last;
      if (line + 1 < end || keepLastLF) {
        last = this.eMarks[line] + 1;
      } else {
        last = this.eMarks[line];
      }
      while (first < last && lineIndent < indent) {
        const ch = this.src.charCodeAt(first);
        if (isSpace(ch)) {
          if (ch === 9) {
            lineIndent += 4 - (lineIndent + this.bsCount[line]) % 4;
          } else {
            lineIndent++;
          }
        } else if (first - lineStart < this.tShift[line]) {
          lineIndent++;
        } else {
          break;
        }
        first++;
      }
      if (lineIndent > indent) {
        queue[i] = new Array(lineIndent - indent + 1).join(" ") + this.src.slice(first, last);
      } else {
        queue[i] = this.src.slice(first, last);
      }
    }
    return queue.join("");
  };
  StateBlock.prototype.Token = token_default;
  var state_block_default = StateBlock;

  // node_modules/markdown-it/lib/rules_block/table.mjs
  var MAX_AUTOCOMPLETED_CELLS = 65536;
  function getLine(state, line) {
    const pos = state.bMarks[line] + state.tShift[line];
    const max = state.eMarks[line];
    return state.src.slice(pos, max);
  }
  function escapedSplit(str) {
    const result = [];
    const max = str.length;
    let pos = 0;
    let ch = str.charCodeAt(pos);
    let isEscaped = false;
    let lastPos = 0;
    let current = "";
    while (pos < max) {
      if (ch === 124) {
        if (!isEscaped) {
          result.push(current + str.substring(lastPos, pos));
          current = "";
          lastPos = pos + 1;
        } else {
          current += str.substring(lastPos, pos - 1);
          lastPos = pos;
        }
      }
      isEscaped = ch === 92;
      pos++;
      ch = str.charCodeAt(pos);
    }
    result.push(current + str.substring(lastPos));
    return result;
  }
  function table(state, startLine, endLine, silent) {
    if (startLine + 2 > endLine) {
      return false;
    }
    let nextLine = startLine + 1;
    if (state.sCount[nextLine] < state.blkIndent) {
      return false;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      return false;
    }
    let pos = state.bMarks[nextLine] + state.tShift[nextLine];
    if (pos >= state.eMarks[nextLine]) {
      return false;
    }
    const firstCh = state.src.charCodeAt(pos++);
    if (firstCh !== 124 && firstCh !== 45 && firstCh !== 58) {
      return false;
    }
    if (pos >= state.eMarks[nextLine]) {
      return false;
    }
    const secondCh = state.src.charCodeAt(pos++);
    if (secondCh !== 124 && secondCh !== 45 && secondCh !== 58 && !isSpace(secondCh)) {
      return false;
    }
    if (firstCh === 45 && isSpace(secondCh)) {
      return false;
    }
    while (pos < state.eMarks[nextLine]) {
      const ch = state.src.charCodeAt(pos);
      if (ch !== 124 && ch !== 45 && ch !== 58 && !isSpace(ch)) {
        return false;
      }
      pos++;
    }
    let lineText = getLine(state, startLine + 1);
    let columns = lineText.split("|");
    const aligns = [];
    for (let i = 0; i < columns.length; i++) {
      const t = columns[i].trim();
      if (!t) {
        if (i === 0 || i === columns.length - 1) {
          continue;
        } else {
          return false;
        }
      }
      if (!/^:?-+:?$/.test(t)) {
        return false;
      }
      if (t.charCodeAt(t.length - 1) === 58) {
        aligns.push(t.charCodeAt(0) === 58 ? "center" : "right");
      } else if (t.charCodeAt(0) === 58) {
        aligns.push("left");
      } else {
        aligns.push("");
      }
    }
    lineText = getLine(state, startLine).trim();
    if (lineText.indexOf("|") === -1) {
      return false;
    }
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    columns = escapedSplit(lineText);
    if (columns.length && columns[0] === "") columns.shift();
    if (columns.length && columns[columns.length - 1] === "") columns.pop();
    const columnCount = columns.length;
    if (columnCount === 0 || columnCount !== aligns.length) {
      return false;
    }
    if (silent) {
      return true;
    }
    const oldParentType = state.parentType;
    state.parentType = "table";
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const token_to = state.push("table_open", "table", 1);
    const tableLines = [startLine, 0];
    token_to.map = tableLines;
    const token_tho = state.push("thead_open", "thead", 1);
    token_tho.map = [startLine, startLine + 1];
    const token_htro = state.push("tr_open", "tr", 1);
    token_htro.map = [startLine, startLine + 1];
    for (let i = 0; i < columns.length; i++) {
      const token_ho = state.push("th_open", "th", 1);
      if (aligns[i]) {
        token_ho.attrs = [["style", "text-align:" + aligns[i]]];
      }
      const token_il = state.push("inline", "", 0);
      token_il.content = columns[i].trim();
      token_il.children = [];
      state.push("th_close", "th", -1);
    }
    state.push("tr_close", "tr", -1);
    state.push("thead_close", "thead", -1);
    let tbodyLines;
    let autocompletedCells = 0;
    for (nextLine = startLine + 2; nextLine < endLine; nextLine++) {
      if (state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
      lineText = getLine(state, nextLine).trim();
      if (!lineText) {
        break;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        break;
      }
      columns = escapedSplit(lineText);
      if (columns.length && columns[0] === "") columns.shift();
      if (columns.length && columns[columns.length - 1] === "") columns.pop();
      autocompletedCells += columnCount - columns.length;
      if (autocompletedCells > MAX_AUTOCOMPLETED_CELLS) {
        break;
      }
      if (nextLine === startLine + 2) {
        const token_tbo = state.push("tbody_open", "tbody", 1);
        token_tbo.map = tbodyLines = [startLine + 2, 0];
      }
      const token_tro = state.push("tr_open", "tr", 1);
      token_tro.map = [nextLine, nextLine + 1];
      for (let i = 0; i < columnCount; i++) {
        const token_tdo = state.push("td_open", "td", 1);
        if (aligns[i]) {
          token_tdo.attrs = [["style", "text-align:" + aligns[i]]];
        }
        const token_il = state.push("inline", "", 0);
        token_il.content = columns[i] ? columns[i].trim() : "";
        token_il.children = [];
        state.push("td_close", "td", -1);
      }
      state.push("tr_close", "tr", -1);
    }
    if (tbodyLines) {
      state.push("tbody_close", "tbody", -1);
      tbodyLines[1] = nextLine;
    }
    state.push("table_close", "table", -1);
    tableLines[1] = nextLine;
    state.parentType = oldParentType;
    state.line = nextLine;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/code.mjs
  function code(state, startLine, endLine) {
    if (state.sCount[startLine] - state.blkIndent < 4) {
      return false;
    }
    let nextLine = startLine + 1;
    let last = nextLine;
    while (nextLine < endLine) {
      if (state.isEmpty(nextLine)) {
        nextLine++;
        continue;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        nextLine++;
        last = nextLine;
        continue;
      }
      break;
    }
    state.line = last;
    const token = state.push("code_block", "code", 0);
    token.content = state.getLines(startLine, last, 4 + state.blkIndent, false) + "\n";
    token.map = [startLine, state.line];
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/fence.mjs
  function fence(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (pos + 3 > max) {
      return false;
    }
    const marker = state.src.charCodeAt(pos);
    if (marker !== 126 && marker !== 96) {
      return false;
    }
    let mem = pos;
    pos = state.skipChars(pos, marker);
    let len = pos - mem;
    if (len < 3) {
      return false;
    }
    const markup = state.src.slice(mem, pos);
    const params = state.src.slice(pos, max);
    if (marker === 96) {
      if (params.indexOf(String.fromCharCode(marker)) >= 0) {
        return false;
      }
    }
    if (silent) {
      return true;
    }
    let nextLine = startLine;
    let haveEndMarker = false;
    for (; ; ) {
      nextLine++;
      if (nextLine >= endLine) {
        break;
      }
      pos = mem = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos < max && state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      if (state.src.charCodeAt(pos) !== marker) {
        continue;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        continue;
      }
      pos = state.skipChars(pos, marker);
      if (pos - mem < len) {
        continue;
      }
      pos = state.skipSpaces(pos);
      if (pos < max) {
        continue;
      }
      haveEndMarker = true;
      break;
    }
    len = state.sCount[startLine];
    state.line = nextLine + (haveEndMarker ? 1 : 0);
    const token = state.push("fence", "code", 0);
    token.info = params;
    token.content = state.getLines(startLine + 1, nextLine, len, true);
    token.markup = markup;
    token.map = [startLine, state.line];
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/blockquote.mjs
  function blockquote(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    const oldLineMax = state.lineMax;
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (state.src.charCodeAt(pos) !== 62) {
      return false;
    }
    if (silent) {
      return true;
    }
    const oldBMarks = [];
    const oldBSCount = [];
    const oldSCount = [];
    const oldTShift = [];
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const oldParentType = state.parentType;
    state.parentType = "blockquote";
    let lastLineEmpty = false;
    let nextLine;
    for (nextLine = startLine; nextLine < endLine; nextLine++) {
      const isOutdented = state.sCount[nextLine] < state.blkIndent;
      pos = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos >= max) {
        break;
      }
      if (state.src.charCodeAt(pos++) === 62 && !isOutdented) {
        let initial = state.sCount[nextLine] + 1;
        let spaceAfterMarker;
        let adjustTab;
        if (state.src.charCodeAt(pos) === 32) {
          pos++;
          initial++;
          adjustTab = false;
          spaceAfterMarker = true;
        } else if (state.src.charCodeAt(pos) === 9) {
          spaceAfterMarker = true;
          if ((state.bsCount[nextLine] + initial) % 4 === 3) {
            pos++;
            initial++;
            adjustTab = false;
          } else {
            adjustTab = true;
          }
        } else {
          spaceAfterMarker = false;
        }
        let offset = initial;
        oldBMarks.push(state.bMarks[nextLine]);
        state.bMarks[nextLine] = pos;
        while (pos < max) {
          const ch = state.src.charCodeAt(pos);
          if (isSpace(ch)) {
            if (ch === 9) {
              offset += 4 - (offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4;
            } else {
              offset++;
            }
          } else {
            break;
          }
          pos++;
        }
        lastLineEmpty = pos >= max;
        oldBSCount.push(state.bsCount[nextLine]);
        state.bsCount[nextLine] = state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0);
        oldSCount.push(state.sCount[nextLine]);
        state.sCount[nextLine] = offset - initial;
        oldTShift.push(state.tShift[nextLine]);
        state.tShift[nextLine] = pos - state.bMarks[nextLine];
        continue;
      }
      if (lastLineEmpty) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        state.lineMax = nextLine;
        if (state.blkIndent !== 0) {
          oldBMarks.push(state.bMarks[nextLine]);
          oldBSCount.push(state.bsCount[nextLine]);
          oldTShift.push(state.tShift[nextLine]);
          oldSCount.push(state.sCount[nextLine]);
          state.sCount[nextLine] -= state.blkIndent;
        }
        break;
      }
      oldBMarks.push(state.bMarks[nextLine]);
      oldBSCount.push(state.bsCount[nextLine]);
      oldTShift.push(state.tShift[nextLine]);
      oldSCount.push(state.sCount[nextLine]);
      state.sCount[nextLine] = -1;
    }
    const oldIndent = state.blkIndent;
    state.blkIndent = 0;
    const token_o = state.push("blockquote_open", "blockquote", 1);
    token_o.markup = ">";
    const lines = [startLine, 0];
    token_o.map = lines;
    state.md.block.tokenize(state, startLine, nextLine);
    const token_c = state.push("blockquote_close", "blockquote", -1);
    token_c.markup = ">";
    state.lineMax = oldLineMax;
    state.parentType = oldParentType;
    lines[1] = state.line;
    for (let i = 0; i < oldTShift.length; i++) {
      state.bMarks[i + startLine] = oldBMarks[i];
      state.tShift[i + startLine] = oldTShift[i];
      state.sCount[i + startLine] = oldSCount[i];
      state.bsCount[i + startLine] = oldBSCount[i];
    }
    state.blkIndent = oldIndent;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/hr.mjs
  function hr(state, startLine, endLine, silent) {
    const max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 95) {
      return false;
    }
    let cnt = 1;
    while (pos < max) {
      const ch = state.src.charCodeAt(pos++);
      if (ch !== marker && !isSpace(ch)) {
        return false;
      }
      if (ch === marker) {
        cnt++;
      }
    }
    if (cnt < 3) {
      return false;
    }
    if (silent) {
      return true;
    }
    state.line = startLine + 1;
    const token = state.push("hr", "hr", 0);
    token.map = [startLine, state.line];
    token.markup = Array(cnt + 1).join(String.fromCharCode(marker));
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/list.mjs
  function skipBulletListMarker(state, startLine) {
    const max = state.eMarks[startLine];
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 43) {
      return -1;
    }
    if (pos < max) {
      const ch = state.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        return -1;
      }
    }
    return pos;
  }
  function skipOrderedListMarker(state, startLine) {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    let pos = start;
    if (pos + 1 >= max) {
      return -1;
    }
    let ch = state.src.charCodeAt(pos++);
    if (ch < 48 || ch > 57) {
      return -1;
    }
    for (; ; ) {
      if (pos >= max) {
        return -1;
      }
      ch = state.src.charCodeAt(pos++);
      if (ch >= 48 && ch <= 57) {
        if (pos - start >= 10) {
          return -1;
        }
        continue;
      }
      if (ch === 41 || ch === 46) {
        break;
      }
      return -1;
    }
    if (pos < max) {
      ch = state.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        return -1;
      }
    }
    return pos;
  }
  function markTightParagraphs(state, idx) {
    const level = state.level + 2;
    for (let i = idx + 2, l = state.tokens.length - 2; i < l; i++) {
      if (state.tokens[i].level === level && state.tokens[i].type === "paragraph_open") {
        state.tokens[i + 2].hidden = true;
        state.tokens[i].hidden = true;
        i += 2;
      }
    }
  }
  function list(state, startLine, endLine, silent) {
    let max, pos, start, token;
    let nextLine = startLine;
    let tight = true;
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      return false;
    }
    if (state.listIndent >= 0 && state.sCount[nextLine] - state.listIndent >= 4 && state.sCount[nextLine] < state.blkIndent) {
      return false;
    }
    let isTerminatingParagraph = false;
    if (silent && state.parentType === "paragraph") {
      if (state.sCount[nextLine] >= state.blkIndent) {
        isTerminatingParagraph = true;
      }
    }
    let isOrdered;
    let markerValue;
    let posAfterMarker;
    if ((posAfterMarker = skipOrderedListMarker(state, nextLine)) >= 0) {
      isOrdered = true;
      start = state.bMarks[nextLine] + state.tShift[nextLine];
      markerValue = Number(state.src.slice(start, posAfterMarker - 1));
      if (isTerminatingParagraph && markerValue !== 1) return false;
    } else if ((posAfterMarker = skipBulletListMarker(state, nextLine)) >= 0) {
      isOrdered = false;
    } else {
      return false;
    }
    if (isTerminatingParagraph) {
      if (state.skipSpaces(posAfterMarker) >= state.eMarks[nextLine]) return false;
    }
    if (silent) {
      return true;
    }
    const markerCharCode = state.src.charCodeAt(posAfterMarker - 1);
    const listTokIdx = state.tokens.length;
    if (isOrdered) {
      token = state.push("ordered_list_open", "ol", 1);
      if (markerValue !== 1) {
        token.attrs = [["start", markerValue]];
      }
    } else {
      token = state.push("bullet_list_open", "ul", 1);
    }
    const listLines = [nextLine, 0];
    token.map = listLines;
    token.markup = String.fromCharCode(markerCharCode);
    let prevEmptyEnd = false;
    const terminatorRules = state.md.block.ruler.getRules("list");
    const oldParentType = state.parentType;
    state.parentType = "list";
    while (nextLine < endLine) {
      pos = posAfterMarker;
      max = state.eMarks[nextLine];
      const initial = state.sCount[nextLine] + posAfterMarker - (state.bMarks[nextLine] + state.tShift[nextLine]);
      let offset = initial;
      while (pos < max) {
        const ch = state.src.charCodeAt(pos);
        if (ch === 9) {
          offset += 4 - (offset + state.bsCount[nextLine]) % 4;
        } else if (ch === 32) {
          offset++;
        } else {
          break;
        }
        pos++;
      }
      const contentStart = pos;
      let indentAfterMarker;
      if (contentStart >= max) {
        indentAfterMarker = 1;
      } else {
        indentAfterMarker = offset - initial;
      }
      if (indentAfterMarker > 4) {
        indentAfterMarker = 1;
      }
      const indent = initial + indentAfterMarker;
      token = state.push("list_item_open", "li", 1);
      token.markup = String.fromCharCode(markerCharCode);
      const itemLines = [nextLine, 0];
      token.map = itemLines;
      if (isOrdered) {
        token.info = state.src.slice(start, posAfterMarker - 1);
      }
      const oldTight = state.tight;
      const oldTShift = state.tShift[nextLine];
      const oldSCount = state.sCount[nextLine];
      const oldListIndent = state.listIndent;
      state.listIndent = state.blkIndent;
      state.blkIndent = indent;
      state.tight = true;
      state.tShift[nextLine] = contentStart - state.bMarks[nextLine];
      state.sCount[nextLine] = offset;
      if (contentStart >= max && state.isEmpty(nextLine + 1)) {
        state.line = Math.min(state.line + 2, endLine);
      } else {
        state.md.block.tokenize(state, nextLine, endLine, true);
      }
      if (!state.tight || prevEmptyEnd) {
        tight = false;
      }
      prevEmptyEnd = state.line - nextLine > 1 && state.isEmpty(state.line - 1);
      state.blkIndent = state.listIndent;
      state.listIndent = oldListIndent;
      state.tShift[nextLine] = oldTShift;
      state.sCount[nextLine] = oldSCount;
      state.tight = oldTight;
      token = state.push("list_item_close", "li", -1);
      token.markup = String.fromCharCode(markerCharCode);
      nextLine = state.line;
      itemLines[1] = nextLine;
      if (nextLine >= endLine) {
        break;
      }
      if (state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
      if (isOrdered) {
        posAfterMarker = skipOrderedListMarker(state, nextLine);
        if (posAfterMarker < 0) {
          break;
        }
        start = state.bMarks[nextLine] + state.tShift[nextLine];
      } else {
        posAfterMarker = skipBulletListMarker(state, nextLine);
        if (posAfterMarker < 0) {
          break;
        }
      }
      if (markerCharCode !== state.src.charCodeAt(posAfterMarker - 1)) {
        break;
      }
    }
    if (isOrdered) {
      token = state.push("ordered_list_close", "ol", -1);
    } else {
      token = state.push("bullet_list_close", "ul", -1);
    }
    token.markup = String.fromCharCode(markerCharCode);
    listLines[1] = nextLine;
    state.line = nextLine;
    state.parentType = oldParentType;
    if (tight) {
      markTightParagraphs(state, listTokIdx);
    }
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/reference.mjs
  var MAX_LABEL_LENGTH = 999;
  function countCodePoints(str) {
    let length = str.length;
    for (let i = 0; i < str.length - 1; i++) {
      const high = str.charCodeAt(i);
      if (high < 55296 || high > 56319) {
        continue;
      }
      const low = str.charCodeAt(i + 1);
      if (low >= 56320 && low <= 57343) {
        length--;
        i++;
      }
    }
    return length;
  }
  function lineEnd(state, line) {
    return Math.min(state.eMarks[line] + 1, state.src.length);
  }
  function getNextLinePos(state, nextLine) {
    const endLine = state.lineMax;
    if (nextLine >= endLine || state.isEmpty(nextLine)) {
      return -1;
    }
    let isContinuation = false;
    if (state.sCount[nextLine] - state.blkIndent > 3) {
      isContinuation = true;
    }
    if (state.sCount[nextLine] < 0) {
      isContinuation = true;
    }
    if (!isContinuation) {
      const terminatorRules = state.md.block.ruler.getRules("reference");
      const oldParentType = state.parentType;
      state.parentType = "reference";
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      state.parentType = oldParentType;
      if (terminate) {
        return -1;
      }
    }
    return state.bMarks[nextLine] + state.tShift[nextLine];
  }
  function reference(state, startLine, _endLine, silent) {
    const src = state.src;
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let nextLine = startLine + 1;
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (src.charCodeAt(pos) !== 91) {
      return false;
    }
    let max = lineEnd(state, startLine);
    let rawLabel = "";
    let labelEnd = -1;
    let segmentStart = ++pos;
    while (pos < max) {
      if (rawLabel.length + pos - segmentStart > MAX_LABEL_LENGTH * 2) {
        return false;
      }
      let ch = src.charCodeAt(pos);
      if (ch === 91) {
        return false;
      }
      if (ch === 93) {
        labelEnd = pos;
        break;
      }
      if (ch === 92) {
        ch = src.charCodeAt(++pos);
      }
      if (ch === 10 && pos < max) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          return false;
        }
        rawLabel += src.slice(segmentStart, max);
        pos = segmentStart = nextPos;
        max = lineEnd(state, nextLine++);
        continue;
      }
      pos++;
    }
    if (labelEnd < 0 || src.charCodeAt(labelEnd + 1) !== 58) {
      return false;
    }
    rawLabel += src.slice(segmentStart, labelEnd);
    if (rawLabel.length > MAX_LABEL_LENGTH && countCodePoints(rawLabel) > MAX_LABEL_LENGTH) {
      return false;
    }
    pos = labelEnd + 2;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          break;
        }
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) {
        pos++;
      } else {
        break;
      }
    }
    const destRes = state.md.helpers.parseLinkDestination(src, pos, max);
    if (!destRes.ok) {
      return false;
    }
    const href = state.md.normalizeLink(destRes.str);
    if (!state.md.validateLink(href)) {
      return false;
    }
    pos = destRes.pos;
    const destEndPos = pos;
    const destEndMax = max;
    const destEndLineNo = nextLine;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          break;
        }
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) {
        pos++;
      } else {
        break;
      }
    }
    const titleStart = pos;
    let titleRes = state.md.helpers.parseLinkTitle(src, pos, max);
    while (titleRes.can_continue) {
      const nextPos = getNextLinePos(state, nextLine);
      if (nextPos < 0) break;
      pos = nextPos;
      max = lineEnd(state, nextLine++);
      titleRes = state.md.helpers.parseLinkTitle(src, pos, max, titleRes);
    }
    let title;
    if (titleStart !== destEndPos && titleRes.ok) {
      title = titleRes.str;
      pos = titleRes.pos;
    } else {
      title = "";
      pos = destEndPos;
      max = destEndMax;
      nextLine = destEndLineNo;
    }
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (!isSpace(ch)) {
        break;
      }
      pos++;
    }
    if (pos < max && src.charCodeAt(pos) !== 10) {
      if (title) {
        title = "";
        pos = destEndPos;
        max = destEndMax;
        nextLine = destEndLineNo;
        while (pos < max) {
          const ch = src.charCodeAt(pos);
          if (!isSpace(ch)) {
            break;
          }
          pos++;
        }
      }
    }
    if (pos < max && src.charCodeAt(pos) !== 10) {
      return false;
    }
    const label = normalizeReference(rawLabel);
    if (!label) {
      return false;
    }
    if (silent) {
      return true;
    }
    if (typeof state.env.references === "undefined") {
      state.env.references = {};
    }
    if (typeof state.env.references[label] === "undefined") {
      state.env.references[label] = { title, href };
    }
    state.line = nextLine;
    return true;
  }

  // node_modules/markdown-it/lib/common/html_blocks.mjs
  var html_blocks_default = [
    "address",
    "article",
    "aside",
    "base",
    "basefont",
    "blockquote",
    "body",
    "caption",
    "center",
    "col",
    "colgroup",
    "dd",
    "details",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "frame",
    "frameset",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hr",
    "html",
    "iframe",
    "legend",
    "li",
    "link",
    "main",
    "menu",
    "menuitem",
    "nav",
    "noframes",
    "ol",
    "optgroup",
    "option",
    "p",
    "param",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "title",
    "tr",
    "track",
    "ul"
  ];

  // node_modules/markdown-it/lib/common/html_re.mjs
  var attr_name = "[a-zA-Z_:][a-zA-Z0-9:._-]*";
  var unquoted = "[^\"'=<>`\\x00-\\x20]+";
  var single_quoted = "'[^']*'";
  var double_quoted = '"[^"]*"';
  var attr_value = "(?:" + unquoted + "|" + single_quoted + "|" + double_quoted + ")";
  var attribute = "(?:\\s+" + attr_name + "(?:\\s*=\\s*" + attr_value + ")?)";
  var open_tag = "<[A-Za-z][A-Za-z0-9\\-]*" + attribute + "*\\s*\\/?>";
  var close_tag = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>";
  var comment = "<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->";
  var processing = "<[?][\\s\\S]*?[?]>";
  var declaration = "<![A-Za-z][^>]*>";
  var cdata = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>";
  var HTML_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + "|" + comment + "|" + processing + "|" + declaration + "|" + cdata + ")");
  var HTML_OPEN_CLOSE_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + ")");

  // node_modules/markdown-it/lib/rules_block/html_block.mjs
  var HTML_SEQUENCES = [
    [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, true],
    [/^<!--/, /-->/, true],
    [/^<\?/, /\?>/, true],
    [/^<![A-Za-z]/, />/, true],
    [/^<!\[CDATA\[/, /\]\]>/, true],
    [new RegExp("^</?(" + html_blocks_default.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, true],
    [new RegExp(HTML_OPEN_CLOSE_TAG_RE.source + "\\s*$"), /^$/, false]
  ];
  function html_block(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (!state.md.options.html) {
      return false;
    }
    if (state.src.charCodeAt(pos) !== 60) {
      return false;
    }
    let lineText = state.src.slice(pos, max);
    let i = 0;
    for (; i < HTML_SEQUENCES.length; i++) {
      if (HTML_SEQUENCES[i][0].test(lineText)) {
        break;
      }
    }
    if (i === HTML_SEQUENCES.length) {
      return false;
    }
    if (silent) {
      return HTML_SEQUENCES[i][2];
    }
    let nextLine = startLine + 1;
    const endsOnBlankLine = HTML_SEQUENCES[i][1].test("");
    if (!HTML_SEQUENCES[i][1].test(lineText)) {
      for (; nextLine < endLine; nextLine++) {
        if (state.sCount[nextLine] < state.blkIndent) {
          if (endsOnBlankLine || !state.isEmpty(nextLine)) {
            break;
          }
        }
        pos = state.bMarks[nextLine] + state.tShift[nextLine];
        max = state.eMarks[nextLine];
        lineText = state.src.slice(pos, max);
        if (HTML_SEQUENCES[i][1].test(lineText)) {
          if (lineText.length !== 0) {
            nextLine++;
          }
          break;
        }
      }
    }
    state.line = nextLine;
    const token = state.push("html_block", "", 0);
    token.map = [startLine, nextLine];
    token.content = state.getLines(startLine, nextLine, state.blkIndent, true);
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/heading.mjs
  function heading(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    let ch = state.src.charCodeAt(pos);
    if (ch !== 35 || pos >= max) {
      return false;
    }
    let level = 1;
    ch = state.src.charCodeAt(++pos);
    while (ch === 35 && pos < max && level <= 6) {
      level++;
      ch = state.src.charCodeAt(++pos);
    }
    if (level > 6 || pos < max && !isSpace(ch)) {
      return false;
    }
    if (silent) {
      return true;
    }
    max = state.skipSpacesBack(max, pos);
    const tmp = state.skipCharsBack(max, 35, pos);
    if (tmp > pos && isSpace(state.src.charCodeAt(tmp - 1))) {
      max = tmp;
    }
    state.line = startLine + 1;
    const token_o = state.push("heading_open", "h" + String(level), 1);
    token_o.markup = "########".slice(0, level);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = asciiTrim(state.src.slice(pos, max));
    token_i.map = [startLine, state.line];
    token_i.children = [];
    const token_c = state.push("heading_close", "h" + String(level), -1);
    token_c.markup = "########".slice(0, level);
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/lheading.mjs
  function lheading(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    const oldParentType = state.parentType;
    state.parentType = "paragraph";
    let level = 0;
    let marker;
    let nextLine = startLine + 1;
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) {
        continue;
      }
      if (state.sCount[nextLine] >= state.blkIndent) {
        let pos = state.bMarks[nextLine] + state.tShift[nextLine];
        const max = state.eMarks[nextLine];
        if (pos < max) {
          marker = state.src.charCodeAt(pos);
          if (marker === 45 || marker === 61) {
            pos = state.skipChars(pos, marker);
            pos = state.skipSpaces(pos);
            if (pos >= max) {
              level = marker === 61 ? 1 : 2;
              break;
            }
          }
        }
      }
      if (state.sCount[nextLine] < 0) {
        continue;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
    }
    if (!level) {
      state.parentType = oldParentType;
      return false;
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine + 1;
    const token_o = state.push("heading_open", "h" + String(level), 1);
    token_o.markup = String.fromCharCode(marker);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line - 1];
    token_i.children = [];
    const token_c = state.push("heading_close", "h" + String(level), -1);
    token_c.markup = String.fromCharCode(marker);
    state.parentType = oldParentType;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/paragraph.mjs
  function paragraph(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    const oldParentType = state.parentType;
    let nextLine = startLine + 1;
    state.parentType = "paragraph";
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) {
        continue;
      }
      if (state.sCount[nextLine] < 0) {
        continue;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine;
    const token_o = state.push("paragraph_open", "p", 1);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line];
    token_i.children = [];
    state.push("paragraph_close", "p", -1);
    state.parentType = oldParentType;
    return true;
  }

  // node_modules/markdown-it/lib/parser_block.mjs
  var _rules2 = [
    // First 2 params - rule name & source. Secondary array - list of rules,
    // which can be terminated by this one.
    ["table", table, ["paragraph", "reference"]],
    ["code", code],
    ["fence", fence, ["paragraph", "reference", "blockquote", "list"]],
    ["blockquote", blockquote, ["paragraph", "reference", "blockquote", "list"]],
    ["hr", hr, ["paragraph", "reference", "blockquote", "list"]],
    ["list", list, ["paragraph", "reference", "blockquote"]],
    ["reference", reference],
    ["html_block", html_block, ["paragraph", "reference", "blockquote"]],
    ["heading", heading, ["paragraph", "reference", "blockquote"]],
    ["lheading", lheading],
    ["paragraph", paragraph]
  ];
  function ParserBlock() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules2.length; i++) {
      this.ruler.push(_rules2[i][0], _rules2[i][1], { alt: (_rules2[i][2] || []).slice() });
    }
  }
  ParserBlock.prototype.tokenize = function(state, startLine, endLine) {
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const maxNesting = state.md.options.maxNesting;
    let line = startLine;
    let hasEmptyLines = false;
    while (line < endLine) {
      state.line = line = state.skipEmptyLines(line);
      if (line >= endLine) {
        break;
      }
      if (state.sCount[line] < state.blkIndent) {
        break;
      }
      if (state.level >= maxNesting) {
        state.line = endLine;
        break;
      }
      const prevLine = state.line;
      let ok = false;
      for (let i = 0; i < len; i++) {
        ok = rules[i](state, line, endLine, false);
        if (ok) {
          if (prevLine >= state.line) {
            throw new Error("block rule didn't increment state.line");
          }
          break;
        }
      }
      if (!ok) throw new Error("none of the block rules matched");
      state.tight = !hasEmptyLines;
      if (state.isEmpty(state.line - 1)) {
        hasEmptyLines = true;
      }
      line = state.line;
      if (line < endLine && state.isEmpty(line)) {
        hasEmptyLines = true;
        line++;
        state.line = line;
      }
    }
  };
  ParserBlock.prototype.parse = function(src, md, env, outTokens) {
    if (!src) {
      return;
    }
    const state = new this.State(src, md, env, outTokens);
    this.tokenize(state, state.line, state.lineMax);
  };
  ParserBlock.prototype.State = state_block_default;
  var parser_block_default = ParserBlock;

  // node_modules/markdown-it/lib/rules_inline/state_inline.mjs
  function StateInline(src, md, env, outTokens) {
    this.src = src;
    this.env = env;
    this.md = md;
    this.tokens = outTokens;
    this.tokens_meta = Array(outTokens.length);
    this.pos = 0;
    this.posMax = this.src.length;
    this.level = 0;
    this.pending = "";
    this.pendingLevel = 0;
    this.cache = {};
    this.delimiters = [];
    this._prev_delimiters = [];
    this.backticks = {};
    this.backticksScanned = false;
    this.skipHtmlSpecial = false;
    this.linkLevel = 0;
  }
  StateInline.prototype.pushPending = function() {
    const token = new token_default("text", "", 0);
    token.content = this.pending;
    token.level = this.pendingLevel;
    this.tokens.push(token);
    this.pending = "";
    return token;
  };
  StateInline.prototype.push = function(type, tag, nesting) {
    if (this.pending) {
      this.pushPending();
    }
    const token = new token_default(type, tag, nesting);
    let token_meta = null;
    if (nesting < 0) {
      this.level--;
      this.delimiters = this._prev_delimiters.pop();
    }
    token.level = this.level;
    if (nesting > 0) {
      this.level++;
      this._prev_delimiters.push(this.delimiters);
      this.delimiters = [];
      token_meta = { delimiters: this.delimiters };
    }
    this.pendingLevel = this.level;
    this.tokens.push(token);
    this.tokens_meta.push(token_meta);
    return token;
  };
  StateInline.prototype.scanDelims = function(start, canSplitWord) {
    const max = this.posMax;
    const marker = this.src.charCodeAt(start);
    let lastChar;
    if (start === 0) {
      lastChar = 32;
    } else if (start === 1) {
      lastChar = this.src.charCodeAt(0);
      if ((lastChar & 63488) === 55296) {
        lastChar = 65533;
      }
    } else {
      lastChar = this.src.charCodeAt(start - 1);
      if ((lastChar & 64512) === 56320) {
        const highSurr = this.src.charCodeAt(start - 2);
        lastChar = (highSurr & 64512) === 55296 ? 65536 + (highSurr - 55296 << 10) + (lastChar - 56320) : 65533;
      } else if ((lastChar & 64512) === 55296) {
        lastChar = 65533;
      }
    }
    let pos = start;
    while (pos < max && this.src.charCodeAt(pos) === marker) {
      pos++;
    }
    const count = pos - start;
    let nextChar = pos < max ? this.src.charCodeAt(pos) : 32;
    if ((nextChar & 64512) === 55296) {
      const lowSurr = this.src.charCodeAt(pos + 1);
      nextChar = (lowSurr & 64512) === 56320 ? 65536 + (nextChar - 55296 << 10) + (lowSurr - 56320) : 65533;
    } else if ((nextChar & 64512) === 56320) {
      nextChar = 65533;
    }
    const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
    const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
    const isLastWhiteSpace = isWhiteSpace(lastChar);
    const isNextWhiteSpace = isWhiteSpace(nextChar);
    const left_flanking = !isNextWhiteSpace && (!isNextPunctChar || isLastWhiteSpace || isLastPunctChar);
    const right_flanking = !isLastWhiteSpace && (!isLastPunctChar || isNextWhiteSpace || isNextPunctChar);
    const can_open = left_flanking && (canSplitWord || !right_flanking || isLastPunctChar);
    const can_close = right_flanking && (canSplitWord || !left_flanking || isNextPunctChar);
    return { can_open, can_close, length: count };
  };
  StateInline.prototype.Token = token_default;
  var state_inline_default = StateInline;

  // node_modules/markdown-it/lib/rules_inline/text.mjs
  function isTerminatorChar(ch) {
    switch (ch) {
      case 10:
      case 33:
      case 35:
      case 36:
      case 37:
      case 38:
      case 42:
      case 43:
      case 45:
      case 58:
      case 60:
      case 61:
      case 62:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function text2(state, silent) {
    let pos = state.pos;
    while (pos < state.posMax && !isTerminatorChar(state.src.charCodeAt(pos))) {
      pos++;
    }
    if (pos === state.pos) {
      return false;
    }
    if (!silent) {
      state.pending += state.src.slice(state.pos, pos);
    }
    state.pos = pos;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/linkify.mjs
  function isAsciiAlpha(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122;
  }
  function isSchemeChar(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122 || code2 >= 48 && code2 <= 57 || code2 === 43 || code2 === 45 || code2 === 46;
  }
  function linkify2(state, silent) {
    if (!state.md.options.linkify) return false;
    if (state.linkLevel > 0) return false;
    const pos = state.pos;
    const max = state.posMax;
    if (pos + 3 > max) return false;
    if (state.src.charCodeAt(pos) !== 58) return false;
    if (state.src.charCodeAt(pos + 1) !== 47) return false;
    if (state.src.charCodeAt(pos + 2) !== 47) return false;
    const protoMin = pos - Math.min(10, state.pending.length, pos);
    let protoStart = pos;
    while (protoStart > protoMin && isSchemeChar(state.src.charCodeAt(protoStart - 1))) {
      protoStart--;
    }
    if (protoStart === pos || !isAsciiAlpha(state.src.charCodeAt(protoStart))) return false;
    const protoLength = pos - protoStart;
    const link2 = state.md.linkify.matchAtStart(state.src.slice(protoStart));
    if (!link2) return false;
    let url = link2.url;
    if (url.length <= protoLength) return false;
    let urlEnd = url.length;
    while (urlEnd > 0 && url.charCodeAt(urlEnd - 1) === 42) {
      urlEnd--;
    }
    if (urlEnd !== url.length) {
      url = url.slice(0, urlEnd);
    }
    const fullUrl = state.md.normalizeLink(url);
    if (!state.md.validateLink(fullUrl)) return false;
    if (!silent) {
      state.pending = state.pending.slice(0, -protoLength);
      const token_o = state.push("link_open", "a", 1);
      token_o.attrs = [["href", fullUrl]];
      token_o.markup = "linkify";
      token_o.info = "auto";
      const token_t = state.push("text", "", 0);
      token_t.content = state.md.normalizeLinkText(url);
      const token_c = state.push("link_close", "a", -1);
      token_c.markup = "linkify";
      token_c.info = "auto";
    }
    state.pos += url.length - protoLength;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/newline.mjs
  function newline(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 10) {
      return false;
    }
    const pmax = state.pending.length - 1;
    const max = state.posMax;
    if (!silent) {
      if (pmax >= 0 && state.pending.charCodeAt(pmax) === 32) {
        if (pmax >= 1 && state.pending.charCodeAt(pmax - 1) === 32) {
          let ws = pmax - 1;
          while (ws >= 1 && state.pending.charCodeAt(ws - 1) === 32) ws--;
          state.pending = state.pending.slice(0, ws);
          state.push("hardbreak", "br", 0);
        } else {
          state.pending = state.pending.slice(0, -1);
          state.push("softbreak", "br", 0);
        }
      } else {
        state.push("softbreak", "br", 0);
      }
    }
    pos++;
    while (pos < max && isSpace(state.src.charCodeAt(pos))) {
      pos++;
    }
    state.pos = pos;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/escape.mjs
  var ESCAPED = [];
  for (let i = 0; i < 256; i++) {
    ESCAPED.push(0);
  }
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(ch) {
    ESCAPED[ch.charCodeAt(0)] = 1;
  });
  function escape2(state, silent) {
    let pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 92) return false;
    pos++;
    if (pos >= max) return false;
    let ch1 = state.src.charCodeAt(pos);
    if (ch1 === 10) {
      if (!silent) {
        state.push("hardbreak", "br", 0);
      }
      pos++;
      while (pos < max) {
        ch1 = state.src.charCodeAt(pos);
        if (!isSpace(ch1)) break;
        pos++;
      }
      state.pos = pos;
      return true;
    }
    if (ch1 === 32) {
      if (!silent) {
        const token = state.push("text_special", "", 0);
        token.content = "\\";
        token.markup = "\\";
        token.info = "escape";
      }
      state.pos = pos;
      return true;
    }
    let escapedStr = state.src[pos];
    if (ch1 >= 55296 && ch1 <= 56319 && pos + 1 < max) {
      const ch2 = state.src.charCodeAt(pos + 1);
      if (ch2 >= 56320 && ch2 <= 57343) {
        escapedStr += state.src[pos + 1];
        pos++;
      }
    }
    const origStr = "\\" + escapedStr;
    if (!silent) {
      const token = state.push("text_special", "", 0);
      if (ch1 < 256 && ESCAPED[ch1] !== 0) {
        token.content = escapedStr;
      } else {
        token.content = origStr;
      }
      token.markup = origStr;
      token.info = "escape";
    }
    state.pos = pos + 1;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/backticks.mjs
  function backtick(state, silent) {
    let pos = state.pos;
    const ch = state.src.charCodeAt(pos);
    if (ch !== 96) {
      return false;
    }
    const start = pos;
    pos++;
    const max = state.posMax;
    while (pos < max && state.src.charCodeAt(pos) === 96) {
      pos++;
    }
    const marker = state.src.slice(start, pos);
    const openerLength = marker.length;
    if (state.backticksScanned && (state.backticks[openerLength] || 0) <= start) {
      if (!silent) state.pending += marker;
      state.pos += openerLength;
      return true;
    }
    let matchEnd = pos;
    let matchStart;
    while ((matchStart = state.src.indexOf("`", matchEnd)) !== -1) {
      matchEnd = matchStart + 1;
      while (matchEnd < max && state.src.charCodeAt(matchEnd) === 96) {
        matchEnd++;
      }
      const closerLength = matchEnd - matchStart;
      if (closerLength === openerLength) {
        if (!silent) {
          const token = state.push("code_inline", "code", 0);
          token.markup = marker;
          token.content = state.src.slice(pos, matchStart).replace(/\n/g, " ").replace(/^ (.+) $/, "$1");
        }
        state.pos = matchEnd;
        return true;
      }
      state.backticks[closerLength] = matchStart;
    }
    state.backticksScanned = true;
    if (!silent) state.pending += marker;
    state.pos += openerLength;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/strikethrough.mjs
  function strikethrough_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) {
      return false;
    }
    if (marker !== 126) {
      return false;
    }
    const scanned = state.scanDelims(state.pos, true);
    let len = scanned.length;
    const ch = String.fromCharCode(marker);
    if (len < 2) {
      return false;
    }
    let token;
    if (len % 2) {
      token = state.push("text", "", 0);
      token.content = ch;
      len--;
    }
    for (let i = 0; i < len; i += 2) {
      token = state.push("text", "", 0);
      token.content = ch + ch;
      state.delimiters.push({
        marker,
        length: 0,
        // disable "rule of 3" length checks meant for emphasis
        token: state.tokens.length - 1,
        end: -1,
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess(state, delimiters) {
    let token;
    const loneMarkers = [];
    const max = delimiters.length;
    for (let i = 0; i < max; i++) {
      const startDelim = delimiters[i];
      if (startDelim.marker !== 126) {
        continue;
      }
      if (startDelim.end === -1) {
        continue;
      }
      const endDelim = delimiters[startDelim.end];
      token = state.tokens[startDelim.token];
      token.type = "s_open";
      token.tag = "s";
      token.nesting = 1;
      token.markup = "~~";
      token.content = "";
      token = state.tokens[endDelim.token];
      token.type = "s_close";
      token.tag = "s";
      token.nesting = -1;
      token.markup = "~~";
      token.content = "";
      if (state.tokens[endDelim.token - 1].type === "text" && state.tokens[endDelim.token - 1].content === "~") {
        loneMarkers.push(endDelim.token - 1);
      }
    }
    while (loneMarkers.length) {
      const i = loneMarkers.pop();
      let j = i + 1;
      while (j < state.tokens.length && state.tokens[j].type === "s_close") {
        j++;
      }
      j--;
      if (i !== j) {
        token = state.tokens[j];
        state.tokens[j] = state.tokens[i];
        state.tokens[i] = token;
      }
    }
  }
  function strikethrough_postProcess(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        postProcess(state, tokens_meta[curr].delimiters);
      }
    }
  }
  var strikethrough_default = {
    tokenize: strikethrough_tokenize,
    postProcess: strikethrough_postProcess
  };

  // node_modules/markdown-it/lib/rules_inline/emphasis.mjs
  function emphasis_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) {
      return false;
    }
    if (marker !== 95 && marker !== 42) {
      return false;
    }
    const scanned = state.scanDelims(state.pos, marker === 42);
    for (let i = 0; i < scanned.length; i++) {
      const token = state.push("text", "", 0);
      token.content = String.fromCharCode(marker);
      state.delimiters.push({
        // Char code of the starting marker (number).
        //
        marker,
        // Total length of these series of delimiters.
        //
        length: scanned.length,
        // A position of the token this delimiter corresponds to.
        //
        token: state.tokens.length - 1,
        // If this delimiter is matched as a valid opener, `end` will be
        // equal to its position, otherwise it's `-1`.
        //
        end: -1,
        // Boolean flags that determine if this delimiter could open or close
        // an emphasis.
        //
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess2(state, delimiters) {
    const max = delimiters.length;
    for (let i = max - 1; i >= 0; i--) {
      const startDelim = delimiters[i];
      if (startDelim.marker !== 95 && startDelim.marker !== 42) {
        continue;
      }
      if (startDelim.end === -1) {
        continue;
      }
      const endDelim = delimiters[startDelim.end];
      const isStrong = i > 0 && delimiters[i - 1].end === startDelim.end + 1 && // check that first two markers match and adjacent
      delimiters[i - 1].marker === startDelim.marker && delimiters[i - 1].token === startDelim.token - 1 && // check that last two markers are adjacent (we can safely assume they match)
      delimiters[startDelim.end + 1].token === endDelim.token + 1;
      const ch = String.fromCharCode(startDelim.marker);
      const token_o = state.tokens[startDelim.token];
      token_o.type = isStrong ? "strong_open" : "em_open";
      token_o.tag = isStrong ? "strong" : "em";
      token_o.nesting = 1;
      token_o.markup = isStrong ? ch + ch : ch;
      token_o.content = "";
      const token_c = state.tokens[endDelim.token];
      token_c.type = isStrong ? "strong_close" : "em_close";
      token_c.tag = isStrong ? "strong" : "em";
      token_c.nesting = -1;
      token_c.markup = isStrong ? ch + ch : ch;
      token_c.content = "";
      if (isStrong) {
        state.tokens[delimiters[i - 1].token].content = "";
        state.tokens[delimiters[startDelim.end + 1].token].content = "";
        i--;
      }
    }
  }
  function emphasis_post_process(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess2(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        postProcess2(state, tokens_meta[curr].delimiters);
      }
    }
  }
  var emphasis_default = {
    tokenize: emphasis_tokenize,
    postProcess: emphasis_post_process
  };

  // node_modules/markdown-it/lib/rules_inline/link.mjs
  function link(state, silent) {
    let code2, label, res, ref;
    let href = "";
    let title = "";
    let start = state.pos;
    let parseReference = true;
    if (state.src.charCodeAt(state.pos) !== 91) {
      return false;
    }
    const oldPos = state.pos;
    const max = state.posMax;
    const labelStart = state.pos + 1;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos, true);
    if (labelEnd < 0) {
      return false;
    }
    let pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      parseReference = false;
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      if (pos >= max) {
        return false;
      }
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) {
          pos = res.pos;
        } else {
          href = "";
        }
        start = pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) {
            break;
          }
        }
        res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
        if (pos < max && start !== pos && res.ok) {
          title = res.str;
          pos = res.pos;
          for (; pos < max; pos++) {
            code2 = state.src.charCodeAt(pos);
            if (!isSpace(code2) && code2 !== 10) {
              break;
            }
          }
        }
      }
      if (pos >= max || state.src.charCodeAt(pos) !== 41) {
        parseReference = true;
      }
      pos++;
    }
    if (parseReference) {
      if (typeof state.env.references === "undefined") {
        return false;
      }
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) {
          label = state.src.slice(start, pos++);
        } else {
          pos = labelEnd + 1;
        }
      } else {
        pos = labelEnd + 1;
      }
      if (!label) {
        label = state.src.slice(labelStart, labelEnd);
      }
      ref = state.env.references[normalizeReference(label)];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      state.pos = labelStart;
      state.posMax = labelEnd;
      const token_o = state.push("link_open", "a", 1);
      const attrs = [["href", href]];
      token_o.attrs = attrs;
      if (title) {
        attrs.push(["title", title]);
      }
      state.linkLevel++;
      state.md.inline.tokenize(state);
      state.linkLevel--;
      state.push("link_close", "a", -1);
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/image.mjs
  function image(state, silent) {
    let code2, content, label, pos, ref, res, title, start;
    let href = "";
    const oldPos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(state.pos) !== 33) {
      return false;
    }
    if (state.src.charCodeAt(state.pos + 1) !== 91) {
      return false;
    }
    const labelStart = state.pos + 2;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos + 1, false);
    if (labelEnd < 0) {
      return false;
    }
    pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      if (pos >= max) {
        return false;
      }
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) {
          pos = res.pos;
        } else {
          href = "";
        }
      }
      start = pos;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
      if (pos < max && start !== pos && res.ok) {
        title = res.str;
        pos = res.pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) {
            break;
          }
        }
      } else {
        title = "";
      }
      if (pos >= max || state.src.charCodeAt(pos) !== 41) {
        state.pos = oldPos;
        return false;
      }
      pos++;
    } else {
      if (typeof state.env.references === "undefined") {
        return false;
      }
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) {
          label = state.src.slice(start, pos++);
        } else {
          pos = labelEnd + 1;
        }
      } else {
        pos = labelEnd + 1;
      }
      if (!label) {
        label = state.src.slice(labelStart, labelEnd);
      }
      ref = state.env.references[normalizeReference(label)];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      content = state.src.slice(labelStart, labelEnd);
      const tokens = [];
      state.md.inline.parse(
        content,
        state.md,
        state.env,
        tokens
      );
      const token = state.push("image", "img", 0);
      const attrs = [["src", href], ["alt", ""]];
      token.attrs = attrs;
      token.children = tokens;
      token.content = content;
      if (title) {
        attrs.push(["title", title]);
      }
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/autolink.mjs
  var EMAIL_RE = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/;
  var AUTOLINK_RE = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
  function autolink(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60) {
      return false;
    }
    const start = state.pos;
    const max = state.posMax;
    for (; ; ) {
      if (++pos >= max) return false;
      const ch = state.src.charCodeAt(pos);
      if (ch === 60) return false;
      if (ch === 62) break;
    }
    const url = state.src.slice(start + 1, pos);
    if (AUTOLINK_RE.test(url)) {
      const fullUrl = state.md.normalizeLink(url);
      if (!state.md.validateLink(fullUrl)) {
        return false;
      }
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    if (EMAIL_RE.test(url)) {
      const fullUrl = state.md.normalizeLink("mailto:" + url);
      if (!state.md.validateLink(fullUrl)) {
        return false;
      }
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    return false;
  }

  // node_modules/markdown-it/lib/rules_inline/html_inline.mjs
  function isLinkOpen2(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose2(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function isLetter(ch) {
    const lc = ch | 32;
    return lc >= 97 && lc <= 122;
  }
  function scanSpecial(state, pos) {
    const src = state.src;
    let start;
    let terminator;
    if (src.startsWith("<!--", pos)) {
      if (src.startsWith(">", pos + 4)) {
        return pos + 5;
      }
      if (src.startsWith("->", pos + 4)) {
        return pos + 6;
      }
      start = pos + 4;
      terminator = "-->";
    } else if (src.startsWith("<![CDATA[", pos)) {
      start = pos + 9;
      terminator = "]]>";
    } else if (src.charCodeAt(pos + 1) === 63) {
      start = pos + 2;
      terminator = "?>";
    } else if (isLetter(src.charCodeAt(pos + 2))) {
      start = pos + 3;
      terminator = ">";
    } else {
      return -1;
    }
    if (state.skipHtmlSpecial) {
      return -1;
    }
    const end = src.indexOf(terminator, start);
    if (end < 0) {
      state.skipHtmlSpecial = true;
      return -1;
    }
    return end + terminator.length;
  }
  function html_inline(state, silent) {
    if (!state.md.options.html) {
      return false;
    }
    const max = state.posMax;
    const pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60 || pos + 2 >= max) {
      return false;
    }
    let end;
    const ch = state.src.charCodeAt(pos + 1);
    if (ch === 33 || ch === 63) {
      end = scanSpecial(state, pos);
    } else if (ch === 47 || isLetter(ch)) {
      const match2 = state.src.slice(pos).match(HTML_OPEN_CLOSE_TAG_RE);
      end = match2 ? pos + match2[0].length : -1;
    } else {
      return false;
    }
    if (end < 0) {
      return false;
    }
    if (!silent) {
      const token = state.push("html_inline", "", 0);
      token.content = state.src.slice(pos, end);
      if (isLinkOpen2(token.content)) state.linkLevel++;
      if (isLinkClose2(token.content)) state.linkLevel--;
    }
    state.pos = end;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/entity.mjs
  var DIGITAL_RE = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i;
  var NAMED_RE = /^&([a-z][a-z0-9]{1,31});/i;
  function entity(state, silent) {
    const pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 38) return false;
    if (pos + 1 >= max) return false;
    const ch = state.src.charCodeAt(pos + 1);
    if (ch === 35) {
      const match2 = state.src.slice(pos).match(DIGITAL_RE);
      if (match2) {
        if (!silent) {
          const code2 = match2[1][0].toLowerCase() === "x" ? parseInt(match2[1].slice(1), 16) : parseInt(match2[1], 10);
          const token = state.push("text_special", "", 0);
          token.content = isValidEntityCode(code2) ? fromCodePoint2(code2) : fromCodePoint2(65533);
          token.markup = match2[0];
          token.info = "entity";
        }
        state.pos += match2[0].length;
        return true;
      }
    } else {
      const match2 = state.src.slice(pos).match(NAMED_RE);
      if (match2) {
        const decoded = decodeHTMLStrict(match2[0]);
        if (decoded !== match2[0]) {
          if (!silent) {
            const token = state.push("text_special", "", 0);
            token.content = decoded;
            token.markup = match2[0];
            token.info = "entity";
          }
          state.pos += match2[0].length;
          return true;
        }
      }
    }
    return false;
  }

  // node_modules/markdown-it/lib/rules_inline/balance_pairs.mjs
  function processDelimiters(delimiters) {
    const openersBottom = {};
    const max = delimiters.length;
    if (!max) return;
    let headerIdx = 0;
    let lastTokenIdx = -2;
    const jumps = [];
    for (let closerIdx = 0; closerIdx < max; closerIdx++) {
      const closer = delimiters[closerIdx];
      jumps.push(0);
      if (delimiters[headerIdx].marker !== closer.marker || lastTokenIdx !== closer.token - 1) {
        headerIdx = closerIdx;
      }
      lastTokenIdx = closer.token;
      closer.length = closer.length || 0;
      if (!closer.close) continue;
      if (!openersBottom.hasOwnProperty(closer.marker)) {
        openersBottom[closer.marker] = [-1, -1, -1, -1, -1, -1];
      }
      const minOpenerIdx = openersBottom[closer.marker][(closer.open ? 3 : 0) + closer.length % 3];
      let openerIdx = headerIdx - jumps[headerIdx] - 1;
      let newMinOpenerIdx = openerIdx;
      for (; openerIdx > minOpenerIdx; openerIdx -= jumps[openerIdx] + 1) {
        const opener = delimiters[openerIdx];
        if (opener.marker !== closer.marker) continue;
        if (opener.open && opener.end < 0) {
          let isOddMatch = false;
          if (opener.close || closer.open) {
            if ((opener.length + closer.length) % 3 === 0) {
              if (opener.length % 3 !== 0 || closer.length % 3 !== 0) {
                isOddMatch = true;
              }
            }
          }
          if (!isOddMatch) {
            const lastJump = openerIdx > 0 && !delimiters[openerIdx - 1].open ? jumps[openerIdx - 1] + 1 : 0;
            jumps[closerIdx] = closerIdx - openerIdx + lastJump;
            jumps[openerIdx] = lastJump;
            closer.open = false;
            opener.end = closerIdx;
            opener.close = false;
            newMinOpenerIdx = -1;
            lastTokenIdx = -2;
            break;
          }
        }
      }
      if (newMinOpenerIdx !== -1) {
        openersBottom[closer.marker][(closer.open ? 3 : 0) + (closer.length || 0) % 3] = newMinOpenerIdx;
      }
    }
  }
  function link_pairs(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    processDelimiters(state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        processDelimiters(tokens_meta[curr].delimiters);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_inline/fragments_join.mjs
  function fragments_join(state) {
    let curr, last;
    let level = 0;
    const tokens = state.tokens;
    const max = state.tokens.length;
    for (curr = last = 0; curr < max; curr++) {
      if (tokens[curr].nesting < 0) level--;
      tokens[curr].level = level;
      if (tokens[curr].nesting > 0) level++;
      if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") {
        tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
      } else {
        if (curr !== last) {
          tokens[last] = tokens[curr];
        }
        last++;
      }
    }
    if (curr !== last) {
      tokens.length = last;
    }
  }

  // node_modules/markdown-it/lib/parser_inline.mjs
  var _rules3 = [
    ["text", text2],
    ["linkify", linkify2],
    ["newline", newline],
    ["escape", escape2],
    ["backticks", backtick],
    ["strikethrough", strikethrough_default.tokenize],
    ["emphasis", emphasis_default.tokenize],
    ["link", link],
    ["image", image],
    ["autolink", autolink],
    ["html_inline", html_inline],
    ["entity", entity]
  ];
  var _rules22 = [
    ["balance_pairs", link_pairs],
    ["strikethrough", strikethrough_default.postProcess],
    ["emphasis", emphasis_default.postProcess],
    // rules for pairs separate '**' into its own text tokens, which may be left unused,
    // rule below merges unused segments back with the rest of the text
    ["fragments_join", fragments_join]
  ];
  function ParserInline() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules3.length; i++) {
      this.ruler.push(_rules3[i][0], _rules3[i][1]);
    }
    this.ruler2 = new ruler_default();
    for (let i = 0; i < _rules22.length; i++) {
      this.ruler2.push(_rules22[i][0], _rules22[i][1]);
    }
  }
  ParserInline.prototype.skipToken = function(state) {
    const pos = state.pos;
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const maxNesting = state.md.options.maxNesting;
    const cache = state.cache;
    if (typeof cache[pos] !== "undefined") {
      state.pos = cache[pos];
      return;
    }
    let ok = false;
    if (state.level < maxNesting) {
      for (let i = 0; i < len; i++) {
        state.level++;
        ok = rules[i](state, true);
        state.level--;
        if (ok) {
          if (pos >= state.pos) {
            throw new Error("inline rule didn't increment state.pos");
          }
          break;
        }
      }
    } else {
      state.pos = state.posMax;
    }
    if (!ok) {
      state.pos++;
    }
    cache[pos] = state.pos;
  };
  ParserInline.prototype.tokenize = function(state) {
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const end = state.posMax;
    const maxNesting = state.md.options.maxNesting;
    while (state.pos < end) {
      const prevPos = state.pos;
      let ok = false;
      if (state.level < maxNesting) {
        for (let i = 0; i < len; i++) {
          ok = rules[i](state, false);
          if (ok) {
            if (prevPos >= state.pos) {
              throw new Error("inline rule didn't increment state.pos");
            }
            break;
          }
        }
      }
      if (ok) {
        if (state.pos >= end) {
          break;
        }
        continue;
      }
      state.pending += state.src[state.pos++];
    }
    if (state.pending) {
      state.pushPending();
    }
  };
  ParserInline.prototype.parse = function(str, md, env, outTokens) {
    const state = new this.State(str, md, env, outTokens);
    this.tokenize(state);
    const rules = this.ruler2.getRules("");
    const len = rules.length;
    for (let i = 0; i < len; i++) {
      rules[i](state);
    }
  };
  ParserInline.prototype.State = state_inline_default;
  var parser_inline_default = ParserInline;

  // node_modules/linkify-it/lib/re.mjs
  function re_default(opts) {
    const re = {};
    opts = opts || {};
    re.src_Any = regex_default.source;
    re.src_Cc = regex_default2.source;
    re.src_Z = regex_default6.source;
    re.src_P = regex_default4.source;
    re.src_ZPCc = [re.src_Z, re.src_P, re.src_Cc].join("|");
    re.src_ZCc = [re.src_Z, re.src_Cc].join("|");
    const text_separators = "[><\uFF5C]";
    re.src_pseudo_letter = `(?:(?!${text_separators}|${re.src_ZPCc})${re.src_Any})`;
    re.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)";
    re.src_auth = `(?:(?:(?!${re.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`;
    re.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?";
    re.src_host_terminator = `(?=$|${text_separators}|${re.src_ZPCc})(?!${opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${re.src_ZPCc}))`;
    re.src_path = `(?:[/?#](?:(?!${re.src_ZCc}|${text_separators}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${re.src_ZCc}|\\]).)*\\]|\\((?:(?!${re.src_ZCc}|[)]).)*\\)|\\{(?:(?!${re.src_ZCc}|[}]).)*\\}|\\"(?:(?!${re.src_ZCc}|["]).)+\\"|\\'(?:(?!${re.src_ZCc}|[']).)+\\'|\\'(?=${re.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${re.src_ZCc}|[.]|$)|` + (opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + // allow `,,,` in paths
    `,(?!${re.src_ZCc}|$)|;(?!${re.src_ZCc}|$)|\\!+(?!${re.src_ZCc}|[!]|$)|\\?(?!${re.src_ZCc}|[?]|$))+|\\/)?`;
    re.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}';
    re.src_xn = "xn--[a-z0-9\\-]{1,59}";
    re.src_domain_root = // Allow letters & digits (http://test1)
    "(?:" + re.src_xn + `|${re.src_pseudo_letter}{1,63})`;
    re.src_domain = "(?:" + re.src_xn + `|(?:${re.src_pseudo_letter})|(?:${re.src_pseudo_letter}(?:-|${re.src_pseudo_letter}){0,61}${re.src_pseudo_letter}))`;
    re.src_host = `(?:(?:(?:(?:${re.src_domain})\\.)*${re.src_domain}))`;
    re.tpl_host_fuzzy = "(?:" + re.src_ip4 + `|(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%)))`;
    re.tpl_host_no_ip_fuzzy = `(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%))`;
    re.src_host_strict = re.src_host + re.src_host_terminator;
    re.tpl_host_fuzzy_strict = re.tpl_host_fuzzy + re.src_host_terminator;
    re.src_host_port_strict = re.src_host + re.src_port + re.src_host_terminator;
    re.tpl_host_port_fuzzy_strict = re.tpl_host_fuzzy + re.src_port + re.src_host_terminator;
    re.tpl_host_port_no_ip_fuzzy_strict = re.tpl_host_no_ip_fuzzy + re.src_port + re.src_host_terminator;
    re.tpl_host_fuzzy_test = `localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${re.src_ZPCc}|>|$))`;
    re.tpl_email_fuzzy = `(^|${text_separators}|"|\\(|${re.src_ZCc})(${re.src_email_name}@${re.tpl_host_fuzzy_strict})`;
    re.tpl_link_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
    // but can start with > (markdown blockquote)
    `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_fuzzy_strict}${re.src_path})`;
    re.tpl_link_no_ip_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
    // but can start with > (markdown blockquote)
    `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_no_ip_fuzzy_strict}${re.src_path})`;
    return re;
  }

  // node_modules/linkify-it/index.mjs
  function assign2(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    sources.forEach(function(source) {
      if (!source) {
        return;
      }
      Object.keys(source).forEach(function(key) {
        obj[key] = source[key];
      });
    });
    return obj;
  }
  function _class2(obj) {
    return Object.prototype.toString.call(obj);
  }
  function isString2(obj) {
    return _class2(obj) === "[object String]";
  }
  function isObject(obj) {
    return _class2(obj) === "[object Object]";
  }
  function isRegExp(obj) {
    return _class2(obj) === "[object RegExp]";
  }
  function isFunction(obj) {
    return _class2(obj) === "[object Function]";
  }
  function escapeRE2(str) {
    return str.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  var defaultOptions = {
    fuzzyLink: true,
    fuzzyEmail: true,
    fuzzyIP: false
  };
  function isOptionsObj(obj) {
    return Object.keys(obj || {}).reduce(function(acc, k) {
      return acc || defaultOptions.hasOwnProperty(k);
    }, false);
  }
  var defaultSchemas = {
    "http:": {
      validate: function(text3, pos, self) {
        const tail = text3.slice(pos);
        if (!self.re.http) {
          self.re.http = new RegExp(
            `^\\/\\/${self.re.src_auth}${self.re.src_host_port_strict}${self.re.src_path}`,
            "i"
          );
        }
        if (self.re.http.test(tail)) {
          return tail.match(self.re.http)[0].length;
        }
        return 0;
      }
    },
    "https:": "http:",
    "ftp:": "http:",
    "//": {
      validate: function(text3, pos, self) {
        const tail = text3.slice(pos);
        if (!self.re.no_http) {
          self.re.no_http = new RegExp(
            "^" + self.re.src_auth + // Don't allow single-level domains, because of false positives like '//test'
            // with code comments
            `(?:localhost|(?:(?:${self.re.src_domain})\\.)+${self.re.src_domain_root})` + self.re.src_port + self.re.src_host_terminator + self.re.src_path,
            "i"
          );
        }
        if (self.re.no_http.test(tail)) {
          if (pos >= 3 && text3[pos - 3] === ":") {
            return 0;
          }
          if (pos >= 3 && text3[pos - 3] === "/") {
            return 0;
          }
          return tail.match(self.re.no_http)[0].length;
        }
        return 0;
      }
    },
    "mailto:": {
      validate: function(text3, pos, self) {
        const tail = text3.slice(pos);
        if (!self.re.mailto) {
          self.re.mailto = new RegExp(
            `^${self.re.src_email_name}@${self.re.src_host_strict}`,
            "i"
          );
        }
        if (self.re.mailto.test(tail)) {
          return tail.match(self.re.mailto)[0].length;
        }
        return 0;
      }
    }
  };
  var tlds_2ch_src_re = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]";
  var tlds_default = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
  function createValidator(re) {
    return function(text3, pos) {
      const tail = text3.slice(pos);
      if (re.test(tail)) {
        return tail.match(re)[0].length;
      }
      return 0;
    };
  }
  function createNormalizer() {
    return function(match2, self) {
      self.normalize(match2);
    };
  }
  function compile(self) {
    const re = self.re = re_default(self.__opts__);
    const tlds2 = self.__tlds__.slice();
    self.onCompile();
    if (!self.__tlds_replaced__) {
      tlds2.push(tlds_2ch_src_re);
    }
    tlds2.push(re.src_xn);
    re.src_tlds = tlds2.join("|");
    function untpl(tpl) {
      return tpl.replace("%TLDS%", re.src_tlds);
    }
    re.email_fuzzy = RegExp(untpl(re.tpl_email_fuzzy), "i");
    re.email_fuzzy_global = RegExp(untpl(re.tpl_email_fuzzy), "ig");
    re.link_fuzzy = RegExp(untpl(re.tpl_link_fuzzy), "i");
    re.link_fuzzy_global = RegExp(untpl(re.tpl_link_fuzzy), "ig");
    re.link_no_ip_fuzzy = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "i");
    re.link_no_ip_fuzzy_global = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "ig");
    re.host_fuzzy_test = RegExp(untpl(re.tpl_host_fuzzy_test), "i");
    const aliases = [];
    self.__compiled__ = {};
    function schemaError(name, val) {
      throw new Error(`(LinkifyIt) Invalid schema "${name}": ${val}`);
    }
    Object.keys(self.__schemas__).forEach(function(name) {
      const val = self.__schemas__[name];
      if (val === null) {
        return;
      }
      const compiled = { validate: null, link: null };
      self.__compiled__[name] = compiled;
      if (isObject(val)) {
        if (isRegExp(val.validate)) {
          compiled.validate = createValidator(val.validate);
        } else if (isFunction(val.validate)) {
          compiled.validate = val.validate;
        } else {
          schemaError(name, val);
        }
        if (isFunction(val.normalize)) {
          compiled.normalize = val.normalize;
        } else if (!val.normalize) {
          compiled.normalize = createNormalizer();
        } else {
          schemaError(name, val);
        }
        return;
      }
      if (isString2(val)) {
        aliases.push(name);
        return;
      }
      schemaError(name, val);
    });
    aliases.forEach(function(alias) {
      if (!self.__compiled__[self.__schemas__[alias]]) {
        return;
      }
      self.__compiled__[alias].validate = self.__compiled__[self.__schemas__[alias]].validate;
      self.__compiled__[alias].normalize = self.__compiled__[self.__schemas__[alias]].normalize;
    });
    self.__compiled__[""] = { validate: null, normalize: createNormalizer() };
    const slist = Object.keys(self.__compiled__).filter(function(name) {
      return name.length > 0 && self.__compiled__[name];
    }).map(escapeRE2).join("|");
    self.re.schema_test = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "i");
    self.re.schema_search = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "ig");
    self.re.schema_at_start = RegExp(`^${self.re.schema_search.source}`, "i");
    self.re.pretest = RegExp(
      `(${self.re.schema_test.source})|(${self.re.host_fuzzy_test.source})|@`,
      "i"
    );
  }
  function Match(text3, schema, index, lastIndex) {
    const raw = text3.slice(index, lastIndex);
    this.schema = schema.toLowerCase();
    this.index = index;
    this.lastIndex = lastIndex;
    this.raw = raw;
    this.text = raw;
    this.url = raw;
  }
  function LinkifyIt(schemas, options) {
    if (!(this instanceof LinkifyIt)) {
      return new LinkifyIt(schemas, options);
    }
    if (!options) {
      if (isOptionsObj(schemas)) {
        options = schemas;
        schemas = {};
      }
    }
    this.__opts__ = assign2({}, defaultOptions, options);
    this.__schemas__ = assign2({}, defaultSchemas, schemas);
    this.__compiled__ = {};
    this.__tlds__ = tlds_default;
    this.__tlds_replaced__ = false;
    this.re = {};
    compile(this);
  }
  LinkifyIt.prototype.add = function add(schema, definition) {
    this.__schemas__[schema] = definition;
    compile(this);
    return this;
  };
  LinkifyIt.prototype.set = function set(options) {
    this.__opts__ = assign2(this.__opts__, options);
    return this;
  };
  LinkifyIt.prototype.test = function test(text3) {
    if (!text3.length) {
      return false;
    }
    let m, re;
    if (this.re.schema_test.test(text3)) {
      re = this.re.schema_search;
      re.lastIndex = 0;
      while ((m = re.exec(text3)) !== null) {
        if (this.testSchemaAt(text3, m[2], re.lastIndex)) {
          return true;
        }
      }
    }
    if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
      if (text3.search(this.re.host_fuzzy_test) >= 0) {
        if (text3.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy) !== null) {
          return true;
        }
      }
    }
    if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
      if (text3.indexOf("@") >= 0) {
        if (text3.match(this.re.email_fuzzy) !== null) {
          return true;
        }
      }
    }
    return false;
  };
  LinkifyIt.prototype.pretest = function pretest(text3) {
    return this.re.pretest.test(text3);
  };
  LinkifyIt.prototype.testSchemaAt = function testSchemaAt(text3, schema, pos) {
    if (!this.__compiled__[schema.toLowerCase()]) {
      return 0;
    }
    return this.__compiled__[schema.toLowerCase()].validate(text3, pos, this);
  };
  LinkifyIt.prototype.match = function match(text3) {
    const result = [];
    const type_schemed = [];
    const type_fuzzy_link = [];
    const type_fuzzy_email = [];
    let m, len, re;
    function choose(a, b) {
      if (!a) {
        return b;
      }
      if (!b) {
        return a;
      }
      if (a.index !== b.index) {
        return a.index < b.index ? a : b;
      }
      return a.lastIndex >= b.lastIndex ? a : b;
    }
    if (!text3.length) {
      return null;
    }
    if (this.re.schema_test.test(text3)) {
      re = this.re.schema_search;
      re.lastIndex = 0;
      while ((m = re.exec(text3)) !== null) {
        len = this.testSchemaAt(text3, m[2], re.lastIndex);
        if (len) {
          type_schemed.push({
            schema: m[2],
            index: m.index + m[1].length,
            lastIndex: m.index + m[0].length + len
          });
        }
      }
    }
    if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
      re = this.__opts__.fuzzyIP ? this.re.link_fuzzy_global : this.re.link_no_ip_fuzzy_global;
      re.lastIndex = 0;
      while ((m = re.exec(text3)) !== null) {
        type_fuzzy_link.push({
          schema: "",
          index: m.index + m[1].length,
          lastIndex: m.index + m[0].length
        });
      }
    }
    if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
      re = this.re.email_fuzzy_global;
      re.lastIndex = 0;
      while ((m = re.exec(text3)) !== null) {
        type_fuzzy_email.push({
          schema: "mailto:",
          index: m.index + m[1].length,
          lastIndex: m.index + m[0].length
        });
      }
    }
    const indexes = [0, 0, 0];
    let lastIndex = 0;
    for (; ; ) {
      const candidates = [
        type_schemed[indexes[0]],
        type_fuzzy_email[indexes[1]],
        type_fuzzy_link[indexes[2]]
      ];
      const candidate = choose(choose(candidates[0], candidates[1]), candidates[2]);
      if (!candidate) {
        break;
      }
      if (candidate === candidates[0]) {
        indexes[0]++;
      } else if (candidate === candidates[1]) {
        indexes[1]++;
      } else {
        indexes[2]++;
      }
      if (candidate.index < lastIndex) {
        continue;
      }
      const match2 = new Match(text3, candidate.schema, candidate.index, candidate.lastIndex);
      this.__compiled__[match2.schema].normalize(match2, this);
      result.push(match2);
      lastIndex = candidate.lastIndex;
    }
    if (result.length) {
      return result;
    }
    return null;
  };
  LinkifyIt.prototype.matchAtStart = function matchAtStart(text3) {
    if (!text3.length) return null;
    const m = this.re.schema_at_start.exec(text3);
    if (!m) return null;
    const len = this.testSchemaAt(text3, m[2], m[0].length);
    if (!len) return null;
    const match2 = new Match(text3, m[2], m.index + m[1].length, m.index + m[0].length + len);
    this.__compiled__[match2.schema].normalize(match2, this);
    return match2;
  };
  LinkifyIt.prototype.tlds = function tlds(list2, keepOld) {
    list2 = Array.isArray(list2) ? list2 : [list2];
    if (!keepOld) {
      this.__tlds__ = list2.slice();
      this.__tlds_replaced__ = true;
      compile(this);
      return this;
    }
    this.__tlds__ = this.__tlds__.concat(list2).sort().filter(function(el, idx, arr) {
      return el !== arr[idx - 1];
    }).reverse();
    compile(this);
    return this;
  };
  LinkifyIt.prototype.normalize = function normalize2(match2) {
    if (!match2.schema) {
      match2.url = `http://${match2.url}`;
    }
    if (match2.schema === "mailto:" && !/^mailto:/i.test(match2.url)) {
      match2.url = `mailto:${match2.url}`;
    }
  };
  LinkifyIt.prototype.onCompile = function onCompile() {
  };
  var linkify_it_default = LinkifyIt;

  // node_modules/punycode.js/punycode.es6.js
  var maxInt = 2147483647;
  var base = 36;
  var tMin = 1;
  var tMax = 26;
  var skew = 38;
  var damp = 700;
  var initialBias = 72;
  var initialN = 128;
  var delimiter = "-";
  var regexPunycode = /^xn--/;
  var regexNonASCII = /[^\0-\x7F]/;
  var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
  var errors = {
    "overflow": "Overflow: input needs wider integers to process",
    "not-basic": "Illegal input >= 0x80 (not a basic code point)",
    "invalid-input": "Invalid input"
  };
  var baseMinusTMin = base - tMin;
  var floor = Math.floor;
  var stringFromCharCode = String.fromCharCode;
  function error(type) {
    throw new RangeError(errors[type]);
  }
  function map(array, callback) {
    const result = [];
    let length = array.length;
    while (length--) {
      result[length] = callback(array[length]);
    }
    return result;
  }
  function mapDomain(domain, callback) {
    const parts = domain.split("@");
    let result = "";
    if (parts.length > 1) {
      result = parts[0] + "@";
      domain = parts[1];
    }
    domain = domain.replace(regexSeparators, ".");
    const labels = domain.split(".");
    const encoded = map(labels, callback).join(".");
    return result + encoded;
  }
  function ucs2decode(string) {
    const output = [];
    let counter = 0;
    const length = string.length;
    while (counter < length) {
      const value = string.charCodeAt(counter++);
      if (value >= 55296 && value <= 56319 && counter < length) {
        const extra = string.charCodeAt(counter++);
        if ((extra & 64512) == 56320) {
          output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
        } else {
          output.push(value);
          counter--;
        }
      } else {
        output.push(value);
      }
    }
    return output;
  }
  var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
  var basicToDigit = function(codePoint) {
    if (codePoint >= 48 && codePoint < 58) {
      return 26 + (codePoint - 48);
    }
    if (codePoint >= 65 && codePoint < 91) {
      return codePoint - 65;
    }
    if (codePoint >= 97 && codePoint < 123) {
      return codePoint - 97;
    }
    return base;
  };
  var digitToBasic = function(digit, flag) {
    return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
  };
  var adapt = function(delta, numPoints, firstTime) {
    let k = 0;
    delta = firstTime ? floor(delta / damp) : delta >> 1;
    delta += floor(delta / numPoints);
    for (; delta > baseMinusTMin * tMax >> 1; k += base) {
      delta = floor(delta / baseMinusTMin);
    }
    return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
  };
  var decode2 = function(input) {
    const output = [];
    const inputLength = input.length;
    let i = 0;
    let n = initialN;
    let bias = initialBias;
    let basic = input.lastIndexOf(delimiter);
    if (basic < 0) {
      basic = 0;
    }
    for (let j = 0; j < basic; ++j) {
      if (input.charCodeAt(j) >= 128) {
        error("not-basic");
      }
      output.push(input.charCodeAt(j));
    }
    for (let index = basic > 0 ? basic + 1 : 0; index < inputLength; ) {
      const oldi = i;
      for (let w = 1, k = base; ; k += base) {
        if (index >= inputLength) {
          error("invalid-input");
        }
        const digit = basicToDigit(input.charCodeAt(index++));
        if (digit >= base) {
          error("invalid-input");
        }
        if (digit > floor((maxInt - i) / w)) {
          error("overflow");
        }
        i += digit * w;
        const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
        if (digit < t) {
          break;
        }
        const baseMinusT = base - t;
        if (w > floor(maxInt / baseMinusT)) {
          error("overflow");
        }
        w *= baseMinusT;
      }
      const out = output.length + 1;
      bias = adapt(i - oldi, out, oldi == 0);
      if (floor(i / out) > maxInt - n) {
        error("overflow");
      }
      n += floor(i / out);
      i %= out;
      output.splice(i++, 0, n);
    }
    return String.fromCodePoint(...output);
  };
  var encode2 = function(input) {
    const output = [];
    input = ucs2decode(input);
    const inputLength = input.length;
    let n = initialN;
    let delta = 0;
    let bias = initialBias;
    for (const currentValue of input) {
      if (currentValue < 128) {
        output.push(stringFromCharCode(currentValue));
      }
    }
    const basicLength = output.length;
    let handledCPCount = basicLength;
    if (basicLength) {
      output.push(delimiter);
    }
    while (handledCPCount < inputLength) {
      let m = maxInt;
      for (const currentValue of input) {
        if (currentValue >= n && currentValue < m) {
          m = currentValue;
        }
      }
      const handledCPCountPlusOne = handledCPCount + 1;
      if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
        error("overflow");
      }
      delta += (m - n) * handledCPCountPlusOne;
      n = m;
      for (const currentValue of input) {
        if (currentValue < n && ++delta > maxInt) {
          error("overflow");
        }
        if (currentValue === n) {
          let q = delta;
          for (let k = base; ; k += base) {
            const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
            if (q < t) {
              break;
            }
            const qMinusT = q - t;
            const baseMinusT = base - t;
            output.push(
              stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0))
            );
            q = floor(qMinusT / baseMinusT);
          }
          output.push(stringFromCharCode(digitToBasic(q, 0)));
          bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
          delta = 0;
          ++handledCPCount;
        }
      }
      ++delta;
      ++n;
    }
    return output.join("");
  };
  var toUnicode = function(input) {
    return mapDomain(input, function(string) {
      return regexPunycode.test(string) ? decode2(string.slice(4).toLowerCase()) : string;
    });
  };
  var toASCII = function(input) {
    return mapDomain(input, function(string) {
      return regexNonASCII.test(string) ? "xn--" + encode2(string) : string;
    });
  };
  var punycode = {
    /**
     * A string representing the current Punycode.js version number.
     * @memberOf punycode
     * @type String
     */
    "version": "2.3.1",
    /**
     * An object of methods to convert from JavaScript's internal character
     * representation (UCS-2) to Unicode code points, and back.
     * @see <https://mathiasbynens.be/notes/javascript-encoding>
     * @memberOf punycode
     * @type Object
     */
    "ucs2": {
      "decode": ucs2decode,
      "encode": ucs2encode
    },
    "decode": decode2,
    "encode": encode2,
    "toASCII": toASCII,
    "toUnicode": toUnicode
  };
  var punycode_es6_default = punycode;

  // node_modules/markdown-it/lib/presets/default.mjs
  var default_default = {
    options: {
      // Enable HTML tags in source
      html: false,
      // Use '/' to close single tags (<br />)
      xhtmlOut: false,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 100
    },
    components: {
      core: {},
      block: {},
      inline: {}
    }
  };

  // node_modules/markdown-it/lib/presets/zero.mjs
  var zero_default = {
    options: {
      // Enable HTML tags in source
      html: false,
      // Use '/' to close single tags (<br />)
      xhtmlOut: false,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 20
    },
    components: {
      core: {
        rules: [
          "normalize",
          "block",
          "inline",
          "text_join"
        ]
      },
      block: {
        rules: [
          "paragraph"
        ]
      },
      inline: {
        rules: [
          "text"
        ],
        rules2: [
          "balance_pairs",
          "fragments_join"
        ]
      }
    }
  };

  // node_modules/markdown-it/lib/presets/commonmark.mjs
  var commonmark_default = {
    options: {
      // Enable HTML tags in source
      html: true,
      // Use '/' to close single tags (<br />)
      xhtmlOut: true,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 20
    },
    components: {
      core: {
        rules: [
          "normalize",
          "block",
          "inline",
          "text_join"
        ]
      },
      block: {
        rules: [
          "blockquote",
          "code",
          "fence",
          "heading",
          "hr",
          "html_block",
          "lheading",
          "list",
          "reference",
          "paragraph"
        ]
      },
      inline: {
        rules: [
          "autolink",
          "backticks",
          "emphasis",
          "entity",
          "escape",
          "html_inline",
          "image",
          "link",
          "newline",
          "text"
        ],
        rules2: [
          "balance_pairs",
          "emphasis",
          "fragments_join"
        ]
      }
    }
  };

  // node_modules/markdown-it/lib/index.mjs
  var config = {
    default: default_default,
    zero: zero_default,
    commonmark: commonmark_default
  };
  var BAD_PROTO_RE = /^(vbscript|javascript|file|data):/;
  var GOOD_DATA_RE = /^data:image\/(gif|png|jpeg|webp);/;
  function validateLink(url) {
    const str = url.trim().toLowerCase();
    return BAD_PROTO_RE.test(str) ? GOOD_DATA_RE.test(str) : true;
  }
  var RECODE_HOSTNAME_FOR = ["http:", "https:", "mailto:"];
  function normalizeLink(url) {
    const parsed = parse_default(url, true);
    if (parsed.hostname) {
      if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
        try {
          parsed.hostname = punycode_es6_default.toASCII(parsed.hostname);
        } catch (er) {
        }
      }
    }
    return encode_default(format(parsed));
  }
  function normalizeLinkText(url) {
    const parsed = parse_default(url, true);
    if (parsed.hostname) {
      if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
        try {
          parsed.hostname = punycode_es6_default.toUnicode(parsed.hostname);
        } catch (er) {
        }
      }
    }
    return decode_default(format(parsed), decode_default.defaultChars + "%");
  }
  function MarkdownIt(presetName, options) {
    if (!(this instanceof MarkdownIt)) {
      return new MarkdownIt(presetName, options);
    }
    if (!options) {
      if (!isString(presetName)) {
        options = presetName || {};
        presetName = "default";
      }
    }
    this.inline = new parser_inline_default();
    this.block = new parser_block_default();
    this.core = new parser_core_default();
    this.renderer = new renderer_default();
    this.linkify = new linkify_it_default();
    this.validateLink = validateLink;
    this.normalizeLink = normalizeLink;
    this.normalizeLinkText = normalizeLinkText;
    this.utils = utils_exports;
    this.helpers = assign({}, helpers_exports);
    this.options = {};
    this.configure(presetName);
    if (options) {
      this.set(options);
    }
  }
  MarkdownIt.prototype.set = function(options) {
    assign(this.options, options);
    return this;
  };
  MarkdownIt.prototype.configure = function(presets) {
    const self = this;
    if (isString(presets)) {
      const presetName = presets;
      presets = config[presetName];
      if (!presets) {
        throw new Error('Wrong `markdown-it` preset "' + presetName + '", check name');
      }
    }
    if (!presets) {
      throw new Error("Wrong `markdown-it` preset, can't be empty");
    }
    if (presets.options) {
      self.set(presets.options);
    }
    if (presets.components) {
      Object.keys(presets.components).forEach(function(name) {
        if (presets.components[name].rules) {
          self[name].ruler.enableOnly(presets.components[name].rules);
        }
        if (presets.components[name].rules2) {
          self[name].ruler2.enableOnly(presets.components[name].rules2);
        }
      });
    }
    return this;
  };
  MarkdownIt.prototype.enable = function(list2, ignoreInvalid) {
    let result = [];
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    ["core", "block", "inline"].forEach(function(chain) {
      result = result.concat(this[chain].ruler.enable(list2, true));
    }, this);
    result = result.concat(this.inline.ruler2.enable(list2, true));
    const missed = list2.filter(function(name) {
      return result.indexOf(name) < 0;
    });
    if (missed.length && !ignoreInvalid) {
      throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + missed);
    }
    return this;
  };
  MarkdownIt.prototype.disable = function(list2, ignoreInvalid) {
    let result = [];
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    ["core", "block", "inline"].forEach(function(chain) {
      result = result.concat(this[chain].ruler.disable(list2, true));
    }, this);
    result = result.concat(this.inline.ruler2.disable(list2, true));
    const missed = list2.filter(function(name) {
      return result.indexOf(name) < 0;
    });
    if (missed.length && !ignoreInvalid) {
      throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + missed);
    }
    return this;
  };
  MarkdownIt.prototype.use = function(plugin) {
    const args = [this].concat(Array.prototype.slice.call(arguments, 1));
    plugin.apply(plugin, args);
    return this;
  };
  MarkdownIt.prototype.parse = function(src, env) {
    if (typeof src !== "string") {
      throw new Error("Input data should be a String");
    }
    const state = new this.core.State(src, this, env);
    this.core.process(state);
    return state.tokens;
  };
  MarkdownIt.prototype.render = function(src, env) {
    env = env || {};
    return this.renderer.render(this.parse(src, env), this.options, env);
  };
  MarkdownIt.prototype.parseInline = function(src, env) {
    const state = new this.core.State(src, this, env);
    state.inlineMode = true;
    this.core.process(state);
    return state.tokens;
  };
  MarkdownIt.prototype.renderInline = function(src, env) {
    env = env || {};
    return this.renderer.render(this.parseInline(src, env), this.options, env);
  };
  var lib_default = MarkdownIt;

  // node_modules/@cortex-suite/sdk-ui/dist/src/content-render.js
  var markdown = new lib_default({
    html: false,
    linkify: true,
    breaks: true,
    typographer: false
  });
  var FORBIDDEN_TAGS = ["script", "style", "iframe", "img", "form", "input", "button"];
  var FORBIDDEN_ATTRS = ["style"];
  function isStringArray(value) {
    return Array.isArray(value) && value.every((item) => typeof item === "string");
  }
  function toTextualContent(source) {
    if (typeof source === "string") {
      return source;
    }
    if (isStringArray(source)) {
      return source.join("\n");
    }
    if (source === null || source === void 0) {
      return "";
    }
    return null;
  }
  function toStructuredText(source) {
    if (source === null || source === void 0) {
      return "";
    }
    try {
      return JSON.stringify(source, null, 2);
    } catch {
      return String(source);
    }
  }
  function escapeHtml2(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function getWindowLike() {
    if (typeof window !== "undefined" && typeof window.document !== "undefined") {
      return window;
    }
    return null;
  }
  function sanitizeHtml(html2) {
    const currentWindow = getWindowLike();
    if (!currentWindow) {
      return escapeHtml2(html2);
    }
    const purify = purify_default(currentWindow);
    purify.addHook("uponSanitizeAttribute", (_node, data) => {
      if (/^on/i.test(data.attrName)) {
        data.keepAttr = false;
      }
    });
    const sanitized = purify.sanitize(html2, {
      FORBID_TAGS: FORBIDDEN_TAGS,
      FORBID_ATTR: FORBIDDEN_ATTRS
    });
    purify.removeAllHooks();
    const template = currentWindow.document.createElement("template");
    template.innerHTML = sanitized;
    for (const link2 of template.content.querySelectorAll("a")) {
      link2.setAttribute("target", "_blank");
      link2.setAttribute("rel", "noopener noreferrer");
    }
    return template.innerHTML;
  }
  function renderAssistantMarkdown(source) {
    const text3 = toTextualContent(source);
    if (text3 === null) {
      return "";
    }
    const rendered = markdown.render(text3);
    return sanitizeHtml(rendered);
  }
  function renderUserText(source) {
    return toTextualContent(source) ?? toStructuredText(source);
  }
  function renderChatMessageContent(message) {
    const textualContent = toTextualContent(message.content);
    const isAssistantFinalAnswer = message.role === "assistant" && message.type === "chat::answer" && message.status === "final" && textualContent !== null;
    if (isAssistantFinalAnswer) {
      return {
        format: "html",
        html: renderAssistantMarkdown(message.content),
        kind: "assistant_markdown"
      };
    }
    if (textualContent !== null) {
      return {
        format: "text",
        text: renderUserText(message.content),
        style: "plain",
        kind: "plain_text"
      };
    }
    return {
      format: "text",
      text: toStructuredText(message.content),
      style: "preformatted",
      kind: "structured_fallback"
    };
  }

  // src/attachments.ts
  var FILE_REF_PATTERN3 = /^sf_[A-Za-z0-9][A-Za-z0-9_-]*$/;
  var MAX_ATTACHMENTS_PER_MESSAGE3 = 8;
  var STATES3 = /* @__PURE__ */ new Set(["available", "expired", "deleted", "quarantined"]);
  function isRecord2(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function nonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0 ? value : null;
  }
  function isSize2(value) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
  }
  function toGeneratedFile(raw, turnRef2) {
    if (!isRecord2(raw)) return null;
    const fileRef = raw["file_ref"];
    if (typeof fileRef !== "string" || !FILE_REF_PATTERN3.test(fileRef)) return null;
    const fileName = nonEmptyString(raw["filename"]);
    const contentType = nonEmptyString(raw["content_type"]);
    const state = raw["state"];
    if (!fileName || !contentType || !isSize2(raw["size"]) || typeof state !== "string" || !STATES3.has(state)) {
      return null;
    }
    if (raw["owner_role"] !== "assistant" || raw["direction"] !== "outbound" || raw["message_ref_kind"] !== "turn" || raw["message_ref"] !== turnRef2) {
      return null;
    }
    return {
      fileRef,
      label: fileName,
      fileName,
      contentType,
      size: raw["size"],
      state,
      generated: true
    };
  }
  var OWNERSHIP_FIELDS = ["owner_role", "direction", "message_ref", "message_ref_kind"];
  function toUserFile(raw, clientMsgId, pendingAllowed) {
    if (typeof raw === "string") {
      return pendingAllowed && FILE_REF_PATTERN3.test(raw) ? { fileRef: raw, label: "Attached file", fileName: null, contentType: null, size: null, state: null, generated: false } : null;
    }
    if (!isRecord2(raw)) return null;
    const fileRef = raw["file_ref"];
    if (typeof fileRef !== "string" || !FILE_REF_PATTERN3.test(fileRef)) return null;
    const pending = OWNERSHIP_FIELDS.every((field) => raw[field] === void 0);
    if (pending) {
      if (!pendingAllowed) return null;
    } else if (clientMsgId === null || raw["owner_role"] !== "user" || raw["direction"] !== "inbound" || raw["message_ref_kind"] !== "client_msg_id" || raw["message_ref"] !== clientMsgId) {
      return null;
    }
    const fileName = nonEmptyString(raw["filename"]);
    const state = typeof raw["state"] === "string" && STATES3.has(raw["state"]) ? raw["state"] : null;
    return {
      fileRef,
      label: fileName ?? "Attached file",
      fileName,
      contentType: nonEmptyString(raw["content_type"]),
      size: isSize2(raw["size"]) ? raw["size"] : null,
      state,
      generated: false
    };
  }
  function getMessageAttachments(message) {
    const raw = message.meta?.["attachments"];
    if (!Array.isArray(raw)) return [];
    let project2 = null;
    if (message.type === "chat::answer" && message.role === "assistant") {
      const turnRef2 = nonEmptyString(message.meta?.["turnRef"]);
      if (turnRef2) project2 = (value) => toGeneratedFile(value, turnRef2);
    } else if (message.role === "user" && (message.type === "chat::message" || message.type === "chat::echo")) {
      const clientMsgId = message.clientMsgId ?? nonEmptyString(message.meta?.["client_msg_id"]);
      const pendingAllowed = message.type === "chat::message";
      project2 = (value) => toUserFile(value, clientMsgId, pendingAllowed);
    }
    if (!project2) return [];
    const seen = /* @__PURE__ */ new Set();
    const result = [];
    for (const item of raw) {
      if (result.length >= MAX_ATTACHMENTS_PER_MESSAGE3) break;
      const attachment = project2(item);
      if (!attachment || seen.has(attachment.fileRef)) continue;
      seen.add(attachment.fileRef);
      result.push(attachment);
    }
    return result;
  }
  function findGeneratedFile(message, fileRef) {
    return getMessageAttachments(message).find((attachment) => attachment.generated && attachment.fileRef === fileRef) ?? null;
  }
  var UNSAFE_FILENAME_CHARS = /[\u0000-\u001f\u007f<>:"/\\|?*‪-‮⁦-⁩]/g;
  function safeDownloadFilename(name) {
    const base2 = (name ?? "").split(/[\\/]/).pop() ?? "";
    const cleaned = base2.replace(UNSAFE_FILENAME_CHARS, "_").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 255);
    return cleaned || "download";
  }

  // src/debug.ts
  function hasWindowLocalStorageDebugFlag() {
    try {
      return globalThis.localStorage?.getItem("cortex_debug") === "1";
    } catch {
      return false;
    }
  }
  function createDebugLogger2(enabled) {
    const active = enabled === true || hasWindowLocalStorageDebugFlag();
    return {
      enabled: active,
      log(message, data) {
        if (!active) {
          return;
        }
        if (data === void 0) {
          console.debug(message);
          return;
        }
        console.debug(message, data);
      }
    };
  }

  // src/history-client.ts
  var HISTORY_PAGE_LIMIT = 100;
  var MAX_HISTORY_PAGES = 100;
  function isRecord3(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function parseTranscriptPage(body) {
    if (!isRecord3(body) || body.ok !== true || !isRecord3(body.data)) {
      throw new Error("History API returned an unsuccessful or malformed response");
    }
    const data = body.data;
    if (!Array.isArray(data.messages) || !(data.next_cursor === null || typeof data.next_cursor === "string" && data.next_cursor.length > 0) || typeof data.incomplete !== "boolean" || !(data.incomplete_reason === null || typeof data.incomplete_reason === "string") || typeof data.truncated !== "boolean" || data.truncated !== (data.next_cursor !== null) || data.messages.length > HISTORY_PAGE_LIMIT || data.next_cursor !== null && data.messages.length === 0) {
      throw new Error("History API returned a malformed transcript page");
    }
    for (const message of data.messages) {
      if (!isRecord3(message) || !Number.isSafeInteger(message.id) || message.id <= 0 || typeof message.timestamp !== "string" || Number.isNaN(Date.parse(message.timestamp)) || typeof message.message_type !== "string" || !/^chat::(message|answer|hail|forward|question)$/.test(message.message_type) || message.direction !== "in" && message.direction !== "out" || message.role !== "user" && message.role !== "assistant" || message.direction === "in" && message.role !== "user" || !Array.isArray(message.content) || !message.content.every((part) => typeof part === "string") || message.source !== "session-manager") {
        throw new Error("History API returned a malformed transcript message");
      }
    }
    if (data.next_cursor !== null) {
      const last = data.messages[data.messages.length - 1];
      if (data.next_cursor !== `${last.timestamp}|${last.id}`) {
        throw new Error("History API returned an impossible transcript cursor");
      }
    }
    return data;
  }
  function projectMessage(message) {
    return {
      id: String(message.id),
      type: message.message_type,
      role: message.role,
      direction: message.direction,
      source: message.source,
      content: message.content,
      ts: message.timestamp,
      ...message.message_type === "chat::answer" && message.role === "assistant" ? { status: "final" } : {}
    };
  }
  async function requestJson(url, bearerToken, init) {
    const response = await fetch(url, {
      ...init,
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
        ...init?.headers ?? {}
      }
    });
    if (!response.ok && response.status !== 204) {
      throw new Error(`History API request failed with HTTP ${response.status}`);
    }
    if (response.status === 204) {
      return {};
    }
    return response.json();
  }
  function createHistoryClient(args) {
    const baseUrl = args.controlPlaneUrl.replace(/\/+$/, "");
    const bearerToken = args.bearerToken;
    return {
      async listConversations() {
        const body = await requestJson(`${baseUrl}/api/chat/conversations/`, bearerToken);
        return body.data?.conversations ?? [];
      },
      async getMessages(sessionId) {
        const messages = [];
        const seenIds = /* @__PURE__ */ new Set();
        const seenCursors = /* @__PURE__ */ new Set();
        const sources = /* @__PURE__ */ new Set();
        let cursor = null;
        let incomplete = false;
        let incompleteReason = null;
        for (let pageNumber = 0; pageNumber < MAX_HISTORY_PAGES; pageNumber += 1) {
          const url = new URL(`${baseUrl}/api/chat/conversations/${encodeURIComponent(sessionId)}/messages/`);
          url.searchParams.set("limit", String(HISTORY_PAGE_LIMIT));
          if (cursor !== null) url.searchParams.set("cursor", cursor);
          const page = parseTranscriptPage(await requestJson(url.toString(), bearerToken));
          incomplete || (incomplete = page.incomplete);
          incompleteReason ?? (incompleteReason = page.incomplete_reason);
          for (const message of page.messages) {
            sources.add(message.source);
            if (!seenIds.has(message.id)) {
              seenIds.add(message.id);
              messages.push(projectMessage(message));
            }
          }
          if (page.next_cursor === null) {
            return {
              messages,
              audit: { incomplete, incompleteReason, truncated: false, sources: [...sources] }
            };
          }
          if (seenCursors.has(page.next_cursor)) {
            throw new Error("History API returned a repeated transcript cursor");
          }
          seenCursors.add(page.next_cursor);
          cursor = page.next_cursor;
        }
        throw new Error("History exceeds the page limit; transcript was not opened partially");
      },
      async renameConversation(sessionId, title) {
        await requestJson(
          `${baseUrl}/api/chat/conversations/${encodeURIComponent(sessionId)}/rename/`,
          bearerToken,
          {
            method: "POST",
            body: JSON.stringify({ title })
          }
        );
      },
      async pinConversation(sessionId) {
        await requestJson(
          `${baseUrl}/api/chat/conversations/${encodeURIComponent(sessionId)}/pin/`,
          bearerToken,
          { method: "POST" }
        );
      },
      async unpinConversation(sessionId) {
        await requestJson(
          `${baseUrl}/api/chat/conversations/${encodeURIComponent(sessionId)}/unpin/`,
          bearerToken,
          { method: "POST" }
        );
      },
      async deleteConversation(sessionId) {
        await requestJson(
          `${baseUrl}/api/chat/conversations/${encodeURIComponent(sessionId)}/`,
          bearerToken,
          { method: "DELETE" }
        );
      }
    };
  }

  // src/history-renderer.ts
  function appendCurrentRow(dom, state) {
    if (!state.liveSessionId) {
      return;
    }
    const currentRow = document.createElement("button");
    currentRow.type = "button";
    currentRow.className = "cortex-widget-history__row";
    currentRow.dataset.sessionId = state.liveSessionId;
    currentRow.dataset.liveCurrent = "true";
    currentRow.dataset.active = String(state.liveSelected);
    currentRow.setAttribute("data-testid", "history-current-row");
    const currentTitle = document.createElement("span");
    currentTitle.className = "cortex-widget-history__row-title";
    currentTitle.textContent = state.liveTitle || "Current chat";
    currentRow.appendChild(currentTitle);
    dom.list.appendChild(currentRow);
  }
  function appendStatusRow(dom, className, text3) {
    const row = document.createElement("div");
    row.className = className;
    row.textContent = text3;
    dom.list.appendChild(row);
  }
  function renderHistoryList(dom, state) {
    const savedScroll = dom.list.scrollTop;
    dom.list.replaceChildren();
    dom.status.textContent = state.kind === "loading" ? "Loading chats..." : "";
    appendCurrentRow(dom, state);
    if (state.kind === "loading") {
      appendStatusRow(dom, "cortex-widget-history__empty", "Loading chats...");
      dom.list.scrollTop = savedScroll;
      return;
    }
    if (state.kind === "error") {
      appendStatusRow(dom, "cortex-widget-history__error", state.message);
      dom.list.scrollTop = savedScroll;
      return;
    }
    if (state.kind === "empty") {
      if (!state.liveSessionId) {
        appendStatusRow(dom, "cortex-widget-history__empty", "No chats yet");
      }
      dom.list.scrollTop = savedScroll;
      return;
    }
    const filteredItems = state.liveSessionId ? state.items.filter((item) => item.session_id !== state.liveSessionId) : state.items;
    for (const item of filteredItems) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "cortex-widget-history__row";
      row.dataset.sessionId = item.session_id;
      row.dataset.active = String(state.selectedHistoricalSessionId === item.session_id);
      row.dataset.menuOpen = String(state.menuSessionId === item.session_id);
      row.dataset.pinned = String(item.pinned);
      row.setAttribute("data-testid", "history-row");
      const title = document.createElement("span");
      title.className = "cortex-widget-history__row-title";
      title.textContent = item.title;
      title.setAttribute("data-testid", "history-row-title");
      const pinIndicator = document.createElement("span");
      pinIndicator.className = "cortex-widget-history__row-pin";
      pinIndicator.setAttribute("aria-hidden", "true");
      if (item.pinned) {
        pinIndicator.innerHTML = getIconSvg("pin-angle-fill");
        pinIndicator.setAttribute("data-testid", "history-pinned-icon");
      }
      const menuToggle = document.createElement("button");
      menuToggle.type = "button";
      menuToggle.className = "cortex-widget-history__menu-toggle";
      menuToggle.dataset.sessionId = item.session_id;
      menuToggle.setAttribute("aria-label", "Conversation actions");
      menuToggle.setAttribute("data-testid", "history-menu-toggle");
      menuToggle.innerHTML = getIconSvg("three-dots");
      const menu = document.createElement("div");
      menu.className = "cortex-widget-history__menu";
      menu.setAttribute("data-testid", "history-menu");
      const actions = [
        {
          action: "pin",
          label: item.pinned ? "Unpin" : "Pin",
          icon: item.pinned ? "pin-angle" : "pin-angle-fill"
        },
        { action: "rename", label: "Rename", icon: "pencil-square" },
        { action: "delete", label: "Delete", icon: "trash" }
      ];
      for (const action of actions) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "cortex-widget-history__menu-action";
        button.dataset.sessionId = item.session_id;
        button.dataset.action = action.action;
        const icon = document.createElement("span");
        icon.className = "cortex-widget-history__menu-action-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.setAttribute("data-testid", "history-menu-action-icon");
        icon.innerHTML = getIconSvg(action.icon);
        const label = document.createElement("span");
        label.className = "cortex-widget-history__menu-action-label";
        label.textContent = action.label;
        button.append(icon, label);
        menu.appendChild(button);
      }
      row.append(title, pinIndicator, menuToggle, menu);
      dom.list.appendChild(row);
    }
    dom.list.scrollTop = savedScroll;
  }

  // src/history-controller.ts
  var HISTORY_PIN_STORAGE_KEY = "cortex-chat-widget:history-pins:v1";
  var MAX_RUNTIME_TITLE_LENGTH = 120;
  var HistoryPinStore = class {
    constructor(storage, key) {
      this.memoryPins = {};
      this.storage = storage;
      this.key = key;
      this.memoryPins = this.readPins();
    }
    isPinned(sessionId) {
      return this.memoryPins[sessionId] === true;
    }
    setPinned(sessionId, pinned) {
      if (!sessionId) {
        return;
      }
      if (pinned) {
        this.memoryPins[sessionId] = true;
      } else {
        delete this.memoryPins[sessionId];
      }
      this.writePins();
    }
    toggle(sessionId) {
      const nextPinned = !this.isPinned(sessionId);
      this.setPinned(sessionId, nextPinned);
      return nextPinned;
    }
    snapshot() {
      return { ...this.memoryPins };
    }
    readPins() {
      if (!this.storage) {
        return {};
      }
      try {
        const raw = this.storage.getItem(this.key);
        if (!raw) {
          return {};
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return {};
        }
        const pins = {};
        for (const [sessionId, value] of Object.entries(parsed)) {
          if (value === true) {
            pins[sessionId] = true;
          }
        }
        return pins;
      } catch {
        return {};
      }
    }
    writePins() {
      if (!this.storage) {
        return;
      }
      try {
        this.storage.setItem(this.key, JSON.stringify(this.memoryPins));
      } catch {
      }
    }
  };
  function getLocalStorage() {
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  }
  var HistoryController = class {
    constructor(args) {
      this.client = null;
      this.destroyed = false;
      this.mounted = false;
      this.lastRenderKey = "";
      this.refreshGeneration = 0;
      this.messagesGeneration = 0;
      this.manuallyRenamedSessionIds = /* @__PURE__ */ new Set();
      this.manualTitleBySessionId = /* @__PURE__ */ new Map();
      this.lastAutoTitleBySessionId = /* @__PURE__ */ new Map();
      this.state = {
        status: "disabled",
        items: [],
        liveSessionId: null,
        liveTitle: null,
        selection: { kind: "none" },
        menuSessionId: null,
        errorMessage: null
      };
      this.onNewChatClick = () => {
        void this.handleNewChatClick();
      };
      this.onListClick = (event) => {
        void this.handleListClick(event);
      };
      this.dom = args.dom;
      this.options = args.options;
      this.callbacks = args.callbacks;
      this.debug = args.debug;
      this.pinStore = args.pinStore ?? new HistoryPinStore(getLocalStorage(), HISTORY_PIN_STORAGE_KEY);
    }
    mount() {
      if (this.mounted || this.destroyed) {
        return;
      }
      this.mounted = true;
      this.dom.newChatButton.addEventListener("click", this.onNewChatClick);
      this.dom.list.addEventListener("click", this.onListClick);
      this.render();
    }
    destroy() {
      if (this.destroyed) {
        return;
      }
      this.destroyed = true;
      this.refreshGeneration += 1;
      this.messagesGeneration += 1;
      if (this.mounted) {
        this.dom.newChatButton.removeEventListener("click", this.onNewChatClick);
        this.dom.list.removeEventListener("click", this.onListClick);
        this.mounted = false;
      }
      this.client = null;
      this.dom.host.remove();
    }
    setClient(client) {
      if (this.destroyed) {
        return;
      }
      this.client = client;
      if (!client) {
        this.refreshGeneration += 1;
        this.messagesGeneration += 1;
        this.state.status = "disabled";
        this.state.items = [];
        this.state.errorMessage = null;
        this.state.menuSessionId = null;
        this.state.selection = this.state.liveSessionId ? { kind: "current" } : { kind: "none" };
        this.lastRenderKey = "";
        this.render();
        return;
      }
      if (this.state.status === "disabled") {
        this.state.status = "loading";
      }
      this.render();
    }
    setLiveSessionId(sessionId) {
      if (this.destroyed) {
        return;
      }
      if (this.state.liveSessionId !== sessionId) {
        this.state.liveTitle = null;
      }
      this.state.liveSessionId = sessionId;
      if (sessionId && this.state.selection.kind === "none") {
        this.state.selection = { kind: "current" };
      }
      this.syncLiveTitleFromItems();
      this.render();
    }
    applyRuntimeTitle(title) {
      if (this.destroyed) {
        return;
      }
      const liveSessionId = this.state.liveSessionId;
      if (!liveSessionId) {
        return;
      }
      const nextTitle = this.normalizeRuntimeTitle(title);
      if (!nextTitle) {
        return;
      }
      if (this.isManualTitle(liveSessionId)) {
        return;
      }
      const liveItem = this.state.items.find((item) => item.session_id === liveSessionId);
      if (liveItem?.renamed) {
        this.manuallyRenamedSessionIds.add(liveSessionId);
        return;
      }
      const currentLiveTitle = this.state.liveTitle;
      const knownItemTitle = liveItem?.title ?? null;
      if (currentLiveTitle === nextTitle) {
        return;
      }
      this.state.liveTitle = nextTitle;
      if (liveItem) {
        liveItem.title = nextTitle;
      }
      this.render();
      if (!this.client) {
        return;
      }
      if (knownItemTitle === nextTitle) {
        return;
      }
      if (this.lastAutoTitleBySessionId.get(liveSessionId) === nextTitle) {
        return;
      }
      this.lastAutoTitleBySessionId.set(liveSessionId, nextTitle);
      void this.client.renameConversation(liveSessionId, nextTitle).catch((error2) => {
        this.debug?.log("[cortex-chat-widget] runtime title persistence failed", {
          sessionId: liveSessionId,
          message: error2 instanceof Error ? error2.message : String(error2)
        });
      });
    }
    async refresh() {
      if (this.destroyed || !this.client) {
        return;
      }
      const client = this.client;
      const generation = ++this.refreshGeneration;
      this.state.status = "loading";
      this.state.errorMessage = null;
      this.render();
      try {
        const items = await client.listConversations();
        if (this.destroyed || generation !== this.refreshGeneration || client !== this.client) {
          return;
        }
        this.state.items = items;
        this.state.status = items.length === 0 ? "empty" : "ready";
        const selection = this.state.selection;
        if (selection.kind === "historical" && !items.some((item) => item.session_id === selection.sessionId)) {
          this.state.selection = this.state.liveSessionId ? { kind: "current" } : { kind: "none" };
        }
        this.syncLiveTitleFromItems();
        this.render();
      } catch (error2) {
        if (this.destroyed || generation !== this.refreshGeneration || client !== this.client) {
          return;
        }
        const message = error2 instanceof Error ? error2.message : "Unable to load chats.";
        this.state.status = "error";
        this.state.errorMessage = message;
        this.callbacks.onError(error2, "history_refresh_failed", message);
        this.render();
      }
    }
    render() {
      if (this.destroyed) {
        return;
      }
      const nextKey = this.computeRenderKey();
      if (nextKey === this.lastRenderKey) {
        return;
      }
      this.lastRenderKey = nextKey;
      const liveSelected = this.state.selection.kind === "current";
      if (this.state.status === "loading") {
        renderHistoryList(this.dom, {
          kind: "loading",
          liveSessionId: this.state.liveSessionId,
          liveSelected,
          liveTitle: this.state.liveTitle
        });
        return;
      }
      if (this.state.status === "error") {
        renderHistoryList(this.dom, {
          kind: "error",
          message: this.state.errorMessage || "Unable to load chats.",
          liveSessionId: this.state.liveSessionId,
          liveSelected,
          liveTitle: this.state.liveTitle
        });
        return;
      }
      if (this.state.status === "empty" || this.state.status === "disabled") {
        renderHistoryList(this.dom, {
          kind: "empty",
          liveSessionId: this.state.liveSessionId,
          liveSelected,
          liveTitle: this.state.liveTitle
        });
        return;
      }
      renderHistoryList(this.dom, {
        kind: "loaded",
        items: this.getRenderItems(),
        liveSessionId: this.state.liveSessionId,
        liveSelected,
        liveTitle: this.state.liveTitle,
        selectedHistoricalSessionId: this.state.selection.kind === "historical" ? this.state.selection.sessionId : null,
        menuSessionId: this.state.menuSessionId
      });
    }
    async handleNewChatClick() {
      if (this.destroyed) {
        return;
      }
      this.state.selection = { kind: "current" };
      this.state.menuSessionId = null;
      this.render();
      try {
        await this.callbacks.onStartNewChat();
        this.setLiveSessionId(this.callbacks.getLiveSessionId());
      } catch (error2) {
        this.callbacks.onError(error2, "history_new_chat_failed", "New chat failed");
      }
    }
    async handleListClick(event) {
      if (this.destroyed) {
        return;
      }
      const target = event.target;
      const actionButton = target.closest(".cortex-widget-history__menu-action");
      if (actionButton) {
        event.preventDefault();
        event.stopPropagation();
        await this.handleMenuAction(actionButton);
        return;
      }
      const toggleButton = target.closest(".cortex-widget-history__menu-toggle");
      if (toggleButton) {
        event.preventDefault();
        event.stopPropagation();
        const sessionId2 = toggleButton.dataset.sessionId ?? null;
        this.state.menuSessionId = this.state.menuSessionId === sessionId2 ? null : sessionId2;
        this.render();
        return;
      }
      const currentRow = target.closest('[data-live-current="true"]');
      if (currentRow) {
        event.preventDefault();
        this.state.selection = { kind: "current" };
        this.state.menuSessionId = null;
        this.callbacks.onOpenCurrent();
        this.render();
        return;
      }
      const row = target.closest('[data-testid="history-row"]');
      const sessionId = row?.dataset.sessionId;
      if (sessionId) {
        event.preventDefault();
        await this.openHistorical(sessionId);
      }
    }
    async openHistorical(sessionId) {
      if (this.destroyed || !this.client) {
        return;
      }
      const client = this.client;
      const generation = ++this.messagesGeneration;
      this.state.selection = { kind: "historical", sessionId };
      this.state.menuSessionId = null;
      this.render();
      try {
        const transcript = await client.getMessages(sessionId);
        if (this.destroyed || generation !== this.messagesGeneration || client !== this.client) {
          return;
        }
        this.callbacks.onOpenHistorical(sessionId, transcript);
        this.render();
      } catch (error2) {
        if (this.destroyed || generation !== this.messagesGeneration || client !== this.client) {
          return;
        }
        this.callbacks.onError(error2, "history_load_failed", "History messages could not be loaded");
        this.render();
      }
    }
    async handleMenuAction(actionButton) {
      if (!this.client) {
        return;
      }
      const sessionId = actionButton.dataset.sessionId ?? "";
      const action = actionButton.dataset.action ?? "";
      this.state.menuSessionId = null;
      try {
        if (action === "rename") {
          const current = this.state.items.find((item) => item.session_id === sessionId);
          const nextTitle = window.prompt("Rename chat", current?.title ?? "");
          if (typeof nextTitle === "string" && nextTitle.trim()) {
            const trimmedTitle = nextTitle.trim();
            await this.client.renameConversation(sessionId, trimmedTitle);
            this.markManualRename(sessionId, trimmedTitle);
            await this.refresh();
          }
        } else if (action === "delete") {
          await this.client.deleteConversation(sessionId);
          if (this.state.selection.kind === "historical" && this.state.selection.sessionId === sessionId) {
            this.state.selection = this.state.liveSessionId ? { kind: "current" } : { kind: "none" };
            this.callbacks.onOpenCurrent();
          }
          await this.refresh();
        } else if (action === "pin") {
          this.pinStore.toggle(sessionId);
          this.render();
        }
      } catch (error2) {
        this.callbacks.onError(error2, `history_${action || "action"}_failed`, "Chat update failed");
        this.render();
      }
    }
    computeRenderKey() {
      const itemsSig = this.getRenderItems().map((item) => `${item.session_id}:${item.title}:${item.pinned ? "1" : "0"}`).join(",");
      const selectionSig = this.state.selection.kind === "historical" ? `historical:${this.state.selection.sessionId}` : this.state.selection.kind;
      return [
        this.state.status,
        this.state.liveSessionId ?? "",
        this.state.liveTitle ?? "",
        selectionSig,
        this.state.menuSessionId ?? "",
        this.state.errorMessage ?? "",
        itemsSig,
        Object.keys(this.pinStore.snapshot()).sort().join(","),
        this.options.mode
      ].join("|");
    }
    getRenderItems() {
      const derived = this.state.items.map((item) => ({
        ...item,
        title: this.manualTitleBySessionId.get(item.session_id) ?? item.title,
        renamed: this.manuallyRenamedSessionIds.has(item.session_id) || item.renamed,
        pinned: this.pinStore.isPinned(item.session_id)
      }));
      const pinned = [];
      const unpinned = [];
      for (const item of derived) {
        if (item.pinned) {
          pinned.push(item);
        } else {
          unpinned.push(item);
        }
      }
      return [...pinned, ...unpinned];
    }
    normalizeRuntimeTitle(title) {
      const trimmed = title.trim();
      if (!trimmed) {
        return null;
      }
      return trimmed.slice(0, MAX_RUNTIME_TITLE_LENGTH);
    }
    isManualTitle(sessionId) {
      return this.manuallyRenamedSessionIds.has(sessionId) || this.state.items.some((item) => item.session_id === sessionId && item.renamed);
    }
    markManualRename(sessionId, title) {
      this.manuallyRenamedSessionIds.add(sessionId);
      this.manualTitleBySessionId.set(sessionId, title);
      this.lastAutoTitleBySessionId.delete(sessionId);
      const item = this.state.items.find((entry) => entry.session_id === sessionId);
      if (item) {
        item.title = title;
        item.renamed = true;
      }
      if (sessionId === this.state.liveSessionId) {
        this.state.liveTitle = title;
      }
      this.render();
    }
    syncLiveTitleFromItems() {
      const liveSessionId = this.state.liveSessionId;
      if (!liveSessionId) {
        return;
      }
      const manualTitle = this.manualTitleBySessionId.get(liveSessionId);
      if (manualTitle) {
        this.state.liveTitle = manualTitle;
        return;
      }
      const liveItem = this.state.items.find((item) => item.session_id === liveSessionId);
      if (!liveItem?.renamed) {
        return;
      }
      this.manuallyRenamedSessionIds.add(liveSessionId);
      this.state.liveTitle = liveItem.title;
    }
  };

  // src/history-dom.ts
  function createElement2(tagName, className, textContent) {
    const element2 = document.createElement(tagName);
    if (className) {
      element2.className = className;
    }
    if (textContent !== void 0) {
      element2.textContent = textContent;
    }
    return element2;
  }
  function createHistoryDom() {
    const host = createElement2("div");
    host.style.width = "100%";
    host.style.height = "100%";
    host.style.display = "block";
    const shadowRoot = host.attachShadow({ mode: "open" });
    const style = createElement2("style");
    style.textContent = widgetStyles;
    const root = createElement2("section", "cortex-widget-history");
    root.classList.add("cortex-widget-history--light");
    const panel = createElement2("div", "cortex-widget-history__panel");
    const header = createElement2("div", "cortex-widget-history__header");
    const status2 = createElement2("div", "cortex-widget-history__status", "");
    const searchPlaceholder = createElement2("div", "cortex-widget-history__search", "Search coming soon");
    const newChatButton = createElement2("button", "cortex-widget-history__new-chat");
    newChatButton.type = "button";
    newChatButton.innerHTML = `${getIconSvg("plus-lg")}<span>New Chat</span>`;
    newChatButton.setAttribute("data-testid", "history-new-chat");
    const list2 = createElement2("div", "cortex-widget-history__list");
    list2.setAttribute("data-testid", "history-list");
    header.append(status2, searchPlaceholder, newChatButton);
    panel.append(header, list2);
    root.append(panel);
    shadowRoot.append(style, root);
    return {
      host,
      shadowRoot,
      root,
      status: status2,
      searchPlaceholder,
      newChatButton,
      list: list2
    };
  }

  // src/human-assistance.ts
  function element(tag, className) {
    const result = document.createElement(tag);
    result.className = className;
    return result;
  }
  function statusText(card) {
    const labels = {
      pending: "Awaiting your response",
      sent: "Sent, awaiting acknowledgement",
      accepted: "Accepted, awaiting resolution",
      rejected: "Rejected",
      resolved: "Resolved",
      expired: "Expired",
      revoked: "Revoked",
      delivery_failed: "Could not deliver request",
      cancelled: "Request cancelled"
    };
    return labels[card.status];
  }
  var HumanAssistanceView = class {
    constructor(host, controller) {
      this.host = host;
      this.controller = controller;
      this.nodes = /* @__PURE__ */ new Map();
      this.deadlineTimers = /* @__PURE__ */ new Map();
    }
    render(cards) {
      const ids = new Set(cards.map((card) => card.request.request_id));
      for (const [id2, node] of this.nodes) {
        if (!ids.has(id2)) {
          node.remove();
          this.nodes.delete(id2);
          this.clearDeadline(id2);
        }
      }
      for (const card of cards) {
        const id2 = card.request.request_id;
        let node = this.nodes.get(id2);
        if (!node) {
          node = this.createCard(card);
          this.nodes.set(id2, node);
          this.host.append(node);
          this.scheduleDeadline(card);
        }
        this.updateCard(node, card);
      }
      this.host.hidden = cards.length === 0;
    }
    destroy() {
      for (const id2 of this.deadlineTimers.keys()) this.clearDeadline(id2);
      this.nodes.clear();
      this.host.replaceChildren();
      this.host.hidden = true;
    }
    clearDeadline(id2) {
      const timer = this.deadlineTimers.get(id2);
      if (timer !== void 0) window.clearTimeout(timer);
      this.deadlineTimers.delete(id2);
    }
    scheduleDeadline(card) {
      const delay = Date.parse(card.request.deadline_at) - Date.now();
      if (card.status !== "pending" || delay <= 0) return;
      const id2 = card.request.request_id;
      this.deadlineTimers.set(id2, window.setTimeout(() => {
        this.deadlineTimers.delete(id2);
        this.render(this.controller.getCards());
        if (this.nodes.has(id2)) this.scheduleDeadline(card);
      }, Math.min(delay + 1, 2147483647)));
    }
    createCard(card) {
      const id2 = card.request.request_id;
      const cardNode = element("article", "cortex-widget__ha-card");
      cardNode.dataset.haRequestId = id2;
      cardNode.setAttribute("aria-label", "Human assistance request");
      const heading2 = element("h3", "cortex-widget__ha-heading");
      heading2.textContent = "Human assistance";
      const prompt = element("p", "cortex-widget__ha-prompt");
      prompt.textContent = card.request.question;
      cardNode.append(heading2, prompt);
      if (card.request.options.length) {
        const label = element("label", "cortex-widget__ha-label");
        label.textContent = "Choose an option";
        const select = element("select", "cortex-widget__ha-select");
        select.dataset.haControl = "option";
        const empty = document.createElement("option");
        empty.value = "";
        empty.textContent = "Select\u2026";
        select.append(empty);
        for (const option of card.request.options) {
          const choice = document.createElement("option");
          choice.value = option.id;
          choice.textContent = option.label;
          select.append(choice);
        }
        if (card.request.allow_text) {
          const other = document.createElement("option");
          other.value = "";
          other.dataset.haOther = "true";
          other.textContent = "Other\u2026";
          select.append(other);
        }
        select.addEventListener("change", () => {
          const other = select.options[select.selectedIndex]?.dataset.haOther === "true";
          cardNode.dataset.haOtherSelected = other ? "true" : "";
          try {
            this.controller.selectOption(id2, other ? null : select.value || null);
          } catch {
          }
          if (other) cardNode.querySelector('[data-ha-control="text"]')?.focus();
        });
        label.append(select);
        cardNode.append(label);
      }
      if (card.request.allow_text) {
        const label = element("label", "cortex-widget__ha-label");
        label.textContent = card.request.options.length ? "Other answer" : "Your response";
        const input = element("textarea", "cortex-widget__ha-text");
        input.dataset.haControl = "text";
        input.maxLength = 4096;
        input.addEventListener("input", () => {
          try {
            this.controller.setText(id2, input.value);
          } catch {
          }
        });
        label.append(input);
        cardNode.append(label);
      }
      const status2 = element("p", "cortex-widget__ha-status");
      status2.setAttribute("role", "status");
      const error2 = element("p", "cortex-widget__ha-error");
      error2.setAttribute("role", "alert");
      const actions = element("div", "cortex-widget__ha-actions");
      for (const [action, title] of [["submit", "Submit"], ["refuse", "Refuse"], ["retry", "Retry"]]) {
        const button = element("button", "cortex-widget__ha-button");
        button.type = "button";
        button.dataset.haAction = action;
        button.textContent = title;
        button.addEventListener("click", () => {
          try {
            const result = this.controller[action](id2);
            void result.catch(() => {
            });
          } catch {
          }
        });
        actions.append(button);
      }
      cardNode.append(status2, error2, actions);
      return cardNode;
    }
    updateCard(node, card) {
      if (card.status !== "pending") this.clearDeadline(card.request.request_id);
      const pending = card.status === "pending" && Date.now() < Date.parse(card.request.deadline_at);
      const select = node.querySelector('[data-ha-control="option"]');
      if (select) {
        const value = card.optionId ?? "";
        if (card.optionId) node.dataset.haOtherSelected = "";
        if (node.dataset.haOtherSelected === "true" && card.optionId === null) {
          const other = [...select.options].find((option) => option.dataset.haOther === "true");
          if (other) other.selected = true;
        } else if (select.value !== value) select.value = value;
        select.disabled = !pending;
      }
      const input = node.querySelector('[data-ha-control="text"]');
      if (input) {
        if (input.value !== card.text) input.value = card.text;
        input.disabled = !pending;
      }
      const status2 = node.querySelector(".cortex-widget__ha-status");
      status2.textContent = statusText(card);
      const error2 = node.querySelector(".cortex-widget__ha-error");
      error2.textContent = card.reason === "not_admitted" ? "Reply not accepted" : card.error ?? (card.reason ? `Reason: ${card.reason}` : "");
      error2.hidden = !error2.textContent;
      node.querySelector('[data-ha-action="submit"]').disabled = !pending || !card.optionId && !card.text.trim();
      node.querySelector('[data-ha-action="refuse"]').disabled = !pending;
      const retry = node.querySelector('[data-ha-action="retry"]');
      retry.hidden = !(card.status === "sent" && !!card.error);
      retry.disabled = retry.hidden || Date.now() >= Date.parse(card.request.deadline_at);
    }
  };

  // src/message-flags.ts
  var TYPING_TYPES = /* @__PURE__ */ new Set(["chat::typing", "typing::start", "typing::stop"]);
  var HIDDEN_TRANSCRIPT_TYPES = /* @__PURE__ */ new Set([
    "system::opened",
    "system::lifecycle",
    "system::state",
    "system::pong",
    "system::telemetry",
    "system::billing",
    "escalation::request"
  ]);
  var TERMINAL_SESSION_STATES2 = /* @__PURE__ */ new Set([
    "COMPLETED",
    "FAILED",
    "STOPPED",
    "TIMEOUT",
    "CANCELLED"
  ]);
  function getMessageFlags(message) {
    const type = message.type;
    return {
      startTyping: type === "chat::typing" || type === "typing::start",
      stopTyping: type === "typing::stop",
      finalAnswer: type === "chat::answer",
      isQuestion: type === "chat::question"
    };
  }
  function isTypingMessageType(type) {
    return TYPING_TYPES.has(type);
  }
  function shouldHideTranscriptMessage(message) {
    return isTypingMessageType(message.type) || HIDDEN_TRANSCRIPT_TYPES.has(message.type) || message.type.startsWith("system::") && message.type !== "system::error";
  }
  function isTerminalSessionState(sessionState) {
    return TERMINAL_SESSION_STATES2.has(sessionState);
  }
  function buildStatusText(state, isAwaitingAnswer, isTyping) {
    if (state.lastError) {
      return state.lastError.message;
    }
    if (state.escalation?.status === "pending") {
      return "Waiting for human review";
    }
    if (isAwaitingAnswer) {
      return "Waiting for answer...";
    }
    if (isTyping) {
      return "Digital Worker is typing...";
    }
    if (state.connection.isStale) {
      return "Reconnecting...";
    }
    if (!state.connection.isConnected) {
      return state.connection.channelState === "CONNECTING" ? "Connecting..." : `Connection: ${state.connection.channelState.toLowerCase()}`;
    }
    if (isTerminalSessionState(state.connection.sessionState)) {
      return `Session ${state.connection.sessionState.toLowerCase()}`;
    }
    return "Connected";
  }

  // src/transcript-virtualizer.ts
  var TRANSCRIPT_OVERSCAN_ROWS = 8;
  var MAX_MOUNTED_TRANSCRIPT_ROWS = 80;
  var DEFAULT_ROW_HEIGHT = 72;
  var ROW_GAP = 8;
  var BOTTOM_FOLLOW_THRESHOLD = 96;
  var HeightIndex = class {
    constructor() {
      this.values = [];
      this.tree = [0];
      this.capacity = 0;
    }
    reset(values) {
      this.values = [...values];
      this.capacity = 16;
      while (this.capacity < Math.max(16, values.length * 2)) this.capacity *= 2;
      this.tree = new Array(this.capacity + 1).fill(0);
      for (let index = 0; index < values.length; index += 1) this.add(index, values[index]);
    }
    append(value) {
      if (this.values.length >= this.capacity) {
        this.reset([...this.values, value]);
        return;
      }
      const index = this.values.length;
      this.values.push(value);
      this.add(index, value);
    }
    get(index) {
      return this.values[index] ?? 0;
    }
    set(index, value) {
      const delta = value - this.get(index);
      if (delta === 0) return;
      this.values[index] = value;
      this.add(index, delta);
    }
    offset(index) {
      let sum = 0;
      for (let cursor = Math.min(index, this.values.length); cursor > 0; cursor -= cursor & -cursor) {
        sum += this.tree[cursor] ?? 0;
      }
      return sum;
    }
    get total() {
      return this.offset(this.values.length);
    }
    findIndexAtOffset(offset) {
      if (this.values.length === 0) return 0;
      let index = 0;
      let sum = 0;
      let bit = 1;
      while (bit << 1 <= this.capacity) bit <<= 1;
      for (; bit > 0; bit >>= 1) {
        const next = index + bit;
        if (next <= this.values.length && sum + this.tree[next] <= offset) {
          index = next;
          sum += this.tree[next];
        }
      }
      return Math.min(index, this.values.length - 1);
    }
    add(index, delta) {
      for (let cursor = index + 1; cursor <= this.capacity; cursor += cursor & -cursor) {
        this.tree[cursor] += delta;
      }
    }
  };
  var TranscriptVirtualizer = class {
    constructor(viewport) {
      this.topSpacer = document.createElement("div");
      this.rows = document.createElement("div");
      this.bottomSpacer = document.createElement("div");
      this.mounted = /* @__PURE__ */ new Map();
      this.heights = /* @__PURE__ */ new Map();
      this.indexByKey = /* @__PURE__ */ new Map();
      this.heightIndex = new HeightIndex();
      this.items = [];
      this.renderRow = () => null;
      this.scopeKey = "";
      this.followBottom = true;
      this.destroyed = false;
      this.onScroll = () => {
        if (this.destroyed) return;
        this.followBottom = this.totalHeight - (this.viewport.scrollTop + this.viewportHeight) <= BOTTOM_FOLLOW_THRESHOLD;
        this.renderWindow(this.viewport.scrollTop);
      };
      this.viewport = viewport;
      this.topSpacer.className = "cortex-widget__virtual-spacer";
      this.topSpacer.dataset.virtualSpacer = "top";
      this.rows.className = "cortex-widget__virtual-rows";
      this.rows.dataset.testid = "transcript-window";
      this.bottomSpacer.className = "cortex-widget__virtual-spacer";
      this.bottomSpacer.dataset.virtualSpacer = "bottom";
      this.viewport.replaceChildren(this.topSpacer, this.rows, this.bottomSpacer);
      this.viewport.addEventListener("scroll", this.onScroll, { passive: true });
      this.resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver((entries2) => this.onResize(entries2));
      this.resizeObserver?.observe(this.viewport);
    }
    update(items, renderRow, scopeKey) {
      if (this.destroyed) return;
      const scopeChanged = scopeKey !== this.scopeKey;
      const wasEmpty = this.items.length === 0;
      const previousTotal = this.totalHeight;
      const viewportHeight = this.viewportHeight;
      const nearBottom = wasEmpty || previousTotal - (this.viewport.scrollTop + viewportHeight) <= BOTTOM_FOLLOW_THRESHOLD;
      const anchor = scopeChanged || nearBottom ? null : this.captureAnchor();
      if (scopeChanged) {
        this.scopeKey = scopeKey;
        this.heights.clear();
        for (const mounted of this.mounted.values()) {
          this.resizeObserver?.unobserve(mounted.element);
          mounted.element.remove();
        }
        this.mounted.clear();
        this.followBottom = true;
      } else {
        this.followBottom = nearBottom;
      }
      this.items = items;
      this.indexByKey.clear();
      for (const [index, item] of items.entries()) this.indexByKey.set(item.key, index);
      this.renderRow = renderRow;
      this.heightIndex.reset(items.map((item) => this.heights.get(item.key) ?? DEFAULT_ROW_HEIGHT));
      let targetScrollTop = this.viewport.scrollTop;
      if (this.followBottom) {
        targetScrollTop = Math.max(0, this.totalHeight - viewportHeight);
      } else if (anchor) {
        const anchorIndex = this.items.findIndex((item) => item.key === anchor.key);
        if (anchorIndex >= 0) {
          targetScrollTop = this.heightIndex.offset(anchorIndex) + anchor.offset;
        }
      }
      this.renderWindow(targetScrollTop);
      this.viewport.scrollTop = targetScrollTop;
      this.measureMountedRows();
    }
    updateItem(index, item, renderRow) {
      if (this.destroyed || index < 0 || index >= this.items.length) return;
      const previous = this.items[index];
      if (previous.key !== item.key) {
        this.indexByKey.delete(previous.key);
        this.indexByKey.set(item.key, index);
        this.heightIndex.set(index, this.heights.get(item.key) ?? DEFAULT_ROW_HEIGHT);
      }
      this.items[index] = item;
      this.renderRow = renderRow;
      this.renderWindow(this.viewport.scrollTop);
      this.measureMountedRows();
    }
    appendItem(item, renderRow) {
      if (this.destroyed) return;
      const followBottom = this.followBottom;
      this.indexByKey.set(item.key, this.items.length);
      this.items.push(item);
      this.heightIndex.append(this.heights.get(item.key) ?? DEFAULT_ROW_HEIGHT);
      this.renderRow = renderRow;
      const scrollTop = followBottom ? Math.max(0, this.totalHeight - this.viewportHeight) : this.viewport.scrollTop;
      this.renderWindow(scrollTop);
      this.viewport.scrollTop = scrollTop;
      this.measureMountedRows();
    }
    refreshMounted(renderRow, getVersion) {
      if (this.destroyed) return;
      this.renderRow = renderRow;
      for (const key of this.mounted.keys()) {
        const index = this.indexByKey.get(key);
        if (index === void 0) continue;
        const item = this.items[index];
        const version = getVersion(item.value);
        if (version !== item.version) this.items[index] = { ...item, version };
      }
      this.renderWindow(this.viewport.scrollTop);
      this.measureMountedRows();
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      this.viewport.removeEventListener("scroll", this.onScroll);
      this.resizeObserver?.disconnect();
      this.mounted.clear();
    }
    get viewportHeight() {
      return this.viewport.clientHeight || 600;
    }
    get totalHeight() {
      return this.heightIndex.total;
    }
    onResize(entries2) {
      let geometryChanged = false;
      let correction = 0;
      const anchor = this.captureAnchor();
      const anchorIndex = anchor ? this.items.findIndex((item) => item.key === anchor.key) : -1;
      for (const entry of entries2) {
        if (entry.target === this.viewport) {
          geometryChanged = true;
          continue;
        }
        const row = entry.target;
        const key = row.dataset.virtualKey;
        if (!key) continue;
        const measuredHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height ?? row.getBoundingClientRect().height;
        if (!(measuredHeight > 0)) continue;
        const nextHeight = measuredHeight + ROW_GAP;
        const previousHeight = this.heights.get(key) ?? DEFAULT_ROW_HEIGHT;
        if (Math.abs(previousHeight - nextHeight) < 0.5) continue;
        this.heights.set(key, nextHeight);
        const changedIndex = this.indexByKey.get(key) ?? -1;
        if (changedIndex >= 0) this.heightIndex.set(changedIndex, nextHeight);
        if (!this.followBottom && changedIndex >= 0 && changedIndex < anchorIndex) {
          correction += nextHeight - previousHeight;
        }
        geometryChanged = true;
      }
      if (!geometryChanged) return;
      if (this.followBottom) {
        this.viewport.scrollTop = Math.max(0, this.totalHeight - this.viewportHeight);
      } else if (correction !== 0) {
        this.viewport.scrollTop += correction;
      }
      this.renderWindow(this.viewport.scrollTop);
    }
    captureAnchor() {
      if (this.items.length === 0) return null;
      const index = this.findIndexAtOffset(this.viewport.scrollTop);
      return {
        key: this.items[index]?.key ?? this.items[0].key,
        offset: this.viewport.scrollTop - this.heightIndex.offset(index)
      };
    }
    findIndexAtOffset(offset) {
      if (this.items.length === 0) return 0;
      return this.heightIndex.findIndexAtOffset(offset);
    }
    renderWindow(scrollTop) {
      if (this.items.length === 0) {
        for (const mounted of this.mounted.values()) {
          this.resizeObserver?.unobserve(mounted.element);
        }
        this.mounted.clear();
        this.rows.replaceChildren();
        this.topSpacer.style.height = "0px";
        this.bottomSpacer.style.height = "0px";
        return;
      }
      const firstVisible = this.findIndexAtOffset(Math.max(0, scrollTop));
      const lastVisible = this.findIndexAtOffset(Math.max(0, scrollTop) + this.viewportHeight);
      let start = Math.max(0, firstVisible - TRANSCRIPT_OVERSCAN_ROWS);
      let end = Math.min(this.items.length, lastVisible + TRANSCRIPT_OVERSCAN_ROWS + 1);
      if (end - start > MAX_MOUNTED_TRANSCRIPT_ROWS) {
        end = Math.min(this.items.length, start + MAX_MOUNTED_TRANSCRIPT_ROWS);
      }
      const desiredKeys = new Set(this.items.slice(start, end).map((item) => item.key));
      for (const [key, mounted] of this.mounted) {
        if (!desiredKeys.has(key)) {
          this.resizeObserver?.unobserve(mounted.element);
          mounted.element.remove();
          this.mounted.delete(key);
        }
      }
      let cursor = this.rows.firstChild;
      for (let index = start; index < end; index += 1) {
        const item = this.items[index];
        let mounted = this.mounted.get(item.key);
        if (!mounted || mounted.version !== item.version) {
          const element2 = this.renderRow(item.value);
          if (!element2) continue;
          element2.dataset.virtualKey = item.key;
          element2.dataset.virtualIndex = String(index);
          if (mounted) {
            if (mounted.element === cursor) cursor = cursor.nextSibling;
            this.resizeObserver?.unobserve(mounted.element);
            mounted.element.replaceWith(element2);
          }
          mounted = { element: element2, version: item.version };
          this.mounted.set(item.key, mounted);
          this.resizeObserver?.observe(element2);
        } else {
          mounted.element.dataset.virtualIndex = String(index);
        }
        if (mounted.element !== cursor) {
          this.rows.insertBefore(mounted.element, cursor);
        } else {
          cursor = cursor.nextSibling;
        }
      }
      this.topSpacer.style.height = `${this.heightIndex.offset(start)}px`;
      this.bottomSpacer.style.height = `${Math.max(0, this.totalHeight - this.heightIndex.offset(end))}px`;
    }
    measureMountedRows() {
      if (this.resizeObserver) return;
      let changed = false;
      for (const [key, mounted] of this.mounted) {
        const measuredHeight = mounted.element.getBoundingClientRect().height;
        const height = measuredHeight + ROW_GAP;
        if (measuredHeight > 0 && Math.abs((this.heights.get(key) ?? DEFAULT_ROW_HEIGHT) - height) >= 0.5) {
          this.heights.set(key, height);
          const index = this.indexByKey.get(key);
          if (index !== void 0) this.heightIndex.set(index, height);
          changed = true;
        }
      }
      if (changed) {
        this.renderWindow(this.viewport.scrollTop);
      }
    }
  };

  // src/types.ts
  var MAX_COMPOSER_ATTACHMENTS = 8;

  // src/renderer.ts
  var _warnedMissingActorIds = /* @__PURE__ */ new Set();
  function messageRequiresActor(message) {
    if (message.role === "user" || message.role === "error") return false;
    return message.type === "chat::answer" || message.type === "chat::question" || message.type === "chat::partial" || message.type === "chat::forward" || message.type === "chat::hail" || message.type === "escalation::reply" || (message.type === "chat::echo" || message.type === "chat::message") && message.role === "operator";
  }
  function getAvatarInitials(label) {
    const normalized = label.trim();
    if (!normalized) {
      return "CX";
    }
    const parts = normalized.split(/\s+/).filter(Boolean);
    const initials = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
    return initials || normalized.slice(0, 2).toUpperCase();
  }
  function getHeaderCorrespondent(state) {
    return state.chat.session?.correspondent ?? null;
  }
  function getHeaderTitle(state, options) {
    return getHeaderCorrespondent(state)?.name ?? options.title;
  }
  function getHeaderSubtitle(state, options) {
    const correspondent = getHeaderCorrespondent(state);
    return correspondent?.title ?? correspondent?.subtitle ?? options.subtitle;
  }
  function getQuestionRef(activeQuestion) {
    if (!activeQuestion || typeof activeQuestion !== "object") {
      return null;
    }
    const record = activeQuestion;
    const questionRef = record["question_ref"];
    if (typeof questionRef === "string" && questionRef.trim()) {
      return questionRef.trim();
    }
    const legacyQuestionId = record["question_id"];
    return typeof legacyQuestionId === "string" && legacyQuestionId.trim() ? legacyQuestionId.trim() : null;
  }
  function normalizeAvatarUrl(avatarUrl, options) {
    if (!avatarUrl) {
      return null;
    }
    if (/^(https?:|data:)/i.test(avatarUrl)) {
      return avatarUrl;
    }
    const baseUrl = options.controlPlaneUrl ?? options.authUrl;
    if (!baseUrl) {
      return null;
    }
    try {
      return new URL(avatarUrl, baseUrl).toString();
    } catch {
      return null;
    }
  }
  function syncHeaderAvatar(avatarEl, title, avatarUrl) {
    const existingImage = avatarEl.querySelector("img");
    if (avatarUrl) {
      let image2 = existingImage;
      if (!image2) {
        image2 = document.createElement("img");
        image2.alt = "";
        image2.setAttribute("aria-hidden", "true");
        avatarEl.appendChild(image2);
      }
      for (const node of Array.from(avatarEl.childNodes)) {
        if (node === image2) {
          continue;
        }
        if (node.nodeType === Node.TEXT_NODE || node.nodeType === Node.ELEMENT_NODE && node.tagName !== "IMG") {
          node.remove();
        }
      }
      if (image2.getAttribute("src") !== avatarUrl) {
        image2.src = avatarUrl;
      }
      if (avatarEl.lastChild !== image2) {
        avatarEl.appendChild(image2);
      }
      return;
    }
    existingImage?.remove();
    const initials = getAvatarInitials(title);
    const currentText = Array.from(avatarEl.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent ?? "").join("");
    for (const node of Array.from(avatarEl.childNodes)) {
      if (node.nodeType !== Node.TEXT_NODE) {
        node.remove();
      }
    }
    if (currentText !== initials) {
      avatarEl.textContent = initials;
    }
  }
  function parseHexColor(value) {
    const hex = value.trim();
    const short = /^#([\da-f]{3})$/i.exec(hex);
    if (short) {
      const [, raw2] = short;
      return {
        r: parseInt(`${raw2[0]}${raw2[0]}`, 16),
        g: parseInt(`${raw2[1]}${raw2[1]}`, 16),
        b: parseInt(`${raw2[2]}${raw2[2]}`, 16)
      };
    }
    const full = /^#([\da-f]{6})$/i.exec(hex);
    if (!full) {
      return null;
    }
    const [, raw] = full;
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16)
    };
  }
  function isDarkColor(value, fallbackDark) {
    if (!value) {
      return fallbackDark;
    }
    const rgb = parseHexColor(value);
    if (!rgb) {
      return fallbackDark;
    }
    const luminance = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
    return luminance < 0.45;
  }
  function applyResolvedTheme(host, root, theme, variantClasses) {
    const accentColor = theme?.accentColor ?? "#2563eb";
    const backgroundColor = theme?.backgroundColor ?? "#ffffff";
    const textColor = theme?.textColor ?? "#172033";
    const borderRadius = theme?.borderRadius ?? "18px";
    const darkTheme = isDarkColor(backgroundColor, false);
    host.style.setProperty("--cortex-accent-color", accentColor);
    host.style.setProperty("--cortex-background-color", backgroundColor);
    host.style.setProperty("--cortex-text-color", textColor);
    host.style.setProperty("--cortex-border-radius", borderRadius);
    host.style.setProperty("color-scheme", darkTheme ? "dark" : "light");
    root.classList.toggle(variantClasses.dark, darkTheme);
    root.classList.toggle(variantClasses.light, !darkTheme);
    return darkTheme;
  }
  function formatFileSize(size) {
    if (size < 1024) {
      return `${size} B`;
    }
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }
  function isRecord4(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function toNonEmptyString(value) {
    if (typeof value !== "string") {
      return null;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  function normalizeQuestionOptions2(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.filter((item) => isRecord4(item)).map((item) => ({
      id: String(item["id"] ?? ""),
      label: String(item["label"] ?? "")
    })).filter((option) => option.id !== "" && option.label !== "");
  }
  function normalizeQuestionFields2(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    const supported = /* @__PURE__ */ new Set(["select", "radio", "text", "boolean", "date", "email"]);
    return value.filter((item) => isRecord4(item)).map((item) => {
      const key = toNonEmptyString(item["key"]);
      const rawType = toNonEmptyString(item["type"]);
      if (!key || !rawType || !supported.has(rawType)) {
        return null;
      }
      return {
        key,
        label: toNonEmptyString(item["label"]) ?? key,
        type: rawType,
        required: item["required"] === true,
        options: normalizeQuestionOptions2(item["options"])
      };
    }).filter((item) => item !== null);
  }
  function singleChoiceQuestion(questions) {
    if (questions.length !== 1) {
      return null;
    }
    const [question] = questions;
    if ((question.type === "select" || question.type === "radio") && question.options.length > 0) {
      return question;
    }
    return null;
  }
  function synthesizeAskUserChoiceQuestion(rawQuestions, questionRef) {
    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
      return null;
    }
    const options = [];
    for (const item of rawQuestions) {
      if (!isRecord4(item) || item["type"] != null) {
        return null;
      }
      const id2 = toNonEmptyString(item["key"]);
      const label = toNonEmptyString(item["label"]) ?? id2;
      if (id2 && label) {
        options.push({ id: id2, label });
      }
    }
    if (options.length === 0) {
      return null;
    }
    return { key: questionRef, label: "", type: "radio", required: false, options };
  }
  function formatMessageTime(value) {
    if (!value) {
      return null;
    }
    const timestamp = new Date(value);
    if (Number.isNaN(timestamp.getTime())) {
      return null;
    }
    return new Intl.DateTimeFormat(void 0, {
      hour: "2-digit",
      minute: "2-digit"
    }).format(timestamp);
  }
  function getTimestampSource(message) {
    const value = message.meta?.["timestamp_source"];
    return value === "client" || value === "server" ? value : null;
  }
  function getDeliveryStatusIconName(status2) {
    if (status2 === "sending" || status2 === "sent") {
      return "check";
    }
    if (status2 === "delivered" || status2 === "processed") {
      return "check2-all";
    }
    return null;
  }
  function getDeliveryStatusLabel(status2) {
    if (status2 === "sending") {
      return "Sending";
    }
    if (status2 === "sent") {
      return "Sent";
    }
    if (status2 === "delivered") {
      return "Delivered";
    }
    if (status2 === "processed") {
      return "Processed by Runtime";
    }
    return "Failed";
  }
  function describeFile(attachment) {
    const parts = [];
    if (attachment.contentType) parts.push(attachment.contentType);
    if (attachment.size !== null) parts.push(formatFileSize(attachment.size));
    return parts.join(" \xB7 ");
  }
  function createAttachedFileChip(attachment) {
    const item = document.createElement("li");
    item.className = "cortex-widget__message-attachment";
    item.setAttribute("data-testid", "message-attachment");
    const label = document.createElement("span");
    label.className = "cortex-widget__message-attachment-label";
    label.textContent = attachment.label;
    item.appendChild(label);
    const detailsText = describeFile(attachment);
    if (detailsText) {
      const details = document.createElement("span");
      details.className = "cortex-widget__message-attachment-details";
      details.textContent = detailsText;
      item.appendChild(details);
    }
    return item;
  }
  var UNAVAILABLE_STATE_LABELS = {
    expired: "Expired",
    deleted: "Deleted",
    quarantined: "Unavailable"
  };
  function createGeneratedFileCard(message, attachment, state, context) {
    const fileName = attachment.label;
    const card = document.createElement("li");
    card.className = "cortex-widget__file-card";
    card.setAttribute("data-testid", "generated-file-card");
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", `Generated file ${fileName}`);
    card.dataset.fileRef = attachment.fileRef;
    card.dataset.state = attachment.state ?? "available";
    const main = document.createElement("div");
    main.className = "cortex-widget__file-card-main";
    const name = document.createElement("span");
    name.className = "cortex-widget__file-card-name";
    name.setAttribute("data-testid", "generated-file-name");
    name.textContent = fileName;
    main.appendChild(name);
    const detailsText = describeFile(attachment);
    if (detailsText) {
      const details = document.createElement("span");
      details.className = "cortex-widget__file-card-details";
      details.textContent = detailsText;
      main.appendChild(details);
    }
    const download = state.fileDownloads[attachment.fileRef];
    const unavailableLabel = attachment.state && attachment.state !== "available" ? UNAVAILABLE_STATE_LABELS[attachment.state] ?? "Unavailable" : null;
    let statusText2 = "";
    let buttonText = "Download";
    let disabled = false;
    if (unavailableLabel) {
      statusText2 = unavailableLabel;
      buttonText = unavailableLabel;
      disabled = true;
    } else if (state.isHistoricalView) {
      statusText2 = "Open this conversation live to download";
      disabled = true;
    } else if (!context.downloadsAvailable) {
      statusText2 = "Download unavailable";
      disabled = true;
    } else if (download?.status === "downloading") {
      statusText2 = "Downloading\u2026";
      buttonText = "Downloading\u2026";
      disabled = true;
    } else if (download?.status === "failed") {
      statusText2 = `Download failed: ${download.error?.message ?? "unknown error"}`;
      buttonText = download.retryable ? "Retry download" : "Unavailable";
      disabled = !download.retryable;
    }
    card.dataset.downloadStatus = download?.status ?? (disabled ? "disabled" : "idle");
    const status2 = document.createElement("span");
    status2.className = "cortex-widget__file-card-status";
    status2.setAttribute("data-testid", "generated-file-status");
    status2.setAttribute("aria-live", "polite");
    status2.textContent = statusText2;
    main.appendChild(status2);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cortex-widget__file-card-download";
    button.setAttribute("data-testid", "generated-file-download");
    button.dataset.downloadFileRef = attachment.fileRef;
    button.dataset.messageId = message.id;
    button.textContent = buttonText;
    button.setAttribute("aria-label", `${buttonText} ${fileName}`);
    button.disabled = disabled;
    if (download?.status === "downloading") button.setAttribute("aria-busy", "true");
    card.append(main, button);
    return card;
  }
  function createTranscriptMessage(message, state, options, context) {
    const rendered = renderChatMessageContent(message);
    const attachments = getMessageAttachments(message);
    const hasTextContent = rendered.format === "html" ? rendered.html.trim().length > 0 : rendered.text.trim().length > 0;
    const hasQuestionControls = message.type === "chat::question" && Array.isArray(message.meta?.["questions"]) && normalizeQuestionFields2(message.meta["questions"]).length > 0;
    if (!hasTextContent && attachments.length === 0 && !hasQuestionControls) {
      return null;
    }
    const wrapper = document.createElement("article");
    wrapper.className = "cortex-widget__message";
    wrapper.dataset.role = message.role;
    wrapper.dataset.type = message.type;
    wrapper.setAttribute("data-testid", "transcript-message");
    const actor = message.actor ?? null;
    const actorRequired = messageRequiresActor(message);
    const hasActorHeader = actor !== null && actorRequired;
    const hasMissingActor = actor === null && actorRequired;
    if (hasActorHeader) {
      const actorHeader = document.createElement("div");
      actorHeader.className = "cortex-widget__actor";
      actorHeader.setAttribute("data-testid", "actor-header");
      const avatarUrl = normalizeAvatarUrl(actor.avatarUrl ?? null, options);
      if (avatarUrl) {
        const img = document.createElement("img");
        img.className = "cortex-widget__actor-avatar";
        img.src = avatarUrl;
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        img.setAttribute("data-testid", "actor-avatar");
        actorHeader.appendChild(img);
      }
      const actorInfo = document.createElement("div");
      actorInfo.className = "cortex-widget__actor-info";
      const nameEl = document.createElement("span");
      nameEl.className = "cortex-widget__actor-name";
      nameEl.textContent = actor.name;
      nameEl.setAttribute("data-testid", "actor-name");
      actorInfo.appendChild(nameEl);
      const actorTitle = actor.title ?? null;
      if (actorTitle) {
        const titleEl = document.createElement("span");
        titleEl.className = "cortex-widget__actor-title";
        titleEl.textContent = actorTitle;
        actorInfo.appendChild(titleEl);
      }
      actorHeader.appendChild(actorInfo);
      wrapper.appendChild(actorHeader);
    }
    if (hasMissingActor) {
      if (!_warnedMissingActorIds.has(message.id)) {
        _warnedMissingActorIds.add(message.id);
        console.warn("[cortex] Missing actor on non-user message", { type: message.type, id: message.id });
      }
      const isDebug = options.debug === true || typeof localStorage !== "undefined" && localStorage.getItem("cortex_debug") === "1";
      if (isDebug) {
        const marker = document.createElement("div");
        marker.className = "cortex-widget__actor-missing";
        marker.setAttribute("data-testid", "actor-missing");
        marker.textContent = "\xB7 unknown actor";
        wrapper.appendChild(marker);
      }
    }
    const bubble = document.createElement("div");
    bubble.className = "cortex-widget__bubble";
    bubble.setAttribute("data-testid", "message-bubble");
    if (message.status) {
      bubble.dataset.status = message.status;
    }
    if (rendered.format === "html") {
      const htmlContent = rendered.html.trim();
      if (htmlContent.length > 0) {
        bubble.classList.add("cortex-widget__bubble--markdown");
        const text3 = document.createElement("div");
        text3.className = "cortex-widget__bubble-text cortex-widget__markdown";
        text3.innerHTML = rendered.html;
        bubble.appendChild(text3);
      } else if (attachments.length > 0 && message.role === "user") {
        const fallback = document.createElement("div");
        fallback.className = "cortex-widget__bubble-text";
        fallback.textContent = "Attachment sent";
        bubble.appendChild(fallback);
      }
    } else if (rendered.style === "plain") {
      const textContent = rendered.text.trim();
      if (textContent.length > 0) {
        const text3 = document.createElement("div");
        text3.className = "cortex-widget__bubble-text";
        text3.textContent = rendered.text;
        bubble.appendChild(text3);
      } else if (attachments.length > 0 && message.role === "user") {
        const fallback = document.createElement("div");
        fallback.className = "cortex-widget__bubble-text";
        fallback.textContent = "Attachment sent";
        bubble.appendChild(fallback);
      }
    } else {
      const pre = document.createElement("pre");
      pre.className = "cortex-widget__formatted";
      pre.textContent = rendered.text;
      bubble.appendChild(pre);
    }
    if (attachments.length > 0) {
      const attachmentList = document.createElement("ul");
      attachmentList.className = "cortex-widget__message-attachments";
      attachmentList.setAttribute("data-testid", "message-attachments");
      const generated = attachments.some((attachment) => attachment.generated);
      attachmentList.setAttribute("aria-label", generated ? "Generated files" : "Attached files");
      for (const attachment of attachments) {
        attachmentList.appendChild(attachment.generated ? createGeneratedFileCard(message, attachment, state, context) : createAttachedFileChip(attachment));
      }
      bubble.appendChild(attachmentList);
    }
    if (message.type === "chat::question" && Array.isArray(message.meta?.["questions"])) {
      const questionRef = toNonEmptyString(message.meta?.["question_ref"]) ?? toNonEmptyString(message.meta?.["question_id"]);
      const questions = normalizeQuestionFields2(message.meta?.["questions"]);
      const choiceQuestion = singleChoiceQuestion(questions) ?? (questionRef ? synthesizeAskUserChoiceQuestion(message.meta?.["questions"], questionRef) : null);
      if (questionRef && choiceQuestion) {
        const isActive = getQuestionRef(state.chat.activeQuestion) === questionRef;
        const optionsDisabled = !isActive || state.isAwaitingAnswer;
        const optionsContainer = document.createElement("div");
        optionsContainer.className = "cortex-widget__question-options";
        optionsContainer.setAttribute("data-testid", "question-options");
        for (const option of choiceQuestion.options) {
          const btn = document.createElement("button");
          btn.className = "cortex-widget__question-option";
          btn.type = "button";
          btn.textContent = option.label;
          btn.dataset.questionRef = questionRef;
          btn.dataset.questionKey = choiceQuestion.key;
          btn.dataset.optionId = option.id;
          btn.disabled = optionsDisabled;
          btn.setAttribute("data-testid", "question-option");
          optionsContainer.appendChild(btn);
        }
        bubble.appendChild(optionsContainer);
      } else if (questionRef && questions.length > 0) {
        const isActive = getQuestionRef(state.chat.activeQuestion) === questionRef;
        const controlsDisabled = !isActive || state.isAwaitingAnswer;
        const form = document.createElement("form");
        form.className = "cortex-widget__question-form";
        form.dataset.questionRef = questionRef;
        form.setAttribute("data-testid", "question-form");
        for (const question of questions) {
          const field = document.createElement("label");
          field.className = "cortex-widget__question-field";
          const label = document.createElement("span");
          label.className = "cortex-widget__question-label";
          label.textContent = question.label;
          field.appendChild(label);
          let control;
          if (question.type === "select" && question.options.length > 0) {
            const select = document.createElement("select");
            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = "Select";
            select.appendChild(placeholder);
            for (const option of question.options) {
              const item = document.createElement("option");
              item.value = option.id;
              item.textContent = option.label;
              select.appendChild(item);
            }
            control = select;
          } else {
            const input = document.createElement("input");
            input.type = question.type === "boolean" ? "checkbox" : question.type;
            control = input;
          }
          control.name = question.key;
          control.required = question.required;
          control.disabled = controlsDisabled;
          control.className = "cortex-widget__question-control";
          control.setAttribute("data-question-type", question.type);
          field.appendChild(control);
          form.appendChild(field);
        }
        const submit = document.createElement("button");
        submit.className = "cortex-widget__question-submit cortex-widget__question-option";
        submit.type = "submit";
        submit.textContent = "Submit";
        submit.disabled = controlsDisabled;
        submit.setAttribute("data-testid", "question-form-submit");
        form.appendChild(submit);
        bubble.appendChild(form);
      }
    }
    const meta = document.createElement("div");
    meta.className = "cortex-widget__meta";
    const metaText = document.createElement("span");
    metaText.className = "cortex-widget__meta-text";
    metaText.setAttribute("data-testid", "message-meta-text");
    const timestampText = formatMessageTime(message.ts ?? null);
    const timestampSource = getTimestampSource(message);
    metaText.dataset.timestampSource = timestampSource ?? "unknown";
    if (timestampSource === "client") {
      metaText.dataset.provisional = "true";
    }
    if (hasActorHeader || hasMissingActor) {
      metaText.textContent = timestampText ?? (message.status === "streaming" ? "streaming" : "");
    } else {
      const metaParts = [];
      if (message.role !== "user") {
        const displayName = message.role === "assistant" ? "Assistant" : message.role;
        metaParts.push(displayName);
      }
      if (timestampText) {
        metaParts.push(timestampText);
      }
      if (message.status === "streaming") {
        metaParts.push("streaming");
      }
      metaText.textContent = metaParts.join(" \xB7 ");
    }
    meta.appendChild(metaText);
    let statusEl = null;
    const deliveryStatus = typeof message.deliveryStatus === "string" ? message.deliveryStatus : void 0;
    if (message.role === "user" && deliveryStatus) {
      statusEl = document.createElement("div");
      statusEl.className = "cortex-widget__message-status";
      statusEl.dataset.status = deliveryStatus;
      statusEl.setAttribute("data-testid", "message-delivery-status");
      const iconName = getDeliveryStatusIconName(deliveryStatus);
      if (iconName) {
        const icon = document.createElement("span");
        icon.className = "cortex-widget__message-status-icon";
        icon.setAttribute("aria-label", getDeliveryStatusLabel(deliveryStatus));
        icon.setAttribute("title", getDeliveryStatusLabel(deliveryStatus));
        icon.setAttribute("data-testid", "message-delivery-icon");
        icon.innerHTML = getIconSvg(iconName);
        statusEl.appendChild(icon);
      }
      if (deliveryStatus === "failed" && message.retryable) {
        const retryBtn = document.createElement("button");
        retryBtn.className = "cortex-widget__message-retry";
        retryBtn.type = "button";
        retryBtn.setAttribute("aria-label", "Retry message");
        retryBtn.setAttribute("title", "Retry message");
        retryBtn.setAttribute("data-testid", "message-retry-button");
        retryBtn.dataset.retryMsgId = message.id;
        retryBtn.innerHTML = getIconSvg("arrow-clockwise");
        statusEl.appendChild(retryBtn);
      }
    }
    if (statusEl) {
      meta.appendChild(statusEl);
    }
    wrapper.append(bubble, meta);
    return wrapper;
  }
  function isTranscriptMessageRenderable(message) {
    const rendered = renderChatMessageContent(message);
    const hasTextContent = rendered.format === "html" ? rendered.html.trim().length > 0 : rendered.text.trim().length > 0;
    const hasQuestionControls = message.type === "chat::question" && Array.isArray(message.meta?.["questions"]) && normalizeQuestionFields2(message.meta["questions"]).length > 0;
    return hasTextContent || getMessageAttachments(message).length > 0 || hasQuestionControls;
  }
  var transcriptProjections = /* @__PURE__ */ new WeakMap();
  function getMessageVersion(message, state) {
    const content = typeof message.content === "string" ? message.content : JSON.stringify(message.content);
    const meta = message.meta ? JSON.stringify(message.meta) : "";
    return [
      message.type,
      message.role,
      message.status ?? "",
      message.deliveryStatus ?? "",
      message.ts ?? "",
      message.retryable ? "1" : "0",
      content,
      meta,
      getQuestionRef(state.chat.activeQuestion) ?? "",
      state.isAwaitingAnswer ? "1" : "0",
      fileDownloadsVersion(message, state)
    ].join("\0");
  }
  function fileDownloadsVersion(message, state) {
    return getMessageAttachments(message).filter((attachment) => attachment.generated).map((attachment) => {
      const download = state.fileDownloads[attachment.fileRef];
      return download ? `${attachment.fileRef}:${download.status}:${download.error?.code ?? ""}` : "";
    }).join(",");
  }
  function renderTranscript(transcriptEl, state, options, context) {
    const transcript = state.chat.transcript;
    const scopeKey = `${state.isHistoricalView ? "history" : "live"}:${context.downloadsAvailable ? "dl" : "nodl"}:${state.chat.connection.sessionId ?? ""}`;
    const renderRow = (message) => createTranscriptMessage(message, state, options, context);
    const existing = transcriptProjections.get(transcriptEl);
    const mutation = state.chat.transcriptMutation;
    if (existing && existing.scopeKey === scopeKey && existing.transcript === transcript && existing.revision === state.chat.transcriptRevision) {
      existing.virtualizer.refreshMounted(renderRow, (message) => getMessageVersion(message, state));
      return;
    }
    if (existing && existing.scopeKey === scopeKey && existing.transcript === transcript && mutation && state.chat.transcriptRevision === existing.revision + 1) {
      const message = mutation.message;
      const renderable = !shouldHideTranscriptMessage(message) && isTranscriptMessageRenderable(message);
      const projectedIndex = existing.itemIndexByMessageId.get(message.id);
      const item = {
        key: `${message.id}:0`,
        version: getMessageVersion(message, state),
        value: message
      };
      if (mutation.type === "message_updated" && renderable && projectedIndex !== void 0) {
        existing.virtualizer.updateItem(projectedIndex, item, renderRow);
        existing.revision = state.chat.transcriptRevision;
        existing.virtualizer.refreshMounted(renderRow, (value) => getMessageVersion(value, state));
        return;
      }
      if (mutation.type === "message_added" && renderable && projectedIndex === void 0 && mutation.index === transcript.length - 1) {
        const nextIndex = existing.itemIndexByMessageId.size;
        existing.itemIndexByMessageId.set(message.id, nextIndex);
        existing.virtualizer.appendItem(item, renderRow);
        existing.revision = state.chat.transcriptRevision;
        existing.virtualizer.refreshMounted(renderRow, (value) => getMessageVersion(value, state));
        return;
      }
    }
    const visibleMessages = transcript.filter((message) => !shouldHideTranscriptMessage(message) && isTranscriptMessageRenderable(message));
    if (visibleMessages.length === 0) {
      existing?.virtualizer.destroy();
      transcriptProjections.delete(transcriptEl);
      const empty = document.createElement("div");
      empty.className = "cortex-widget__empty";
      empty.textContent = state.isHistoricalView ? "No messages in this chat yet." : "New chat";
      transcriptEl.replaceChildren(empty);
      return;
    }
    const virtualizer = existing?.virtualizer ?? new TranscriptVirtualizer(transcriptEl);
    const occurrences = /* @__PURE__ */ new Map();
    const items = visibleMessages.map((message) => {
      const occurrence = occurrences.get(message.id) ?? 0;
      occurrences.set(message.id, occurrence + 1);
      return {
        key: `${message.id}:${occurrence}`,
        version: getMessageVersion(message, state),
        value: message
      };
    });
    const itemIndexByMessageId = /* @__PURE__ */ new Map();
    for (const [index, item] of items.entries()) itemIndexByMessageId.set(item.value.id, index);
    virtualizer.update(items, renderRow, scopeKey);
    transcriptProjections.set(transcriptEl, {
      virtualizer,
      scopeKey,
      revision: state.chat.transcriptRevision,
      transcript,
      itemIndexByMessageId
    });
  }
  function destroyTranscriptRenderer(transcriptEl) {
    transcriptProjections.get(transcriptEl)?.virtualizer.destroy();
    transcriptProjections.delete(transcriptEl);
  }
  function renderWidget(dom, state, options, attachmentsAvailable, isUploading, downloadsAvailable = false) {
    applyResolvedTheme(dom.host, dom.root, options.theme, {
      dark: "cortex-widget--dark",
      light: "cortex-widget--light"
    });
    const headerCorrespondent = getHeaderCorrespondent(state);
    const headerTitle = getHeaderTitle(state, options);
    const headerSubtitle = getHeaderSubtitle(state, options);
    if (dom.title.textContent !== headerTitle) {
      dom.title.textContent = headerTitle;
    }
    if (dom.subtitle.textContent !== headerSubtitle) {
      dom.subtitle.textContent = headerSubtitle;
    }
    dom.status.textContent = state.isHistoricalView ? "Viewing chat history" : buildStatusText(state.chat, state.isAwaitingAnswer, state.isTyping);
    syncHeaderAvatar(dom.avatar, headerTitle, normalizeAvatarUrl(headerCorrespondent?.avatarUrl ?? null, options));
    dom.statusDot.dataset.state = state.isHistoricalView ? "history" : state.chat.connection.isConnected ? "online" : state.isAwaitingAnswer || state.isTyping || state.chat.workerState.state === "working" || state.chat.workerState.state === "waiting" ? "active" : "idle";
    const isPanelVisible = state.mode === "embedded" || state.isOpen;
    dom.panel.hidden = !isPanelVisible;
    dom.launcher.textContent = options.launcherLabel;
    dom.launcher.hidden = state.mode !== "floating";
    const visibleError = state.error?.message ?? state.chat.lastError?.message ?? "";
    dom.errorBanner.textContent = visibleError;
    dom.errorBanner.dataset.visible = visibleError ? "true" : "false";
    const workerState = state.chat.workerState;
    const workerStateVisible = workerState.state !== "idle" && (workerState.expiresAt === void 0 || workerState.expiresAt > Date.now());
    if (workerStateVisible) {
      const label = workerState.label ?? (workerState.state === "working" ? "Digital worker is working\u2026" : workerState.state === "waiting" ? "Still working\u2026" : workerState.state === "error" ? "Something went wrong" : "");
      dom.workerStatus.textContent = label;
      dom.workerStatus.dataset.visible = "true";
      dom.workerStatus.dataset.state = workerState.state;
    } else {
      dom.workerStatus.textContent = "";
      dom.workerStatus.dataset.visible = "false";
      dom.workerStatus.dataset.state = "idle";
    }
    dom.typing.textContent = "Digital Worker is typing...";
    dom.typing.dataset.visible = state.isTyping ? "true" : "false";
    if (state.chat.escalation?.status === "pending") {
      dom.escalation.dataset.visible = "true";
      dom.escalation.textContent = "The Digital Worker is waiting for human/operator action before continuing.";
    } else {
      dom.escalation.dataset.visible = "false";
      dom.escalation.textContent = "";
    }
    const authState = state.chat.auth?.state ?? "none";
    const showAuthGate = authState === "required" || authState === "submitting" || authState === "denied";
    dom.authGate.dataset.visible = showAuthGate ? "true" : "false";
    dom.authGate.dataset.state = authState;
    dom.composer.hidden = showAuthGate;
    if (showAuthGate) {
      const authMsg = state.chat.auth.message ?? (authState === "denied" ? "Invalid credentials. Please try again." : "Please sign in to continue.");
      dom.authMessage.textContent = authMsg;
      const isSubmitting = authState === "submitting";
      dom.authLoginInput.disabled = isSubmitting;
      dom.authPasswordInput.disabled = isSubmitting;
      dom.authSubmitButton.disabled = isSubmitting;
      dom.authSubmitButton.textContent = isSubmitting ? "Signing in\u2026" : "Sign in";
    }
    if (state.isDestroyed) {
      dom.textarea.value = "";
    }
    const questionLocksInput = !!state.chat.activeQuestion && !state.chat.activeQuestion.allow_reply;
    const inputLocked = state.isDestroyed || state.chat.input.locked || state.isAwaitingAnswer || isUploading || questionLocksInput || state.isHistoricalView;
    const hasSendableContent = dom.textarea.value.trim().length > 0 || state.selectedFiles.length > 0;
    dom.textarea.disabled = inputLocked;
    dom.textarea.placeholder = state.isHistoricalView ? "History view is read-only" : options.placeholder;
    dom.sendButton.disabled = inputLocked;
    dom.sendButton.innerHTML = getIconSvg("arrow-up");
    dom.sendButton.setAttribute("aria-label", "Send message");
    dom.sendButton.setAttribute("title", "Send message");
    dom.sendButton.dataset.empty = hasSendableContent ? "false" : "true";
    dom.attachButton.disabled = !attachmentsAvailable || state.chat.input.locked || state.isAwaitingAnswer || isUploading || state.isHistoricalView || state.selectedFiles.length >= MAX_COMPOSER_ATTACHMENTS;
    dom.fileInput.disabled = dom.attachButton.disabled;
    dom.fileHint.textContent = attachmentsAvailable ? "" : "Attachments unavailable";
    dom.fileHint.title = attachmentsAvailable ? "" : "Attachments unavailable";
    renderComposerFiles(dom.fileChips, state.selectedFiles, state.isAwaitingAnswer || isUploading);
    const audit = state.historyAudit;
    dom.historyNotice.hidden = !state.isHistoricalView || audit === null;
    dom.historyNotice.textContent = audit === null ? "" : audit.incomplete ? `Audit history may be incomplete (${audit.incompleteReason ?? "best effort"}). Source: ${audit.sources.join(", ") || "audit"}.` : `Audit history. Source: ${audit.sources.join(", ") || "audit"}.`;
    renderTranscript(dom.transcript, state, options, { downloadsAvailable });
  }
  function composerFileStatusText(file) {
    if (file.status === "uploading") return "Uploading\u2026";
    if (file.status === "uploaded") return "Uploaded";
    if (file.status === "failed") return `Upload failed: ${file.error?.message ?? "unknown error"}`;
    return "";
  }
  function renderComposerFiles(list2, files, busy) {
    list2.dataset.visible = files.length > 0 ? "true" : "false";
    const existing = /* @__PURE__ */ new Map();
    for (const child of Array.from(list2.children)) {
      if (child.dataset.fileId) existing.set(child.dataset.fileId, child);
    }
    files.forEach((file, index) => {
      let chip = existing.get(file.id);
      existing.delete(file.id);
      if (!chip) chip = createComposerFileChip(file);
      updateComposerFileChip(chip, file, busy);
      if (list2.children[index] !== chip) list2.insertBefore(chip, list2.children[index] ?? null);
    });
    for (const stale of existing.values()) stale.remove();
  }
  function createComposerFileChip(file) {
    const chip = document.createElement("li");
    chip.className = "cortex-widget__file-chip";
    chip.dataset.fileId = file.id;
    chip.setAttribute("data-testid", "selected-file-chip");
    const main = document.createElement("div");
    main.className = "cortex-widget__file-chip-main";
    const name = document.createElement("span");
    name.className = "cortex-widget__file-chip-name";
    name.textContent = file.name;
    const meta = document.createElement("span");
    meta.className = "cortex-widget__file-chip-meta";
    meta.textContent = `${formatFileSize(file.size)}${file.type ? ` \xB7 ${file.type}` : ""}`;
    const status2 = document.createElement("span");
    status2.className = "cortex-widget__file-chip-status";
    status2.setAttribute("data-testid", "selected-file-status");
    status2.setAttribute("aria-live", "polite");
    const progress = document.createElement("progress");
    progress.className = "cortex-widget__file-chip-progress";
    progress.setAttribute("data-testid", "selected-file-progress");
    progress.setAttribute("aria-label", `Uploading ${file.name}`);
    progress.hidden = true;
    main.append(name, meta, status2, progress);
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "cortex-widget__file-retry";
    retry.textContent = "Retry";
    retry.setAttribute("data-testid", "retry-file-upload");
    retry.setAttribute("aria-label", `Retry upload of ${file.name}`);
    retry.dataset.retryFileId = file.id;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "cortex-widget__file-remove";
    remove.textContent = "Remove";
    remove.setAttribute("data-testid", "remove-file");
    remove.setAttribute("aria-label", `Remove ${file.name}`);
    remove.dataset.removeFileId = file.id;
    chip.append(main, retry, remove);
    return chip;
  }
  function updateComposerFileChip(chip, file, busy) {
    chip.dataset.status = file.status;
    const status2 = chip.querySelector(".cortex-widget__file-chip-status");
    const statusText2 = composerFileStatusText(file);
    if (status2.textContent !== statusText2) status2.textContent = statusText2;
    chip.querySelector(".cortex-widget__file-chip-progress").hidden = file.status !== "uploading";
    const retry = chip.querySelector(".cortex-widget__file-retry");
    retry.hidden = !(file.status === "failed" && file.retryable);
    retry.disabled = busy;
    chip.querySelector(".cortex-widget__file-remove").disabled = busy;
  }

  // src/chat-widget.ts
  var EMPTY_CHAT_STATE = {
    session: {
      correspondent: null
    },
    connection: {
      channelState: "CLOSED",
      sessionState: "CREATED",
      sessionId: null,
      isSessionReady: false,
      isConnected: false,
      isStale: false
    },
    transcript: [],
    transcriptRevision: 0,
    transcriptMutation: null,
    input: {
      locked: false
    },
    auth: { state: "none" },
    escalation: null,
    lastError: null,
    activeQuestion: null,
    workerState: { state: "idle" }
  };
  var MAX_RUNTIME_CHAT_TITLE_LENGTH = 120;
  var DOWNLOAD_URL_REVOKE_DELAY_MS = 1e3;
  var NON_RETRYABLE_FILE_ERRORS = /* @__PURE__ */ new Set([
    "attachments_unavailable",
    "downloads_unavailable",
    "file_access_denied",
    "file_api_unavailable",
    "file_expired",
    "file_not_found",
    "file_too_large",
    "file_type_rejected",
    "invalid_attachment",
    "too_many_attachments",
    "upload_failed"
  ]);
  function isRetryableFileError(error2, widgetError) {
    if (NON_RETRYABLE_FILE_ERRORS.has(widgetError.code)) return false;
    if (error2 && typeof error2 === "object" && typeof error2.retryable === "boolean") {
      return error2.retryable;
    }
    return true;
  }
  function isSameSelectedFile(a, b) {
    return a === b || a.name === b.name && a.size === b.size && a.type === b.type && a.lastModified === b.lastModified;
  }
  function cloneChatState(state) {
    return {
      session: {
        correspondent: state.session.correspondent ? { ...state.session.correspondent } : null
      },
      connection: { ...state.connection },
      transcript: state.transcript,
      transcriptRevision: state.transcriptRevision,
      transcriptMutation: state.transcriptMutation,
      input: { ...state.input },
      auth: { ...state.auth },
      escalation: state.escalation ? { ...state.escalation } : null,
      lastError: state.lastError ? { ...state.lastError } : null,
      activeQuestion: state.activeQuestion ? {
        ...state.activeQuestion,
        questions: (state.activeQuestion.questions ?? []).map((question) => ({
          ...question,
          options: [...question.options]
        })),
        options: [...state.activeQuestion.options]
      } : null,
      workerState: { ...state.workerState }
    };
  }
  function deriveCorrespondentFromTranscript(transcript) {
    for (const message of transcript) {
      if (message.role === "user" || message.role === "error") continue;
      const actor = message.actor ?? null;
      if (!actor || actor.kind !== "digital_worker") continue;
      return {
        kind: actor.kind,
        id: actor.id ?? null,
        name: actor.name,
        title: actor.title ?? null,
        subtitle: actor.subtitle ?? null,
        avatarUrl: actor.avatarUrl ?? null
      };
    }
    return null;
  }
  function summarizeSendPayload3(payload) {
    return {
      contentKind: Array.isArray(payload.content) ? "array" : typeof payload.content,
      contentLength: Array.isArray(payload.content) ? payload.content.length : void 0,
      hasAttachments: Boolean(payload.attachments?.length),
      attachmentCount: payload.attachments?.length ?? 0,
      metaKeys: payload.meta ? Object.keys(payload.meta) : [],
      clientMsgId: payload.meta && typeof payload.meta.client_msg_id === "string" ? payload.meta.client_msg_id : void 0
    };
  }
  function getQuestionRef2(activeQuestion) {
    if (!activeQuestion || typeof activeQuestion !== "object") {
      return null;
    }
    const record = activeQuestion;
    const questionRef = record["question_ref"];
    if (typeof questionRef === "string" && questionRef.trim()) {
      return questionRef.trim();
    }
    const legacyQuestionId = record["question_id"];
    return typeof legacyQuestionId === "string" && legacyQuestionId.trim() ? legacyQuestionId.trim() : null;
  }
  var ChatWidget = class {
    constructor(args) {
      this.liveChatState = EMPTY_CHAT_STATE;
      this.historicalTranscript = [];
      this.historicalAudit = null;
      this.historicalTranscriptRevision = 0;
      this.chatView = { kind: "live" };
      this.historyController = null;
      this.historyClientKey = null;
      this.liveConnected = false;
      this.liveConnectPromise = null;
      this.mounted = false;
      this.domCleanup = /* @__PURE__ */ new Set();
      this.composerFileSeq = 0;
      this.pendingDownloadUrls = /* @__PURE__ */ new Map();
      this.unsubscribeController = null;
      this.unsubscribeRawMessages = null;
      this.humanAssistanceController = null;
      this.humanAssistanceView = null;
      this.unsubscribeHumanAssistance = null;
      this.ui = {
        isOpen: false,
        isReady: false,
        isDestroyed: false,
        isAwaitingAnswer: false,
        isTyping: false,
        isUploading: false,
        attachmentsAvailable: false,
        composerFiles: [],
        fileDownloads: /* @__PURE__ */ new Map(),
        draftText: "",
        error: null
      };
      this.onTextareaInput = () => {
        this.ui.draftText = this.dom.textarea.value;
        this.resizeComposerTextarea();
        this.notifyAndRender();
      };
      this.onTextareaKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          void this.handleSend();
        }
      };
      this.onComposerSubmit = (event) => {
        event.preventDefault();
        void this.handleSend();
      };
      this.onAttachClick = () => {
        if (!this.ui.attachmentsAvailable || this.ui.isUploading || this.ui.isAwaitingAnswer || this.ui.composerFiles.length >= MAX_COMPOSER_ATTACHMENTS || this.getDisplayedChatState().input.locked) {
          return;
        }
        this.dom.fileInput.click();
      };
      this.onFileChange = () => {
        const files = Array.from(this.dom.fileInput.files ?? []);
        this.dom.fileInput.value = "";
        if (!this.ui.attachmentsAvailable || files.length === 0) {
          return;
        }
        this.addComposerFiles(files);
        this.notifyAndRender();
      };
      this.onFileChipsClick = (event) => {
        const target = event.target;
        const removeButton = target.closest("[data-remove-file-id]");
        if (removeButton) {
          const fileId = removeButton.dataset.removeFileId;
          if (!removeButton.disabled && fileId) {
            this.removeComposerFile(fileId);
          }
          return;
        }
        const retryButton = target.closest("[data-retry-file-id]");
        const retryId = retryButton?.dataset.retryFileId;
        if (retryButton && !retryButton.disabled && retryId) {
          void this.retryComposerUpload(retryId);
        }
      };
      this.onAuthSubmitClick = () => {
        void this.handleLoginSubmit();
      };
      this.onAuthPasswordKeyDown = (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          void this.handleLoginSubmit();
        }
      };
      this.onLauncherClick = () => {
        if (this.options.mode !== "floating") {
          return;
        }
        this.setOpen(!this.ui.isOpen);
      };
      this.onTranscriptClick = (event) => {
        void this.handleTranscriptClick(event);
      };
      this.onTranscriptSubmit = (event) => {
        const form = event.target.closest(".cortex-widget__question-form");
        if (!form) {
          return;
        }
        event.preventDefault();
        void this.handleQuestionFormSubmit(form);
      };
      this.options = args.options;
      this.dom = args.dom;
      this.mountTarget = args.mountTarget;
      this.historyTarget = args.historyTarget;
      this.createClient = args.createClient;
      this.debug = createDebugLogger2(args.options.debug);
      this.ui.isOpen = args.options.mode === "embedded" ? true : args.options.initialOpen;
    }
    mount() {
      if (this.mounted) {
        return this.createHandle();
      }
      this.mounted = true;
      this.initializeLiveRuntime();
      this.bindDomListeners();
      this.mountTarget.appendChild(this.dom.host);
      if (this.options.mode === "embedded" && this.historyTarget) {
        const historyDom = createHistoryDom();
        this.dom.shell.setAttribute("data-has-history", "true");
        this.dom.historySlot.appendChild(historyDom.host);
        this.historyController = new HistoryController({
          dom: historyDom,
          options: this.options,
          debug: this.debug,
          callbacks: {
            getLiveSessionId: () => this.getLiveSessionId(),
            onOpenCurrent: () => this.showLive(),
            onOpenHistorical: (sessionId, transcript) => this.showHistoricalTranscript(sessionId, transcript),
            onStartNewChat: () => this.startNewChat(),
            onError: (error2, code2, message) => this.handleHistoryError(error2, code2, message)
          }
        });
        this.historyController.mount();
        applyResolvedTheme(historyDom.host, historyDom.root, this.options.theme, {
          dark: "cortex-widget-history--dark",
          light: "cortex-widget-history--light"
        });
      }
      this.ui.isReady = true;
      this.notifyAndRender();
      this.resizeComposerTextarea();
      this.options.onReady?.();
      if (this.options.mode === "embedded" || this.ui.isOpen) {
        void this.ensureConnected().catch((error2) => {
          this.resolveRuntimeError(error2);
          this.notifyAndRender();
        });
      }
      return this.createHandle();
    }
    async destroy() {
      if (this.ui.isDestroyed) {
        return;
      }
      this.ui.isDestroyed = true;
      this.ui.isAwaitingAnswer = false;
      this.ui.isTyping = false;
      this.ui.isUploading = false;
      for (const [url, timer] of this.pendingDownloadUrls) {
        window.clearTimeout(timer);
        URL.revokeObjectURL(url);
      }
      this.pendingDownloadUrls.clear();
      this.historyController?.destroy();
      this.historyController = null;
      this.teardownHumanAssistance();
      this.teardownLiveListeners();
      for (const dispose of Array.from(this.domCleanup)) {
        dispose();
        this.domCleanup.delete(dispose);
      }
      destroyTranscriptRenderer(this.dom.transcript);
      const disconnectPromise = this.controller.disconnect();
      this.controller.destroy();
      this.dom.host.remove();
      try {
        await disconnectPromise;
      } catch {
      }
    }
    showLive() {
      if (this.ui.isDestroyed) {
        return;
      }
      this.chatView = { kind: "live" };
      this.historicalTranscript = [];
      this.historicalAudit = null;
      this.historicalTranscriptRevision += 1;
      this.ui.error = null;
      this.notifyAndRender();
    }
    showHistoricalTranscript(sessionId, transcript) {
      if (this.ui.isDestroyed) {
        return;
      }
      this.chatView = { kind: "historical", sessionId };
      this.historicalTranscript = [...transcript.messages];
      this.historicalAudit = transcript.audit;
      this.historicalTranscriptRevision += 1;
      this.ui.isAwaitingAnswer = false;
      this.ui.isTyping = false;
      this.clearDraftComposer();
      this.notifyAndRender();
    }
    async startNewChat() {
      if (this.ui.isDestroyed) {
        return;
      }
      this.chatView = { kind: "live" };
      this.historicalTranscript = [];
      this.historicalTranscriptRevision += 1;
      this.ui.error = null;
      this.ui.isAwaitingAnswer = false;
      this.ui.isTyping = false;
      this.clearDraftComposer();
      await this.resetLiveSession();
      this.historyClientKey = null;
      this.historyController?.setClient(null);
      if (this.options.mode === "embedded" || this.ui.isOpen) {
        await this.ensureConnected();
      }
      this.historyController?.setLiveSessionId(this.getLiveSessionId());
      this.notifyAndRender();
    }
    getLiveSessionId() {
      return this.liveChatState.connection.sessionId;
    }
    createHandle() {
      return {
        destroy: () => {
          void this.destroy();
        },
        open: () => this.setOpen(true),
        close: () => this.setOpen(false),
        toggle: () => {
          if (this.options.mode === "embedded") {
            return;
          }
          this.setOpen(!this.ui.isOpen);
        },
        getState: () => this.getPublicState()
      };
    }
    initializeLiveRuntime() {
      this.client = this.options.client ?? this.createClient();
      this.controller = createChatController({
        client: this.client,
        mode: "end_user",
        debug: this.options.debug
      });
      this.liveChatState = this.controller.getState();
      this.ui.attachmentsAvailable = typeof this.client.uploadFile === "function";
      this.ui.fileDownloads = /* @__PURE__ */ new Map();
      this.initializeHumanAssistance();
      this.bindControllerListeners();
    }
    initializeHumanAssistance() {
      const client = this.client;
      const factory = createHumanAssistanceController;
      if (typeof factory !== "function" || !Array.isArray(client.humanAssistanceRequests) || typeof client.onHumanAssistance !== "function" || typeof client.replyHumanAssistance !== "function") {
        return;
      }
      const controller = factory({ client });
      const view = new HumanAssistanceView(this.dom.humanAssistance, controller);
      this.humanAssistanceController = controller;
      this.humanAssistanceView = view;
      this.unsubscribeHumanAssistance = controller.subscribe((cards) => view.render(cards));
      view.render(controller.getCards());
    }
    teardownHumanAssistance() {
      this.unsubscribeHumanAssistance?.();
      this.unsubscribeHumanAssistance = null;
      this.humanAssistanceController?.destroy();
      this.humanAssistanceController = null;
      this.humanAssistanceView?.destroy();
      this.humanAssistanceView = null;
    }
    bindControllerListeners() {
      this.unsubscribeController = this.controller.subscribe((nextState) => {
        this.liveChatState = nextState;
        this.maybeEnableHistory(nextState);
        if (nextState.lastError) {
          this.ui.error = null;
          this.ui.isAwaitingAnswer = false;
          this.ui.isTyping = false;
          this.ui.isUploading = false;
        }
        if (isTerminalSessionState(nextState.connection.sessionState)) {
          this.ui.isAwaitingAnswer = false;
          this.ui.isTyping = false;
          this.ui.isUploading = false;
        }
        if (this.chatView.kind !== "historical") {
          this.notifyAndRender();
        } else {
          this.historyController?.setLiveSessionId(this.getLiveSessionId());
        }
      });
      this.unsubscribeRawMessages = this.client.onMessage((message) => {
        const runtimeTitle = this.extractRuntimeChatTitle(message);
        if (runtimeTitle) {
          this.historyController?.applyRuntimeTitle(runtimeTitle);
        }
        const flags = getMessageFlags(message);
        if (flags.startTyping) {
          this.ui.isTyping = true;
        }
        if (flags.stopTyping) {
          this.ui.isTyping = false;
        }
        if (flags.finalAnswer) {
          this.ui.isAwaitingAnswer = false;
          this.ui.isTyping = false;
          this.ui.isUploading = false;
          this.ui.error = null;
        }
        if (flags.isQuestion) {
          this.ui.isAwaitingAnswer = false;
          this.ui.isTyping = false;
        }
        if (this.chatView.kind !== "historical") {
          this.notifyAndRender();
        }
      });
    }
    bindDomListeners() {
      this.dom.textarea.addEventListener("input", this.onTextareaInput);
      this.dom.textarea.addEventListener("keydown", this.onTextareaKeyDown);
      this.dom.composer.addEventListener("submit", this.onComposerSubmit);
      this.dom.attachButton.addEventListener("click", this.onAttachClick);
      this.dom.fileInput.addEventListener("change", this.onFileChange);
      this.dom.fileChips.addEventListener("click", this.onFileChipsClick);
      this.dom.authSubmitButton.addEventListener("click", this.onAuthSubmitClick);
      this.dom.authPasswordInput.addEventListener("keydown", this.onAuthPasswordKeyDown);
      this.dom.launcher.addEventListener("click", this.onLauncherClick);
      this.dom.transcript.addEventListener("click", this.onTranscriptClick);
      this.dom.transcript.addEventListener("submit", this.onTranscriptSubmit);
      this.domCleanup.add(() => this.dom.textarea.removeEventListener("input", this.onTextareaInput));
      this.domCleanup.add(() => this.dom.textarea.removeEventListener("keydown", this.onTextareaKeyDown));
      this.domCleanup.add(() => this.dom.composer.removeEventListener("submit", this.onComposerSubmit));
      this.domCleanup.add(() => this.dom.attachButton.removeEventListener("click", this.onAttachClick));
      this.domCleanup.add(() => this.dom.fileInput.removeEventListener("change", this.onFileChange));
      this.domCleanup.add(() => this.dom.fileChips.removeEventListener("click", this.onFileChipsClick));
      this.domCleanup.add(() => this.dom.authSubmitButton.removeEventListener("click", this.onAuthSubmitClick));
      this.domCleanup.add(() => this.dom.authPasswordInput.removeEventListener("keydown", this.onAuthPasswordKeyDown));
      this.domCleanup.add(() => this.dom.launcher.removeEventListener("click", this.onLauncherClick));
      this.domCleanup.add(() => this.dom.transcript.removeEventListener("click", this.onTranscriptClick));
      this.domCleanup.add(() => this.dom.transcript.removeEventListener("submit", this.onTranscriptSubmit));
    }
    teardownLiveListeners() {
      if (this.unsubscribeController) {
        this.unsubscribeController();
        this.unsubscribeController = null;
      }
      if (this.unsubscribeRawMessages) {
        this.unsubscribeRawMessages();
        this.unsubscribeRawMessages = null;
      }
    }
    async resetLiveSession() {
      this.teardownHumanAssistance();
      this.teardownLiveListeners();
      try {
        await this.controller.disconnect();
      } catch {
      }
      this.controller.destroy();
      this.client = this.options.client ?? this.createClient();
      this.controller = createChatController({
        client: this.client,
        mode: "end_user",
        debug: this.options.debug
      });
      this.liveChatState = this.controller.getState();
      this.ui.attachmentsAvailable = typeof this.client.uploadFile === "function";
      this.ui.fileDownloads = /* @__PURE__ */ new Map();
      this.initializeHumanAssistance();
      this.liveConnected = false;
      this.liveConnectPromise = null;
      this.bindControllerListeners();
    }
    async ensureConnected() {
      if (this.liveConnected) {
        return;
      }
      if (this.liveConnectPromise) {
        return this.liveConnectPromise;
      }
      this.liveConnectPromise = (async () => {
        await this.controller.connect();
        this.liveConnected = true;
      })().finally(() => {
        this.liveConnectPromise = null;
      });
      return this.liveConnectPromise;
    }
    maybeEnableHistory(nextState) {
      if (!this.historyController || !nextState.connection.isSessionReady) {
        return;
      }
      const token = this.client.accessToken ?? null;
      const cpUrl = this.client.cpApiUrl ?? this.options.controlPlaneUrl ?? null;
      if (!token || !cpUrl) {
        return;
      }
      const historyClientKey = `${cpUrl}
${token}`;
      if (this.historyClientKey === historyClientKey) {
        this.historyController.setLiveSessionId(this.getLiveSessionId());
        return;
      }
      this.historyClientKey = historyClientKey;
      const historyClient = createHistoryClient({ controlPlaneUrl: cpUrl, bearerToken: token });
      this.historyController.setClient(historyClient);
      this.historyController.setLiveSessionId(this.getLiveSessionId());
      void this.historyController.refresh();
    }
    getPublicState() {
      const displayedChatState = this.getDisplayedChatState();
      return {
        mode: this.options.mode,
        isOpen: this.options.mode === "embedded" ? true : this.ui.isOpen,
        isReady: this.ui.isReady,
        isDestroyed: this.ui.isDestroyed,
        isAwaitingAnswer: this.chatView.kind === "historical" ? false : this.ui.isAwaitingAnswer,
        isTyping: this.chatView.kind === "historical" ? false : this.ui.isTyping,
        isHistoricalView: this.chatView.kind === "historical",
        historyAudit: this.chatView.kind === "historical" ? this.historicalAudit : null,
        selectedFiles: this.ui.composerFiles.map((entry) => ({
          id: entry.id,
          name: entry.file.name,
          size: entry.file.size,
          type: entry.file.type,
          status: entry.status,
          error: entry.error ? { ...entry.error } : null,
          retryable: entry.retryable
        })),
        fileDownloads: Object.fromEntries(Array.from(this.ui.fileDownloads, ([fileRef, download]) => [
          fileRef,
          { ...download, error: download.error ? { ...download.error } : null }
        ])),
        chat: displayedChatState,
        error: this.ui.error ? { ...this.ui.error } : null
      };
    }
    getDisplayedChatState() {
      if (this.chatView.kind === "historical") {
        return {
          ...cloneChatState(EMPTY_CHAT_STATE),
          session: {
            correspondent: deriveCorrespondentFromTranscript(this.historicalTranscript)
          },
          transcript: this.historicalTranscript,
          transcriptRevision: this.historicalTranscriptRevision,
          transcriptMutation: null,
          input: { locked: true, reason: "historical_read_only" }
        };
      }
      return cloneChatState(this.liveChatState);
    }
    syncTextareaValue() {
      if (this.dom.textarea.value !== this.ui.draftText) {
        this.dom.textarea.value = this.ui.draftText;
      }
    }
    resizeComposerTextarea() {
      const textarea = this.dom.textarea;
      const computed = window.getComputedStyle(textarea);
      const parsePx = (value) => {
        const parsed = Number.parseFloat(value);
        return Number.isFinite(parsed) ? parsed : 0;
      };
      const lineHeight = parsePx(computed.lineHeight) || 20;
      const verticalChrome = parsePx(computed.paddingTop) + parsePx(computed.paddingBottom) + parsePx(computed.borderTopWidth) + parsePx(computed.borderBottomWidth);
      const maxHeight = lineHeight * 5 + verticalChrome;
      const minHeight = lineHeight + verticalChrome;
      textarea.style.maxHeight = `${maxHeight}px`;
      textarea.style.height = "auto";
      const measuredHeight = textarea.scrollHeight || minHeight;
      const nextHeight = Math.max(minHeight, Math.min(measuredHeight, maxHeight));
      textarea.style.height = `${nextHeight}px`;
      textarea.style.overflowY = measuredHeight > maxHeight ? "auto" : "hidden";
    }
    notifyAndRender() {
      if (this.ui.isDestroyed) {
        return;
      }
      this.syncTextareaValue();
      const state = this.getPublicState();
      renderWidget(
        this.dom,
        state,
        this.options,
        this.ui.attachmentsAvailable,
        this.ui.isUploading,
        typeof this.client.downloadFile === "function"
      );
      this.resizeComposerTextarea();
      this.historyController?.setLiveSessionId(this.getLiveSessionId());
      this.options.onStateChange?.(state);
    }
    addComposerFiles(files) {
      const selected = [...this.ui.composerFiles];
      let overflow = 0;
      for (const file of files) {
        if (selected.some((entry) => isSameSelectedFile(entry.file, file))) {
          continue;
        }
        if (selected.length >= MAX_COMPOSER_ATTACHMENTS) {
          overflow += 1;
          continue;
        }
        this.composerFileSeq += 1;
        selected.push({
          id: `file_${this.composerFileSeq}`,
          file,
          status: "selected",
          uploadedRef: null,
          error: null,
          retryable: false
        });
      }
      this.ui.composerFiles = selected;
      if (overflow > 0) {
        this.ui.error = {
          code: "too_many_attachments",
          message: `You can attach up to ${MAX_COMPOSER_ATTACHMENTS} files to one message.`
        };
      }
    }
    removeComposerFile(fileId) {
      if (this.ui.isUploading || this.ui.isAwaitingAnswer) {
        return;
      }
      const index = this.ui.composerFiles.findIndex((entry) => entry.id === fileId);
      if (index < 0) {
        return;
      }
      this.ui.composerFiles = this.ui.composerFiles.filter((entry) => entry.id !== fileId);
      const error2 = this.ui.error;
      const failedRemain = this.ui.composerFiles.some((entry) => entry.status === "failed");
      if (error2 && (error2.code === "too_many_attachments" || !failedRemain && this.isComposerUploadError(error2))) {
        this.ui.error = null;
      }
      this.notifyAndRender();
      const removeButtons = Array.from(this.dom.fileChips.querySelectorAll("[data-remove-file-id]"));
      (removeButtons[index] ?? removeButtons[index - 1] ?? this.dom.attachButton).focus();
    }
    isComposerUploadError(error2) {
      return error2.code === "upload_failed" || error2.code === "attachments_unavailable" || error2.code.startsWith("file_");
    }
    updateComposerFile(fileId, patch) {
      this.ui.composerFiles = this.ui.composerFiles.map((entry) => entry.id === fileId ? { ...entry, ...patch } : entry);
    }
    clearComposerFiles() {
      this.ui.composerFiles = [];
      this.dom.fileInput.value = "";
    }
    clearDraftComposer() {
      this.ui.draftText = "";
      this.clearComposerFiles();
    }
    buildUploadedAttachment(fileRef, file) {
      if (!FILE_REF_PATTERN3.test(fileRef)) {
        throw createWidgetError("upload_failed", "Upload did not return a canonical sf_ file_ref.");
      }
      const meta = {};
      if (file.name) meta.filename = file.name;
      if (file.type) meta.content_type = file.type;
      meta.size = file.size;
      return { file_ref: fileRef, ...meta };
    }
    // Upload one composer file once; a file that already has its sf_ ref is never uploaded again.
    async uploadComposerFile(entry) {
      if (entry.uploadedRef) {
        return true;
      }
      this.updateComposerFile(entry.id, { status: "uploading", error: null, retryable: false });
      this.notifyAndRender();
      try {
        if (typeof this.client.uploadFile !== "function") {
          throw createWidgetError(
            "attachments_unavailable",
            "Attachments are unavailable for the current client."
          );
        }
        const fileRef = await this.client.uploadFile(entry.file);
        const uploadedRef = this.buildUploadedAttachment(fileRef, entry.file);
        this.updateComposerFile(entry.id, { status: "uploaded", uploadedRef, error: null, retryable: false });
        return true;
      } catch (error2) {
        const widgetError = toWidgetError(error2, "upload_failed", "Attachment upload failed");
        this.updateComposerFile(entry.id, {
          status: "failed",
          error: widgetError,
          retryable: isRetryableFileError(error2, widgetError)
        });
        this.debug.log("[cortex-chat-widget] upload failed", {
          code: widgetError.code,
          message: widgetError.message,
          details: error2 && typeof error2 === "object" && "details" in error2 ? error2.details : void 0
        });
        this.options.onError?.(error2);
        return false;
      }
    }
    setComposerUploadFailure(failed) {
      this.ui.error = failed.length === 1 && failed[0].error ? { ...failed[0].error } : {
        code: "upload_failed",
        message: `${failed.length} files could not be uploaded. Retry or remove them to send.`
      };
    }
    /**
     * Upload every composer file that has no sf_ ref yet, in selection order.
     * Returns the ordered refs only when every selected file is uploaded and the
     * selection did not change meanwhile; otherwise nothing is sent.
     */
    async uploadComposerFiles() {
      const entries2 = [...this.ui.composerFiles];
      const blocked = entries2.filter((entry) => entry.status === "failed" && !entry.retryable);
      if (blocked.length > 0) {
        this.setComposerUploadFailure(blocked);
        return null;
      }
      this.ui.isUploading = true;
      this.ui.error = null;
      this.notifyAndRender();
      for (const entry of entries2) {
        await this.uploadComposerFile(entry);
        if (this.ui.isDestroyed) {
          return null;
        }
      }
      this.ui.isUploading = false;
      const current = this.ui.composerFiles;
      const failed = current.filter((entry) => entry.status === "failed");
      if (failed.length > 0) {
        this.setComposerUploadFailure(failed);
        return null;
      }
      const unchanged = current.length === entries2.length && current.every((entry, index) => entry.id === entries2[index].id && entry.uploadedRef !== null);
      if (!unchanged) {
        return null;
      }
      const refs = current.map((entry) => entry.uploadedRef);
      if (new Set(refs.map((ref) => ref.file_ref)).size !== refs.length) {
        this.ui.error = { code: "invalid_attachment", message: "Two selected files resolved to the same upload. Remove one to send." };
        return null;
      }
      return refs;
    }
    async retryComposerUpload(fileId) {
      const entry = this.ui.composerFiles.find((candidate) => candidate.id === fileId);
      if (!entry || entry.status !== "failed" || !entry.retryable || this.ui.isUploading || this.ui.isAwaitingAnswer || this.ui.isDestroyed) {
        return;
      }
      this.ui.isUploading = true;
      this.ui.error = null;
      await this.uploadComposerFile(entry);
      if (this.ui.isDestroyed) {
        return;
      }
      this.ui.isUploading = false;
      const failed = this.ui.composerFiles.filter((candidate) => candidate.status === "failed");
      if (failed.length > 0) {
        this.setComposerUploadFailure(failed);
      }
      this.notifyAndRender();
    }
    async handleSend() {
      if (this.ui.isDestroyed || this.chatView.kind === "historical") {
        return;
      }
      const content = this.ui.draftText.trim();
      const hasContent = content.length > 0;
      const hasFile = this.ui.composerFiles.length > 0;
      const displayedChatState = this.getDisplayedChatState();
      const activeQuestion = this.liveChatState.activeQuestion;
      if (activeQuestion && !activeQuestion.allow_reply) {
        return;
      }
      if (displayedChatState.input.locked || this.ui.isAwaitingAnswer || this.ui.isUploading || !hasContent && !hasFile) {
        return;
      }
      this.ui.error = null;
      let attachments;
      if (hasFile) {
        const uploaded = await this.uploadComposerFiles();
        if (uploaded === null) {
          this.ui.isUploading = false;
          this.notifyAndRender();
          return;
        }
        attachments = uploaded;
      }
      const questionRef = getQuestionRef2(activeQuestion);
      const questionMeta = questionRef ? { question_ref: questionRef } : void 0;
      try {
        const sendRequest = {
          content: [content],
          attachments,
          meta: questionMeta
        };
        this.debug.log("[cortex-chat-widget] handleSend -> controller.sendMessage start", {
          ...summarizeSendPayload3(sendRequest)
        });
        const result = await this.controller.sendMessage(sendRequest);
        this.debug.log("[cortex-chat-widget] handleSend -> controller.sendMessage done", {
          ok: result.ok,
          clientMsgId: result.clientMsgId,
          messageId: result.messageId
        });
        if (!result.ok) {
          this.ui.isAwaitingAnswer = false;
          this.ui.isUploading = false;
          this.ui.error = null;
          this.notifyAndRender();
          return;
        }
        this.chatView = { kind: "live" };
        this.historicalTranscript = [];
        this.clearDraftComposer();
        this.ui.error = null;
        this.ui.isAwaitingAnswer = true;
        this.notifyAndRender();
      } catch (error2) {
        this.resolveRuntimeError(error2);
        this.notifyAndRender();
      }
    }
    async handleLoginSubmit() {
      if (this.ui.isDestroyed) {
        return;
      }
      const login = this.dom.authLoginInput.value.trim();
      const password = this.dom.authPasswordInput.value;
      if (!login || !password) {
        return;
      }
      this.dom.authPasswordInput.value = "";
      try {
        await this.controller.submitLogin({ login, password });
      } catch {
      }
      this.notifyAndRender();
    }
    async handleOptionSelect(questionRef, optionId, optionLabel) {
      if (this.ui.isDestroyed || this.ui.isAwaitingAnswer || this.chatView.kind === "historical") {
        return;
      }
      try {
        const result = await this.controller.sendMessage({
          content: [optionLabel],
          meta: { question_ref: questionRef, selected: [optionId] }
        });
        if (!result.ok) {
          this.ui.isAwaitingAnswer = false;
          this.ui.error = null;
          this.notifyAndRender();
          return;
        }
        this.chatView = { kind: "live" };
        this.historicalTranscript = [];
        this.clearDraftComposer();
        this.ui.error = null;
        this.ui.isAwaitingAnswer = true;
        this.notifyAndRender();
      } catch (error2) {
        this.resolveRuntimeError(error2);
        this.notifyAndRender();
      }
    }
    async handleQuestionFormSubmit(form) {
      if (this.ui.isDestroyed || this.ui.isAwaitingAnswer || this.chatView.kind === "historical") {
        return;
      }
      const questionRef = form.dataset.questionRef;
      if (!questionRef) {
        return;
      }
      const answers = {};
      for (const element2 of Array.from(form.elements)) {
        if (!(element2 instanceof HTMLInputElement || element2 instanceof HTMLSelectElement)) {
          continue;
        }
        if (!element2.name) {
          continue;
        }
        const questionType = element2.getAttribute("data-question-type");
        const value = questionType === "boolean" && element2 instanceof HTMLInputElement ? element2.checked : element2.value.trim();
        if (element2.required && (value === "" || value === false)) {
          return;
        }
        answers[element2.name] = value;
      }
      if (Object.keys(answers).length === 0) {
        return;
      }
      const summary = Object.values(answers).map((value) => String(value)).filter((value) => value.length > 0).join("\n") || "Submitted answers";
      try {
        const result = await this.controller.sendMessage({
          content: [summary],
          meta: { question_ref: questionRef, answers }
        });
        if (!result.ok) {
          this.ui.isAwaitingAnswer = false;
          this.ui.error = null;
          this.notifyAndRender();
          return;
        }
        this.chatView = { kind: "live" };
        this.historicalTranscript = [];
        this.clearDraftComposer();
        this.ui.error = null;
        this.ui.isAwaitingAnswer = true;
        this.notifyAndRender();
      } catch (error2) {
        this.resolveRuntimeError(error2);
        this.notifyAndRender();
      }
    }
    async handleTranscriptClick(event) {
      const downloadButton = event.target.closest("[data-download-file-ref]");
      if (downloadButton) {
        event.preventDefault();
        const fileRef = downloadButton.dataset.downloadFileRef;
        const messageId = downloadButton.dataset.messageId;
        if (!downloadButton.disabled && fileRef && messageId) {
          await this.downloadGeneratedFile(messageId, fileRef);
        }
        return;
      }
      const retryBtn = event.target.closest("[data-retry-msg-id]");
      if (retryBtn) {
        const msgId = retryBtn.dataset.retryMsgId;
        if (msgId) {
          const result = await this.controller.retryMessage(msgId);
          this.ui.isAwaitingAnswer = Boolean(result?.ok);
          this.ui.error = null;
          this.notifyAndRender();
        }
        return;
      }
      const btn = event.target.closest(".cortex-widget__question-option");
      if (!btn || btn.disabled) return;
      const questionRef = btn.dataset.questionRef ?? btn.dataset.questionId;
      const { optionId } = btn.dataset;
      const optionLabel = btn.textContent ?? "";
      if (questionRef && optionId) {
        await this.handleOptionSelect(questionRef, optionId, optionLabel);
      }
    }
    /**
     * Download one generated file of a live answer. The descriptor is resolved
     * again from the transcript (never from DOM or message URLs); only an
     * available assistant file of that answer reaches client.downloadFile().
     */
    async downloadGeneratedFile(messageId, fileRef) {
      if (this.ui.isDestroyed || this.chatView.kind === "historical") {
        return;
      }
      const message = this.liveChatState.transcript.find((candidate) => candidate.id === messageId);
      const attachment = message ? findGeneratedFile(message, fileRef) : null;
      if (!attachment || attachment.state !== "available") {
        return;
      }
      if (this.ui.fileDownloads.get(fileRef)?.status === "downloading") {
        return;
      }
      const client = this.client;
      if (typeof client.downloadFile !== "function") {
        this.setFileDownload(fileRef, {
          status: "failed",
          error: { code: "downloads_unavailable", message: "Downloads are unavailable for the current client." },
          retryable: false
        });
        this.notifyAndRender();
        return;
      }
      this.setFileDownload(fileRef, { status: "downloading", error: null, retryable: false });
      this.notifyAndRender();
      try {
        const blob = await client.downloadFile(fileRef);
        if (this.ui.isDestroyed || this.client !== client) {
          return;
        }
        if (!(blob instanceof Blob)) {
          throw createWidgetError("file_download_failed", "Download did not return file contents.");
        }
        this.saveBlob(blob, safeDownloadFilename(attachment.fileName));
        this.setFileDownload(fileRef, null);
      } catch (error2) {
        if (this.ui.isDestroyed || this.client !== client) {
          return;
        }
        const widgetError = toWidgetError(error2, "file_download_failed", "File download failed");
        this.setFileDownload(fileRef, {
          status: "failed",
          error: widgetError,
          retryable: isRetryableFileError(error2, widgetError)
        });
        this.options.onError?.(error2);
      }
      this.notifyAndRender();
    }
    setFileDownload(fileRef, download) {
      const next = new Map(this.ui.fileDownloads);
      if (download) next.set(fileRef, download);
      else next.delete(fileRef);
      this.ui.fileDownloads = next;
    }
    // Save a downloaded Blob through a short-lived object URL; no server URL is ever used.
    saveBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      anchor.rel = "noopener";
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      const timer = window.setTimeout(() => {
        this.pendingDownloadUrls.delete(url);
        URL.revokeObjectURL(url);
      }, DOWNLOAD_URL_REVOKE_DELAY_MS);
      this.pendingDownloadUrls.set(url, timer);
    }
    setOpen(nextOpen) {
      if (this.options.mode === "embedded" || this.ui.isDestroyed) {
        return;
      }
      this.ui.isOpen = nextOpen;
      if (nextOpen) {
        void this.ensureConnected().catch((error2) => {
          this.resolveRuntimeError(error2);
          this.notifyAndRender();
        });
      }
      this.notifyAndRender();
    }
    handleHistoryError(error2, code2, message) {
      if (this.ui.isDestroyed) {
        return;
      }
      this.ui.error = toWidgetError(error2, code2, message);
      this.options.onError?.(error2);
      this.notifyAndRender();
    }
    resolveRuntimeError(error2) {
      this.ui.isAwaitingAnswer = false;
      this.ui.isTyping = false;
      this.ui.isUploading = false;
      this.ui.error = toWidgetError(error2, "widget_runtime_error", "Widget runtime error");
      this.options.onError?.(error2);
    }
    extractRuntimeChatTitle(message) {
      const candidates = [
        this.readUnknownPath(message, ["payload", "meta", "chat_title"]),
        this.readUnknownPath(message, ["meta", "chat_title"]),
        this.readUnknownPath(message, ["payload", "payload", "meta", "chat_title"])
      ];
      for (const candidate of candidates) {
        if (typeof candidate !== "string") {
          continue;
        }
        const trimmed = candidate.trim();
        if (trimmed) {
          return trimmed.slice(0, MAX_RUNTIME_CHAT_TITLE_LENGTH);
        }
      }
      return null;
    }
    readUnknownPath(value, path) {
      let current = value;
      for (const key of path) {
        if (!current || typeof current !== "object" || !(key in current)) {
          return void 0;
        }
        current = current[key];
      }
      return current;
    }
  };

  // src/widget.ts
  function createWidgetHandle(args) {
    return new ChatWidget(args).mount();
  }

  // src/mount.ts
  function callOnError(options, error2) {
    options.onError?.(error2);
  }
  function isHTMLElement(value) {
    return typeof HTMLElement !== "undefined" && value instanceof HTMLElement;
  }
  function assertBrowserEnvironment(options) {
    if (typeof window === "undefined" || typeof document === "undefined") {
      const error2 = createWidgetError("browser_unsupported", "Cortex Chat Widget requires a browser environment.");
      callOnError(options, error2);
      throw error2;
    }
    if (typeof HTMLElement === "undefined") {
      const error2 = createWidgetError("browser_unsupported", "HTMLElement is unavailable in the current environment.");
      callOnError(options, error2);
      throw error2;
    }
  }
  function resolveOptions(targetOrOptions, maybeOptions) {
    const baseOptions = typeof targetOrOptions === "string" || isHTMLElement(targetOrOptions) ? { ...maybeOptions, target: targetOrOptions } : { ...targetOrOptions ?? {} };
    if (!baseOptions.apiKey) {
      const error2 = createWidgetError("missing_api_key", "Cortex Chat Widget requires apiKey.");
      callOnError(baseOptions, error2);
      throw error2;
    }
    return {
      ...baseOptions,
      apiKey: baseOptions.apiKey,
      authUrl: baseOptions.authUrl,
      controlPlaneUrl: baseOptions.controlPlaneUrl,
      target: baseOptions.target,
      historyTarget: baseOptions.historyTarget,
      theme: baseOptions.theme,
      client: baseOptions.client,
      onReady: baseOptions.onReady,
      onStateChange: baseOptions.onStateChange,
      onError: baseOptions.onError,
      mode: baseOptions.mode ?? "floating",
      position: baseOptions.position ?? "bottom-right",
      title: baseOptions.title ?? "Ask Cortex",
      subtitle: baseOptions.subtitle ?? "Your Digital Worker is here to help.",
      placeholder: baseOptions.placeholder ?? "Write your message...",
      launcherLabel: baseOptions.launcherLabel ?? "Ask Cortex",
      initialOpen: baseOptions.initialOpen ?? false,
      debug: baseOptions.debug
    };
  }
  function resolveMountTarget(options) {
    if (options.mode === "embedded") {
      if (!options.target) {
        throw createWidgetError("missing_target", "Embedded mode requires a target element or selector.");
      }
    }
    let historyTarget;
    if (options.mode === "embedded" && options.historyTarget) {
      if (!options.controlPlaneUrl) {
        throw createWidgetError(
          "missing_control_plane_url",
          "historyTarget requires controlPlaneUrl in embedded mode."
        );
      }
      if (typeof options.historyTarget === "string") {
        const historyElement = document.querySelector(options.historyTarget);
        if (!isHTMLElement(historyElement)) {
          throw createWidgetError("history_target_not_found", `History target selector not found: ${options.historyTarget}`);
        }
        historyTarget = historyElement;
      } else if (isHTMLElement(options.historyTarget)) {
        historyTarget = options.historyTarget;
      } else {
        throw createWidgetError("history_target_not_found", "historyTarget must be a selector or HTMLElement.");
      }
    }
    if (typeof options.target === "string") {
      const targetElement = document.querySelector(options.target);
      if (!isHTMLElement(targetElement)) {
        throw createWidgetError("target_not_found", `Target selector not found: ${options.target}`);
      }
      return {
        mountTarget: targetElement,
        targetElement,
        historyTarget
      };
    }
    if (isHTMLElement(options.target)) {
      return {
        mountTarget: options.target,
        targetElement: options.target,
        historyTarget
      };
    }
    return {
      mountTarget: document.body,
      historyTarget
    };
  }
  function createClient(options) {
    if (options.client) {
      return options.client;
    }
    const client = new CortexBrowserClient({
      apiKey: options.apiKey,
      workerRef: options.workerRef,
      authUrl: options.authUrl,
      debug: options.debug,
      onMessage: () => {
      }
    });
    return client;
  }
  function mountCortexChat(targetOrOptions, maybeOptions) {
    const partialOptions = typeof targetOrOptions === "object" && targetOrOptions !== null && !isHTMLElement(targetOrOptions) ? targetOrOptions : maybeOptions ?? {};
    assertBrowserEnvironment(partialOptions);
    const options = resolveOptions(targetOrOptions, maybeOptions);
    const { mountTarget, historyTarget } = resolveMountTarget(options);
    void mountTarget;
    if (typeof HTMLElement.prototype.attachShadow !== "function") {
      const error2 = createWidgetError("shadow_dom_unsupported", "Cortex Chat Widget requires Shadow DOM support.");
      callOnError(options, error2);
      throw error2;
    }
    const dom = createWidgetDom(options);
    return createWidgetHandle({
      options,
      dom,
      mountTarget,
      historyTarget,
      createClient: () => createClient(options)
    });
  }

  // src/loader.ts
  function parseBoolean(value) {
    if (value === void 0) {
      return void 0;
    }
    return value === "true" || value === "1";
  }
  function buildOptionsFromScript(script) {
    const dataset = script.dataset;
    return {
      apiKey: dataset.apiKey ?? "",
      workerRef: dataset.workerRef,
      mode: dataset.mode === "embedded" ? "embedded" : "floating",
      target: dataset.target,
      historyTarget: dataset.historyTarget,
      authUrl: dataset.authUrl,
      controlPlaneUrl: dataset.controlPlaneUrl,
      title: dataset.title,
      subtitle: dataset.subtitle,
      placeholder: dataset.placeholder,
      launcherLabel: dataset.launcherLabel,
      position: dataset.position === "bottom-left" ? "bottom-left" : "bottom-right",
      initialOpen: parseBoolean(dataset.initialOpen),
      theme: {
        accentColor: dataset.accentColor,
        backgroundColor: dataset.backgroundColor,
        textColor: dataset.textColor,
        borderRadius: dataset.borderRadius
      }
    };
  }
  window.CortexChatWidget = { mountCortexChat };
  var currentScript = document.currentScript;
  if (!(currentScript instanceof HTMLScriptElement)) {
    throw new Error("Cortex Chat Widget loader could not resolve document.currentScript.");
  }
  mountCortexChat(buildOptionsFromScript(currentScript));
})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
//# sourceMappingURL=loader.js.map
