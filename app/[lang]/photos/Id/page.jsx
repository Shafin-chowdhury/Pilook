import PhotoDetails from "@/components/PhotoDetails";

export default function PhotoPage({ params }) {
  const { id, lang } = params;

  return (
    <div className="container mx-auto p-4">
      <PhotoDetails id={id} lang={lang} />
    </div>
  );
}
