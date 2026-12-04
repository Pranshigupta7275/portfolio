export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-wave-100 text-2xl font-semibold">{title}</h2>
      {subtitle ? <p className="text-wave-300 mt-1">{subtitle}</p> : null}
    </div>
  )
}
