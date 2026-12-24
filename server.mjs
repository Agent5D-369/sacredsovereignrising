import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const lifetime = 45 * 60_000;
const rooms = new Map();
const allowed = new Set(["https://sacredsovereignrising.com"]);
if (process.env.SSR_TEST_ORIGIN) allowed.add(process.env.SSR_TEST_ORIGIN);
const token = () => randomBytes(24).toString("base64url");
const valid = value => typeof value === "string" && /^[A-Za-z0-9_-]{32}$/.test(value);
const validPost = /^(?:fb-switch-(?:(?:launch|followup)-(?:en|es)|reel-en)|qa-switch)$/;
let windowStart = 0;
let creations = 0;
const totals = {
  solo: {invited: 0, joined: 0, finished: 0},
  direct: {invited: 0, joined: 0, finished: 0},
};

function milestone(room, stage) {
  totals[room.source][stage]++;
  console.log(JSON.stringify({
    event: "ssr_pair_funnel", stage, source: room.source, post: room.post, cohort: room.cohort, totals,
  }));
}

function clean() {
  const now = Date.now();
  for (const [id, room] of rooms) {
    if (now >= room.expires) rooms.delete(id);
  }
  if (now - windowStart > 60_000) {
    windowStart = now;
    creations = 0;
  }
}
setInterval(clean, 60_000).unref();

function state(room, who) {
  const partner = 1 - who;
  return {
    phase: room.phase,
    seat: room.phase === 1 || room.phase === 2 ? (who === room.phase - 1 ? "quiet" : "push") : null,
    ready: room.ready[who],
    otherReady: room.ready[partner],
  };
}

function act(input) {
  clean();
  if (input.action === "create") {
    if (input.consent !== true) return [400, {error: "consent"}];
    if (rooms.size >= 128 || creations >= 30) return [429, {error: "busy"}];
    const id = token();
    const room = {invite: token(), keys: [token(), null], expires: Date.now() + lifetime,
                  phase: 0, ready: [false, false],
                  source: input.source === "solo" ? "solo" : "direct",
                  post: typeof input.post === "string" && validPost.test(input.post) ? input.post : "unattributed",
                  cohort: new Date().toISOString().slice(0, 10)};
    rooms.set(id, room);
    creations++;
    milestone(room, "invited");
    return [201, {id, invite: room.invite, key: room.keys[0], ...state(room, 0)}];
  }

  const room = valid(input.id) && rooms.get(input.id);
  if (!room) return [404, {error: "ended"}];
  if (input.action === "join") {
    if (input.consent !== true || !valid(input.guestKey) || !valid(input.invite) ||
        input.invite !== room.invite) return [404, {error: "ended"}];
    if (room.keys[1] && room.keys[1] !== input.guestKey) return [409, {error: "taken"}];
    if (!room.keys[1]) {
      room.keys[1] = input.guestKey;
      room.phase = 1;
      milestone(room, "joined");
    }
    return [200, {id: input.id, key: room.keys[1], ...state(room, 1)}];
  }
  const who = valid(input.key) ? room.keys.indexOf(input.key) : -1;
  if (who < 0) return [404, {error: "ended"}];

  switch (input.action) {
    case "status":
      return [200, state(room, who)];
    case "ready":
      if ((room.phase === 1 || room.phase === 2) && input.phase === room.phase) {
        room.ready[who] = true;
        if (room.ready.every(Boolean)) {
          room.phase++;
          room.ready = [false, false];
          if (room.phase === 3) milestone(room, "finished");
        }
      }
      return [200, state(room, who)];
    case "leave":
      rooms.delete(input.id);
      return [200, {phase: "closed"}];
    default:
      return [400, {error: "invalid"}];
  }
}

function json(response, status, value) {
  response.writeHead(status, {"Content-Type": "application/json; charset=utf-8"});
  response.end(JSON.stringify(value));
}

const server = createServer({requestTimeout: 8_000, headersTimeout: 5_000}, async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  if (request.url === "/health" && request.method === "GET") return json(response, 200, {ok: true});
  if (request.url !== "/v1/room") return json(response, 404, {error: "missing"});
  const origin = request.headers.origin;
  if (!allowed.has(origin)) return json(response, 403, {error: "origin"});
  response.setHeader("Access-Control-Allow-Origin", origin);
  response.setHeader("Vary", "Origin");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "content-type");
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    return response.end();
  }
  if (request.method !== "POST" || request.headers["content-type"] !== "application/json") {
    return json(response, 405, {error: "invalid"});
  }
  try {
    let length = 0;
    const chunks = [];
    for await (const chunk of request) {
      length += chunk.length;
      if (length > 1024) {
        json(response, 413, {error: "size"});
        return;
      }
      chunks.push(chunk);
    }
    const input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!input || Array.isArray(input) || typeof input !== "object") {
      return json(response, 400, {error: "invalid"});
    }
    const [status, payload] = act(input);
    return json(response, status, payload);
  } catch {
    if (!response.headersSent) return json(response, 400, {error: "invalid"});
  }
});
server.maxHeadersCount = 32;
server.keepAliveTimeout = 5_000;
server.listen(Number(process.env.PORT || 8080), "0.0.0.0");
