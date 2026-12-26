import ProfileForm from "@/components/profile/ProfileForm";
import { requireUser } from "@/lib/session";

export default async function ProfilePage() {
  const { name, email, image, bloodGroup, district, upazila } = await requireUser();
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Profile</h1>
      <ProfileForm profile={{ name, email, image, bloodGroup, district, upazila }} />
    </>
  );
}
