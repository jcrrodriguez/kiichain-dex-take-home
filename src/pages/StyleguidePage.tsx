import { useState } from 'react'
import { sileo } from 'sileo'
import { SlotText } from 'slot-text/react'
import { ArrowRightIcon, Button } from '../components/ui/Button'
import { StatePanel } from '../components/ui/StatePanel'
import { RateToolbar, type RateView } from '../features/rates/RateToolbar'
import { useWalletDialog } from '../features/wallet/WalletDialogContext'
import { WatchToggleButton } from '../features/watchlist/WatchToggleButton'
import { COLOR_GROUPS, RADIUS_SAMPLES } from './styleguide/styleguideData'
import { StyleguideSection } from './styleguide/StyleguideSection'

function noop() {
  // Styleguide actions are intentionally isolated from product state.
}

export function StyleguidePage() {
  const [watched, setWatched] = useState(true)
  const [demoFilter, setDemoFilter] = useState('')
  const [demoView, setDemoView] = useState<RateView>('list')
  const [demoRefreshing, setDemoRefreshing] = useState(false)
  const walletDialog = useWalletDialog()

  return (
    <>
      <div className="mb-10">
        <p className="mb-3 text-label text-kii-400">Internal reference</p>
        <h1 className="text-4xl font-semibold text-white">Styleguide</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          A compact catalogue of the tokens, interaction language and reusable states
          that shape the product UI.
        </p>
      </div>

      <div className="space-y-12">
        <StyleguideSection title="Color tokens">
          <div className="space-y-6">
            {COLOR_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="text-sm font-semibold text-white">{group.label}</p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {group.swatches.map((swatch) => (
                    <div
                      className="flex items-center gap-3 rounded-2xl border border-ink-800 bg-ink-900 p-3"
                      key={swatch.name}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-10 shrink-0 rounded-xl border border-ink-700 ${swatch.className}`}
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-white">
                          {swatch.name}
                        </p>
                        <p className="font-mono text-[11px] text-muted">{swatch.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </StyleguideSection>

        <StyleguideSection
          title="Shape & elevation"
          description="Depth comes from tonal layers; the lime glow is reserved for the primary action."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RADIUS_SAMPLES.map((sample) => (
              <div
                className="rounded-2xl border border-ink-800 bg-ink-900 p-4"
                key={sample.name}
              >
                <div className={`size-12 bg-kii-400 ${sample.className}`} />
                <p className="mt-3 font-mono text-xs font-semibold text-white">
                  {sample.name}
                </p>
                <p className="mt-1 text-[11px] text-muted">{sample.usage}</p>
              </div>
            ))}
          </div>
        </StyleguideSection>

        <StyleguideSection
          title="Typography"
          description="Geist Sans carries interface copy; Geist Mono keeps symbols, prices and timestamps aligned."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-ink-800 bg-ink-900 p-5">
              <p className="text-label text-muted">Geist Sans — UI</p>
              <p className="mt-3 text-2xl font-semibold text-white">Aa Bb Cc 0123</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Regular body copy, medium controls, semibold labels and bold page headings.
              </p>
            </div>
            <div className="rounded-xl border border-ink-800 bg-ink-900 p-5">
              <p className="text-label text-muted">Geist Mono — data</p>
              <p className="mt-3 font-mono text-2xl font-semibold tabular-nums text-white">
                $64,231.42
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Tabular rates, token symbols, addresses and live timestamps.
              </p>
            </div>
          </div>
        </StyleguideSection>

        <StyleguideSection title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled variant="primary">
              Disabled
            </Button>
          </div>
          <div className="mt-6 flex justify-center rounded-2xl border border-ink-800 bg-ink-950 p-8">
            <Button className="w-full max-w-sm" size="lg" variant="primary">
              Send
              <ArrowRightIcon className="size-5" />
            </Button>
          </div>
        </StyleguideSection>

        <StyleguideSection
          title="Motion"
          description="Motion communicates state changes and respects reduced-motion preferences."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-ink-800 bg-ink-900 p-5">
              <p className="text-label text-muted">Sliding segment</p>
              <div className="mt-3">
                <RateToolbar
                  filter={demoFilter}
                  onFilterChange={setDemoFilter}
                  onViewChange={setDemoView}
                  view={demoView}
                />
              </div>
            </div>
            <div className="rounded-2xl border border-ink-800 bg-ink-900 p-5">
              <p className="text-label text-muted">Live status</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <SlotText
                  className="font-mono text-sm text-kii-400"
                  options={{ direction: demoRefreshing ? 'up' : 'down' }}
                  text={demoRefreshing ? 'Refreshing…' : 'Live'}
                />
                <Button
                  variant="secondary"
                  onClick={() => setDemoRefreshing((value) => !value)}
                >
                  Toggle
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-ink-800 bg-ink-900 p-5">
              <p className="text-label text-muted">Watch morph</p>
              <div className="mt-4 flex items-center justify-center">
                <WatchToggleButton
                  onToggle={() => setWatched((value) => !value)}
                  size="lg"
                  symbol="KII"
                  watched={watched}
                />
              </div>
            </div>
          </div>
        </StyleguideSection>

        <StyleguideSection
          title="States & feedback"
          description="The same primitives cover recoverable states, wallet prompts and mutation feedback."
        >
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <StatePanel actionLabel="Try again" icon="!" onAction={noop} title="Recoverable state">
              Clear copy explains what happened and keeps the next action close.
            </StatePanel>
            <div className="flex flex-col justify-center gap-3 rounded-3xl border border-ink-800 bg-ink-900 p-5 shadow-panel">
              <Button variant="secondary" onClick={walletDialog.openConnect}>
                Open wallet dialog
              </Button>
              <Button
                variant="secondary"
                onClick={() => sileo.success({ title: 'BTC added to watchlist' })}
              >
                Trigger toast
              </Button>
            </div>
          </div>
        </StyleguideSection>
      </div>
    </>
  )
}
