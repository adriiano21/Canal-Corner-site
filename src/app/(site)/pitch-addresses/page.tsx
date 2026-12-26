import type { Metadata } from 'next'
import Link from 'next/link'
import { FramedCard } from '@/components/site/FramedCard'
import { PageTitle } from '@/components/site/PageTitle'
import { MADE_UP_DATA_NOTICE, PITCH_ADDRESSES } from '@/content/campus-cycle'

export const metadata: Metadata = {
  title: 'Pitch addresses',
  description: 'Addresses and map links for Canal Corner football pitches in Ghent.',
}

export default function PitchAddressesPage() {
  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Pitch addresses"
        intro="Find where each pitch is located and open its location on OpenStreetMap before your booking."
        tone="mint"
        className="mb-0"
      />

      <section aria-label="Pitch locations" className="grid gap-6 md:grid-cols-2">
        {PITCH_ADDRESSES.map((pitch) => {
          const mapLink =
            pitch.mapUrl ??
            `https://www.openstreetmap.org/search?query=${encodeURIComponent(pitch.address)}`

          return (
            <FramedCard
              key={pitch.id}
              title={pitch.name}
              accent="mint"
              headingLevel="h2"
            >
              <dl className="grid gap-2 text-lg">
                <div>
                  <dt className="font-bold">Format</dt>
                  <dd>{pitch.format}</dd>
                </div>
                <div>
                  <dt className="font-bold">Address</dt>
                  <dd className="[overflow-wrap:anywhere]">{pitch.address}</dd>
                </div>
                {pitch.notes && (
                  <div>
                    <dt className="font-bold">Access</dt>
                    <dd>{pitch.notes}</dd>
                  </div>
                )}
              </dl>

              {pitch.mapEmbedUrl && (
                <iframe
                  title={`Map: ${pitch.name}`}
                  src={pitch.mapEmbedUrl}
                  loading="lazy"
                  className="mt-2 h-56 w-full rounded-frame border border-line"
                />
              )}

              <p className="mt-1">
                <a href={mapLink}>Open the map on its own page</a>
              </p>
            </FramedCard>
          )
        })}
      </section>

      <div className="grid max-w-(--container-reading) gap-3 text-lg">
        <p>
          Ready to play? <Link href="/pitches">Browse pitches and available slots</Link> or{' '}
          <Link href="/contact">check our contact page</Link>.
        </p>
        <p>{MADE_UP_DATA_NOTICE}</p>
      </div>
    </div>
  )
}
