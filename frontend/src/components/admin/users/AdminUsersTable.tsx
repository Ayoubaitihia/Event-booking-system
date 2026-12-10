"use client"

import { useState } from "react"
import { format } from "date-fns"
import { SearchIcon } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export type UserRole = "admin" | "organizer" | "attendee"

export interface AdminUserRow {
    id:        number
    name:      string
    email:     string
    role:      UserRole
    joined_at: string
}

const roleColors: Record<UserRole, string> = {
    admin:     "bg-red-50 text-red-700",
    organizer: "bg-blue-50 text-blue-700",
    attendee:  "bg-gray-100 text-gray-700",
}

export default function AdminUsersTable({ users }: { users: AdminUserRow[] })
{
    const [search, setSearch] = useState("")

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <div className="grid grid-cols-6 gap-2">
                <InputGroup className="col-span-4">
                    <InputGroupInput
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or email..."
                    />
                    <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                    </InputGroupAddon>
                </InputGroup>
            </div>

            <Table className="border">
                <TableHeader>
                    <TableRow>
                        <TableHead className="uppercase text-gray-600">name</TableHead>
                        <TableHead className="uppercase text-gray-600">email</TableHead>
                        <TableHead className="uppercase text-gray-600">role</TableHead>
                        <TableHead className="uppercase text-gray-600">joined</TableHead>
                        <TableHead className="uppercase text-gray-600">actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filtered.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-semibold">{user.name}</TableCell>
                            <TableCell className="font-light">{user.email}</TableCell>
                            <TableCell>
                                <Badge className={`capitalize ${roleColors[user.role]}`}>{user.role}</Badge>
                            </TableCell>
                            <TableCell className="font-light">
                                {format(new Date(user.joined_at), "MMM d, yyyy")}
                            </TableCell>
                            <TableCell>
                                <Button size="sm" variant="outline" className="cursor-pointer">
                                    View
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {!filtered.length && (
                        <TableRow>
                            <TableCell colSpan={5} className="py-16 text-center text-gray-400 text-sm">
                                No users found matching your search.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </>
    )
}
