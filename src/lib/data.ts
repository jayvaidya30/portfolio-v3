// All site copy lives here.
export const me = {
  name: 'Jay Vaidya',
  email: 'jayvaidya30@gmail.com',
  links: [
    ['GitHub', 'https://github.com/jayvaidya30'],
    ['X', 'https://x.com/jayvaidya30'],
    ['LinkedIn', 'https://linkedin.com/in/jayvaidya30'],
  ] as const,
};

export const projects = {
  moneyplain: { name: 'Moneyplain', url: 'https://moneyplain.app', text: 'Money and investing, explained simply. The first product I launched myself.' },
  drawly: { name: 'Drawly', url: 'https://github.com/jayvaidya30/drawly', text: 'A whiteboard for several people at once. Strokes sync in under 100 ms.' },
  fraudex: { name: 'FraudEx', url: 'https://github.com/jayvaidya30/fraud-ex-stable', text: 'Finds the risky transaction among the ordinary ones.' },
  onera: { name: 'ONERA', url: 'https://onera1.vercel.app', text: 'A site for a couture brand. Client work.' },
  assetflow: { name: 'AssetFlow', url: 'https://asset-flow-liard.vercel.app', text: 'Tracks who holds what in a large company.' },
};

export const jobs: { name: string; url?: string; role: string; when: string; text: string }[] = [
  { name: 'PCS', role: 'Software Engineer', when: 'Since Dec 2026', text: 'A stock trading platform: iOS, Android, web and the backend behind them.' },
  { name: 'Vyrix', role: 'Full Stack & Integrations intern', when: 'Sep to Nov 2026', text: 'Connected Electron desktop apps to cloud services and LLMs.' },
  { name: 'Kharedo', role: 'Full Stack & DevOps intern', when: 'Mar to Jul 2026', text: 'An e-commerce platform. Made its core workflows about 40% faster on the backend and its images 95% lighter.' },
];
