import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_SEO = {
  title: 'The Baking Spot | Freshly Baked Cakes, Desserts & More',
  description:
    'Discover delicious homemade cakes, premium desserts, cookies, muffins and freshly baked treats at The Baking Spot. Made with quality ingredients and baked with love. Order online in Noida & Ghaziabad.',
  keywords:
    'The Baking Spot, Homemade cakes, Freshly baked cakes, Premium desserts, Bakery in Noida, Cakes in Ghaziabad, Homemade cookies, Premium bakery, Order cakes online, Fresh desserts, Homemade bakery',
  canonical: 'https://www.thebakingspot.com/',
  ogTitle: 'The Baking Spot | Freshly Baked Cakes, Desserts & More',
  ogDescription:
    'Discover delicious homemade cakes, premium desserts, cookies, muffins and freshly baked treats at The Baking Spot. Made with quality ingredients and baked with love. Order online in Noida & Ghaziabad.',
  ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
  ogUrl: 'https://www.thebakingspot.com/',
  imageAlt: 'The Baking Spot – Freshly Baked Cakes, Desserts & More',
};

const ROUTE_SEO = {
  '/': { ...DEFAULT_SEO },
  '/menu': {
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    keywords:
      'Bakery Menu Noida, Bakery Menu Ghaziabad, Homemade Cakes, Freshly Baked Desserts, The Baking Spot Menu',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
  },
  '/menu/all': {
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    keywords:
      'Bakery Menu Noida, Bakery Menu Ghaziabad, Homemade Cakes, Freshly Baked Desserts, The Baking Spot Menu',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
  },
  '/menu/cakes': {
    title: 'Homemade Cakes in Noida & Ghaziabad | Freshly Baked Cakes | The Baking Spot',
    description:
      'Order homemade chocolate truffle, Lotus Biscoff, Red Velvet, Bento, baked cheesecakes and tea cakes in Noida & Ghaziabad. Zero palm oil, baked fresh to order.',
    keywords:
      'Homemade cakes in Noida, Cakes in Ghaziabad, Chocolate cake online, Lotus Biscoff cake, Bento cakes, Baked cheesecakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/menu/cakes',
    ogTitle: 'Homemade & Celebration Cakes | The Baking Spot',
    ogDescription:
      'Order freshly baked homemade chocolate, Biscoff, Red Velvet, Bento and tea cakes in Noida & Ghaziabad.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/cakes',
  },
  '/menu/desserts': {
    title: 'Premium Desserts, Brownies, Jar Cakes & Muffins | The Baking Spot',
    description:
      'Indulge in freshly baked brownies, loaded jar cakes, cupcakes, bowl cakes and soft homemade muffins in Noida & Ghaziabad. Order online with zero palm oil.',
    keywords:
      'Homemade desserts near me, Desserts in Noida, Brownies Ghaziabad, Jar cakes, Cupcakes, Freshly baked muffins',
    canonical: 'https://www.thebakingspot.com/menu/desserts',
    ogTitle: 'Premium Desserts, Brownies & Muffins | The Baking Spot',
    ogDescription:
      'Freshly baked cupcakes, jar cakes, chocolate bowls, molten brownies & muffins.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/desserts',
  },
  '/menu/snacks': {
    title: 'Freshly Baked Snacks, Korean Buns, Burgers & Shakes | The Baking Spot',
    description:
      'Order freshly prepared Korean cream cheese garlic buns, jumbo sandwiches, crispy burgers, thick shakes and mojitos in Siddharth Vihar, Ghaziabad & Noida.',
    keywords:
      'Korean cream cheese garlic bun, Homemade snacks Ghaziabad, Burgers, Sandwiches, Thick shakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/menu/snacks',
    ogTitle: 'Freshly Baked Snacks & Shakes | The Baking Spot',
    ogDescription:
      'Korean cream cheese garlic buns, jumbo sandwiches, burgers & chilled thick shakes.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/snacks',
  },
  '/plum-cake': {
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
  },
  '/custom-cake': {
    title: 'Customised Birthday & Celebration Cakes in Noida & Ghaziabad | The Baking Spot',
    description:
      'Design personalised birthday, anniversary, multi-tier and themed celebration cakes made fresh with quality ingredients and zero palm oil in Noida & Ghaziabad.',
    keywords:
      'Customised cakes Noida, Custom birthday cakes Ghaziabad, Multi-tier cakes, Anniversary cakes, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/custom-cake',
    ogTitle: 'Customised Celebration Cakes | The Baking Spot',
    ogDescription: 'Bespoke custom cakes designed for your special occasions in Noida & Ghaziabad.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/custom-cake',
  },
  '/gallery': {
    title: 'Handcrafted Cake & Dessert Gallery | The Baking Spot',
    description:
      'Browse photos of our homemade celebration cakes, Belgian chocolate truffle, Lotus Biscoff, Bento cakes and custom creations by The Baking Spot.',
    keywords:
      'The Baking Spot Gallery, Custom cake photos, Homemade cake designs, Noida Ghaziabad bakery',
    canonical: 'https://www.thebakingspot.com/gallery',
    ogTitle: 'Cake & Dessert Gallery | The Baking Spot',
    ogDescription:
      'Browse photos of handcrafted celebration cakes, Bento cakes, and custom creations.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/gallery',
  },
  '/products': {
    title: 'Complete Bakery Menu – Cakes, Desserts & Snacks | The Baking Spot',
    description:
      'Explore our complete bakery menu of homemade cakes, cheesecakes, brownies, muffins, and freshly baked snacks in Noida and Ghaziabad.',
    keywords:
      'Order cakes online, Bakery Menu Noida, Homemade cakes Ghaziabad, The Baking Spot',
    canonical: 'https://www.thebakingspot.com/menu/all',
    ogTitle: 'Complete Bakery Menu | The Baking Spot',
    ogDescription:
      'Explore our complete menu of homemade cakes, desserts, muffins and snacks freshly baked to order.',
    ogImage: 'https://www.thebakingspot.com/the-baking-spot-cake-menu-social.jpg',
    ogUrl: 'https://www.thebakingspot.com/menu/all',
  },
};

export default function SEOHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const seo = ROUTE_SEO[normalizedPath] || DEFAULT_SEO;

    document.title = seo.title;

    const metaTitle = document.querySelector('meta[name="title"]');
    if (metaTitle) metaTitle.setAttribute('content', seo.title);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords && seo.keywords) metaKeywords.setAttribute('content', seo.keywords);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', seo.canonical);

    const ogTags = {
      'og:title': seo.ogTitle || seo.title,
      'og:description': seo.ogDescription || seo.description,
      'og:url': seo.ogUrl || seo.canonical,
      'og:image': seo.ogImage || DEFAULT_SEO.ogImage,
      'og:image:secure_url': seo.ogImage || DEFAULT_SEO.ogImage,
      'og:image:alt': seo.ogTitle || seo.title,
      'twitter:title': seo.title,
      'twitter:description': seo.description,
      'twitter:url': seo.ogUrl || seo.canonical,
      'twitter:image': seo.ogImage || DEFAULT_SEO.ogImage,
      'twitter:image:alt': seo.ogTitle || seo.title,
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      const isTwitter = property.startsWith('twitter:');
      const selector = isTwitter
        ? `meta[name="${property}"], meta[property="${property}"]`
        : `meta[property="${property}"]`;
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute('content', content);
    });
  }, [pathname]);

  return null;
}
