import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBakeryJsonLd,
  buildProductJsonLd,
  buildSitemapXml,
  escapeHtml,
  filterCakes,
  formatEuro,
  slugify,
  uniqueSlug,
  validateCakeInput,
  validateContactInput,
} from './catalog';
import { createInitialCakes, createInitialCategories } from './seedData';

test('seed data contains all 15 attached product images and 5 categories', () => {
  const categories = createInitialCategories();
  const cakes = createInitialCakes();
  assert.equal(categories.length, 5);
  assert.equal(cakes.length, 15);
  const uniqueThumbnails = new Set(cakes.map((c) => c.thumbnail));
  assert.equal(uniqueThumbnails.size, 15);
});

test('filterCakes filters by category slug, search keyword, and price range', () => {
  const categories = createInitialCategories();
  const cakes = createInitialCakes();

  const oriental = filterCakes(cakes, categories, { category: 'dolci-orientali-baklava' });
  assert.equal(oriental.length, 4);

  const pistachio = filterCakes(cakes, categories, { search: 'pistacchio' });
  assert.ok(pistachio.length >= 4);

  const budget = filterCakes(cakes, categories, { price: 'under_35' });
  assert.ok(budget.every((c) => c.price <= 35));

  const premium = filterCakes(cakes, categories, { price: 'over_60' });
  assert.ok(premium.every((c) => c.price > 60));
});

test('slugify and uniqueSlug normalize accented Italian names and prevent collisions', () => {
  assert.equal(slugify('Torta Più Buona al Pistacchio!'), 'torta-piu-buona-al-pistacchio');
  assert.equal(uniqueSlug('Torta Reale', ['torta-reale', 'torta-reale-2']), 'torta-reale-3');
  assert.equal(uniqueSlug('Torta Reale', ['torta-reale'], 'torta-reale'), 'torta-reale');
});

test('formatEuro formats Italian Euro currency cleanly', () => {
  assert.equal(formatEuro(58), '€58,00');
  assert.equal(formatEuro(36.5), '€36,50');
});

test('escapeHtml neutralizes HTML and script injection', () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
});

test('validateContactInput validates branch selection and rejects invalid emails', () => {
  const invalid = validateContactInput({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    branch: 'roma',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.branch);

  const valid = validateContactInput({
    name: 'Chiara Bianchi',
    email: 'chiara@example.it',
    phone: '+39 380 691 6116',
    branch: 'milano',
    subject: 'Torta Compleanno 25 persone',
    message: 'Vorrei ordinare una torta personalizzata per sabato sera a Milano.',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.branch, 'milano');
});

test('validateCakeInput enforces valid category and description without requiring price', () => {
  const bad = validateCakeInput({ cake_name: 'X', category_id: 999, description: 'short' }, [1, 2]);
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.category_id);
  assert.ok(bad.errors.description);
  assert.equal(bad.errors.price, undefined);

  const ok = validateCakeInput(
    {
      cake_name: 'Torta Pistacchio di Bronte',
      category_id: 2,
      description: 'Torta artigianale con crema al pistacchio verde di Bronte e pan di Spagna soffice.',
      is_available: '1',
      is_featured: '1',
    },
    [1, 2]
  );
  assert.equal(ok.ok, true);
  assert.equal(ok.data?.price, 0);
  assert.equal(ok.data?.isFeatured, true);
});

test('SEO JSON-LD embeds both Milano and Crema branches and Product schema without prices', () => {
  const bakeryJson = JSON.parse(
    buildBakeryJsonLd('https://latortadijulia.it', 'Pasticceria Artigianale', 'https://latortadijulia.it/img.jpg')
  );
  assert.equal(bakeryJson['@type'], 'Bakery');
  assert.equal(bakeryJson.priceRange, undefined);
  assert.equal(bakeryJson.department.length, 2);
  assert.equal(bakeryJson.department[0].address.streetAddress, 'Via Padova, 95');
  assert.equal(bakeryJson.department[0].address.postalCode, '20127');
  assert.equal(bakeryJson.department[1].address.streetAddress, 'Viale Alcide De Gasperi, 7');
  assert.equal(bakeryJson.department[1].address.postalCode, '26013');

  const cake = createInitialCakes()[0];
  const productJson = JSON.parse(
    buildProductJsonLd('https://latortadijulia.it', cake, 'Torte per Eventi e Cerimonie')
  );
  assert.equal(productJson['@type'], 'Product');
  assert.equal(productJson.brand.name, 'La Torta Di Julia');
  assert.equal(productJson.offers, undefined);
});

test('buildSitemapXml generates valid XML including all available cakes', () => {
  const xml = buildSitemapXml('https://latortadijulia.it', createInitialCategories(), createInitialCakes());
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('/cakes/torta-reale-18-anni-con-corona'));
  assert.ok(xml.includes('/cakes?category=dolci-orientali-baklava'));
});
