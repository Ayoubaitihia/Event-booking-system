import { TicketStatus } from "@/lib/static/events"

const colors: Record<TicketStatus, string> = {
    upcoming:  "bg-green-100 text-green-800",
    attended:  "bg-gray-200 text-gray-700",
    cancelled: "bg-red-100 text-red-600",
}

export default function TicketStatusBadge({ status }: { status: TicketStatus })
{
    return (
        <span className={`text-xs capitalize rounded-md px-2 py-0.5 ${colors[status]}`}>
            {status}
        </span>
    )
}
