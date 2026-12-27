import assert from 'node:assert/strict'
import test from 'node:test'
import { submitContact, validateContact, serviceOptions } from '../lib/contact.ts'

const valid = {
  fullName: 'Test Contact',
  email: 'test@example.invalid',
  phone: '',
  serviceType: 'gmao',
  message: 'Test sans envoi réel',
  preferredContact: 'email',
}

function mocks({ dbFails = false, mailFails = false, configured = true } = {}) {
  const calls = []
  return {
    calls,
    deps: {
      persist: async (contact, ref) => {
        calls.push(['persist', contact, ref])
        if (dbFails) throw Error('database failure')
      },
      notify: async (contact, ref) => {
        calls.push(['notify', contact, ref])
        if (mailFails) throw Error('email failure')
        return configured
      },
      report: (stage) => calls.push(['report', stage]),
    },
  }
}

test('successful save and notification return matching confirmation', async () => {
  const { deps, calls } = mocks()
  const result = await submitContact(valid, deps)
  assert.equal(result.status, 200)
  assert.equal(result.body.success, true)
  assert.equal(result.body.notified, true)
  assert.match(result.body.reference, /^[0-9a-f-]{36}$/)
  assert.equal(calls[0][2], result.body.reference)
  assert.equal(calls[1][2], result.body.reference)
  assert.equal(calls[0][1].serviceType, 'gmao')
})

test('database error prevents notification and confirmation', async () => {
  const { deps, calls } = mocks({ dbFails: true })
  const result = await submitContact(valid, deps)
  assert.equal(result.status, 503)
  assert.equal(result.body.success, false)
  assert.equal(result.body.reference, undefined)
  assert.deepEqual(calls.map(x => x[0]), ['persist', 'report'])
})

for (const options of [{ mailFails: true }, { configured: false }]) {
  test(`saved lead is not rejected when notification fails: ${JSON.stringify(options)}`, async () => {
    const { deps, calls } = mocks(options)
    const result = await submitContact(valid, deps)
    assert.equal(result.status, 200)
    assert.equal(result.body.success, true)
    assert.equal(result.body.notified, false)
    assert.equal(calls.filter(x => x[0] === 'persist').length, 1)
    assert.equal(result.body.reference, calls[0][2])
    assert.deepEqual(calls.at(-1), ['report', 'notification'])
  })
}

for (const [label, change] of [
  ['no coordinates', { email: '', phone: '' }],
  ['missing preferred email', { email: '', phone: '+212 600 000 000' }],
  ['invalid email', { email: 'bad' }],
  ['missing preferred phone', { preferredContact: 'whatsapp' }],
  ['invalid preferred phone', { preferredContact: 'phone', phone: 'not a phone' }],
  ['unknown service', { serviceType: 'unknown' }],
  ['blank message', { message: ' ' }],
  ['honeypot', { honeypot: 'spam' }],
  ['unexpected input type', { fullName: 5 }],
]) {
  test(`rejects ${label} without side effects`, async () => {
    const { deps, calls } = mocks()
    const result = await submitContact({ ...valid, ...change }, deps)
    assert.equal(result.status, 400)
    assert.equal(result.body.success, false)
    assert.equal(calls.length, 0)
  })
}

test('accepts phone-only and WhatsApp-only, trims whitespace', () => {
  for (const channel of ['phone', 'whatsapp']) {
    const result = validateContact({ ...valid, preferredContact: channel, phone: ' +212 600 000 000 ', email: '' })
    assert.equal(result.ok, true)
    assert.equal(result.value.phone, '+212 600 000 000')
  }
  assert.ok(serviceOptions.some(o => o.value === 'gmao'))
})

test('accepts a Plume demonstration request via the shared service option', async () => {
  assert.ok(serviceOptions.some(o => o.value === 'correction-examens'))
  const {deps, calls} = mocks()
  const result = await submitContact({...valid, serviceType: 'correction-examens'}, deps)
  assert.equal(result.status, 200)
  assert.equal(calls[0][1].serviceType, 'correction-examens')
})
