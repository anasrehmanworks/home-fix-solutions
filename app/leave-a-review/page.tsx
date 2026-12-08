import { PageHero } from "@/components/PageHero";
import { ReviewForm } from "@/components/ReviewForm";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Leave a Review",
  description: "Leave a review for Home Fix Solution garage door, air duct cleaning, chimney cleaning, plumbing, electrician, locksmith, roofing, and HVAC services.",
  path: "/leave-a-review"
});

export default function LeaveReviewPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Leave a Review" }]}
        eyebrow="Customer Reviews"
        title="Leave a Review"
        intro="Tell us about your Home Fix Solution service experience."
      />
      <section className="bg-coal py-16">
        <div className="section-shell max-w-6xl">
          <div className="mx-auto max-w-5xl">
            <ReviewForm />
          </div>
        </div>
      </section>
    </>
  );
}
