// Kandidat uklanja jednu veštinu sa svog profila.
// Briše se samo HAS_SKILL veza, a ne globalni Skill čvor.

MATCH (candidate:Candidate {id: $candidateId})
      -[hasSkill:HAS_SKILL]->
      (skill:Skill {id: $skillId})

DELETE hasSkill

RETURN
  candidate.fullName AS kandidat,
  skill.name AS uklonjena_vestina;