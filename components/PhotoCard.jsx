import Image from "next/image";
import Link from "next/link";

export default function PhotoCard({ photo }) {
  return (
    <Link href={`/photos/${photo.id}`}>
      <div className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-shadow duration-300 cursor-pointer">
        <Image
          src={photo.url}
          alt={photo.title}
          width={600}
          height={400}
          className="object-cover w-full h-auto"
        />
        <div className="p-3">
          <h2 className="text-base font-semibold text-gray-800">
            {photo.title}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            by {photo.author?.name}
          </p>
        </div>
      </div>
    </Link>
  );
}



