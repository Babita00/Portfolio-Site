import { FileText, Github, Linkedin } from 'lucide-react';
import { profile } from '../../data/profile';
import { ContactRow } from '../contact/ContactRow';
import { ContactVisual } from '../contact/ContactVisual';
import { EmailContact } from '../contact/EmailContact';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { Stagger, StaggerItem } from '../ui/Stagger';

const links = [
  { label: 'GitHub', detail: 'Babita00', href: profile.github, icon: Github, downloadName: null },
  { label: 'LinkedIn', detail: 'in/babita-asth', href: profile.linkedin, icon: Linkedin, downloadName: null },
  { label: 'Download CV', detail: 'PDF', href: profile.cv.href, icon: FileText, downloadName: profile.cv.fileName },
];

export function Contact() {
  return (
    <Section
      id="contact"
      titleSize="large"
      eyebrow={
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line-strong py-1.5 pl-3 pr-4 text-xs font-semibold text-ink-soft">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60 [animation-duration:2.4s] motion-reduce:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to opportunities
        </p>
      }
      title={
        <>
          Have an interesting idea? <span className="block text-accent">Let’s build it together.</span>
        </>
      }
      intro="I’m open to full stack roles, freelance projects and interesting product ideas, and I enjoy working with ambitious teams. Email is the quickest way to reach me."
      visual={<ContactVisual />}
    >
      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <EmailContact email={profile.email} />
        </Reveal>

        <Stagger className="divide-y divide-line border-y border-line lg:col-span-5">
          {links.map((link) => (
            <StaggerItem key={link.label}>
              <ContactRow {...link} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
