import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroSubtext } from '../src/lib/site.ts';
test('home hero subtext reads exactly as approved',()=>assert.equal(heroSubtext,'Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.'));
