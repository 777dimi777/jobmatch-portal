// Preporuke za kandidata čiji ID dobijamo kroz parametar.
MATCH (candidate:Candidate {id: $candidateId})
MATCH (company:Company)-[:POSTED]->(job:Job {status: "PUBLISHED"})
MATCH (job)-[requirement:REQUIRES_SKILL]->(requiredSkill:Skill)

OPTIONAL MATCH (candidate)-[candidateSkill:HAS_SKILL]->(requiredSkill)

WITH
  job,
  company,
  sum(
    CASE
      WHEN candidateSkill IS NULL THEN 0
      ELSE requirement.weight
    END
  ) AS matchedWeight,
  sum(requirement.weight) AS totalWeight,
  count(requiredSkill) AS requiredSkillCount,
  count(
    CASE
      WHEN candidateSkill IS NOT NULL THEN 1
    END
  ) AS matchingSkillCount,
  collect(
    CASE
      WHEN candidateSkill IS NOT NULL THEN requiredSkill.name
    END
  ) AS matchedSkills,
  collect(
    CASE
      WHEN candidateSkill IS NULL THEN requiredSkill.name
    END
  ) AS missingSkills

RETURN
  job.title AS posao,
  company.name AS kompanija,
  matchingSkillCount AS broj_poklopljenih_vestina,
  requiredSkillCount AS broj_trazenih_vestina,
  round(100.0 * matchedWeight / totalWeight, 1) AS procenat_poklapanja,
  matchedSkills AS poklopljene_vestine,
  missingSkills AS nedostajuce_vestine

ORDER BY procenat_poklapanja DESC, broj_poklopljenih_vestina DESC;