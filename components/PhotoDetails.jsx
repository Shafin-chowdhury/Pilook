import Image from "next/image";
import { getPhotoById } from "@/data/photos";
import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function PhotoDetails({ id, lang }) {
  const photo = getPhotoById(id); // ✅ check if this returns real object
  const dictionary = await getDictionary(lang);
 

  if (!photo) {
    return <div className="text-red-500">Photo not found</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Image
        src={photo.url}
        alt={photo.title}
        width={600}
        height={400}
        className="rounded-lg shadow-md"
      />
      <h1 className="text-2xl font-bold mt-4">{photo.title}</h1>
      <p className="text-gray-600 mt-2">{photo.description}</p>
      <p className="mt-4 text-sm text-gray-500">
        {dictionary?.details?.takenOn}: {photo.date}
      </p>
    </div>
  );
}
