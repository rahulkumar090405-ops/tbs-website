// Lightweight Meta Pixel & Google Analytics (gtag) event helper

let pixelInitialized = false;

export function initMetaPixel() {
  if (typeof window === 'undefined' || pixelInitialized) return;
  const pixelId = import.meta.env.VITE_META_PIXEL_ID;
  if (!pixelId) return;

  if (!window.fbq) {
    /* eslint-disable */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
  }

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
  pixelInitialized = true;
}

export function trackViewProduct(product) {
  if (typeof window === 'undefined' || !product) return;

  if (window.fbq) {
    window.fbq('track', 'ViewContent', {
      content_name: product.name,
      content_category: product.category,
      content_ids: [product.id],
      content_type: 'product',
      value: product.price,
      currency: 'INR',
    });
  }

  if (window.gtag) {
    window.gtag('event', 'view_item', {
      currency: 'INR',
      value: product.price,
      items: [{ item_id: product.id, item_name: product.name, price: product.price }],
    });
  }
}

export function trackOrderClick(product) {
  if (typeof window === 'undefined') return;

  const value = product?.price || 0;
  const name = product?.name || 'Christmas Cake Enquiry';

  if (window.fbq) {
    window.fbq('track', 'InitiateCheckout', {
      content_name: name,
      content_category: product?.category || 'Christmas Cake Collection',
      content_ids: product?.id ? [product.id] : undefined,
      value,
      currency: 'INR',
    });
  }

  if (window.gtag) {
    window.gtag('event', 'begin_checkout', {
      currency: 'INR',
      value,
      items: [{ item_id: product?.id || 'christmas-enquiry', item_name: name, price: value }],
    });
  }
}

export function trackShareMenu() {
  if (typeof window === 'undefined') return;

  if (window.fbq) {
    window.fbq('trackCustom', 'ShareChristmasMenu');
  }
  if (window.gtag) {
    window.gtag('event', 'share', {
      method: 'WhatsApp',
      content_type: 'Christmas Cake Collection',
    });
  }
}
