'use client';

import Navbar from "@/components/layout/Navbar"
import EventCover from "@/components/events/EventCover";
import EventPath from "@/components/events/EventPath";
import EventMeta from "@/components/events/EventMeta";
import EventInfoGrid from "@/components/events/EventInfoGrid";
import EventDescription from "@/components/events/EventDescription";
import EventSchedule from "@/components/events/EventSchedule"
import OrganizerCard from "@/components/events/OrganizerCard"
import BookingPanel from "@/components/bookings/BookingPanel"
import RelatedEvents from '@/components/bookings/RelatedEvents'
import { use, useState } from "react"
import { EventContext } from "@/context/EventContext";
import { STATIC_EVENTS } from "@/lib/static/events";

export interface AgendaItem {
  time:     string;
  title:    string;
  speaker?: string;
}

export interface organizerType{
  id: number,
  name: string,
  email: string,
  event_count: number,
  attendee_count: number
}

export interface EventProps{
  id:         number,
  title:      string,
  slug:       string,
  description: string,

  price:     number;
  isFree:    boolean;
  startsAt:  string;
  endsAt:    string;
  booked:    number;
  capacity:  number;
  venue:     string;
  address:   string;
  shareUrl:  string;
  qty: number;
  shareTitle: string;

  organizer: organizerType

  agenda: AgendaItem[];
}


export interface EventPropsType{
  event: EventProps,
  setEvent: React.Dispatch<React.SetStateAction<EventProps>>
}


export default function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {

  const { slug } = use(params)
  const data = STATIC_EVENTS.find((e) => e.slug === slug) ?? STATIC_EVENTS[0]

  const [event, setEvent] = useState<EventProps>({

    id: data.id,
    title: data.title,
    slug: data.slug,
    description: data.description,

    price: data.price,
    isFree: data.is_free,
    startsAt: data.starts_at,
    endsAt: data.ends_at,
    booked: data.booked,
    capacity: data.capacity,
    venue: data.venue_name ?? "Online",
    address: data.address ?? "",
    shareUrl: `https://evently.com/events/${data.slug}`,
    shareTitle: data.title,
    qty: 1,

    organizer: {
      id:             1,
      name:           'Amine Mrani',
      email:          'amine@example.com',
      event_count:    12,
      attendee_count: 3400,
    },

    agenda: [
      { time: '08:30', title: 'Registration & welcome coffee' },
      { time: '09:00', title: 'Keynote — The future of full-stack', speaker: 'Vercel team' },
      { time: '10:30', title: 'Deep dive — Laravel Sanctum & API auth', speaker: 'Taylor Otwell' },
      { time: '13:00', title: 'Lunch break' },
      { time: '14:00', title: 'Workshop — Server Actions in production' },
      { time: '17:00', title: 'Panel — Monorepo patterns & deployment' },
    ],
  })


  return (
    <>
        <Navbar/>
        <EventCover/>

        <EventContext.Provider
          value={{
            event: event,
            setEvent: setEvent
          }}
        >
          <div className="p-6 lg:px-8 grid md:grid-cols-[1fr_350px] gap-6">
              <div className="flex flex-col gap-y-5.5">
                  <EventPath/>
                  <EventMeta/>
                  <h1 className="text-2xl font-semibold">
                    {event.title}
                  </h1>
                  <EventInfoGrid/>
                  <EventDescription/>
                  <EventSchedule/>
                  <OrganizerCard/>
              </div>

              <aside className="sticky top-0">
                <BookingPanel/>
              </aside>
          </div>

          <div className="p-6 lg:px-8">
            <RelatedEvents/>
          </div>
        </EventContext.Provider>
      
    </>
  );
}