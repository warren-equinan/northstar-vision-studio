import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findService, services, locations, site } from '../src/lib/site.ts';
test('service slugs are unique and routable',()=>{
  assert.equal(new Set(services.map(s=>s.slug)).size,services.length);
  for(const service of services){assert.equal(findService(service.slug),service);assert.match(service.slug,/^[a-z0-9-]+$/);}
});
test('unknown service returns undefined',()=>assert.equal(findService('unknown'),undefined));
test('location identifiers are unique',()=>assert.equal(new Set(locations.map(l=>l.id)).size,locations.length));
test('home tagline is the hero heading text',()=>assert.equal(site.tagline,'See Beyond the everybody ordinaries.'));
test('main navigation contains the five starter routes',()=>assert.deepEqual(site.navigation.map(n=>n.href),['/','/services','/locations','/about','/contact']));
