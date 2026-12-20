import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tools } from '../src/data/site.js'
import { toolIcons } from '../src/data/toolIcons.js'

test('every tool has an icon', () => {
  const missing = tools.filter((t) => !toolIcons[t.name]?.d).map((t) => t.name)
  assert.deepEqual(missing, [])
})

test('tools are listed once', () => {
  assert.equal(new Set(tools.map((t) => t.name)).size, tools.length)
})
