from playwright.sync_api import sync_playwright
from pathlib import Path
base='http://127.0.0.1:4174'
out=Path('../output/sn-tech');out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1,reduced_motion='reduce')
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(base,wait_until='networkidle');page.wait_for_timeout(600)
 print('Home title:',page.title(),'hero:',page.locator('h1').inner_text())
 print('errors:',errors)
 page.screenshot(path=str(out/'SN_Tech_Homepage.png'),full_page=True)
 page.screenshot(path=str(out/'SN_Tech_Desktop.png'))
 page.goto(base+'/services');page.wait_for_timeout(250);print('services',page.locator('main').inner_text()[:180]);page.screenshot(path=str(out/'SN_Tech_Services.png'))
 mobile=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True,reduced_motion='reduce')
 mobile.goto(base,wait_until='networkidle');mobile.screenshot(path=str(out/'SN_Tech_Mobile.png'),full_page=True)
 print('mobile overflow',mobile.evaluate('({body:document.body.scrollWidth, viewport:innerWidth})'))
 mobile.get_by_role('button',name='Open menu').click();mobile.get_by_role('link',name='Products',exact=True).first.click();mobile.wait_for_url('**/products');print('mobile menu works')
 page.goto(base+'/admin');page.get_by_label('Email address').fill('preview@sntechsolutions.in');page.get_by_label('Password').fill('local-preview-test-2027');page.get_by_role('button',name='Sign in',exact=True).click();page.get_by_role('heading',name='Good to see you.').wait_for();page.screenshot(path=str(out/'SN_Tech_Admin_Dashboard.png'))
 page.get_by_role('button',name='Services',exact=True).click();page.get_by_text('60 records').wait_for();page.screenshot(path=str(out/'SN_Tech_Admin_Services.png'))
 print('Admin services loaded; browser errors:',errors)
 browser.close()
