import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi, Link } from "@tanstack/react-router";
import { fetchUser } from "api/fetchUser";

import { RoleBadge } from "~components/RoleBadge/RoleBadge";
import type { DetailedUser } from "~types/User";
import { Avatar } from "~ui/Avatar/Avatar";
import { Card } from "~ui/Card/Card";
import { Row } from "~ui/Row/Row";

const route = getRouteApi("/user/$id");

export function UserDetailPage() {
  const { id } = route.useParams();
  const { data } = useSuspenseQuery<DetailedUser>({
    queryKey: ["user", id],
    queryFn: () => fetchUser(Number(id)),
  });

  const {
    image,
    username,
    firstName,
    lastName,
    email,
    gender,
    age,
    role,
    phone,
    birthDate,
    bloodGroup,
    height,
    weight,
    eyeColor,
    hair,
    address,
    university,
    company,
    userAgent,
  } = data;

  return (
    <div className="space-y-6 p-4">
      <div className="flex items-start gap-4">
        <Avatar src={image} alt={`${firstName} ${lastName} profile pic`} />
        <div className="space-y-3">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold">
                {firstName} {lastName}
              </h1>
              <RoleBadge role={role} />
            </div>
            <div className="flex flex-col">
              <span>{`@${username}`}</span>
              <a href={`mailto:${email}`} className="text-slate-600">
                {email}
              </a>
            </div>
          </div>
          <Link to="/" className="text-sm text-blue-600">
            ← Back to list
          </Link>
        </div>
      </div>

      <Card>
        <section>
          <Row label="Username">{username}</Row>
          <Row label="Gender">{gender}</Row>
          <Row label="Age">{age}</Row>
          <Row label="Phone">
            <a href={`tel:${phone}`}>{phone}</a>
          </Row>
          <Row label="Birth date">{birthDate}</Row>
          <Row label="Blood group">{bloodGroup}</Row>
          <Row label="Height/Weight">
            {height} cm / {weight} kg
          </Row>
          <Row label="Eye color">{eyeColor}</Row>
          <Row label="Hair">
            {hair?.color} - {hair?.type}
          </Row>
          <Row label="Address">
            {address?.address}, {address?.city}, {address?.state}{" "}
            {address?.postalCode} – {address?.country}
          </Row>
          <Row label="Coordinates">
            {address?.coordinates?.lat}, {address?.coordinates?.lng}
          </Row>

          <Row label="University">{university}</Row>
          <Row label="Company">
            {company?.name} - {company?.department} - {company?.title}
          </Row>
          <Row label="Company address">
            {company?.address?.address}, {company?.address?.city},
            {company?.address?.country}
          </Row>
          <Row label="User agent">{userAgent}</Row>
        </section>
      </Card>
    </div>
  );
}
