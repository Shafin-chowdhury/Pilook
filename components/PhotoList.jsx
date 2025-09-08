import PhotoCard from "./PhotoCard";

const PhotoList = ({ photos }) => {
  return (
    <div className="px-6 py-8">
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
        {photos.map((photo) => (
          <div key={photo.id} className="mb-6 break-inside-avoid">
            <PhotoCard photo={photo} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoList;



