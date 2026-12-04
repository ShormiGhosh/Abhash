import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tools/tests',timeout:60000,fullyParallel:false,workers:1,
 reporter:[['list'],['html',{open:'never'}],['json',{outputFile:'.artifacts/ui-test-results.json'}]],
 use:{baseURL:'http://127.0.0.1:4173',channel:'chrome',viewport:{width:1440,height:1000},locale:'en-GB',timezoneId:'Asia/Dhaka',trace:'retain-on-failure'},
 webServer:{command:'python tools/serve_frontend.py --port 4173 --bind 127.0.0.1 --directory frontend-mockup',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI,timeout:15000,stdout:'ignore',stderr:'ignore'}
});
