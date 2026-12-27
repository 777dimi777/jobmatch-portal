// Kandidat dodaje novu veštinu ili menja nivo postojeće veštine.

MATCH (candidate:Candidate {id: $candidateId})
MATCH (skill:Skill {id: $skillId})

WHERE $level IN ["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"]
  AND $yearsOfExperience >= 0

MERGE (candidate)-[hasSkill:HAS_SKILL]->(skill)

ON CREATE SET
  hasSkill.level = $level,
  hasSkill.yearsOfExperience = $yearsOfExperience,
  hasSkill.addedAt = datetime(),
  hasSkill.updatedAt = datetime()

ON MATCH SET
  hasSkill.level = $level,
  hasSkill.yearsOfExperience = $yearsOfExperience,
  hasSkill.updatedAt = datetime()

RETURN
  candidate.fullName AS kandidat,
  skill.name AS vestina,
  hasSkill.level AS nivo,
  hasSkill.yearsOfExperience AS godine_iskustva,
  hasSkill.updatedAt AS poslednja_izmena;