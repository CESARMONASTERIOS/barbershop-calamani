import assert from "node:assert/strict";
import test from "node:test";
import {
  clearAdminSession,
  createAdminSession,
  requireAdmin,
} from "../src/auth/admin-session.js";

function createResponse() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    clearCookie() {},
  };
}

test("admin sessions accept a bearer token and can be revoked", () => {
  const token = createAdminSession();
  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = createResponse();
  let nextCalled = false;

  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, true);

  clearAdminSession(req, res);
  nextCalled = false;
  requireAdmin(req, res, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { error: "Inicia sesión como administrador." });
});

test("admin sessions reject malformed bearer tokens", () => {
  const req = { headers: { authorization: "Bearer not-a-session-token" } };
  const res = createResponse();
  let nextCalled = false;

  requireAdmin(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 401);
});
