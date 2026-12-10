"use client"

import { useState } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { MdOutlineLaptop } from "react-icons/md"
import { Badge } from "@/components/ui/badge"
import BookingProgressBar from "@/components/organizer/BookingProgressBar"
import OrganizerEventSearch from "@/components/organizer/OrganizerEventSearch"
import { EventProps } from "@/lib/static/events"
import { SearchQuery } from "@/lib/types"

export default function EventList({ events }: { events: EventProps[] }) {

    const [searchQuery, setSearchQuery] = useState<SearchQuery>({
        title: "",
        status: "",
        category: "",
        price: ""
    })

    const onChange = (key: string, value: string) => {
        setSearchQuery(prev => ({ ...prev, [key]: value }))
    }

    const filtered = events.filter(event =>
        event.title.toLowerCase().includes(searchQuery.title.toLowerCase())
    )

    return (
        <div className="mt-3">
            <OrganizerEventSearch onChange={onChange} value={searchQuery} />

            <div className="mt-2">
                {filtered.length ? (
                    <span className="text-xs text-gray-700">
                        Showing {filtered.length} event{filtered.length > 1 ? "s" : ""}
                    </span>
                ) : ""}
                <div className="flex flex-col gap-y-2 mt-2">
                    {filtered.length ? (
                        filtered.map((event) => (
                            <Link
                                key={event.id}
                                href={`/events/${event.slug}`}
                                className="border rounded-xl p-3 flex items-center gap-x-3 hover:bg-gray-50"
                            >
                                <div className="border p-3 rounded-md">
                                    <MdOutlineLaptop size={20} />
                                </div>
                                <div className="w-full">
                                    <div className="flex mb-2 items-center justify-between">
                                        <Badge variant="default">{event.category}</Badge>
                                        <span className="text-xs font-medium">
                                            {event.is_free ? "Free" : `$${event.price}`}
                                        </span>
                                    </div>
                                    <h1 className="font-medium text-[15px]">{event.title}</h1>
                                    <p className="text-[13px] font-light">
                                        {format(new Date(event.starts_at), "d MMM")} · {event.venue_name ?? "Online"} · {event.capacity} capacity
                                    </p>
                                    <BookingProgressBar capacity={event.capacity} booked={event.booked} />
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <p className="text-gray-400 text-sm mt-2">No events found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
