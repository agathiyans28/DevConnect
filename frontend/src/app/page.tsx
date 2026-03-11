"use client";
import { useLogout, useUser } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Home() {
  const { data: user, isLoading } = useUser();
  const logout = useLogout();
  const router = useRouter();

  console.log(user);
  if (isLoading) return <p>Loading...</p>;

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();

    await logout.mutateAsync();
    router.push("/login");
  };

  return (
    <div>
      <h1>Welcome {"Guest"}</h1>
      {user ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <button onClick={() => router.push("/login")}>Login</button>
      )}
    </div>
  );
}
