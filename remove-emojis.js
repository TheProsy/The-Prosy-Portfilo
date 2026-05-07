const fs = require('fs');
const files = [
  'app/work/[slug]/page.tsx',
  'components/sections/about/AboutTools.tsx',
  'components/sections/FeaturedProjects.tsx',
  'components/sections/work/CaseStudyPage.tsx',
  'components/sections/work/WorkGrid.tsx',
  'content/blog/modern-nextjs-patterns.mdx'
];
const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(emojiRegex, '');
  fs.writeFileSync(f, content);
});
console.log('done');
