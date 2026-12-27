// Pretraga objavljenih oglasa preko full-text indeksa.

CALL db.index.fulltext.queryNodes("job_fulltext_search", $searchText)
YIELD node AS job, score

WHERE job:Job AND job.status = "PUBLISHED"

MATCH (company:Company)-[:POSTED]->(job)
OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)

RETURN
  job.id AS jobId,
  job.title AS posao,
  company.name AS kompanija,
  coalesce(location.name, "Nije navedeno") AS lokacija,
  job.workMode AS nacinRada,
  score AS relevantnost

ORDER BY relevantnost DESC, jobId ASC
SKIP $skip
LIMIT $limit;