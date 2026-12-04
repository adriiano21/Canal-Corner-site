import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }
const findFacility = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'facilities',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { pitches: { limit: 100 } },
  })

  return result.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const facility = await findFacility((await params).slug)
  return facility ? { title: facility.name } : {}
}

export default async function FacilityPage({ params }: Props) {
  const facility = await findFacility((await params).slug)
  if (!facility) notFound()

  const pitches = (facility.pitches?.docs ?? []).filter(
    (pitch) => typeof pitch === 'object',
  )

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={facility.name} intro={facility.description} />

      <section aria-labelledby="pitches" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="pitches" className="text-2xl">
          Pitches with {facility.name}
        </h2>

        {pitches.length === 0 ? (
          <p>No pitches have this facility yet.</p>
        ) : (
          <ul className="grid gap-1">
            {pitches.map((pitch) => (
              <li key={pitch.id}>
                <Link href={`/pitches/${pitch.slug}`}>{pitch.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}