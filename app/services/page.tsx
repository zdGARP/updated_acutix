import type { Metadata } from 'next';
import OurServices from '@/components/OurServices';

export const metadata: Metadata = {
  title: 'Software Development, Cloud, AI & Digital Services | Acutix Soft',
  description:
    'Explore Acutix Soft services including custom software development, web and mobile apps, SaaS engineering, AI automation, cloud solutions, UI/UX design, and cybersecurity.',
  alternates: {
    canonical: '/services',
  },
};

export default function Services() {
  return (
    <main>
      <OurServices />
    </main>
  );
}
