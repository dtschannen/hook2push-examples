// Usage: node send.ts "Deploy finished" "api v2.4.1 is live"
import { notify } from "./notify.ts";

const [title = "Hello from Node", body, url] = process.argv.slice(2);
await notify({ title, body, url });
