import { useSimulation } from '../features/simulation/store'
import { getDoneRoles, getStep, getStepNumber, TOTAL_STEPS } from '../features/presenter/script'
import type { RoleId } from '../features/presenter/script'

/** Derives the current presenter turn from the shared simulation state. */
export function useTurn() {
  const state = useSimulation((s) => s.state)
  const reportGenerated = useSimulation((s) => s.reportGenerated)
  const step = getStep(state)
  const doneRoles = getDoneRoles(state, reportGenerated)
  const finished = state === 'RECOVERED' && reportGenerated
  return {
    state,
    step,
    stepNumber: getStepNumber(state),
    totalSteps: TOTAL_STEPS,
    finished,
    isDone: (role: RoleId) => doneRoles.includes(role),
    isMyTurn: (role: RoleId) => !finished && state !== 'IDLE' && step.roleId === role,
  }
}
