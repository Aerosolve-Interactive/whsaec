import { Words } from '@/components/motion/Line'

/** The band of sky that opens every public page except home and donate. */
export default function Cover({ title }: { title: string }) {
  return (
    <div className="bg-sky-field">
      <div className="wrap pb-8 pt-20 md:pb-10 md:pt-36">
        <h1 className="load-lines shout-xl"><Words>{title}</Words></h1>
      </div>
    </div>
  )
}
