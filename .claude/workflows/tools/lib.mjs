// Run these tools from a checkout with node_modules. Set BROWSER_PATH if no known browser is found.
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
const require = createRequire(process.cwd() + '/package.json')
let pw; try { pw = require('playwright-core') } catch { pw = require('@playwright/test') }
const executablePath = [process.env.BROWSER_PATH, '/usr/bin/brave', '/opt/brave-bin/brave', '/usr/bin/chromium', '/usr/bin/google-chrome'].find((p) => p && existsSync(p))
export const launch = () => pw.chromium.launch(executablePath ? { executablePath } : {})
