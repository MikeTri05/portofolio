import { test } from 'node:test'
import assert from 'node:assert/strict'
import { profileSheet, certificates, timeline } from '../src/data/site.js'

test('origin is Medan, North Sumatra only', () => {
  assert.equal(profileSheet.origin, 'Medan, North Sumatra')
  assert.doesNotMatch(`${profileSheet.origin} ${profileSheet.headline}`, /Hiliweto|Nias/)
})

test('profile holds no private contact data', () => {
  assert.doesNotMatch(JSON.stringify(profileSheet), /Hiliweto|081|Sei Silau|2004/)
})

test('education lists university then high school', () => {
  assert.deepEqual(
    profileSheet.education.map((e) => [e.school, e.period]),
    [
      ['Universitas Mikroskil', '2022 – 2026'],
      ['SMA Negeri Unggulan Sukma Nias', '2019 – 2022'],
    ],
  )
})

test('six certificates shown, sixteen more linked', () => {
  assert.equal(certificates.shown.length, 6)
  assert.equal(certificates.moreCount, 16)
  assert.match(certificates.allHref, /^https:\/\/linkedin\.com\/in\/michael-zai/)
})

test('career matches the CV, newest first', () => {
  assert.deepEqual(
    timeline.map((t) => t.role),
    ['Lecturer Assistant', 'Independent Study', 'Marketing Staff', 'Moonton Student Leader Ambassador (MSL A)'],
  )
  assert.deepEqual(
    timeline.map((t) => t.period),
    ['Sep 2025 – Present', 'Aug 2025 – Jan 2026', 'Nov 2022 – Jan 2025', '2020 – 2022'],
  )
})
