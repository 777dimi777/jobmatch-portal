// Poslodavac menja status prijave samo za oglas svoje kompanije.

MATCH (employer:Employer {id: $employerId})
      -[:MANAGES]->
      (company:Company)
      -[:POSTED]->
      (job:Job {id: $jobId})

MATCH (candidate:Candidate {id: $candidateId})
      -[application:APPLIED_TO]->
      (job)

WHERE application.status = $expectedStatus
  AND $newStatus IN ["REVIEWING", "INTERVIEW", "REJECTED", "ACCEPTED"]

SET
  application.status = $newStatus,
  application.updatedAt = datetime(),
  application.statusChangedAt = datetime()

RETURN
  application.id AS applicationId,
  candidate.fullName AS kandidat,
  job.title AS posao,
  company.name AS kompanija,
  application.status AS noviStatus,
  application.statusChangedAt AS vremePromene;