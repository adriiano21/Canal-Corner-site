// The pitches, /pitches, with a filter in the address: /pitches?facility=floodlights
// that have that facility. The filter is a plain form that sends with GET, so it works without
// JavaScript, the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { DEFAULT_PITCH_IMAGE, PITCH_IMAGES } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The pitch list's picture, from the media library: a floodlit artificial-turf pitch, so users see at
// once what they are booking. To use another one, upload it in /admin and put its file name here.
const PITCHES_IMAGE = 'cc-pitches-floodlit'
export const metadata: Metadata = {
  title: 'Football pitches',
  description: 'Browse fictional football pitches in Ghent and book a one-hour slot for your team.',
}

// The address's ?facility=...
type Props = { searchParams?: Promise<{ facility?: string }> }

export default async function PitchesPage({ searchParams }: Props = {}) {
  const { facility = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })

  const choices = (
    await payload.find({
      collection: 'facilities',
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs

  const chosen = choices.find((item) => item.slug === facility)

  const pitches = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { facilities: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs

  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: PITCHES_IMAGE } },
      depth: 0,
      limit: 1,
    })
  ).docs[0]


  // Each pitch's own picture, in one question to the database: every photo whose name starts with
  // "cc-pitch-" (src/content/campus-cycle.ts, PITCH_IMAGES).
  const pitchPictures = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: 'cc-pitch-' } },
      depth: 0,
      limit: 20,
    })
  ).docs
  const pictureFor = (format: string | null | undefined) => {
    const name = PITCH_IMAGES[format ?? ''] ?? DEFAULT_PITCH_IMAGE
    return pitchPictures.find((media) => media.filename?.startsWith(`${name}.`))
  }

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Football pitches"
        intro="Choose a pitch for your team, then book a one-hour slot."
        image={imageFrom(picture)}
      />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="facility">Facility</Label>
          <NativeSelect id="facility" name="facility" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any facility</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show pitches</Button>
      </form>

      {/* role="status": a screen reader reads out how many pitches the filter left. */}
      <p role="status" className="font-semibold">
        {chosen ? `Pitches with ${chosen.name}: ${pitches.length}` : `All pitches: ${pitches.length}`}
      </p>

      {pitches.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The pitches open soon.</p>
          <p>When they open, you can book an hour on this page for your team.</p>
        </Notice>
      ) : pitches.length === 0 ? (
        <Notice tone="warning" label="No pitch" className="max-w-3xl">
          <p>No pitch matches this filter.</p>
          <ButtonLink href="/pitches" variant="secondary" className="mt-2 w-fit">
            Show all pitches
          </ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {pitches.map((pitch) => (
            <li key={pitch.id} className="grid">
              <FramedCard
                title={pitch.name}
                href={`/pitches/${pitch.slug}`}
                image={imageFrom(pictureFor(pitch.pitchFormat))}
                accent="mint"
              >
                <p className="font-semibold">{formatWhen(pitch)}</p>
                <p>{pitch.summary}</p>
                <ButtonLink href={`/pitches/${pitch.slug}`} className="w-fit">
                  Book a slot
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

