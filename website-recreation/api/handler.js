import { createAppServer } from '../server.js';
import path from 'node:path';
import os from 'node:os';

const handler = createAppServer({
  dataFile: path.join(os.tmpdir(), 'retzef-preview.json')
}).listeners('request')[0];

export default function vercelHandler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const route = url.searchParams.get('__path');
  if (route !== null) {
    url.searchParams.delete('__path');
    const query = url.searchParams.toString();
    req.url = '/' + route + (query ? '?' + query : '');
  }
  return handler(req, res);
}
