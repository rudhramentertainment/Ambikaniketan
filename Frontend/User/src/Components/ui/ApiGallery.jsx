import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../../api";
import SectionHeading from "./SectionHeading";

// Photos uploaded from the admin panel for one category (`/galleryphoto/:category`). Renders nothing when empty.
const ApiGallery = ({ category, title }) => {
  const { t } = useTranslation();
  const [photos, setPhotos] = useState([]);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    api
      .get(`/galleryphoto/${category}`)
      .then((res) => setPhotos(res.data?.success && Array.isArray(res.data.data) ? res.data.data : []))
      // 404 = "Section not found": nothing uploaded for this category yet, not an error.
      .catch((err) => err.response?.status !== 404 && console.error(`Error fetching ${category} gallery:`, err));
  }, [category]);

  if (photos.length === 0) return null;

  return (
    <section className="section bg-canvas">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.seva.photos")} title={title} />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {photos.map((photo, i) => (
            <figure key={photo._id || i} className="card overflow-hidden">
              <img src={`${BASE_URL}${photo.imageUrl}`} alt={photo.title || `${title} ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover" />
              {(photo.title || photo.description) && (
                <figcaption className="p-4 text-sm">
                  {photo.title && <span className="block font-bold text-ink">{photo.title}</span>}
                  {photo.description && <span className="mt-0.5 block text-muted">{photo.description}</span>}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApiGallery;
