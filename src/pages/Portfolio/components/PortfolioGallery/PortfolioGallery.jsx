
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import portfolio from "../../../../data/portfolio";
import styles from "./PortfolioGallery.module.css";

const IMAGES_PER_PAGE = 12;

function PortfolioGallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const galleryRef = useRef(null);
  const touchStartX = useRef(null);

  const requestedCategory = searchParams.get("category");

  const activeCategory = portfolio.categories.some(
    (category) => category.id === requestedCategory,
  )
    ? requestedCategory
    : "all";

  const filteredImages =
    activeCategory === "all"
      ? portfolio.images
      : portfolio.images.filter((image) => image.category === activeCategory);

  const totalPages = Math.ceil(filteredImages.length / IMAGES_PER_PAGE);

  const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;

  const currentImages = filteredImages.slice(
    startIndex,
    startIndex + IMAGES_PER_PAGE,
  );

  const selectedImage =
    selectedImageIndex !== null ? filteredImages[selectedImageIndex] : null;

  function scrollToGallery() {
    galleryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleCategoryChange(category) {
    setCurrentPage(1);
    setSelectedImageIndex(null);

    const updatedParams = new URLSearchParams(searchParams);

    if (category === "all") {
      updatedParams.delete("category");
    } else {
      updatedParams.set("category", category);
    }

    setSearchParams(updatedParams);
  }

  function handlePageChange(page) {
    setCurrentPage(page);
    scrollToGallery();
  }

  function openLightbox(image) {
    const imageIndex = filteredImages.findIndex((item) => item.id === image.id);

    setSelectedImageIndex(imageIndex);
  }

  function closeLightbox() {
    setSelectedImageIndex(null);
  }

  function showPreviousImage() {
    setSelectedImageIndex((index) =>
      index === 0 ? filteredImages.length - 1 : index - 1,
    );
  }

  function showNextImage() {
    setSelectedImageIndex((index) =>
      index === filteredImages.length - 1 ? 0 : index + 1,
    );
  }

  // Reset pagination and close lightbox when the URL category changes
  useEffect(() => {
    setCurrentPage(1);
    setSelectedImageIndex(null);
  }, [activeCategory]);

  // Handle keyboard navigation and prevent background scrolling
  useEffect(() => {
    if (selectedImageIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, filteredImages.length]);

  // Handle touch swipe navigation
  function handleTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        showNextImage();
      } else {
        showPreviousImage();
      }
    }

    touchStartX.current = null;
  }

  return (
    <section ref={galleryRef} className={styles.gallerySection}>
      <div className={styles.galleryContainer}>
        <div className={styles.filters}>
          <button
            className={`${styles.filterButton} ${
              activeCategory === "all" ? styles.active : ""
            }`}
            onClick={() => handleCategoryChange("all")}
            aria-pressed={activeCategory === "all"}
          >
            All
          </button>

          {portfolio.categories.map((category) => (
            <button
              key={category.id}
              className={`${styles.filterButton} ${
                activeCategory === category.id ? styles.active : ""
              }`}
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={activeCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>

        {currentImages.length > 0 ? (
          <div className={styles.imageGrid}>
            {currentImages.map((image) => (
              <button
                className={styles.imageCard}
                key={image.id}
                onClick={() => openLightbox(image)}
                aria-label={`View ${image.category.replaceAll("-", " ")} photograph`}
              >
                <img
                  src={image.src}
                  alt={`${image.category.replaceAll("-", " ")} photography`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        ) : (
          <p className={styles.emptyMessage}>
            No images available in this category yet.
          </p>
        )}

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span className={styles.pageInfo}>
              {currentPage} / {totalPages}
            </span>

            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className={styles.lightbox}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            className={styles.lightboxClose}
            onClick={closeLightbox}
            aria-label="Close image viewer"
          >
            &times;
          </button>

          {filteredImages.length > 1 && (
            <>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxPrevious}`}
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousImage();
                }}
                aria-label="Previous image"
              >
                &#10094;
              </button>

              <button
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                onClick={(event) => {
                  event.stopPropagation();
                  showNextImage();
                }}
                aria-label="Next image"
              >
                &#10095;
              </button>
            </>
          )}

          <img
            className={styles.lightboxImage}
            src={selectedImage.src}
            alt={`${selectedImage.category.replaceAll("-", " ")} photography`}
            onClick={(event) => event.stopPropagation()}
          />

          <span className={styles.lightboxCounter}>
            {selectedImageIndex + 1} / {filteredImages.length}
          </span>
        </div>
      )}
    </section>
  );
}

export default PortfolioGallery;
