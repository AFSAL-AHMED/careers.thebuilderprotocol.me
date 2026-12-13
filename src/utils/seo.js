const JOB_SCHEMA_ID = 'tbp-job-posting-schema';

/**
 * Dynamically injects or removes a JobPosting JSON-LD script tag in document.head.
 * Skips injection for custom Open Builder Pitches that aren't standard job postings.
 */
export function syncJobPostingSchema(job) {
  const existing = document.getElementById(JOB_SCHEMA_ID);
  if (existing) {
    existing.remove();
  }

  if (!job || job.isPitch) {
    return;
  }

  const schema = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.summary} ${job.overview}`,
    datePosted: job.datePosted || '2026-12-01',
    employmentType: job.employmentType || 'FULL_TIME',
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'Worldwide',
    },
    hiringOrganization: {
      '@type': 'Organization',
      name: 'The Builder Protocol',
      sameAs: 'https://thebuilderprotocol.me',
    },
    industry: 'Software & Open Research',
    skills: job.stack.join(', '),
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = JOB_SCHEMA_ID;
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}
