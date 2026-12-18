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
  application.appliedAt AS appliedAt;