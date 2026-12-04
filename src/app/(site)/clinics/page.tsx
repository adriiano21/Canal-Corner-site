// The repair clinic's list page, where the menu's "Repair clinic" link goes. It lists every clinic
// with a link to its own page. Until an editor adds a clinic in /admin, it says so honestly and
// explains what the clinic will be, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The clinic's picture, from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Football pitches',
  description: 'Browse fictional football pitches in Ghent and book a one-hour slot for your team.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // Newest first: the clinic added last is usually the one that is on now.
  const clinics = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 20 })).docs
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: CLINIC_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Football pitches"
        intro="Choose a 5-a-side, 7-a-side or 11-a-side pitch in Ghent and book a one-hour slot for your team."
        image={imageFrom(picture)}
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Coming soon" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">Pitch bookings open soon</p>
          <p>Available pitches will appear here. Once bookings open, choose a pitch to see its time slots.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              <FramedCard title={clinic.name} href={`/clinics/${clinic.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(clinic)}</p>
                <p>{clinic.summary}</p>
                <ButtonLink href={`/clinics/${clinic.slug}`} className="w-fit">View available slots</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
