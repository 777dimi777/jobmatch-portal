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

export default router;