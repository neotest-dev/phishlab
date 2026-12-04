import { describe, expect, it } from 'vitest'
import { STATE_ORDER } from '../simulation/types'
import { getDoneRoles, getStep, ROLES, SCRIPT } from './script'

describe('presenter script', () => {
  it('has exactly one step per simulation state, in order', () => {
    expect(SCRIPT.map((step) => step.state)).toEqual(STATE_ORDER)
  })

  it('assigns every step to a known role with talking points', () => {
    const roleIds = ROLES.map((role) => role.id)
    for (const step of SCRIPT) {
      expect(roleIds).toContain(step.roleId)
      expect(step.say.length).toBeGreaterThan(0)
      expect(step.action).toBeTruthy()
    }
  })

  it('hands the turn from attacker to response as the incident progresses', () => {
    expect(getStep('PREPARED').roleId).toBe('attacker')
    expect(getStep('LINK_VISITED').roleId).toBe('victim')
    expect(getStep('THREAT_DETECTED').roleId).toBe('soc')
    expect(getStep('CONTAINED').roleId).toBe('response')
  })

  it('marks previous roles as done and everyone once the report exists', () => {
    expect(getDoneRoles('IDLE', false)).toEqual([])
    expect(getDoneRoles('ACCOUNT_COMPROMISED', false)).toEqual(['attacker', 'victim'])
    expect(getDoneRoles('RECOVERED', true)).toEqual(['attacker', 'victim', 'soc', 'response'])
  })
})
