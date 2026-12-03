import { useState } from "react";
import type { Product } from "@/lib/types";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { ProductCatalog } from "@/components/site/ProductCatalog";
import { Advantages } from "@/components/site/Advantages";
import { ReviewsSection } from "@/components/site/ReviewsSection";
import { ContactsSection } from "@/components/site/ContactsSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { OrderSheet } from "@/components/site/OrderSheet";
import { ContactSheet } from "@/components/site/ContactSheet";
import { ReviewComposer } from "@/components/site/ReviewComposer";

export default function Home() {
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  return (
    <div className="relative overflow-x-clip">
      <SiteHeader onContact={() => setContactOpen(true)} />
      <main>
        <Hero onContact={() => setContactOpen(true)} />
        <div className="container-lux">
          <div className="hairline-gold opacity-70" />
        </div>
        <ProductCatalog onBuy={setOrderProduct} />
        <Advantages />
        <div className="container-lux">
          <div className="hairline-gold opacity-60" />
        </div>
        <ReviewsSection onWriteReview={() => setReviewOpen(true)} />
        <ContactsSection onContact={() => setContactOpen(true)} />
      </main>
      <SiteFooter />

      <OrderSheet
        product={orderProduct}
        onClose={() => setOrderProduct(null)}
      />
      <ContactSheet open={contactOpen} onOpenChange={setContactOpen} />
      <ReviewComposer open={reviewOpen} onOpenChange={setReviewOpen} />
    </div>
  );
}
