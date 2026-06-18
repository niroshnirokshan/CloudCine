import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Row from "../components/Row";
import { requests } from "../data/tmdb";

export default function Home() {
  return (
    <div className="app">
      <Navbar />
      <Banner />

      <div className="rows">
        <section id="home">
          <Row title="Trending Now" fetchUrl={requests.trending} />
        </section>

        <section id="tv">
          <Row title="Top Rated" fetchUrl={requests.topRated} />
        </section>

        <section id="movies">
          <Row title="Action Movies" fetchUrl={requests.action} />
        </section>

        <section id="mylist">
          <Row title="My List" fetchUrl={requests.trending} />
        </section>
      </div>
    </div>
  );
}