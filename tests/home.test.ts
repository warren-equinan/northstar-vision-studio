import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroSubtext } from '../src/lib/site.ts';
test('home hero subtext reads exactly as approved',()=>assert.equal(heroSubtext,'Discover exceptional eye care and stylish eyewear designed around your every lifestyle.'));
