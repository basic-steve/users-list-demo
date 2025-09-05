import { Link } from "@tanstack/react-router";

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
    <Link to="/user/$id" params={{ id: id.toString() }}>
      <img
        src={image}
        alt={`${firstName} ${lastName} profile pic`}
        className="mb-2 rounded"
      />
      <p>{username}</p>
      <p>{email}</p>
      <p>
        {firstName} {lastName}
      </p>
      <span>
        {firstName} {lastName}
      </span>
      <span>{role}</span>
    </Link>
  );
}
