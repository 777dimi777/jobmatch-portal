// Kandidat Marko aplicira na Frontend Developer oglas.

MATCH (candidate:Candidate {id: "candidate-marko"})
MATCH (job:Job {id: "job-frontend-react"})

MERGE (candidate)-[application:APPLIED_TO]->(job)

ON CREATE SET
  application.id = "application-marko-frontend-react",
  application.status = "APPLIED",
  application.note = "Zainteresovan sam za ovu poziciju.",
  application.appliedAt = datetime(),
  application.updatedAt = datetime()

ON MATCH SET
  application.updatedAt = datetime()

RETURN
  candidate.fullName AS kandidat,
  job.title AS posao,
  application.status AS status,
  application.appliedAt AS datum_prijave;