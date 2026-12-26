"use client";

import React, { useCallback, useState } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { type ProductItem } from "@/lib/productCatalog";
import { ProductLightbox, useViewportIsMobile } from "../catalog/CatalogShared";
import { Variant03Bento } from "../catalog/Variant03Bento";
import { Variant05Masonry } from "../catalog/Variant05Masonry";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const CatalogSlide: React.FC<SlideProps> = () => {
  const isMobile = useViewportIsMobile();
  const [lightboxScope, setLightboxScope] = useState<ProductItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleInspect = useCallback(
    (item: ProductItem, scopeItems: ProductItem[]) => {
      const idx = scopeItems.findIndex((p) => p.id === item.id);
      if (idx === -1) return;
      setLightboxScope(scopeItems);
      setLightboxIndex(idx);
    },
    []
  );

  return (
    <AspectWrapper>
      <div className="relative w-full px-4 py-12 sm:px-6 md:px-10 lg:px-16 xl:px-24 md:py-24 flex flex-col gap-7 md:gap-10 overflow-visible">
        {/* Header (Always Visible — No SplitText Delay / Invisible Gap) */}
        <div className="flex flex-col items-center text-center gap-2 md:gap-2.5 max-w-2xl mx-auto">
          <span className="eyebrow-text text-[11px] md:text-xs font-semibold uppercase tracking-[0.14em]">
            Product archive
          </span>
          <h2 className="title-text text-3xl sm:text-4xl type-h2 font-bold tracking-tight">
            Garment lookbook
          </h2>
          <p className="hidden md:block ink-secondary text-sm type-body max-w-xl">
            82 high-resolution studio garments across 8 categories. Filter by type
            or click any piece to inspect fabric texture.
          </p>
          <p className="block md:hidden ink-secondary text-xs max-w-sm">
            82 studio garments across 8 categories. Tap any collection to browse or
            inspect fabric texture.
          </p>
        </div>

        {/* Final Gallery: Bento (Fan Accordions) on Mobile, Archive (Masonry) on PC */}
        <div className="w-full">
          {isMobile === true && <Variant03Bento onInspect={handleInspect} />}
          {isMobile === false && <Variant05Masonry onInspect={handleInspect} />}
        </div>
      </div>

      {/* Shared Full-Resolution Lightbox with 2.15x Fabric-Texture Loupe */}
      <ProductLightbox
        items={lightboxScope}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </AspectWrapper>
  );
};
