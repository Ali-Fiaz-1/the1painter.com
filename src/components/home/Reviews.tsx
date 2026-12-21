import { site } from "@/content/site";
import ReviewsSlider from "./ReviewsSlider";

// The client's original Google Business reviews, retyped word for word from the
// screenshots on the old site (no wording added or changed). Add more here.
const reviews = [
  { name: "Krista Seffel", meta: "11 reviews · 4 photos", when: "a year ago", tag: "", color: "#7b5ea7",
    text: "WOW!! I'm so impressed with the quality of service and level of perfection provided by That 1 Painter's team! They take time to prep so that nothing is damaged and the area painted looks like new again. Misty even helped me decide on the perfect paint color. Excited for our next project! Highly recommend Josh and his team for all of your painting needs!!" },
  { name: "Amanda Priest", meta: "3 reviews · 1 photo", when: "10 months ago", tag: "Reasonable price", color: "#5f6f7f",
    text: "I was blown away by not only how beautiful my home looks now but by the quality and care of Josh and his team! Their attention to detail and how they aren't satisfied until the customer is truly happy amazes me because there isn't much of that anymore in this world. Would definitely recommend them and would definitely use them again!" },
  { name: "Jason dill", meta: "4 reviews · 1 photo", when: "a month ago", tag: "Great price", color: "#4b5a68",
    text: "I had the interior of my house painted and quite a bit of drywall work done. Josh, Serigo and their team did a great job from start to finish. So much prep was done as to not damage anything. 18' walls were painted In a day and even patched a couple small nail pops without being asked or expected which really showed attention to detail. Very happy with the results and was a very reasonable price. Will be using them in the future for any other painting needs." },
  { name: "Linda Garrett", meta: "2 reviews · 2 photos", when: "7 months ago", tag: "Great price", color: "#5b8c3a",
    text: "These guys were awesome! They worked with me through my budget. I had my brick painted along with the trim and gables. My house looks like it belongs in the 2020\u2019s and not stuck in the 1960\u2019s. It is beautiful and I am so grateful for the expertise in painting my house! Jacob was awesome to work with and the Painter did a fantastic job! Would recommend these guys to anyone and will definitely call them on my next painting job! Linda Sand Springs" },
  { name: "Russell Phillips", meta: "10 reviews · 2 photos", when: "8 months ago", tag: "", color: "#3f6e91",
    text: "I had some leaking windows due to wood rot and That 1 Painter went above and beyond to make sure that all my exterior windows were repaired and now match each other! They repaired all of the wood rot around door jams and the garage door as well. Scheduling was easy and fast. The entire project only took a few days. They pressure washed my house and driveway first! I picked some bold colors that now make my house stand out in the neighborhood in a good way. They weren\u2019t the cheapest or most expensive quote I received, but right in the middle. Their reviews were outstanding and also BBB A+ rated which is important to me. I will be using That 1 Painter for ALL of my future projects! Highly recommended" },
  { name: "Kaydee Clark", meta: "Local Guide · 18 reviews · 3 photos", when: "4 months ago", tag: "Great price", color: "#8e44ad",
    text: "We are incredibly grateful that we chose That 1 Painter for our project. Josh and Misty make an outstanding husband and wife team, demonstrating professionalism, dedication, and a genuine passion for their craft. Their commitment to excellence is evident in every aspect of their work. If you ever get the chance to meet the owner Josh, be sure to ask him about his \"story.\" This business is Veteran Owned, and Josh has an inspiring testimony of resilience and strength, having fought for his life and overcome incredible challenges. Supporting a veteran-owned business like theirs not only ensures top quality service but also honors the sacrifices made by those who have served our country. We highly encourage everyone to support them and get to know them. They WILL be your best house guest." },
  { name: "Sonja Gatewood", meta: "5 reviews", when: "a month ago", tag: "", color: "#c0623b",
    text: "Josh and his painter were outstanding! Josh answered concern and was so honest , I had positive experience. I highly recommend them you will be happy you did! Great job and keep up the good work!" },
];

function GoogleG({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google" role="img">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z" />
      <path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.600 5.900c4.400-4.100 7-10.100 7-17.600z" />
      <path fill="#FBBC05" d="M10.500 28.700c-.5-1.400-.8-3-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.400 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z" />
      <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z" />
    </svg>
  );
}

function Stars() {
  return (
    <span aria-label="5 out of 5 stars" className="flex gap-px">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBC04" aria-hidden>
          <path d="M12 17.3l-6.2 3.700 1.700-7L2 9.300l7.200-.6L12 2l2.800 6.700 7.200.6-5.500 4.700 1.700 7z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section data-tone="ink" className="section-light relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-violet/15 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-magenta/12 blur-[90px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal data-from="left" className="eyebrow !text-purple">Recent customer reviews</p>
            <h2 data-reveal data-from="left" className="font-display mt-5 text-[clamp(2.4rem,5.4vw,5rem)] font-semibold leading-[1.02] text-ink">
              Homeowners say it best.
            </h2>
          </div>
          <div data-reveal data-from="right" className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-[0_18px_40px_-24px_rgba(27,11,58,0.4)]">
            <GoogleG size={28} />
            <div className="font-sans leading-tight">
              <p className="text-sm font-semibold text-[#202124]">Google reviews</p>
              <div className="mt-0.5 flex items-center gap-2"><Stars /><span className="text-xs text-[#5f6368]">5.0</span></div>
            </div>
          </div>
        </div>

        <div data-reveal>
        <ReviewsSlider>
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex w-full flex-col rounded-xl bg-white p-5 font-[Roboto,Arial,sans-serif] shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)]"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-medium text-white" style={{ background: r.color }}>
                  {r.name[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <figcaption className="text-sm font-medium text-[#202124]">{r.name}</figcaption>
                  <p className="text-xs text-[#70757a]">{r.meta}</p>
                </div>
                <GoogleG size={20} />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Stars />
                <span className="text-xs text-[#70757a]">{r.when}</span>
              </div>
              {r.tag && <p className="mt-2 text-xs text-[#70757a]">{r.tag}</p>}
              <blockquote className="mt-2 text-[0.9rem] leading-[1.55] text-[#3c4043]">{r.text}</blockquote>
            </figure>
          ))}
        </ReviewsSlider>
        </div>

        <a data-reveal href={site.gmbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-14">
          See more customer reviews on Google
        </a>
      </div>
    </section>
  );
}
