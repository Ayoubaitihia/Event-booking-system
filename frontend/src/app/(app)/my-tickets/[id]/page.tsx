import { format } from "date-fns"
import { MdOutlineDateRange, MdOutlineGroup, MdOutlineFileDownload } from "react-icons/md"
import { LuMapPin } from "react-icons/lu"
import { IoIosClose } from "react-icons/io"
import SideBar from "@/components/layout/Sidebar"
import { Button } from "@/components/ui/button"
import TicketStatusBadge from "@/components/tickets/TicketStatusBadge"
import { STATIC_TICKETS } from "@/lib/static/events"

export default async function TicketPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const ticket = STATIC_TICKETS.find((t) => t.id === Number(id)) ?? STATIC_TICKETS[0]
    const { event } = ticket

    return (
        <SideBar>
            <div className="flex items-center justify-between">
                <h3>Your ticket</h3>
            </div>

            <div className="bg-gray-100 rounded-md border max-w-md">
                <div className="border-b py-6 gap-y-1 flex flex-col items-center">
                    <div className="size-32 bg-gray-200 rounded-md"></div>
                    <span className="text-xs mt-1">#BKG-{String(ticket.id).padStart(4, "0")}</span>
                    <span className="text-xs text-gray-700">Show this QR at the entrance to check in</span>
                </div>

                <div className="p-4 border-b">
                    <div className="flex items-start justify-between gap-x-2">
                        <h2 className="font-semibold">{event.title}</h2>
                        <TicketStatusBadge status={ticket.status} />
                    </div>
                    <div className="flex flex-col text-xs mt-2 text-gray-700 gap-y-1">
                        <span className="flex items-center gap-x-1">
                            <MdOutlineDateRange />
                            {format(new Date(event.starts_at), "EEE d MMM yyyy · h:mm a")} – {format(new Date(event.ends_at), "h:mm a")}
                        </span>
                        <span className="flex items-center gap-x-1">
                            <LuMapPin />
                            {event.venue_name ?? "Online"}{event.address ? ` · ${event.address}` : ""}
                        </span>
                        <span className="flex items-center gap-x-1">
                            <MdOutlineGroup />
                            {ticket.tickets} ticket{ticket.tickets > 1 ? "s" : ""} · ${ticket.total_paid}
                        </span>
                    </div>
                </div>

                <div className="p-4 grid sm:grid-cols-2 items-center gap-2">
                    <Button variant="outline" className="text-xs rounded-sm cursor-pointer">
                        <MdOutlineFileDownload />
                        Download ticket
                    </Button>
                    <Button
                        variant="outline"
                        className="text-xs rounded-sm hover:bg-red-100 hover:text-red-600 cursor-pointer border-red-200 text-red-600 bg-red-100"
                    >
                        <IoIosClose />
                        Cancel booking
                    </Button>
                </div>
            </div>
        </SideBar>
    )
}
