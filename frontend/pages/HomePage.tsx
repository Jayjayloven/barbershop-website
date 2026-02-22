import Banner from "../components/banner/banner";
import Gallery from "../components/gallery/gallery";
import Header from "../components/header/header";
import Reviews from "../components/reviews/reviews";
import TextCardWithButton from "../components/text-card-with-button/text-card-with-button";
import VideoCard from "../components/video-card/video-card";
import Location from "../components/location/location";
import Footer from "../components/footer/footer";
import BookingForm from "../components/booking-form/booking-form";

function HomePage() {
  return (
    <>
      <Banner text="hello" />
      <Header />
      <VideoCard />
      <TextCardWithButton />
      <Gallery />
      <TextCardWithButton />
      <Reviews />
      <Location />
      <Footer />
    </>
  );
}

export default HomePage;
