import VideoRail, { type RailVideo } from "./VideoRail";

const combingTests: RailVideo[] = [];

const patientStories: RailVideo[] = [
  {
    id: "IPuYe-ChuEk",
    title: "Confidence before and after treatment",
    blurred: true,
  },
  {
    id: "ME50-JTp3Tw",
    title: "One patient’s hairline experience",
    blurred: true,
  },
  {
    id: "qVA_wf26UpE",
    title: "A patient’s hair restoration journey",
    blurred: true,
  },
  {
    id: "93XwCq57gno",
    title: "Guidance, treatment and follow-up",
    blurred: true,
  },
  {
    id: "iKbjIowzdMc",
    title: "New hair and renewed confidence",
    blurred: true,
  },
  {
    id: "pfL3cpqvqwY",
    title: "Age and hair transplant questions",
    blurred: true,
  },
  {
    id: "8mi90Kga96I",
    title: "The clinic’s approach to patient trust",
    blurred: true,
  },
  {
    id: "h1M8fVlUuQI",
    title: "The decision to invest in hair restoration",
    blurred: true,
  },
  {
    id: "KpuXXNjYmzw",
    title: "Hair transplant and skin care experience",
    blurred: true,
  },
];

export function CombingTests() {
  return (
    <VideoRail
      id="combing-test"
      heading={
        <>
          Combing test: <span className="text-yellow-400">before vs now</span>
        </>
      }
      intro="Same patient, same comb. Swipe or use the arrows to see more."
      videos={combingTests}
    />
  );
}

export function PatientStories() {
  return (
    <VideoRail
      id="testimonials"
      heading={
        <>
          Patients in <span className="text-yellow-400">their own words</span>
        </>
      }
      intro="Tap a video to watch. Each patient’s circumstances and results can differ."
      videos={patientStories}
    />
  );
}
