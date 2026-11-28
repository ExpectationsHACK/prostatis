import { CheckoutSkeleton } from "@/components/skeleton";

// Shown instantly while the enroll page loads, in the page's own shape, so slow connections see
// the track switcher, plan card and pay button arriving rather than a blank screen.
export default function Loading() {
  return <CheckoutSkeleton />;
}
