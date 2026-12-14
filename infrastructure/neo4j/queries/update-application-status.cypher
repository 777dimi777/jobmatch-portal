// Poslodavac prelazi prijavu iz statusa APPLIED u REVIEWING.

MATCH (candidate:Candidate {id: "candidate-marko"})
      -[application:APPLIED_TO]->
      (job:Job {id: "job-frontend-react"})

WHERE application.status = "APPLIED"

SET
  application.status = "REVIEWING",
  application.updatedAt = datetime(),
  application.statusChangedAt = datetime()

RETURN
  candidate.fullName AS kandidat,
  job.title AS posao,
  application.status AS novi_status,
  application.updatedAt AS vreme_izmene;