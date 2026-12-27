// Početni JobMatch graf.
// MERGE omogućava bezbedno višestruko pokretanje bez dupliranja podataka.

MERGE (markoUser:User {id: "user-marko"})
ON CREATE SET
  markoUser.email = "marko.petrovic@example.com",
  markoUser.name = "Marko Petrović",
  markoUser.role = "CANDIDATE",
  markoUser.createdAt = datetime()

MERGE (marko:Candidate {id: "candidate-marko"})
ON CREATE SET
  marko.fullName = "Marko Petrović",
  marko.headline = "Frontend Developer",
  marko.yearsOfExperience = 2,
  marko.openToWork = true

MERGE (markoUser)-[:HAS_CANDIDATE_PROFILE]->(marko)


MERGE (belgrade:Location {id: "location-belgrade"})
ON CREATE SET
  belgrade.name = "Beograd",
  belgrade.country = "Srbija"

MERGE (informationTechnology:Industry {id: "industry-it"})
ON CREATE SET
  informationTechnology.name = "Informacione tehnologije"


MERGE (react:Skill {id: "skill-react"})
ON CREATE SET react.name = "React"

MERGE (typeScript:Skill {id: "skill-typescript"})
ON CREATE SET typeScript.name = "TypeScript"

MERGE (docker:Skill {id: "skill-docker"})
ON CREATE SET docker.name = "Docker"


MERGE (marko)-[markoReact:HAS_SKILL]->(react)
ON CREATE SET
  markoReact.level = "ADVANCED",
  markoReact.yearsOfExperience = 2

MERGE (marko)-[markoTypeScript:HAS_SKILL]->(typeScript)
ON CREATE SET
  markoTypeScript.level = "INTERMEDIATE",
  markoTypeScript.yearsOfExperience = 1

MERGE (marko)-[markoDocker:HAS_SKILL]->(docker)
ON CREATE SET
  markoDocker.level = "BEGINNER",
  markoDocker.yearsOfExperience = 1


MERGE (techNova:Company {id: "company-technova"})
ON CREATE SET
  techNova.name = "TechNova",
  techNova.description = "Kompanija za razvoj web aplikacija",
  techNova.size = "51-200",
  techNova.website = "https://technova.example"

MERGE (techNova)-[:LOCATED_IN]->(belgrade)
MERGE (techNova)-[:BELONGS_TO]->(informationTechnology)


MERGE (frontendJob:Job {id: "job-frontend-react"})
ON CREATE SET
  frontendJob.title = "Frontend Developer (React)",
  frontendJob.description = "Razvoj modernih React aplikacija u timu.",
  frontendJob.status = "PUBLISHED",
  frontendJob.employmentType = "FULL_TIME",
  frontendJob.workMode = "HYBRID",
  frontendJob.salaryMin = 1500,
  frontendJob.salaryMax = 2200,
  frontendJob.publishedAt = datetime()

MERGE (techNova)-[:POSTED]->(frontendJob)
MERGE (frontendJob)-[:LOCATED_IN]->(belgrade)


MERGE (anaUser:User {id: "user-ana"})
ON CREATE SET
  anaUser.email = "ana.jovanovic@technova.example",
  anaUser.name = "Ana Jovanović",
  anaUser.role = "EMPLOYER",
  anaUser.createdAt = datetime()

MERGE (ana:Employer {id: "employer-ana"})
ON CREATE SET
  ana.fullName = "Ana Jovanović",
  ana.position = "HR Manager"

MERGE (anaUser)-[:HAS_EMPLOYER_PROFILE]->(ana)
MERGE (ana)-[:MANAGES]->(techNova)

MERGE (frontendJob)-[jobReact:REQUIRES_SKILL]->(react)
ON CREATE SET
  jobReact.mandatory = true,
  jobReact.weight = 5

MERGE (frontendJob)-[jobTypeScript:REQUIRES_SKILL]->(typeScript)
ON CREATE SET
  jobTypeScript.mandatory = true,
  jobTypeScript.weight = 4

MERGE (frontendJob)-[jobDocker:REQUIRES_SKILL]->(docker)
ON CREATE SET
  jobDocker.mandatory = false,
  jobDocker.weight = 2


RETURN marko, techNova, frontendJob;