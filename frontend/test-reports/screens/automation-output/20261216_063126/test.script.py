async def run_test(page, output_dir, page_url):
    import json

    results = []
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    try:
        for name, size in [("desktop", {"width":1920,"height":1080}), ("tablet", {"width":768,"height":1024}), ("mobile", {"width":390,"height":844})]:
            await page.set_viewport_size(size)
            await page.goto("https://fikri-reel--6k8txgqs.preview.emergentagent.com", wait_until="networkidle")
            await page.wait_for_selector('[data-testid="hero-section"]', timeout=10000)
            await page.wait_for_timeout(700)
            overflow = await page.evaluate("""() => ({doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, viewport: window.innerWidth})""")
            title = await page.locator('.hero-title').bounding_box()
            note = await page.locator('.hero-side-note').bounding_box()
            overlap = not (title['x']+title['width'] <= note['x'] or note['x']+note['width'] <= title['x'] or title['y']+title['height'] <= note['y'] or note['y']+note['height'] <= title['y'])
            intro = page.locator('[data-testid="about-editable-introduction"]')
            await intro.scroll_into_view_if_needed()
            about_text = await intro.inner_text()
            results.append({"viewport":name,"overflow":overflow,"hero_overlap":overlap,"about_intro":bool(about_text.strip()),"portrait_visible":await page.locator('[data-testid="portrait-placeholder"]').is_visible()})
        # interaction checks at desktop
        await page.set_viewport_size({"width":1920,"height":1080})
        await page.goto("https://fikri-reel--6k8txgqs.preview.emergentagent.com", wait_until="networkidle")
        await page.wait_for_selector('[data-testid="project-01-button"]')
        await page.locator('[data-testid="project-01-button"]').scroll_into_view_if_needed()
        await page.locator('[data-testid="project-01-button"]').click()
        modal = page.locator('[data-testid="project-detail-modal"]')
        modal_open = await modal.is_visible()
        await page.locator('[data-testid="close-project-modal"]').click()
        modal_closed = not await modal.is_visible()
        play = page.locator('[data-testid="play-showreel-/-2026"]')
        await play.scroll_into_view_if_needed(); await play.click()
        media_changed = "PREVIEW READY" in await page.locator('[data-testid="media-placeholder-showreel-/-2026"]').inner_text()
        await page.locator('[data-testid="nav-about-link"]').click(); await page.wait_for_timeout(300)
        nav_about = await page.locator('[data-testid="about-section"]').is_visible()
        errors_text = await page.evaluate("""() => Array.from(document.querySelectorAll('.error, [class*="error"], [id*="error"]')).map(el => el.textContent).join(', ')""")
        print("RESPONSIVE_RESULTS", json.dumps(results))
        print("INTERACTIONS", json.dumps({"modal_open":modal_open,"modal_closed":modal_closed,"media_changed":media_changed,"nav_about":nav_about,"page_errors":errors,"visible_error_text":errors_text}))
    except Exception as e:
        print("FINDING: test execution failed: " + str(e))
        raise