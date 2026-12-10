export default function AuthHeader({ title, subtitle }: { title: string, subtitle: string })
{
    return (
        <div className="flex flex-col gap-y-1 text-center">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="text-sm text-gray-700">{subtitle}</p>
        </div>
    )
}
