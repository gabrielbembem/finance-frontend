interface CardProps {
  title: string;
  content: string;
  className?: string;
}

const Card = ({ title, content, className }: CardProps) => {
  return (
    <>
      <div className={`rounded-lg border border-zinc-200 bg-white shadow-sm h-60 ${className}`}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200">
          <h3 className="text-sm font-semibold">{title}</h3>
        </div>
        <div className="p-4">{content}</div>
      </div>
    </>
  )
}

export default Card