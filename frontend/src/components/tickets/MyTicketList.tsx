"use client"

import { useState } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { SearchIcon } from "lucide-react"
import { MdOutlineDateRange, MdOutlineGroup } from "react-icons/md"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent } from "@/components/ui/item"
import { TicketRow } from "@/lib/static/events"
import TicketStatusBadge from "./TicketStatusBadge"

export default function MyTicketList({ tickets }: { tickets: TicketRow[] })
{
    const [title, setTitle] = useState("")

    const filtered = tickets.filter(ticket =>
        ticket.event.title.toLowerCase().includes(title.toLowerCase())
    )

    return (
        <div className="flex flex-col gap-y-2 mt-3">
            <div className="grid grid-cols-6 gap-2">
                <InputGroup className="col-span-4">
                    <InputGroupInput
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Search by event name..."
                    />
                    <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                    </InputGroupAddon>
                </InputGroup>
            </div>

            {filtered.length ? (
                <span className="text-xs text-gray-700">
                    Showing {filtered.length} ticket{filtered.length > 1 ? "s" : ""}
                </span>
            ) : ""}

            {filtered.length ? (
                filtered.map((ticket) => (
                    <Item key={ticket.id} variant="outline" asChild>
                        <Link href={`/my-tickets/${ticket.id}`}>
                            <ItemContent>
                                <h2 className="text-sm font-semibold">{ticket.event.title}</h2>
                                <div className="flex items-center gap-x-3 text-xs text-gray-700">
                                    <span className="flex items-center gap-x-1">
                                        <MdOutlineDateRange />
                                        {format(new Date(ticket.event.starts_at), "EEE d MMM yyyy · h:mm a")}
                                    </span>
                                    <span className="flex items-center gap-x-1">
                                        <MdOutlineGroup />
                                        {ticket.tickets} ticket{ticket.tickets > 1 ? "s" : ""}
                                    </span>
                                </div>
                            </ItemContent>
                            <ItemActions>
                                <TicketStatusBadge status={ticket.status} />
                            </ItemActions>
                        </Link>
                    </Item>
                ))
            ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <p className="text-gray-400 text-sm mt-2">No tickets found matching your search.</p>
                </div>
            )}
        </div>
    )
}
