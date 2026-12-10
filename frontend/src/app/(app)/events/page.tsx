import SideBar from "@/components/layout/Sidebar";
import EventList from "@/components/events/EventList";
import { STATIC_EVENTS } from "@/lib/static/events";

export default function Events()
{
    return(
        <SideBar>
            <div className="flex items-center justify-between">
                <h3>Events</h3>
            </div>
            <EventList events={STATIC_EVENTS}/>
        </SideBar>
    )
}
