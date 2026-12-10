import SideBar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
} from "@/components/ui/field";

const USER = {
    name:          "Sara El Fassi",
    email:         "sara@example.com",
    bio:           "Music lover and tech meetup regular based in Casablanca.",
    notifications: true,
    public:        false,
}

export default function Profile()
{
    return (
        <SideBar>
            <div className="flex items-center justify-between">
                <h3>Profile</h3>
            </div>

            <div className="flex flex-col gap-y-4 max-w-2xl">
                <div className="border flex flex-col text-gray-900 gap-y-4 rounded-md p-4">
                    <div>
                        <h3>Personal info</h3>
                        <p className="text-xs">How you appear to organizers and other attendees</p>
                    </div>

                    <Field>
                        <FieldLabel className="text-xs" htmlFor="name">Name</FieldLabel>
                        <Input id="name" defaultValue={USER.name} />
                    </Field>
                    <Field>
                        <FieldLabel className="text-xs" htmlFor="email">Email</FieldLabel>
                        <Input id="email" type="email" defaultValue={USER.email} disabled />
                    </Field>
                    <Field>
                        <FieldLabel className="text-xs" htmlFor="bio">Bio</FieldLabel>
                        <Textarea id="bio" defaultValue={USER.bio} placeholder="Tell people about yourself..." />
                    </Field>
                </div>

                <div className="border flex flex-col text-gray-900 gap-y-4 rounded-md p-4">
                    <div>
                        <h3>Preferences</h3>
                        <p className="text-xs">Control notifications and visibility</p>
                    </div>

                    <Field orientation="horizontal">
                        <FieldContent>
                            <FieldLabel className="text-xs" htmlFor="email-notifications">Email notifications</FieldLabel>
                            <FieldDescription className="text-xs">Booking confirmations and event reminders</FieldDescription>
                        </FieldContent>
                        <Switch id="email-notifications" defaultChecked={USER.notifications} />
                    </Field>
                    <Field orientation="horizontal">
                        <FieldContent>
                            <FieldLabel className="text-xs" htmlFor="public-profile">Public profile</FieldLabel>
                            <FieldDescription className="text-xs">Let others see the events you attend</FieldDescription>
                        </FieldContent>
                        <Switch id="public-profile" defaultChecked={USER.public} />
                    </Field>
                </div>

                <div>
                    <Button variant="outline" className="cursor-pointer">Save changes</Button>
                </div>
            </div>
        </SideBar>
    )
}
