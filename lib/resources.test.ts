import assert from 'node:assert/strict'
import test from 'node:test'
import { AFFILIATE_DISCLOSURE, AMAZON_ASSOCIATES_TAG, RESOURCES, amazonUkUrl, hasAffiliateTag, resourceHref } from './resources'

test('Amazon links stay clean until a tag is set', () => {
    assert.equal(AMAZON_ASSOCIATES_TAG.trim(), '')
    assert.equal(hasAffiliateTag(), false)
    assert.equal(amazonUkUrl('0198836325'), 'https://www.amazon.co.uk/dp/0198836325')
    assert.equal(amazonUkUrl('0198836325').includes('tag='), false)
})

test('every book has an ASIN and every site has an official URL', () => {
    assert.ok(RESOURCES.length >= 5 && RESOURCES.length <= 12)
    for (const item of RESOURCES) {
        const href = resourceHref(item)
        if (item.kind === 'book') {
            assert.match(href, /^https:\/\/www\.amazon\.co\.uk\/dp\/[A-Z0-9]{10}$/)
        } else {
            assert.match(href, /^https:\/\//)
            assert.equal(href.includes('amazon.co.uk'), false)
        }
        assert.equal(item.note.includes('—'), false)
        assert.equal(/\bsports\b/i.test(item.note), false)
    }
})

test('the disclosure sentence is the one used when a tag exists', () => {
    assert.match(AFFILIATE_DISCLOSURE, /affiliate links/)
    assert.match(AFFILIATE_DISCLOSURE, /no extra cost to you/)
})
