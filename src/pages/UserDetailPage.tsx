import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi, Link } from "@tanstack/react-router";
import { fetchUser } from "api/fetchUser";
import { useTranslation } from "react-i18next";

import { RoleBadge } from "~components/RoleBadge/RoleBadge";
import type { DetailedUser } from "~types/User";
import { Avatar } from "~ui/Avatar/Avatar";
import { Card } from "~ui/Card/Card";
import { Row } from "~ui/Row/Row";

const route = getRouteApi("/user/$id");

export function UserDetailPage() {
  const { t: general } = useTranslation("general");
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
        <Avatar
          src={image}
          alt={general("avatar.alt.title", { firstName, lastName })}
        />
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
            {general("page.userDetail.navigation.label.back.button")}
          </Link>
        </div>
      </div>

      <Card>
        <section>
          <Row label={general("page.userDetail.prop.username")}>{username}</Row>
          <Row label={general("page.userDetail.prop.gender")}>{gender}</Row>
          <Row label={general("page.userDetail.prop.age")}>{age}</Row>
          <Row label={general("page.userDetail.prop.phone")}>
            <a href={`tel:${phone}`}>{phone}</a>
          </Row>
          <Row label={general("page.userDetail.prop.birthDate")}>
            {birthDate}
          </Row>
          <Row label={general("page.userDetail.prop.bloodGroup")}>
            {bloodGroup}
          </Row>
          <Row label={general("page.userDetail.prop.heightWeight")}>
            {general("page.userDetail.value.heightWeight", { height, weight })}
          </Row>
          <Row label={general("page.userDetail.prop.eyeColor")}>{eyeColor}</Row>
          <Row label={general("page.userDetail.prop.hair")}>
            {general("page.userDetail.value.hair", {
              color: hair?.color,
              type: hair?.type,
            })}
          </Row>
          <Row label={general("page.userDetail.prop.address")}>
            {general("page.userDetail.value.address", {
              address: address?.address,
              city: address?.city,
              state: address?.state,
              postalCode: address?.postalCode,
              country: address?.country,
            })}
          </Row>
          <Row label={general("page.userDetail.prop.coordinates")}>
            {general("page.userDetail.value.coordinates", {
              latitude: address?.coordinates?.lat,
              longitude: address?.coordinates?.lng,
            })}
          </Row>

          <Row label={general("page.userDetail.prop.university")}>
            {university}
          </Row>
          <Row label={general("page.userDetail.prop.company")}>
            {general("page.userDetail.value.company", {
              name: company?.name,
              department: company?.department,
              title: company?.title,
            })}
          </Row>
          <Row label={general("page.userDetail.prop.companyAddress")}>
            {general("page.userDetail.value.companyAddress", {
              address: company?.address?.address,
              city: company?.address?.city,
              country: company?.address?.country,
            })}
          </Row>
          <Row label={general("page.userDetail.prop.userAgent")}>
            {userAgent}
          </Row>
        </section>
      </Card>
    </div>
  );
}
