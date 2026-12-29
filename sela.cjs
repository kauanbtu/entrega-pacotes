// sela.cjs fecha <publica> | abre <privada> : stdin -> stdout, RSA-OAEP + AES-256-GCM
const c = require('crypto'), f = require('fs'), [m, a] = process.argv.slice(2), e = f.readFileSync(0), o = { key: f.readFileSync(a), oaepHash: 'sha256' };
if (m === 'fecha') { const k = c.randomBytes(32), iv = c.randomBytes(12), g = c.createCipheriv('aes-256-gcm', k, iv), d = Buffer.concat([g.update(e), g.final()]); process.stdout.write([c.publicEncrypt(o, k), iv, g.getAuthTag(), d].map((b) => b.toString('base64')).join('.')); }
else { const [k, iv, t, d] = e.toString().trim().split('.').map((x) => Buffer.from(x, 'base64')), g = c.createDecipheriv('aes-256-gcm', c.privateDecrypt(o, k), iv); g.setAuthTag(t); process.stdout.write(Buffer.concat([g.update(d), g.final()])); }
