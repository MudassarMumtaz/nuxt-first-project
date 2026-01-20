import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
    collections: {
        content: defineCollection({
            type: 'page',
            source: '**/*.md'
        }),
        data: defineCollection({
            type: 'page',
            source: '**/*.json'
        })
    }
});