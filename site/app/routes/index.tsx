import { createRoute } from "honox/factory";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { SlideCard } from "../components/SlideCard";
import { SITE_DESCRIPTION } from "../constant";
import { getHtmlSlides, sortByDateDesc } from "../lib/slides";
import { getSpeakerDeckSlides } from "../lib/speakerdeck";

export default createRoute(async (c) => {
  const slides = sortByDateDesc([
    ...getHtmlSlides(),
    ...(await getSpeakerDeckSlides()),
  ]);
  return c.render(
    <>
      <Header />
      <main className="tw:mx-auto tw:max-w-screen-lg tw:px-4">
        <section className="tw:py-10 tw:sm:py-14">
          <h1 className="tw:text-3xl tw:font-bold tw:tracking-tight tw:sm:text-4xl">
            Slides
          </h1>
          <p className="tw:mt-3 tw:text-gray-600">{SITE_DESCRIPTION}</p>
        </section>
        <ul className="tw:grid tw:grid-cols-1 tw:gap-6 tw:md:grid-cols-2">
          {slides.map((slide, index) => (
            <li className={index === 0 ? "tw:md:col-span-2" : ""}>
              <SlideCard slide={slide} featured={index === 0} />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>,
    { description: SITE_DESCRIPTION },
  );
});
