// scripts/generate-sitemap.js (ESM — works with "type":"module")
import fs from 'fs-extra';
import path from 'path';
import axios from 'axios';
import { SitemapStream, SitemapIndexStream } from 'sitemap';
import yargs from 'yargs/yargs';
import { hideBin } from 'yargs/helpers';

const argv = yargs(hideBin(process.argv))
  .option('api', { type: 'string', default: 'https://api.ezyshopping.site/api/products' })
  .option('hostname', { type: 'string', default: 'https://ezyshopping.site' })
  .option('out', { type: 'string', default: 'public' })
  .option('perPage', { type: 'number', default: 100 })
  .option('split', { type: 'number', default: 48000 })
  .help()
  .argv;

const API = argv.api;
const HOSTNAME = argv.hostname.replace(/\/$/, '');
const OUT_DIR = path.resolve(argv.out);
const PER_PAGE = argv.perPage;
const SPLIT_LIMIT = argv.split;

async function fetchAllProducts() {
  try {
    // Try a simple GET first
    const first = await axios.get(API, { timeout: 15000 });
    const body = first.data;

    if (Array.isArray(body)) return body;
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.products)) return body.products;

    // fallback: paginated loop using page & limit
    const results = [];
    let page = 1;
    while (true) {
      const res = await axios.get(API, {
        params: { page, limit: PER_PAGE },
        timeout: 15000,
      });
      const d = res.data;
      let items = null;
      if (Array.isArray(d)) items = d;
      else if (Array.isArray(d.data)) items = d.data;
      else if (Array.isArray(d.products)) items = d.products;
      else if (Array.isArray(d.items)) items = d.items;

      if (!items || items.length === 0) break;
      results.push(...items);

      if (d.totalPages && page >= d.totalPages) break;
      if (d.total && d.limit && results.length >= d.total) break;

      page++;
      if (page > 10000) break;
    }
    return results;
  } catch (err) {
    console.error('Error fetching products:', err.message || err);
    throw err;
  }
}

function productUrlFor(p) {
  // Try common id/slug fields
  const id = p.slug || p._id || p.id || p.productId;
  return id ? `${HOSTNAME}/product/${id}` : null;
}

async function writeSitemaps(urls) {
  await fs.ensureDir(OUT_DIR);

  if (urls.length <= SPLIT_LIMIT) {
    const smStream = new SitemapStream({ hostname: HOSTNAME });
    const outFile = path.join(OUT_DIR, 'sitemap.xml');
    const writeStream = fs.createWriteStream(outFile);
    smStream.pipe(writeStream);

    urls.forEach(u => {
      smStream.write({ url: u.replace(HOSTNAME, ''), changefreq: 'weekly', priority: 0.7 });
    });
    smStream.end();

    await new Promise((res, rej) => {
      writeStream.on('finish', res);
      writeStream.on('error', rej);
    });

    console.log('Wrote', outFile, 'with', urls.length, 'URLs');
    return { sitemaps: ['sitemap.xml'] };
  } else {
    // split into multiple sitemap files
    const chunks = [];
    for (let i = 0; i < urls.length; i += SPLIT_LIMIT) {
      chunks.push(urls.slice(i, i + SPLIT_LIMIT));
    }

    const sitemapFiles = [];
    for (let i = 0; i < chunks.length; i++) {
      const name = `sitemap-${i + 1}.xml`;
      const smStream = new SitemapStream({ hostname: HOSTNAME });
      const outFile = path.join(OUT_DIR, name);
      const writeStream = fs.createWriteStream(outFile);
      smStream.pipe(writeStream);

      chunks[i].forEach(u => {
        smStream.write({ url: u.replace(HOSTNAME, ''), changefreq: 'weekly', priority: 0.7 });
      });
      smStream.end();

      await new Promise((res, rej) => {
        writeStream.on('finish', res);
        writeStream.on('error', rej);
      });

      sitemapFiles.push(name);
      console.log('Wrote', outFile, 'with', chunks[i].length, 'URLs');
    }

    const indexOut = path.join(OUT_DIR, 'sitemap-index.xml');
    const indexWrite = fs.createWriteStream(indexOut);
    const idxStream = new SitemapIndexStream();
    idxStream.pipe(indexWrite);
    sitemapFiles.forEach(f => {
      idxStream.write({ url: `${HOSTNAME}/${f}` });
    });
    idxStream.end();

    await new Promise((res, rej) => {
      indexWrite.on('finish', res);
      indexWrite.on('error', rej);
    });

    console.log('Wrote sitemap index with', sitemapFiles.length, 'sitemaps');
    return { sitemaps: sitemapFiles, index: 'sitemap-index.xml' };
  }
}

(async () => {
  try {
    console.log('Fetching products from', API);
    const products = await fetchAllProducts();
    console.log('Total products fetched:', products.length);

    const urls = [];
    for (const p of products) {
      const url = productUrlFor(p);
      if (url) urls.push(url);
    }

    if (urls.length === 0) {
      console.warn('No product URLs generated. Check API shape or product fields.');
      return;
    }

    const result = await writeSitemaps(urls);

    // update robots.txt
    const robotsPath = path.join(OUT_DIR, 'robots.txt');
    let robots = '';
    if (await fs.pathExists(robotsPath)) {
      robots = await fs.readFile(robotsPath, 'utf8');
    }
    const sitemapLine = result.index ? `Sitemap: ${HOSTNAME}/${result.index}` : `Sitemap: ${HOSTNAME}/sitemap.xml`;
    if (!robots.includes(sitemapLine)) {
      robots += `\n${sitemapLine}\n`;
      await fs.writeFile(robotsPath, robots, 'utf8');
      console.log('Updated robots.txt with sitemap line.');
    }

    console.log('All done. Generated sitemaps in', OUT_DIR);
    console.log('Sitemaps:', result.sitemaps || ['sitemap.xml']);
    if (result.index) console.log('Index:', result.index);
  } catch (err) {
    console.error('Failed:', err);
    process.exit(1);
  }
})();
