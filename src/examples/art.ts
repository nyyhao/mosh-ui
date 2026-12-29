const palettes = [
  ['#ff4a96', '#441946', '#ffea66', '#fff0e4'],
  ['#18329f', '#ff8065', '#98facc', '#ffdd8f'],
  ['#fbb727', '#251333', '#fc4869', '#fff8e4'],
  ['#c5bfff', '#ff4e16', '#353161', '#ffe8d9'],
  ['#143a32', '#efef8a', '#f7a9ef', '#a3eacf'],
  ['#fc644f', '#fcf0d7', '#561843', '#ffbc28'],
];

function print(index: number) {
  const [bg, ink, sun, accent] = palettes[index % palettes.length];
  const shapes = [
    `<circle cx="185" cy="187" r="141" fill="${sun}"/><path d="M-20 435Q15 148 127 306T455 162V540H-20Z" fill="${ink}"/><path d="M-5 430Q75 250 200 395T430 301V550H-5Z" fill="${accent}"/>`,
    `<path d="M63 510V192a137 137 0 0 1 274 0v318" fill="${ink}"/><path d="M126 510V192a74 74 0 0 1 148 0v318" fill="${bg}"/><circle cx="200" cy="334" r="65" fill="${sun}"/><circle cx="200" cy="202" r="45" fill="${accent}"/>`,
    `<g transform="translate(200 252)">${Array.from({ length: 14 }, (_, n) => `<ellipse rx="39" ry="115" cy="-107" transform="rotate(${(n * 360) / 14})" fill="${n % 2 ? ink : sun}"/>`).join('')}<circle r="71" fill="${accent}"/></g>`,
    `<circle cx="75" cy="418" r="249" fill="${ink}"/><circle cx="301" cy="118" r="185" fill="${sun}"/><path d="M-10 384 425 13" stroke="${accent}" stroke-width="41"/><circle cx="81" cy="87" r="43" fill="${accent}"/>`,
  ];
  const kind = index % 4;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/><g transform="${index >= 12 ? 'translate(400 0) scale(-1 1)' : ''}">${shapes[kind]}</g></svg>`;
  return {
    scene: ['Dunes', 'Arches', 'Petals', 'Orbit'][kind],
    src: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg),
    alt: `${['Dunes at sunset', 'Arch and two spheres', 'Overlapping petals', 'Orbit'][kind]}, study ${index + 1}`,
  };
}
const prints = Array.from({ length: 18 }, (_, i) => print(i));
export const FEED_POSTS = prints.slice(0, 12);
export const HERO_STRIP = prints.slice(2, 9);
export const HERO_WALL = [prints.slice(0, 6), prints.slice(6, 12), prints.slice(12, 18)];
export const UPLOAD = prints[7];
export const MAKE = { posts: prints[1], selfies: prints[2], viral: prints[7], cover: prints[8] };
export const HOW_SCENES = ['Sand', 'Arches', 'Petals', 'Orbit'].map((label, i) => ({
  label,
  image: prints[i].src,
}));
export const FAQ = [
  { q: 'What is Mosh UI?', a: 'Mosh UI is a collection of React components originally built for Phottly.' },
  {
    q: 'How do I try a different background?',
    a: 'Choose a ground above the example. Labels, borders and controls adapt to it.',
  },
  { q: 'How many grounds are there?', a: 'Ink, pink, paper and white. You can nest them on one page.' },
  { q: 'Can I copy an example?', a: 'Open its code view and use the copy button.' },
  { q: 'Does it work with a keyboard?', a: 'Use Tab to reach the next control and arrow keys within a group.' },
  { q: 'Can I use my own fonts?', a: 'Override the display and body font variables in your stylesheet.' },
  { q: 'Can I use just one component?', a: 'Yes. Each component has its own import path.' },
  { q: 'How do I reduce motion?', a: 'Turn on reduced motion in your operating system settings.' },
  { q: 'What license applies?', a: 'The library is available under the MIT license.' },
];
