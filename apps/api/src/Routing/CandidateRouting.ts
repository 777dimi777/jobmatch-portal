import { Router } from "express";
import neo4j from "neo4j-driver";
import { neo4jDriver } from "../Config/Neo4jConnection.js";

const router = Router();

router.get("/:candidateId/skills", async (request, response) => {
  const candidateId = request.params.candidateId;
  const session = neo4jDriver.session();

  try {
    const result = await session.run(
      `
      MATCH (candidate:Candidate {id: $candidateId})
            -[hasSkill:HAS_SKILL]->
            (skill:Skill)

      RETURN
        skill.id AS skillId,
        skill.name AS name,
        hasSkill.level AS level,
        hasSkill.yearsOfExperience AS yearsOfExperience
      ORDER BY name ASC
      `,
      { candidateId },
    );

    const skills = result.records.map((record) => {
      const years = record.get("yearsOfExperience");

      return {
        skillId: record.get("skillId"),
        name: record.get("name"),
        level: record.get("level"),
        yearsOfExperience: neo4j.isInt(years) ? years.toNumber() : years,
      };
    });

    response.status(200).json({ skills });
  } catch (error) {
    console.error("Greška pri učitavanju veština:", error);

    response.status(500).json({
      message: "Veštine trenutno nisu dostupne.",
    });
  } finally {
    await session.close();
  }
});
router.get("/:candidateId/applications", async (request, response) => {
  const candidateId = request.params.candidateId;
  const session = neo4jDriver.session();

  try {
    const result = await session.run(
      `
      MATCH (candidate:Candidate {id: $candidateId})
            -[application:APPLIED_TO]->
            (job:Job)

      MATCH (company:Company)-[:POSTED]->(job)

      OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)

      RETURN
        application.id AS applicationId,
        application.status AS status,
        application.appliedAt AS appliedAt,
        job.id AS jobId,
        job.title AS title,
        company.name AS company,
        location.name AS location

      ORDER BY application.appliedAt DESC, jobId ASC
      LIMIT 20
      `,
      { candidateId },
    );

    const applications = result.records.map((record) => {
      const appliedAt = record.get("appliedAt");

      return {
        applicationId: record.get("applicationId"),
        status: record.get("status"),
        appliedAt: appliedAt ? appliedAt.toString() : null,
        jobId: record.get("jobId"),
        title: record.get("title"),
        company: record.get("company"),
        location: record.get("location"),
      };
    });

    response.status(200).json({ applications });
  } catch (error) {
    console.error("Greška pri učitavanju prijava:", error);

    response.status(500).json({
      message: "Prijave trenutno nisu dostupne.",
    });
  } finally {
    await session.close();
  }
});
router.post("/:candidateId/applications", async (request, response) => {
  const candidateId = request.params.candidateId;
  const { jobId, note } = request.body ?? {};

  if (typeof jobId !== "string" || jobId.trim() === "") {
    response.status(400).json({
      message: "jobId je obavezan.",
    });
    return;
  }

  if (note !== undefined && typeof note !== "string") {
    response.status(400).json({
      message: "Poruka mora biti tekst.",
    });
    return;
  }

  const session = neo4jDriver.session();

  try {
    const result = await session.run(
      `
      MATCH (candidate:Candidate {id: $candidateId})
      MATCH (job:Job {id: $jobId, status: "PUBLISHED"})

      MERGE (candidate)-[application:APPLIED_TO]->(job)

      ON CREATE SET
        application.id = randomUUID(),
        application.status = "APPLIED",
        application.note = $note,
        application.appliedAt = datetime(),
        application.updatedAt = datetime()

      RETURN
        application.id AS applicationId,
        application.status AS status,
        application.appliedAt AS appliedAt
      `,
      {
        candidateId,
        jobId: jobId.trim(),
        note: note ?? "",
      },
    );

    if (result.records.length === 0) {
      response.status(404).json({
        message: "Kandidat ili objavljeni oglas nije pronađen.",
      });
      return;
    }

    const record = result.records[0];
    const appliedAt = record.get("appliedAt");

    response.status(200).json({
      application: {
        applicationId: record.get("applicationId"),
        status: record.get("status"),
        appliedAt: appliedAt ? appliedAt.toString() : null,
      },
    });
  } catch (error) {
    console.error("Greška pri prijavi na posao:", error);

    response.status(500).json({
      message: "Prijava trenutno nije dostupna.",
    });
  } finally {
    await session.close();
  }
});
export default router;