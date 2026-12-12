import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const target = path.join(root, 'dist', 'index.html');
if (!fs.existsSync(target)) {
	console.error('Run npm run build first. dist/index.html does not exist.');
	process.exit(1);
}
const html = fs.readFileSync(target, 'utf8');
const business = JSON.parse(fs.readFileSync(path.join(root, 'src/business.json'), 'utf8'));
const hasTestId = (id) => html.includes(`data-testid="${id}"`);
const phone = String(business.phone || '').replace(/\D/g, '');
const whatsapp = String(business.whatsapp || '').replace(/\D/g, '');
const hasGallery = business.gallery.some((photo) => photo.src);
const schemaText = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
const schema = schemaText ? JSON.parse(schemaText) : {};
const orangeOption = (html.match(/<button\b[^>]*>/g) || []).find((tag) =>
	tag.includes('data-testid="theme-option-orange"'),
);
const checks = [
	['Real React-rendered HTML', html.includes('id="hero-title"') && html.includes('id="services"')],
	['Business name', schema.name === business.name],
	[
		'Visible service cards match content',
		(html.match(/data-testid="service-card-\d+"/g) || []).length === business.services.filter((x) => x.show).length,
	],
	['Brand cards match content', (html.match(/data-testid="brand-card-/g) || []).length === business.brands.length],
	[
		'Visible spare-parts cards match content',
		(html.match(/data-testid="part-card-/g) || []).length === business.parts.filter((x) => x.show).length,
	],
	[
		'All major sections',
		['home', 'services', 'brands', 'parts', 'why', 'help', 'trust', 'location', 'faq'].every((id) =>
			html.includes(`id="${id}"`),
		),
	],
	[
		'Call buttons follow phone setting',
		['hero-call-btn', 'location-call-btn', 'dock-call-btn'].every((id) => hasTestId(id) === Boolean(phone)),
	],
	[
		'Phone links and structured data',
		phone ? html.includes(`href="tel:+${phone}"`) && schema.telephone === `+${phone}` : !schema.telephone,
	],
	[
		'WhatsApp follows contact setting',
		hasTestId('location-whatsapp-btn') === Boolean(whatsapp) &&
			(!whatsapp || html.includes(`href="https://wa.me/${whatsapp}"`)),
	],
	[
		'Gallery follows photo settings',
		html.includes('id="gallery"') === hasGallery && html.includes('href="#gallery"') === hasGallery,
	],
	['Review button follows review URL', hasTestId('google-review-btn') === Boolean(business.googleReviewUrl)],
	[
		'Rating follows visibility setting',
		hasTestId('google-rating') === Boolean(business.showRating && business.rating),
	],
	[
		'FAQ items match content',
		(html.match(/data-testid="faq-\d+"/g) || []).length === business.content.faq.items.length,
	],
	[
		'Theme picker includes all presets',
		hasTestId('theme-picker-toggle') &&
			business.themePresets.every((preset) => hasTestId(`theme-option-${preset.id}`)),
	],
	['Orange is the default preset', Boolean(orangeOption?.includes('aria-pressed="true"'))],
	[
		'Canonical URL follows website setting',
		html.includes('rel="canonical"') === Boolean(business.websiteUrl) &&
			(!business.websiteUrl || schema.url === business.websiteUrl),
	],
	['Text placeholders resolved', !/\{(?:name|address|year|rating|reviewCount|reviews|brand|directions)\}/.test(html)],
	['No prohibited vehicle descriptions', !/\bpetrol\b|electric vehicles|bicycles|cycling vehicles/i.test(html)],
	['LocalBusiness structured data', html.includes('application/ld+json') && html.includes('AutoPartsStore')],
	['No Eleventy template tokens', !html.includes('{% include') && !html.includes('{{ business.')],
];
let failed = 0;
for (const [label, ok] of checks) {
	console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
	if (!ok) failed++;
}
if (failed) process.exit(1);
console.log('All static website checks passed.');
