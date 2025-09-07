import { Link } from "@tanstack/react-router";

import { RoleBadge } from "~components/RoleBadge/RoleBadge";
import { Avatar } from "~ui/Avatar/Avatar";
import { Card } from "~ui/Card/Card";

import type { UserCardProps } from "./UserCard.types";

export function UserCard({
  id,
  username,
  firstName,
  lastName,
  email,
  image,
  role,
}: UserCardProps) {
  return (
    <Link
      to="/user/$id"
      params={{ id: id.toString() }}
      className="rounded-md focus-visible:outline-indigo-600"
    >
      <Card className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <Avatar src={image} alt={`${firstName} ${lastName} profile pic`} />
          <RoleBadge role={role} />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-lg font-bold">
            {firstName} {lastName}
          </span>
          <span>{`@${username}`}</span>
          <span className="text-zinc-500">{email}</span>
        </div>
      </Card>
    </Link>
  );
}
