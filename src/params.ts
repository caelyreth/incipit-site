import { defineParams } from '@sveltejs/kit/params'

import { platforms, type Platform } from '#lib/release/platforms.ts'

export const params = defineParams({
  platform: (param): Platform | undefined =>
    platforms.includes(param as Platform) ? (param as Platform) : undefined,
})
