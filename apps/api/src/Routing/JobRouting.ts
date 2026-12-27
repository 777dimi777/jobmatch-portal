import { Router } from "express";
import neo4j from "neo4j-driver";
import { neo4jDriver } from "../Config/Neo4jConnection.js";

const router = Router();

router.get("/search", async (request, response) => {
  const query = request.query.q;
  const pageValue = request.query.page ?? "1";

  if (typeof query !== "string" || query.trim().length === 0) {
    response.status(400).json({
      message: "Parametar q je obavezan.",
    });
    return;
  }

  if (
    typeof pageValue !== "string" ||
    !/^[1-9]\d*$/.test(pageValue) ||
    Number(pageValue) > 1000
  ) {
    response.status(400).json({
      message: "Stranica mora biti broj između 1 i 1000.",
    });
    return;
  }

  // Za početak prihvatamo reči i brojeve, bez posebnih
  // full-text operatora koje bi korisnik mogao slučajno uneti.
  const words = query.trim().match(/[\p{L}\p{N}]+/gu);

  if (!words || query.length > 100) {
    response.status(400).json({
      message: "Unesite tekst za pretragu do 100 znakova.",
    });
    return;
  }

  const searchText = words.join(" AND ");
  const page = Number(pageValue);
  const pageSize = 10;
  const skip = (page - 1) * pageSize;
  const session = neo4jDriver.session();

  try {
    const result = await session.run(
      `
      CALL db.index.fulltext.queryNodes("job_fulltext_search", $searchText)
      YIELD node AS job, score

      WHERE job:Job AND job.status = "PUBLISHED"

      MATCH (company:Company)-[:POSTED]->(job)
      OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)

      RETURN
        job.id AS jobId,
        job.title AS title,
        company.name AS company,
        location.name AS location,
        job.workMode AS workMode,
        score AS relevance

      ORDER BY relevance DESC, jobId ASC
      SKIP $skip
      LIMIT $limit
      `,
      {
        searchText,
        skip: neo4j.int(skip),
        limit: neo4j.int(pageSize),
      },
    );

    const jobs = result.records.map((record) => ({
      jobId: record.get("jobId"),
      title: record.get("title"),
      company: record.get("company"),
      location: record.get("location"),
      workMode: record.get("workMode"),
      relevance: record.get("relevance"),
    }));

    response.status(200).json({ page, pageSize, jobs });
  } catch (error) {
    console.error("Greška pri pretrazi poslova:", error);

    response.status(500).json({
      message: "Pretraga trenutno nije dostupna.",
    });
  } finally {
    await session.close();
  }
});

export default router;