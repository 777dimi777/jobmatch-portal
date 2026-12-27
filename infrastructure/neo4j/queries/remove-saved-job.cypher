// Kandidat uklanja sačuvan oglas sa svog profila.
// Briše se samo SAVED veza, ne i Job čvor.

MATCH (candidate:Candidate {id: $candidateId})
      -[saved:SAVED]->
      (job:Job {id: $jobId})

DELETE saved

RETURN
  candidate.fullName AS kandidat,
  job.title AS uklonjen_sacuvan_posao;