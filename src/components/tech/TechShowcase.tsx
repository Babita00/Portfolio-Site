import { AnimatePresence } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';
import type { SkillGroup } from '../../types/skill';
import { PillTabs } from '../ui/PillTabs';
import { TechCarousel } from './TechCarousel';

interface TechShowcaseProps {
  groups: SkillGroup[];
}

/** Category pills above a 3D carousel of that category's technologies. Changing category swaps the carousel in place. */
export function TechShowcase({ groups }: TechShowcaseProps) {
  const [groupIndex, setGroupIndex] = useState(0);
  const group = groups[groupIndex];

  return (
    <div className="mt-10 sm:mt-12">
      <PillTabs
        label="Technology categories"
        options={groups.map((item) => item.title)}
        activeIndex={groupIndex}
        onChange={setGroupIndex}
        layoutId="tech-category"
        className="page-x"
      />

      <div className="relative mt-8">
        <div
          className="pointer-events-none absolute inset-x-[8%] bottom-2 h-28 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(124_150_255/0.14),transparent_70%)]"
          aria-hidden="true"
        />
        <AnimatePresence mode="wait">
          <TechCarousel key={group.title} group={group} />
        </AnimatePresence>
      </div>

      <p className="label mt-4 flex items-center justify-center gap-2" aria-hidden="true">
        <ArrowLeftRight size={14} />
        Drag to browse
      </p>
    </div>
  );
}
