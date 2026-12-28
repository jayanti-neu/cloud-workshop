"""Run after npm run build. Requires Python Playwright and installed Chromium."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler,directory=str(root/'dist')))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        options={'args':['--no-sandbox']}
        if os.getenv('CHROMIUM_PATH'): options['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**options)
        desktop=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
        errors=[]
        desktop.on('pageerror',lambda error:errors.append(str(error)))
        # Simulate the embedded preview losing its external CSS requests.
        # The page must still have its real visual layout, not browser defaults.
        desktop.route('**/*.css',lambda route:route.abort())
        desktop.goto(url)
        expect(desktop.locator('.header')).to_have_css('display','flex')
        expect(desktop.locator('.scene-svg')).to_be_visible()
        expect(desktop.locator('.primary-button')).to_have_css('background-color','rgb(53, 94, 222)')
        expect(desktop.get_by_role('heading',name='Your shop starts on your laptop.')).to_be_visible()
        expect(desktop.get_by_role('button',name='Previous')).to_be_disabled()
        desktop.screenshot(path=str(root/'preview.png'))
        desktop.get_by_role('button',name='Continue').click()
        expect(desktop.get_by_role('heading',name='An app needs to be running.')).to_be_visible()
        desktop.get_by_role('button',name='Start TinyShop').click()
        expect(desktop.locator('figcaption')).to_have_text('TinyShop is now a running process on your laptop.')
        desktop.get_by_role('button',name='Stop TinyShop').click()
        expect(desktop.locator('figcaption')).to_have_text('TinyShop is installed but not running.')
        expect(desktop.get_by_text('Not running',exact=True)).to_be_visible()
        desktop.get_by_role('button',name='Continue').click()
        desktop.get_by_role('button',name='Stop the app').click()
        expect(desktop.locator('figcaption')).to_contain_text('TinyShop has stopped')
        desktop.get_by_role('button',name='Restart the app').click()
        expect(desktop.locator('figcaption')).to_contain_text('TinyShop is running')
        desktop.goto(url)
        expect(desktop.get_by_role('heading',name='What if the app stops?')).to_be_visible()
        desktop.get_by_role('button',name='Contents').click()
        expect(desktop.get_by_text('2 of 19 lessons completed')).to_be_visible()
        desktop.get_by_role('button',name='The wrong port won’t work.').click()
        desktop.get_by_role('button',name='Request port 3001').click()
        expect(desktop.locator('figcaption')).to_contain_text('No listener matches.')
        desktop.go_back()
        expect(desktop.get_by_role('heading',name='What if the app stops?')).to_be_visible()
        desktop.goto(url+'#localhost')
        expect(desktop.get_by_role('heading',name='Localhost means this device.')).to_be_visible()
        desktop.get_by_role('button',name='Trace localhost',exact=True).click()
        expect(desktop.locator('figcaption')).to_contain_text('stays inside your laptop')
        desktop.goto(url+'#phone-localhost')
        desktop.get_by_role('button',name='Send request',exact=True).click()
        expect(desktop.locator('figcaption')).to_contain_text('no TinyShop listener there')
        desktop.get_by_role('radio',name='Laptop').check()
        desktop.get_by_role('button',name='Send request',exact=True).click()
        expect(desktop.locator('figcaption')).to_contain_text('sends the page back')
        desktop.get_by_role('button',name='Send another request').click()
        expect(desktop.locator('figcaption')).to_contain_text('sends the page back')
        desktop.goto(url+'#lan')
        desktop.get_by_role('button',name='Send request',exact=True).click()
        expect(desktop.locator('figcaption')).to_contain_text('listens only on 127.0.0.1')
        desktop.get_by_role('radio',name='localhost:3000').check()
        desktop.get_by_role('button',name='Send request',exact=True).click()
        expect(desktop.locator('figcaption')).to_contain_text('no TinyShop listener there')
        desktop.goto(url+'#remote')
        desktop.get_by_role('button',name='Rent a host in the model').click()
        expect(desktop.locator('figcaption')).to_contain_text('code and running process are not there')
        desktop.get_by_role('button',name='Continue').click()
        for action,outcome in [
            ('Deliver the application code','Files alone cannot answer'),
            ('Prepare the runtime and configuration','still is not running'),
            ('Start the app','process is running'),
            ('Verify from the remote host','not public internet access')
        ]:
            desktop.get_by_role('button',name=action,exact=True).click()
            expect(desktop.locator('figcaption')).to_contain_text(outcome)
        desktop.screenshot(path=str(root/'deployment-preview.png'))
        desktop.get_by_role('button',name='Restart deployment simulation').click()
        expect(desktop.locator('figcaption')).to_contain_text('no TinyShop code or process')
        desktop.get_by_role('button',name='Continue').click()
        desktop.get_by_role('button',name='Turn off your laptop').click()
        expect(desktop.locator('figcaption')).to_contain_text('secured entry point')
        desktop.get_by_role('button',name='Finish chapter').click()
        expect(desktop.get_by_role('heading',name='You reached the end of the chapter.')).to_be_visible()
        desktop.get_by_role('button',name='Try the optional practice').click()
        expect(desktop.get_by_role('heading',name='Try it on your own computer.')).to_be_visible()
        with desktop.expect_download() as info:
            desktop.get_by_role('link',name='Download server.mjs').click()
        assert info.value.suggested_filename=='server.mjs'
        assert Path(info.value.path()).read_text()==(root/'starter/server.mjs').read_text()
        assert not errors,errors
        for width in (320,390,600):
            mobile=browser.new_page(viewport={'width':width,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
            mobile.on('pageerror',lambda error:errors.append(str(error)))
            mobile.goto(url)
            if width==390:mobile.screenshot(path=str(root/'mobile-preview.png'),full_page=True)
            for i in range(19):
                expect(mobile.get_by_text(f'Lesson {i+1} of 19')).to_be_visible()
                assert mobile.evaluate('document.documentElement.scrollWidth === window.innerWidth'), f'overflow {width}px on lesson {i+1}'
                demo=mobile.locator('.demo-button')
                for _ in range(4 if i==17 else 1):
                    if not demo.count():break
                    demo.tap()
                    assert mobile.evaluate('document.documentElement.scrollWidth === window.innerWidth'), f'overflow {width}px activated on lesson {i+1}'
                if i in (1,2,6,11,12,17):
                    expect(mobile.locator('.scene-svg')).to_be_visible()
                    assert mobile.get_by_text('Reset illustration',exact=True).count()==0
                mobile.get_by_role('button',name='Continue' if i<18 else 'Finish chapter').tap()
            expect(mobile.get_by_role('heading',name='Your first chapter is complete.')).to_be_visible()
            mobile.close()
        assert not errors,errors
        browser.close()
finally:
    server.shutdown()
