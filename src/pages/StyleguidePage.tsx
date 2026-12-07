import { LayoutGroup } from 'framer-motion'
import { useState } from 'react'
import { sileo, type SileoOptions } from 'sileo'
import { SlotText } from 'slot-text/react'
import { ArrowRightIcon, Button } from '../components/ui/Button'
import { StatePanel } from '../components/ui/StatePanel'
import { RateToolbar, ViewToggle, type RateView } from '../features/rates/RateToolbar'
import { useWalletDialog } from '../features/wallet/WalletDialogContext'
import { WatchToggleButton } from '../features/watchlist/WatchToggleButton'
import { COLOR_CARDS, MOTION_TOKENS, RADIUS_TOKENS, TYPE_CARDS } from './styleguide/styleguideData'
import { StyleguideSection } from './styleguide/StyleguideSection'

function noop() {
  // Styleguide actions are intentionally isolated from product state.
}

export function StyleguidePage() {
  const [watched, setWatched] = useState(true)
  const [demoView, setDemoView] = useState<RateView>('list')
  const [demoRefreshing, setDemoRefreshing] = useState(false)
  const [demoFilter, setDemoFilter] = useState('')
  const [expanded, setExpanded] = useState(false)
  const walletDialog = useWalletDialog()

  return (
    <>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold text-white">Styleguide</h1>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted sm:block">Rendered from the components the product uses.</p>
          <Button
            aria-controls="styleguide-details"
            aria-expanded={expanded}
            variant="ghost"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>

      <div className="grid gap-3 rounded-[2rem] border border-ink-800 bg-ink-950 p-3 sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-4 lg:grid-rows-[repeat(3,12rem)]">
        {COLOR_CARDS.map((card) => (
          <section className="flex min-h-48 flex-col overflow-hidden rounded-3xl border border-ink-800" key={card.label}>
            <div className={`flex flex-1 items-start justify-between gap-3 p-5 text-xs font-semibold ${card.className}`}>
              <h2>{card.label}</h2>
              <span className="font-mono">{card.hex}</span>
            </div>
            <div className="flex h-12">
              {card.ramp.map((swatch) => (
                <span className={`flex-1 ${swatch.className}`} key={swatch.name} title={`${swatch.name} ${swatch.hex}`} />
              ))}
            </div>
          </section>
        ))}

        {TYPE_CARDS.map((card) => (
          <StyleguideSection key={card.label} meta={card.meta} title={card.label}>
            <p aria-hidden="true" className={`self-end justify-self-end text-[8rem] leading-[0.75] ${card.className}`}>
              Aa
            </p>
          </StyleguideSection>
        ))}

        <StyleguideSection title="Buttons">
          <div className="grid w-full grid-cols-2 gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled variant="primary">
              Disabled
            </Button>
          </div>
        </StyleguideSection>

        <StyleguideSection meta="SlotText" title="Motion">
          <div className="flex flex-col items-center gap-4">
            <SlotText
              className="font-mono text-2xl text-kii-400"
              options={{ direction: demoRefreshing ? 'up' : 'down' }}
              text={demoRefreshing ? 'Refreshing…' : 'Live'}
            />
            <Button variant="secondary" onClick={() => setDemoRefreshing((value) => !value)}>
              Toggle
            </Button>
          </div>
        </StyleguideSection>

        <div className="grid grid-cols-2 gap-3">
          <StyleguideSection title="Toggle">
            <WatchToggleButton
              onToggle={() => setWatched((value) => !value)}
              size="lg"
              symbol="KII"
              watched={watched}
            />
          </StyleguideSection>
          <StyleguideSection title="CTA">
            <Button variant="primary">
              Send
              <ArrowRightIcon />
            </Button>
          </StyleguideSection>
        </div>

        <StyleguideSection meta="SNAP_SPRING" title="Segmented">
          <div>
            <ViewToggle onViewChange={setDemoView} view={demoView} />
          </div>
        </StyleguideSection>

        <StyleguideSection meta="tonal, no shadows" title="Elevation">
          <div className="w-full rounded-3xl bg-ink-950 p-2.5">
            <div className="rounded-2xl bg-ink-850 p-2.5">
              <div className="flex items-center justify-between rounded-xl bg-ink-800 px-3 py-2 font-mono text-[11px] text-muted">
                <span>950 › 850 › 800</span>
                <span className="size-2 rounded-full bg-kii-400" />
              </div>
            </div>
          </div>
        </StyleguideSection>

        <StyleguideSection meta="Radix · Sileo" title="States & feedback">
          <div className="grid w-full gap-2">
            <Button variant="secondary" onClick={walletDialog.openConnect}>
              Open wallet dialog
            </Button>
            <Button
              variant="secondary"
              // Sileo replaces the visible toast unless each call has its own id (runtime option, missing from its types).
              onClick={() => sileo.success({ id: crypto.randomUUID(), title: 'BTC added to watchlist' } as SileoOptions)}
            >
              Trigger toast
            </Button>
          </div>
        </StyleguideSection>
      </div>

      {expanded ? (
        <div className="mt-3 grid gap-3 rounded-[2rem] border border-ink-800 bg-ink-950 p-3 lg:grid-cols-3" id="styleguide-details">
          <StyleguideSection className="lg:col-span-3" meta="RateToolbar" title="Filter toolbar">
            <div className="w-full [&>div]:mb-0">
              {/* Namespaces the shared layoutId so the pill stays in the Segmented card above. */}
              <LayoutGroup id="styleguide-details">
                <RateToolbar filter={demoFilter} onFilterChange={setDemoFilter} onViewChange={setDemoView} view={demoView} />
              </LayoutGroup>
            </div>
          </StyleguideSection>

          <StyleguideSection className="lg:col-span-3" meta="StatePanel" title="Empty & error states">
            <div className="w-full">
              <StatePanel actionLabel="Try again" icon="!" onAction={noop} title="Rates unavailable">
                The rates feed could not be reached. Your watchlist is kept locally.
              </StatePanel>
            </div>
          </StyleguideSection>

          <StyleguideSection meta="tailwind.config.js" title="Color tokens">
            <dl className="grid w-full grid-cols-2 gap-x-4 gap-y-2 font-mono text-[11px]">
              {COLOR_CARDS.flatMap((card) => card.ramp).map((swatch) => (
                <div className="flex items-center gap-2" key={swatch.name}>
                  <span aria-hidden="true" className={`size-3 shrink-0 rounded-full border border-ink-700 ${swatch.className}`} />
                  <dt className="text-white">{swatch.name}</dt>
                  <dd className="ml-auto text-muted">{swatch.hex}</dd>
                </div>
              ))}
            </dl>
          </StyleguideSection>

          <StyleguideSection meta="radius grows with the container" title="Shape">
            <div className="flex w-full items-end justify-around gap-3 font-mono text-[11px] text-muted">
              {RADIUS_TOKENS.map((token) => (
                <div className="flex flex-col items-center gap-2" key={token.name}>
                  <span aria-hidden="true" className={`border border-ink-700 bg-ink-800 ${token.className}`} />
                  <span className="text-white">{token.name}</span>
                  <span>{token.usage}</span>
                </div>
              ))}
            </div>
          </StyleguideSection>

          <StyleguideSection meta="src/lib/motion.ts" title="Motion tokens">
            <dl className="w-full space-y-2 font-mono text-[11px]">
              {MOTION_TOKENS.map((token) => (
                <div className="flex justify-between gap-4" key={token.name}>
                  <dt className="shrink-0 text-white">{token.name}</dt>
                  <dd className="truncate text-kii-400">{token.value}</dd>
                </div>
              ))}
            </dl>
          </StyleguideSection>
        </div>
      ) : null}
    </>
  )
}
