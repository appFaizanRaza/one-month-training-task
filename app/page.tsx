import LogoutButton from "./components/common/logoutButton";
import UserDashboard from "./features/dashboard/UserDashboard";

export default function Home() {
  return (
    <>
      <LogoutButton />
      <UserDashboard />
    </>
  );
}
