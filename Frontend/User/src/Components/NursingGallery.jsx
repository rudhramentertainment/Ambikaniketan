import React, { useEffect, useState } from "react";
import axios from "axios";
import PhotoSlider from "./PhotoSlider";
import api from "../api";
import { useLoader } from "../context/LoaderContext";

const NursingGallery = () => {
  const [photos, setPhotos] = useState([]);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        showLoader();
        const res = await api.get("/galleryphoto/NursingHospital");

        if (res.data && res.data.success && Array.isArray(res.data.data)) {
          setPhotos(res.data.data);
        } else {
          setPhotos([]);
        }
      } catch (err) {
        console.error("Error fetching nursing gallery:", err);
        setPhotos([]);
      } finally {
        hideLoader();
      }
    };

    fetchGallery();
  }, []);

  // ✅ HIDE ENTIRE SECTION IF NO DATA
  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <PhotoSlider
      heading={<h2 className="text-3xl md:text-4xl font-extrabold text-ink">Nursing Hospital Gallery</h2>}
      slides={photos.map((photo, index) => ({
        src: `${BASE_URL}${photo.imageUrl}`,
        alt: photo.title || `Nursing ${index + 1}`,
        title: photo.title,
        description: photo.description,
      }))}
    />
  );
};

export default NursingGallery;
