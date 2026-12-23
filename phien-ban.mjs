// Run before every push: stamps each script and stylesheet with a hash of its content,
// so a browser can never pair a new file with an old one it still has in its cache.
import fs from 'fs';import {createHash} from 'crypto';
const html=fs.readFileSync('index.html','utf8').replace(/(src|href)="([\w-]+\.(?:js|css))(?:\?v=\w+)?"/g,(_,a,f)=>`${a}="${f}?v=${createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0,8)}"`);
fs.writeFileSync('index.html',html);console.log(html.match(/[\w-]+\.(js|css)\?v=\w+/g).join('\n'));
