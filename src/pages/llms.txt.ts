import type { APIRoute } from 'astro';

import { getBlogTopics, getPublishedBlogPosts } from 'lib/content';
import { siteMetadata } from 'lib/site';

export const prerender = true;

export const GET: APIRoute = async () => {
  const topics = (await getBlogTopics())
    .map(
      (topic) =>
        `- [${topic.name}](${siteMetadata.siteUrl}/blog/topics/${topic.slug}/): ${topic.count} article${topic.count === 1 ? '' : 's'}.`
    )
    .join('\n');
  const articles = (await getPublishedBlogPosts())
    .map(
      (post) =>
        `- [${post.data.title}](${siteMetadata.siteUrl}${post.fields.slug}): ${post.data.description || ''}`
    )
    .join('\n');

  const body = `# Riccardo Sirigu

> Riccardo Sirigu is a CISSP and Offensive Security Director whose work in Security Engineering & Assurance is grounded in software engineering, offensive security and product security. Automated verification, formal methods and agentic systems are research interests, distinct from established professional experience.

The canonical website is ${siteMetadata.siteUrl}. Content may be used for search and reference. Automated training access is governed by robots.txt.

## Key pages

- [About](${siteMetadata.siteUrl}/about/): Professional profile, expertise and independent references.
- [Expertise](${siteMetadata.siteUrl}/expertise/): Software and security engineering, adversarial validation, product security and assurance, standards and research interests.
- [Secure by Design](${siteMetadata.siteUrl}/expertise/secure-by-design/): Security requirements, architecture, secure development and guardrails.
- [Offensive Security](${siteMetadata.siteUrl}/expertise/offensive-security/): Adversarial validation and systemic vulnerability analysis, including Attack-to-Resilience.
- [Cyber Resilience Act](${siteMetadata.siteUrl}/expertise/cyber-resilience-act/): Product security and engineering readiness.
- [Contributions and speaking](${siteMetadata.siteUrl}/speaking-contributions/): Standards, OWASP and technical education.
- [Resume](${siteMetadata.siteUrl}/resume/): Experience and education.
- [Blog](${siteMetadata.siteUrl}/blog/): All published articles.
- [Contact](${siteMetadata.siteUrl}/contact/): Contact information.
- [RSS feed](${siteMetadata.siteUrl}/rss.xml): Full-content feed of published articles.

## Topics

${topics}

## Published articles

${articles}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
