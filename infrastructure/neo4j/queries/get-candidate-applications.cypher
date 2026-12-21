// Vraća prijave trenutno prijavljenog kandidata.
// API kasnije šalje candidateId, skip i limit kao parametre.

MATCH (candidate:Candidate {id: $candidateId})
      -[application:APPLIED_TO]->
      (job:Job)

MATCH (company:Company)-[:POSTED]->(job)

OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)

RETURN
  application.id AS applicationId,
  job.id AS jobId,
  job.title AS posao,
  company.name AS kompanija,
  coalesce(location.name, "Nije navedeno") AS lokacija,
  job.workMode AS nacinRada,
  application.status AS status,
  application.note AS poruka,
  application.appliedAt AS datumPrijave,
  application.updatedAt AS poslednjaIzmena

ORDER BY application.updatedAt DESC
SKIP $skip
LIMIT $limit;