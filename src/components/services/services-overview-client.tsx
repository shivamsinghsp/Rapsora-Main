'use client';

import { useState } from 'react';
import { ServicesHero } from './services-hero';
import { ServicesCatalog, type PillarFilter } from './services-catalog';
import { ServicesProcess } from './services-process';

export function ServicesOverviewClient() {
  const [activePillar, setActivePillar] = useState<PillarFilter>('all');

  return (
    <main className="relative w-full overflow-x-clip">
      <ServicesHero onSelectPillar={(id) => setActivePillar(id)} />
      <ServicesCatalog activePillar={activePillar} onPillarChange={setActivePillar} />
      <ServicesProcess />
    </main>
  );
}
