import { Router } from "express";
import { neo4jDriver } from "../Config/Neo4jConnection.js";

const router = Router();

router.get("/:candidateId", async (request, response) => {
  const candidateId = request.params.candidateId;
  const session = neo4jDriver.session();

  try {
    const result = await session.run(
      `
      MATCH (candidate:Candidate {id: $candidateId})
      MATCH (company:Company)-[:POSTED]->(job:Job {status: "PUBLISHED"})
      MATCH (job)-[requirement:REQUIRES_SKILL]->(skill:Skill)

      OPTIONAL MATCH (candidate)-[candidateSkill:HAS_SKILL]->(skill)

      WITH
        job,
        company,
        sum(
          CASE
            WHEN candidateSkill IS NULL THEN 0
            ELSE coalesce(requirement.weight, 0)
          END
        ) AS matchedWeight,
        sum(coalesce(requirement.weight, 0)) AS totalWeight,
        collect(
          CASE
            WHEN candidateSkill IS NOT NULL THEN skill.name
          END
        ) AS matchedSkills,
        collect(
          CASE
            WHEN candidateSkill IS NULL THEN skill.name
          END
        ) AS missingSkills

      RETURN
        job.id AS jobId,
        job.title AS title,
        company.name AS company,
        CASE
          WHEN totalWeight > 0
          THEN round(100.0 * matchedWeight / totalWeight, 1)
          ELSE 0.0
        END AS matchPercentage,
        matchedSkills,
        missingSkills
      ORDER BY matchPercentage DESC, jobId ASC
      LIMIT 20
      `,
      { candidateId },
    );

    const recommendations = result.records.map((record) => ({
      jobId: record.get("jobId"),
      title: record.get("title"),
      company: record.get("company"),
      matchPercentage: record.get("matchPercentage"),
      matchedSkills: record.get("matchedSkills"),
      missingSkills: record.get("missingSkills"),
    }));

    response.status(200).json({ recommendations });
  } catch (error) {
    console.error("Greška pri učitavanju preporuka:", error);

    response.status(500).json({
      message: "Preporuke trenutno nisu dostupne.",
    });
  } finally {
    await session.close();
  }
});

export default router;