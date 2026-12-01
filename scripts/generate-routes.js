import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const publicDir = path.resolve(__dirname, '../public');

if (!fs.existsSync(distDir)) {
  console.error('dist directory does not exist! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const routes = [
  {
    path: 'menu/cakes',
    title: 'Homemade Cakes in Noida & Ghaziabad | Freshly Baked Cakes | The Baking Spot',
    description:
      'Order homemade chocolate truffle, Lotus Biscoff, Red Velvet, Bento, baked cheesecakes and tea cakes in Noida & Ghaziabad. Zero palm oil, baked fresh to order.',
    keywords:
      'Homemade cakes in Noida, Cakes in Ghaziabad, Chocolate cake online, Lotus Biscoff cake, Bento cakes, Baked cheesecakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/menu/cakes',
    ogTitle: 'Homemade & Celebration Cakes | The Baking Spot',
    ogDescription:
      'Order freshly baked homemade chocolate, Biscoff, Red Velvet, Bento and tea cakes in Noida & Ghaziabad.',
    ogUrl: 'https://www.thebakingspot.com/menu/cakes',
    changefreq: 'daily',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: 'menu/all',
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    keywords:
      'Bakery Menu Noida, Bakery Menu Ghaziabad, Homemade Cakes, Freshly Baked Desserts, The Baking Spot Menu',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
    changefreq: 'daily',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: 'menu/desserts',
    title: 'Premium Desserts, Brownies, Jar Cakes & Muffins | The Baking Spot',
    description:
      'Indulge in freshly baked brownies, loaded jar cakes, cupcakes, bowl cakes and soft homemade muffins in Noida & Ghaziabad. Order online with zero palm oil.',
    keywords:
      'Homemade desserts near me, Desserts in Noida, Brownies Ghaziabad, Jar cakes, Cupcakes, Freshly baked muffins',
    canonical: 'https://www.thebakingspot.com/menu/desserts',
    ogTitle: 'Premium Desserts, Brownies & Muffins | The Baking Spot',
    ogDescription:
      'Freshly baked cupcakes, jar cakes, chocolate bowls, molten brownies & muffins.',
    ogUrl: 'https://www.thebakingspot.com/menu/desserts',
    changefreq: 'weekly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: 'menu/snacks',
    title: 'Freshly Baked Snacks, Korean Buns, Burgers & Shakes | The Baking Spot',
    description:
      'Order freshly prepared Korean cream cheese garlic buns, jumbo sandwiches, crispy burgers, thick shakes and mojitos in Siddharth Vihar, Ghaziabad & Noida.',
    keywords:
      'Korean cream cheese garlic bun, Homemade snacks Ghaziabad, Burgers, Sandwiches, Thick shakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/menu/snacks',
    ogTitle: 'Freshly Baked Snacks & Shakes | The Baking Spot',
    ogDescription:
      'Korean cream cheese garlic buns, jumbo sandwiches, burgers & chilled thick shakes.',
    ogUrl: 'https://www.thebakingspot.com/menu/snacks',
    changefreq: 'weekly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: 'menu',
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
    includeInSitemap: false, // Alias of /menu/all
  },
  {
    path: 'custom-cake',
    title: 'Customised Birthday & Celebration Cakes in Noida & Ghaziabad | The Baking Spot',
    description:
      'Design personalised birthday, anniversary, multi-tier and themed celebration cakes made fresh with quality ingredients and zero palm oil in Noida & Ghaziabad.',
    keywords:
      'Customised cakes Noida, Custom birthday cakes Ghaziabad, Multi-tier cakes, Anniversary cakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/custom-cake',
    ogTitle: 'Customised Celebration Cakes | The Baking Spot',
    ogDescription: 'Bespoke custom cakes designed for your special occasions in Noida & Ghaziabad.',
    ogUrl: 'https://www.thebakingspot.com/custom-cake',
    changefreq: 'monthly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: 'gallery',
    title: 'Handcrafted Cake & Dessert Gallery | The Baking Spot',
    description:
      'Browse photos of our homemade celebration cakes, Belgian chocolate truffle, Lotus Biscoff, Bento cakes and custom creations by The Baking Spot.',
    keywords:
      'The Baking Spot Gallery, Custom cake photos, Homemade cake designs, Noida Ghaziabad bakery',
    canonical: 'https://www.thebakingspot.com/gallery',
    ogTitle: 'Cake & Dessert Gallery | The Baking Spot',
    ogDescription:
      'Browse photos of handcrafted celebration cakes, Bento cakes, and custom creations.',
    ogUrl: 'https://www.thebakingspot.com/gallery',
    changefreq: 'monthly',
    priority: '0.6',
    includeInSitemap: true,
  },
  {
    path: 'plum-cake',
    title: 'Christmas Cake Collection | Plum Cakes & Rum Cakes | The Baking Spot',
    description:
      'Handcrafted homemade plum cakes and rich rum cakes prepared with soaked dry fruits, nuts and festive spices. Order online in Noida & Ghaziabad.',
    keywords:
      'Homemade Plum Cake, Rich Fruit Cake, Christmas Plum Cake Noida, Rum Cake Ghaziabad, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/plum-cake',
    ogTitle: 'Christmas Cake Collection | The Baking Spot',
    ogDescription:
      'Handcrafted Christmas Plum Cakes and indulgent Rum Cakes prepared with premium fruits and nuts.',
    ogImage: 'https://www.thebakingspot.com/plum-cake-page-seo-image.jpg',
    ogUrl: 'https://www.thebakingspot.com/plum-cake',
    changefreq: 'weekly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: 'products',
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
    includeInSitemap: false, // Alias of /menu/all
  },
];

function customizeHtml(html, route) {
  let custom = html;

  if (route.title) {
    custom = custom.replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`);
    custom = custom.replace(/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i, `<meta name="title" content="${route.title}" />`);
  }

  if (route.description) {
    custom = custom.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${route.description}" />`);
  }

  if (route.keywords) {
    custom = custom.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${route.keywords}" />`);
  }

  if (route.canonical) {
    custom = custom.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${route.canonical}" />`);
  }

  if (route.ogTitle) {
    custom = custom.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${route.ogTitle}" />`);
    custom = custom.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${route.title || route.ogTitle}" />`);
  }

  if (route.ogDescription) {
    custom = custom.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${route.ogDescription}" />`);
    custom = custom.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${route.description || route.ogDescription}" />`);
  }

  if (route.ogUrl) {
    custom = custom.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${route.ogUrl}" />`);
    custom = custom.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${route.ogUrl}" />`);
  }

  if (route.ogImage) {
    custom = custom.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${route.ogImage}" />`);
    custom = custom.replace(/<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:secure_url" content="${route.ogImage}" />`);
    custom = custom.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${route.ogImage}" />`);
    if (route.ogTitle) {
      custom = custom.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${route.ogTitle}" />`);
      custom = custom.replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${route.ogTitle}" />`);
    }
  }

  return custom;
}

// Generate physical index.html (and <route>.html) for each route
routes.forEach((route) => {
  const targetDir = path.join(distDir, route.path);
  fs.mkdirSync(targetDir, { recursive: true });
  const customizedHtml = customizeHtml(baseHtml, route);
  fs.writeFileSync(path.join(targetDir, 'index.html'), customizedHtml, 'utf8');
  fs.writeFileSync(path.join(distDir, `${route.path}.html`), customizedHtml, 'utf8');
  console.log(`✓ Generated static route: /${route.path}/index.html and /${route.path}.html`);
});

// Generate dynamic sitemap.xml in both dist/ and public/
const today = new Date().toISOString().split('T')[0];
const sitemapEntries = [
  { loc: 'https://www.thebakingspot.com/', changefreq: 'daily', priority: '1.0' },
  ...routes
    .filter((r) => r.includeInSitemap)
    .map((r) => ({
      loc: r.canonical,
      changefreq: r.changefreq || 'weekly',
      priority: r.priority || '0.8',
    })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`✓ Generated sitemap.xml (${sitemapEntries.length} URLs, lastmod ${today})`);

// Also create dist/404.html
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');
console.log('✓ Generated dist/404.html');

console.log('All static routes generated successfully.');
