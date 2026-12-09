export const JOURNAL = [
  {
    slug: 'make-them-feel-something',
    number: '01',
    category: 'Brand thinking',
    readTime: '5 min read',
    title: 'Make them feel something.',
    excerpt: 'The brands we remember rarely say the most. They make a choice, then commit to it everywhere.',
    color: 'blush',
    motif: 'FEEL',
    paragraphs: [
      'A brand is the impression that remains after the post has disappeared, the tab has closed, and the ad has been skipped. That impression is built through a thousand small decisions: the words you choose, the space around a headline, the way a photograph makes someone pause.',
      'Many brands try to appeal to everybody. Their visual world becomes a collection of safe decisions. The result is tidy, but almost impossible to recognize. A point of view gives people something to remember.',
      'Start with one honest sentence about how you want people to feel. Curious? Understood? Energised? Use it as an editing tool. If a piece of content cannot support that feeling, it may not belong in the system.',
      'Consistency does not mean repeating one template forever. It means bringing the same character to new formats. A campaign film and an invoice can feel related without looking identical.',
      'The work gets stronger when you leave room for surprise. Create a recognizable foundation, then let individual ideas have a personality of their own.'
    ],
    takeaway: 'Make one clear choice. Give it room to become memorable.'
  },
  {
    slug: 'the-first-three-seconds',
    number: '02',
    category: 'Content craft',
    readTime: '4 min read',
    title: 'The first three seconds matter.',
    excerpt: 'A better hook starts with a better idea, not a louder edit.',
    color: 'butter',
    motif: '03',
    paragraphs: [
      'The opening of a short video has a simple job: give someone a reason to stay. Movement and sound can help, but they cannot rescue a message that has no tension or promise.',
      'Before you edit, ask what the viewer already believes. Then ask what your piece reveals, challenges, or makes easier to understand. That gap is often your opening.',
      'Show the outcome early when it is visually compelling. Start with a precise question when the answer is genuinely useful. Begin in the middle of the action when the process itself is worth watching.',
      'A hook should lead into the story honestly. A dramatic opening followed by an unrelated pitch loses trust quickly. The best opening is a doorway into the real idea.',
      'Test different first frames and lines, then pay attention to what happens after the initial view. Retention, saves, replies, and qualified enquiries tell a fuller story than views alone.'
    ],
    takeaway: 'Catch attention with a promise the rest of the piece actually keeps.'
  },
  {
    slug: 'design-a-system-not-a-logo',
    number: '03',
    category: 'Visual identity',
    readTime: '6 min read',
    title: 'Design a system, not a logo.',
    excerpt: 'A good identity has enough structure to hold together and enough freedom to stay alive.',
    color: 'mint',
    motif: 'Aa',
    paragraphs: [
      'A logo is a useful signature. It is rarely the whole experience. People meet a brand through a feed, a website, packaging, a proposal, a message, or a film. All of those moments need a shared visual language.',
      'Begin with the elements that do the most work: type, color, composition, image direction, and tone of voice. Decide what stays constant and what can change. That distinction is what turns a moodboard into a working system.',
      'Build examples for real situations, not only beautiful mockups. Can the identity carry a long headline? A price list? A small mobile screen? A photograph with difficult lighting? These are the tests that matter in everyday use.',
      'Rules should help a team make confident choices. If they are too rigid, every piece looks the same. If they are too loose, nothing feels connected.',
      'The strongest identities are recognizable even when the logo is absent. That is the point where a collection of assets becomes a brand world.'
    ],
    takeaway: 'Give every touchpoint a shared character, then let each one do its own job.'
  },
  {
    slug: 'a-website-should-have-a-point-of-view',
    number: '04',
    category: 'Digital experience',
    readTime: '4 min read',
    title: 'A website should have a point of view.',
    excerpt: 'Useful and expressive belong on the same page.',
    color: 'sky',
    motif: '↗',
    paragraphs: [
      'A website is often the first place where curiosity becomes a decision. It should tell people who you are, what you do, and what to do next without making them work for it.',
      'Clarity and personality can coexist. A distinctive headline can introduce the idea; a plain sentence underneath can explain the offer. A striking composition can set the mood; a clear navigation can make the journey easy.',
      'Treat every section as an answer to a visitor question. What is this? Is it for me? Can I trust it? How does it work? What happens if I get in touch? The order matters as much as the appearance.',
      'Small details carry the experience: readable type, sensible contrast, a mobile layout with breathing room, links that look like links, and forms that tell people what will happen.',
      'The most effective site is not the one with the most effects. It is the one that feels unmistakably yours and makes the next step feel natural.'
    ],
    takeaway: 'Make the experience easy to use and impossible to confuse with anyone else.'
  }
];

export function getJournalEntry(slug) {
  return JOURNAL.find((entry) => entry.slug === slug);
}
