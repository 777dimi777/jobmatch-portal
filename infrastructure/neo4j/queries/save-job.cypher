// Kandidat čuva aktivan oglas za kasnije.

MATCH (candidate:Candidate {id: $candidateId})
MATCH (job:Job {id: $jobId, status: "PUBLISHED"})

MERGE (candidate)-[saved:SAVED]->(job)

ON CREATE SET
  saved.savedAt = datetime()

RETURN
  candidate.fullName AS kandidat,
  job.title AS sacuvan_posao,
  saved.savedAt AS datum_cuvanja;