import PhotoList from "@/components/PhotoList";

export default async function Home() {
  // Fetch from your API
  const res = await fetch("http://localhost:3000/api/photos", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch photos");

  const photos = await res.json();

  return (
    <main>
      <PhotoList photos={photos} />
    </main>
  );
}



