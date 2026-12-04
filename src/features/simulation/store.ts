import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialSimulation, transition } from './engine'
import type { Actor, IncidentState, Severity, SimulationData } from './types'

interface SimulationStore extends SimulationData {
  advance: (next: IncidentState, actor: Actor, description: string, severity?: Severity) => void
  setScenario: (scenario: string) => void
  setCampaignField: (field: 'campaignRecipient' | 'campaignSubject' | 'campaignBody', value: string) => void
  setSelectedEmail: (selected: boolean) => void
  setMfaEnabled: (enabled: boolean) => void
  setReportGenerated: (generated: boolean) => void
  reset: () => void
}

export const useSimulation = create<SimulationStore>()(persist((set) => ({
  ...initialSimulation(),
  advance: (next, actor, description, severity) => set((current) => transition(current, next, actor, description, severity)),
  setScenario: (scenario) => set({ scenario }),
  setCampaignField: (field, value) => set({ [field]: value }),
  setSelectedEmail: (selectedEmail) => set({ selectedEmail }),
  setMfaEnabled: (mfaEnabled) => set({ mfaEnabled }),
  setReportGenerated: (reportGenerated) => set({ reportGenerated }),
  reset: () => set(initialSimulation()),
}), { name: 'phishlab-simulation', version: 1 }))

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('phishlab-sync') : null
let lastBroadcast = ''

useSimulation.subscribe((state) => {
  const data: SimulationData = {
    state: state.state, events: state.events, scenario: state.scenario,
    campaignRecipient: state.campaignRecipient, campaignSubject: state.campaignSubject, campaignBody: state.campaignBody,
    selectedEmail: state.selectedEmail, mfaEnabled: state.mfaEnabled, reportGenerated: state.reportGenerated,
  }
  const serialized = JSON.stringify(data)
  if (serialized === lastBroadcast) return
  lastBroadcast = serialized
  channel?.postMessage(data)
})

channel?.addEventListener('message', (event: MessageEvent<SimulationData>) => {
  const value = event.data
  if (!value || !Array.isArray(value.events) || !value.state || typeof value.campaignBody !== 'string') return
  const local = useSimulation.getState()
  const incoming = JSON.stringify(value)
  const current = JSON.stringify({ state: local.state, events: local.events, scenario: local.scenario, campaignRecipient: local.campaignRecipient, campaignSubject: local.campaignSubject, campaignBody: local.campaignBody, selectedEmail: local.selectedEmail, mfaEnabled: local.mfaEnabled, reportGenerated: local.reportGenerated })
  if (incoming !== current) {
    lastBroadcast = incoming
    useSimulation.setState(value)
  }
})
