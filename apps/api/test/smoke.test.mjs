import test from "node:test";
import assert from "node:assert/strict";

const baseUrl = "http://localhost:4000";

test("API health ruta odgovara", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.service, "jobmatch-api");
  assert.equal(body.status, "ok");
});

test("API može da se poveže sa Neo4j bazom", async () => {
  const response = await fetch(`${baseUrl}/api/health/neo4j`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.service, "neo4j");
  assert.equal(body.status, "ok");
});

test("Nepostojeći kandidat nema veštine", async () => {
  const response = await fetch(
    `${baseUrl}/api/candidates/nepostojeci-test-kandidat/skills`,
  );
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(body.skills, []);
});

test("Pretraga bez teksta vraća grešku", async () => {
  const response = await fetch(`${baseUrl}/api/jobs/search`);
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.equal(body.message, "Parametar q je obavezan.");
});

test("Nepostojeći endpoint vraća 404", async () => {
  const response = await fetch(`${baseUrl}/api/nepostojeca-ruta`);

  assert.equal(response.status, 404);
});