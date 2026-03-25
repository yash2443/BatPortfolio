import os
import re
import asyncio
from playwright.async_api import async_playwright

async def take_screenshots():
    js_file_path = 'js/pages/resources.js'
    img_dir = 'img/resources'
    
    print("Initializing...")
    if not os.path.exists(img_dir):
        os.makedirs(img_dir)
        
    with open(js_file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract all URLs and Titles
    urls = re.findall(r"url:\s*'([^']+)'", content)
    titles = re.findall(r"title:\s*'([^']+)'", content)
    
    # We will use the URL to uniquely identify and replace the img path
    if len(urls) != len(titles):
        print(f"Warning: Discrepancy between number of urls ({len(urls)}) and titles ({len(titles)})")
    
    print(f"Found {len(urls)} resources to check and screenshot.")

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # Setting a user agent to help minimize Cloudflare blocks
        context = await browser.new_context(
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            viewport={'width': 1280, 'height': 800}
        )
        
        for i, url in enumerate(urls):
            # Fallback title if arrays mismatched
            title = titles[i] if i < len(titles) else f"Site_{i}"
            
            # Create a safe filename consisting of alphanumeric and underscores
            safe_title = re.sub(r'[^a-zA-Z0-9]', '_', title).lower().strip('_')
            img_filename = f"{safe_title}_{i}.jpg"
            img_path = os.path.join(img_dir, img_filename)
            
            if os.path.exists(img_path):
                print(f"[{i+1}/{len(urls)}] Skipping {title}, screenshot already exists.")
            else:
                page = await context.new_page()
                print(f"[{i+1}/{len(urls)}] Capturing {title} ({url})...")
                try:
                    await page.goto(url, timeout=25000, wait_until='load')
                    # Wait an additional 3 seconds for popups, lazy-loaded images, or Cloudflare to resolve
                    await page.wait_for_timeout(3000)
                    
                    # Take the screenshot
                    await page.screenshot(path=img_path, type='jpeg', quality=80)
                    print(f"  -> Saved {img_filename}")
                except Exception as e:
                    print(f"  -> Failed to capture {url}: {e}")
                finally:
                    await page.close()
                    
            # Update the JS file content to point to the local file
            # Pattern matches: url: '<the_url>', img: '<anything>'
            pattern = r"(url:\s*'" + re.escape(url) + r"',\s*img:\s*')[^']+'"
            replacement = r"\g<1>img/resources/" + img_filename + "'"
            content = re.sub(pattern, replacement, content)

        await browser.close()
        
    print("Writing updated links to resources.js...")
    with open(js_file_path, 'w', encoding='utf-8') as f:
        f.write(content)
        
    print("All done!")

if __name__ == '__main__':
    asyncio.run(take_screenshots())
