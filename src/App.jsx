import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import PrinciplesGrid from './components/PrinciplesGrid';
import JobList from './components/JobList';
import JobDrawer from './components/JobDrawer';
import HiringSteps from './components/HiringSteps';
import Footer from './components/Footer';
import { JOBS, OPEN_PITCH_ROLE } from './data/jobs';
import { syncJobPostingSchema } from './utils/seo';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState('All');
  const [activeJob, setActiveJob] = useState(null);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesPillar =
        selectedPillar === 'All' || job.pillar === selectedPillar;
      if (!matchesPillar) return false;

      if (!query) return true;
      const haystack = [
        job.title,
        job.pillar,
        job.type,
        job.summary,
        ...job.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [searchQuery, selectedPillar]);

  useEffect(() => {
    syncJobPostingSchema(activeJob);
  }, [activeJob]);

  return (
    <div className="min-h-screen bg-[#121212] text-[#EDEDED]">
      <Navbar openRolesCount={JOBS.length} />

      <main>
        <Hero onOpenPitch={() => setActiveJob(OPEN_PITCH_ROLE)} />
        <MetricsStrip />
        <PrinciplesGrid />
        <JobList
          jobs={filteredJobs}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedPillar={selectedPillar}
          onPillarChange={setSelectedPillar}
          onSelectJob={(job) => setActiveJob(job)}
          onOpenPitch={() => setActiveJob(OPEN_PITCH_ROLE)}
        />
        <HiringSteps />
      </main>

      <Footer />

      <JobDrawer job={activeJob} onClose={() => setActiveJob(null)} />
    </div>
  );
}
