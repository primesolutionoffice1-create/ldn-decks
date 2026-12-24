import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const form = fs.readFileSync(new URL('./PaidSearchLeadForm.jsx', import.meta.url), 'utf8');
const city = fs.readFileSync(new URL('./CityLeadFormSection.jsx', import.meta.url), 'utf8');

test('the shared form still posts the same field names and derives message from the visit', () => {
  for (const name of [
    'ldn_extra_field',
    'state',
    'service',
    'leadSource',
    'page_type',
    'page_city',
    'page_county',
  ]) {
    assert.match(form, new RegExp(`name="${name}"`), name);
  }
  assert.match(form, /<LeadRequestMessageInput\s+service=\{service\}\s*\/>/);
  assert.equal(form.includes('Paid search written estimate request for'), false);
  assert.equal(form.includes('name="message"'), false);
  assert.match(city, /leadSource="Local SEO city page"/);
  assert.match(city, /service=\{cityService\}/);
  assert.match(city, /const cityService = `\$\{city\} \$\{service\}`;/);
});
