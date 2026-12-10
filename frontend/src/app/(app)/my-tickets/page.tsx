import SideBar from "@/components/layout/Sidebar";
import TicketHeader from "@/components/tickets/TicketHeader";
import TicketStatsRow from "@/components/tickets/TicketStatsRow";
import MyTicketList from "@/components/tickets/MyTicketList";
import { STATIC_TICKETS } from "@/lib/static/events";

export default function MyTickets()
{
    return(
        <SideBar>
            <TicketHeader/>
            <TicketStatsRow/>
            <MyTicketList tickets={STATIC_TICKETS}/>
        </SideBar>
    )
}
