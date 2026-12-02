import type { Metadata } from 'next';
import BlogsPage, { metadata as blogMetadata } from '../blogs/page';

export const metadata: Metadata = {
  ...blogMetadata,
  alternates: {
    canonical: '/blogs',
  },
  robots: {
    index: false,
    follow: true,
  },
};
export default BlogsPage;
