// JobMatch Neo4j schema
// Constraints štite identitet čvorova i sprečavaju duplikate.

CREATE CONSTRAINT user_id_unique IF NOT EXISTS
FOR (user:User) REQUIRE user.id IS UNIQUE;

CREATE CONSTRAINT user_email_unique IF NOT EXISTS
FOR (user:User) REQUIRE user.email IS UNIQUE;

CREATE CONSTRAINT candidate_id_unique IF NOT EXISTS
FOR (candidate:Candidate) REQUIRE candidate.id IS UNIQUE;

CREATE CONSTRAINT employer_id_unique IF NOT EXISTS
FOR (employer:Employer) REQUIRE employer.id IS UNIQUE;

CREATE CONSTRAINT company_id_unique IF NOT EXISTS
FOR (company:Company) REQUIRE company.id IS UNIQUE;

CREATE CONSTRAINT job_id_unique IF NOT EXISTS
FOR (job:Job) REQUIRE job.id IS UNIQUE;

CREATE CONSTRAINT skill_id_unique IF NOT EXISTS
FOR (skill:Skill) REQUIRE skill.id IS UNIQUE;

CREATE CONSTRAINT skill_name_unique IF NOT EXISTS
FOR (skill:Skill) REQUIRE skill.name IS UNIQUE;

CREATE CONSTRAINT location_id_unique IF NOT EXISTS
FOR (location:Location) REQUIRE location.id IS UNIQUE;

CREATE CONSTRAINT industry_id_unique IF NOT EXISTS
FOR (industry:Industry) REQUIRE industry.id IS UNIQUE;


// Indeksi ubrzavaju filtre koje će portal stalno koristiti.

CREATE RANGE INDEX job_status_published_at IF NOT EXISTS
FOR (job:Job) ON (job.status, job.publishedAt);

CREATE RANGE INDEX job_employment_type IF NOT EXISTS
FOR (job:Job) ON (job.employmentType);

CREATE RANGE INDEX candidate_open_to_work IF NOT EXISTS
FOR (candidate:Candidate) ON (candidate.openToWork);


// Full-text indeksi služe za stvarnu pretragu oglasa i kompanija.

CREATE FULLTEXT INDEX job_fulltext_search IF NOT EXISTS
FOR (job:Job) ON EACH [job.title, job.description];

CREATE FULLTEXT INDEX company_fulltext_search IF NOT EXISTS
FOR (company:Company) ON EACH [company.name, company.description];