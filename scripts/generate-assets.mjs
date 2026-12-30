import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const servicesDir = path.join(publicDir, 'images', 'services');
const iconsDir = path.join(publicDir, 'icons');

const esc = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const W = 1200;
const H = 675;

const frame = (body, title, kicker) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0a0a0a"/>
  <g opacity="0.12" stroke="#ffffff" stroke-width="1">
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${100 + i * 100}" y1="0" x2="${100 + i * 100}" y2="${H}"/>`).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${60 + i * 100}" x2="${W}" y2="${60 + i * 100}"/>`).join('')}
  </g>
  <g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    ${body}
  </g>
  <text x="64" y="588" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="4">${kicker}</text>
  <text x="64" y="632" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="700">${esc(title)}</text>
</svg>`;

const services = [
  {
    file: 'custom-software-development.webp',
    title: 'Custom Software Development',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <rect x="150" y="150" width="330" height="250" rx="18"/>
      <line x1="150" y1="205" x2="480" y2="205"/>
      <circle cx="190" cy="178" r="7" fill="#fff"/>
      <circle cx="215" cy="178" r="7" fill="#fff"/>
      <circle cx="240" cy="178" r="7" fill="#fff"/>
      <path d="M245 255 L205 300 L245 345"/>
      <path d="M385 255 L425 300 L385 345"/>
      <line x1="330" y1="245" x2="300" y2="355"/>
      <rect x="620" y="130" width="400" height="90" rx="14"/>
      <rect x="620" y="250" width="400" height="90" rx="14"/>
      <rect x="620" y="370" width="400" height="90" rx="14"/>
      <circle cx="665" cy="175" r="12"/>
      <circle cx="665" cy="295" r="12"/>
      <circle cx="665" cy="415" r="12"/>
      <line x1="710" y1="175" x2="960" y2="175"/>
      <line x1="710" y1="295" x2="930" y2="295"/>
      <line x1="710" y1="415" x2="980" y2="415"/>
      <path d="M480 300 C540 300 560 175 620 175"/>
      <path d="M480 300 C540 300 560 415 620 415"/>
    `,
  },
  {
    file: 'web-development.webp',
    title: 'Web Development',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <rect x="140" y="120" width="920" height="420" rx="20"/>
      <line x1="140" y1="178" x2="1060" y2="178"/>
      <circle cx="180" cy="149" r="7" fill="#fff"/>
      <circle cx="205" cy="149" r="7" fill="#fff"/>
      <circle cx="230" cy="149" r="7" fill="#fff"/>
      <rect x="185" y="220" width="305" height="130" rx="12"/>
      <rect x="520" y="220" width="220" height="130" rx="12"/>
      <rect x="770" y="220" width="240" height="130" rx="12"/>
      <rect x="185" y="382" width="420" height="112" rx="12"/>
      <line x1="520" y1="405" x2="980" y2="405"/>
      <line x1="520" y1="440" x2="900" y2="440"/>
      <line x1="520" y1="475" x2="820" y2="475"/>
      <circle cx="825" cy="392" r="26"/>
    `,
  },
  {
    file: 'mobile-app-development.webp',
    title: 'Mobile App Development',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <rect x="400" y="80" width="280" height="480" rx="38"/>
      <line x1="490" y1="112" x2="590" y2="112"/>
      <rect x="445" y="160" width="190" height="110" rx="14"/>
      <rect x="445" y="292" width="88" height="88" rx="12"/>
      <rect x="547" y="292" width="88" height="88" rx="12"/>
      <rect x="445" y="402" width="190" height="55" rx="12"/>
      <circle cx="540" cy="505" r="14"/>
      <rect x="740" y="170" width="260" height="74" rx="14"/>
      <rect x="740" y="280" width="200" height="74" rx="14"/>
      <rect x="740" y="390" width="300" height="74" rx="14"/>
      <path d="M680 240 C710 240 710 207 740 207"/>
      <path d="M680 320 C710 320 710 317 740 317"/>
      <path d="M680 400 C710 400 710 427 740 427"/>
    `,
  },
  {
    file: 'ai-solutions.webp',
    title: 'AI Solutions & Intelligent Applications',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <circle cx="600" cy="310" r="86"/>
      <circle cx="600" cy="310" r="42"/>
      <circle cx="300" cy="165" r="34"/>
      <circle cx="930" cy="155" r="34"/>
      <circle cx="250" cy="445" r="34"/>
      <circle cx="900" cy="455" r="34"/>
      <circle cx="600" cy="95" r="28"/>
      <line x1="325" y1="180" x2="520" y2="268"/>
      <line x1="900" y1="175" x2="680" y2="268"/>
      <line x1="280" y1="425" x2="528" y2="355"/>
      <line x1="870" y1="438" x2="678" y2="355"/>
      <line x1="600" y1="123" x2="600" y2="224"/>
      <path d="M760 110 h30 M775 95 v30"/>
      <path d="M310 330 h24 M322 318 v24"/>
    `,
  },
  {
    file: 'erp-development.webp',
    title: 'ERP & Business Applications',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <rect x="150" y="130" width="260" height="140" rx="14"/>
      <rect x="470" y="130" width="260" height="140" rx="14"/>
      <rect x="790" y="130" width="260" height="140" rx="14"/>
      <rect x="150" y="330" width="260" height="140" rx="14"/>
      <rect x="470" y="330" width="260" height="140" rx="14"/>
      <rect x="790" y="330" width="260" height="140" rx="14"/>
      <line x1="280" y1="270" x2="280" y2="330"/>
      <line x1="600" y1="270" x2="600" y2="330"/>
      <line x1="920" y1="270" x2="920" y2="330"/>
      <line x1="410" y1="200" x2="470" y2="200"/>
      <line x1="730" y1="200" x2="790" y2="200"/>
      <line x1="410" y1="400" x2="470" y2="400"/>
      <line x1="730" y1="400" x2="790" y2="400"/>
      <line x1="205" y1="180" x2="355" y2="180"/>
      <line x1="205" y1="215" x2="310" y2="215"/>
      <line x1="525" y1="180" x2="675" y2="180"/>
      <line x1="525" y1="215" x2="630" y2="215"/>
      <line x1="845" y1="180" x2="995" y2="180"/>
      <line x1="845" y1="215" x2="950" y2="215"/>
      <line x1="205" y1="380" x2="355" y2="380"/>
      <line x1="205" y1="415" x2="310" y2="415"/>
      <line x1="525" y1="380" x2="675" y2="380"/>
      <line x1="525" y1="415" x2="630" y2="415"/>
      <line x1="845" y1="380" x2="995" y2="380"/>
      <line x1="845" y1="415" x2="950" y2="415"/>
    `,
  },
  {
    file: 'seo-digital-marketing.webp',
    title: 'SEO & Digital Marketing',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <line x1="160" y1="525" x2="1040" y2="525"/>
      <rect x="215" y="410" width="86" height="115" rx="8"/>
      <rect x="350" y="335" width="86" height="190" rx="8"/>
      <rect x="485" y="255" width="86" height="270" rx="8"/>
      <rect x="620" y="170" width="86" height="355" rx="8"/>
      <path d="M215 320 L380 235 L530 260 L760 130"/>
      <path d="M700 130 L760 130 L760 190"/>
      <circle cx="855" cy="350" r="92"/>
      <line x1="922" y1="417" x2="1015" y2="510"/>
    `,
  },
  {
    file: 'hosting-cloud.webp',
    title: 'Hosting & Cloud Solutions',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <path d="M360 250 a115 115 0 0 1 220 -50 a95 95 0 0 1 160 70 a90 90 0 0 1 -10 180 h-380 a110 110 0 0 1 10 -200 z"/>
      <rect x="330" y="350" width="360" height="62" rx="12"/>
      <rect x="330" y="432" width="360" height="62" rx="12"/>
      <circle cx="370" cy="381" r="8" fill="#fff"/>
      <circle cx="370" cy="463" r="8" fill="#fff"/>
      <line x1="415" y1="381" x2="620" y2="381"/>
      <line x1="415" y1="463" x2="620" y2="463"/>
      <path d="M790 200 l80 35 v100 c0 95 -55 150 -80 165 c-25 -15 -80 -70 -80 -165 v-100 z"/>
      <path d="M755 355 l24 24 l48 -52"/>
    `,
  },
  {
    file: 'printing-solutions.webp',
    title: 'Specialized Printing Solutions',
    kicker: 'THINKABLE INNOVATIONS',
    body: `
      <rect x="170" y="150" width="430" height="270" rx="20"/>
      <circle cx="295" cy="250" r="46"/>
      <path d="M245 360 c10 -45 90 -45 100 0"/>
      <line x1="390" y1="220" x2="550" y2="220"/>
      <line x1="390" y1="262" x2="530" y2="262"/>
      <line x1="390" y1="304" x2="550" y2="304"/>
      <rect x="390" y="340" width="150" height="46" rx="8"/>
      <rect x="680" y="120" width="350" height="120" rx="14"/>
      <rect x="680" y="280" width="350" height="180" rx="14"/>
      <circle cx="790" cy="370" r="48"/>
      <path d="M775 370 l12 12 l24 -26"/>
      <line x1="865" y1="340" x2="985" y2="340"/>
      <line x1="865" y1="378" x2="965" y2="378"/>
      <line x1="730" y1="180" x2="960" y2="180"/>
    `,
  },
];

const iconSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#000000"/>
  <rect x="26" y="26" width="460" height="460" rx="92" fill="none" stroke="#ffffff" stroke-width="14"/>
  <text x="256" y="318" text-anchor="middle" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="228" font-weight="700" letter-spacing="-12">Ti</text>
</svg>`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#000000"/>
  <g opacity="0.16" stroke="#ffffff" stroke-width="1">
    ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1200" y2="${i * 100}"/>`).join('')}
  </g>
  <rect x="72" y="72" width="86" height="86" rx="22" fill="#ffffff"/>
  <text x="115" y="132" text-anchor="middle" fill="#000000" font-family="Helvetica, Arial, sans-serif" font-size="44" font-weight="700">Ti</text>
  <text x="184" y="112" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700">Thinkable Innovations</text>
  <text x="184" y="145" fill="#ffffff" opacity="0.68" font-family="Helvetica, Arial, sans-serif" font-size="19" letter-spacing="2">BANGALORE · KARNATAKA · INDIA</text>
  <text x="72" y="310" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700">We Turn Ideas Into</text>
  <text x="72" y="386" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700">Digital Solutions.</text>
  <line x1="72" y1="438" x2="1128" y2="438" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
  <text x="72" y="494" fill="#ffffff" opacity="0.86" font-family="Helvetica, Arial, sans-serif" font-size="26">Software · AI · ERP · Cloud · Web &amp; Mobile · Digital Growth</text>
  <text x="72" y="566" fill="#ffffff" opacity="0.58" font-family="Helvetica, Arial, sans-serif" font-size="20">thinkableinnovations.com · +91 90357 44801</text>
</svg>`;

async function main() {
  await mkdir(servicesDir, { recursive: true });
  await mkdir(iconsDir, { recursive: true });

  for (const service of services) {
    const svg = frame(service.body, service.title, service.kicker);
    await sharp(Buffer.from(svg))
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(servicesDir, service.file));
  }

  await sharp(Buffer.from(ogSvg)).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(publicDir, 'og-image.jpg'));

  const icon = iconSvg(512);
  await sharp(Buffer.from(icon)).png().toFile(path.join(iconsDir, 'icon-512.png'));
  await sharp(Buffer.from(icon)).resize(192, 192).png().toFile(path.join(iconsDir, 'icon-192.png'));
  await sharp(Buffer.from(icon)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(Buffer.from(icon)).resize(64, 64).png().toFile(path.join(root, 'app', 'icon.png'));
  await sharp(Buffer.from(icon)).resize(180, 180).png().toFile(path.join(root, 'app', 'apple-icon.png'));

  console.log('Generated service images, OG image and icons.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
