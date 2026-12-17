import { describe, expect, test } from 'claude-code/testing'

import type { WarrenState } from '../../../types'
import { SPOTS } from '../eyes'
import { levelFor, REST } from '../level'

const r3 = (n: number) => Math.round(n * 1000) / 1000

/** A running turn with `n` active tasks. */
const busy = (n: number): WarrenState => ({ running: true, eyes: SPOTS.slice(0, n).map((_, i) => ({ id: `t${i}`, spot: i, phase: 'open' as const })) })

describe('levelFor', () => {
  test('below 5 tasks, each task speeds the machinery up and brings more lightning', () => {
    for (const n of [0, 1, 2, 3, 4]) {
      expect(r3(levelFor(busy(n)).speed), `speed at ${n}`).toBe(r3(1 + 0.18 * n))
      expect(r3(levelFor(busy(n)).boost), `boost at ${n}`).toBe(r3(1 + 0.55 * n))
    }
  })

  test('speed and boost stop growing at 5 tasks', () => {
    for (const n of [5, 6, 9, 13]) {
      expect(r3(levelFor(busy(n)).speed), `speed at ${n}`).toBe(1.9)
      expect(r3(levelFor(busy(n)).boost), `boost at ${n}`).toBe(3.75)
    }
  })

  test('no running turn is the rest state, however many tasks outlive it', () => {
    expect(levelFor({ running: false, eyes: busy(13).eyes })).toBe(REST)
  })
})
