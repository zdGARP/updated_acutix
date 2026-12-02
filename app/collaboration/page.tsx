import type { Metadata } from 'next';
import CollaborationsPage, { metadata as collabMetadata } from '../collaborations/page';

export const metadata: Metadata = {
  ...collabMetadata,
  alternates: {
    canonical: '/collaborations',
  },
  robots: {
    index: false,
    follow: true,
  },
};
export default CollaborationsPage;
