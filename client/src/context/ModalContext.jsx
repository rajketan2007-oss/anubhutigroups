import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalDivision, setQuoteModalDivision] = useState('General');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxData, setLightboxData] = useState({
    imageUrl: '',
    caption: '',
    images: [],
    currentIndex: 0,
  });

  const openQuoteModal = (division = 'General') => {
    setQuoteModalDivision(division);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setQuoteModalOpen(false);
  };

  const openLightbox = (imageUrl, caption = '', images = null, initialIndex = 0) => {
    const galleryList = Array.isArray(images) && images.length > 0 ? images : [imageUrl];
    const safeIndex = Math.max(0, Math.min(initialIndex, galleryList.length - 1));
    setLightboxData({
      imageUrl: galleryList[safeIndex] || imageUrl,
      caption,
      images: galleryList,
      currentIndex: safeIndex,
    });
    setLightboxOpen(true);
  };

  const setLightboxIndex = (index) => {
    setLightboxData((prev) => {
      if (!prev.images || prev.images.length === 0) return prev;
      const wrapped = (index + prev.images.length) % prev.images.length;
      return {
        ...prev,
        currentIndex: wrapped,
        imageUrl: prev.images[wrapped],
      };
    });
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <ModalContext.Provider
      value={{
        quoteModalOpen,
        quoteModalDivision,
        openQuoteModal,
        closeQuoteModal,
        lightboxOpen,
        lightboxData,
        openLightbox,
        setLightboxIndex,
        closeLightbox,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);

