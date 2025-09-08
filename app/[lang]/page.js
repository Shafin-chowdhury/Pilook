import { getDictionary } from "./dictionaries";
import PhotoList from "@/components/PhotoList";

export default async function Home({ params: { lang } }) {
  const dictionary = await getDictionary(lang);

  // Fetch from API route
  const response = await fetch("http://localhost:3000/api/photos", { cache: "no-store" });
  const photos = await response.json();

  return (
    <div>
      <h2>{dictionary.folowers}</h2>
      <PhotoList photos={photos} />
    </div>
  );
}
