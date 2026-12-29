// Type declarations for blog-data.mjs (kept in sync manually — update both).

export interface BlogSection {
  h2: string;
  paragraphs: string[];
}

export interface BlogRelatedLink {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  /** Page title WITHOUT the brand — the layout template appends " | DD Cookers". */
  title: string;
  /** Meta description, 120–155 chars. */
  description: string;
  /** "YYYY-MM-DD" publish date. */
  date: string;
  intro: string;
  sections: BlogSection[];
  related: BlogRelatedLink[];
}

export declare const BLOG_POSTS: BlogPost[];
export declare function getBlogPost(slug: string): BlogPost | undefined;
