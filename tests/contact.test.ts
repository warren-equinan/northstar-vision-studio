import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../src/features/contact/validation.ts';
const valid = {name:'Demo User',email:'demo@example.test',message:'A sample enquiry only.'};
test('valid enquiry passes',()=>assert.deepEqual(validateContact(valid),{}));
test('blank fields fail',()=>assert.deepEqual(Object.keys(validateContact({name:' ',email:'',message:''})),['name','email','message']));
test('invalid email fails',()=>assert.ok(validateContact({...valid,email:'demo@invalid'}).email));
test('message length limit enforced',()=>assert.ok(validateContact({...valid,message:'x'.repeat(1001)}).message));
test('surrounding spaces accepted on otherwise valid fields',()=>assert.deepEqual(validateContact({...valid,name:' Demo User ',email:' demo@example.test '}),{}));
