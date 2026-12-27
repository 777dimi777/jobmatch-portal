// Vraća aktivne oglase koje je kandidat sačuvao za kasnije.

MATCH (candidate:Candidate {id: $candidateId})
      -[saved:SAVED]->
      (job:Job {status: "PUBLISHED"})

MATCH (company:Company)-[:POSTED]->(job)

OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)

RETURN
  job.id AS jobId,
  job.title AS posao,
  company.name AS kompanija,
  coalesce(location.name, "Nije navedeno") AS lokacija,
  job.workMode AS nacinRada,
  job.employmentType AS tipZaposlenja,
  job.salaryMin AS minimalnaPlata,
  job.salaryMax AS maksimalnaPlata,
  saved.savedAt AS datumCuvanja

ORDER BY saved.savedAt DESC
SKIP $skip
LIMIT $limit;