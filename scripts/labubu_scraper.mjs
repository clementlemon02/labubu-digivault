import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

/**
 * Final Labubu Scraper for PopMart SG
 * Extracts 50+ Labubu items with exact selectors.
 */

const TARGET_URL = 'https://www.popmart.com/sg/search/Labubu';
const OUTPUT_FILE = path.join(process.cwd(), 'constants', 'scraped_toys.json');

async function scrapeLabubu() {
    console.log('🚀 Starting Final Labubu Scraper...');

    process.env.PUPPETEER_CACHE_DIR = path.join(process.cwd(), 'scripts', '.puppeteer_cache');

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-blink-features=AutomationControlled',
        ],
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 1200 });

        await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        console.log(`📡 Navigating to ${TARGET_URL}...`);
        await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });

        console.log('⏳ Waiting for grid container...');
        await page.waitForSelector('[class*="index_infoBlock"]', { timeout: 20000 });

        // Aggressive Scroll to load all 50 items
        console.log('📜 Scrolling aggressively to load all items...');
        await page.evaluate(async () => {
            await new Promise((resolve) => {
                let totalHeight = 0;
                let distance = 200;
                let timer = setInterval(() => {
                    let scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;
                    if (totalHeight >= scrollHeight) {
                        clearInterval(timer);
                        resolve();
                    }
                }, 150);
            });
        });

        // Wait a bit more for images
        await new Promise(r => setTimeout(r, 2000));

        console.log('🔍 Extracting toy data with verified selectors...');
        const toys = await page.evaluate(() => {
            // The grid contains direct children that are the product cards
            const grid = document.querySelector('[class*="index_infoBlock"]');
            if (!grid) return [];

            const cards = Array.from(grid.children);

            return cards.map(card => {
                const link = card.querySelector('a[href*="/products/"]');
                if (!link) return null;

                const titleEl = link.querySelector('[class*="index_itemTitle"]');
                const priceEl = link.querySelector('[class*="index_itemPrice"]');
                const rarityEl = link.querySelector('[class*="index_leftTopIcon"] span');
                const imgEl = link.querySelector('img.ant-image-img');

                const title = titleEl?.textContent?.trim() || 'Unknown Labubu';
                const price = priceEl?.textContent?.trim() || 'N/A';
                const rarityLabel = rarityEl?.textContent?.trim() || 'Common';
                const imageUrl = imgEl?.getAttribute('src') || '';

                // Clean name and identify series
                const name = title.replace(/LABUBU |THE MONSTERS |SERIES-|Tumbler|【Singapore Limited-edition】/gi, '').trim();

                return {
                    id: `labubu-${Math.random().toString(36).substr(2, 9)}`,
                    name: name,
                    series: title.includes('ZIMOMO') ? 'Zimomo' : 'Labubu',
                    rarity: rarityLabel.toUpperCase().includes('LIMITED') ? 'Secret' :
                        (rarityLabel.toUpperCase().includes('NEW') ? 'Rare' : 'Common'),
                    imageUrl: imageUrl,
                    description: `${title}. A high-quality collectible from Pop Mart. Original price: ${price}.`,
                    price: price,
                    listingUrl: link.href
                };
            }).filter(item => item !== null);
        });

        console.log(`✅ Extracted data for ${toys.length} items.`);

        const validToys = toys.filter(t => t.imageUrl && t.imageUrl.startsWith('http'));
        console.log(`✨ Valid items with absolute image URLs: ${validToys.length}`);

        // Save to JSON
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(validToys, null, 2));
        console.log(`💾 Data saved to ${OUTPUT_FILE}`);

    } catch (error) {
        console.error('❌ Scrape failed:', error);
        await page.screenshot({ path: 'scripts/final_scrape_error.png' });
    } finally {
        await browser.close();
    }
}

scrapeLabubu();
