import Header from "./components/header";
import Content from "./components/content";
import Footer from "./components/footer";

export default function Card() {
  return (
    <>
      <div className="recipe-container">
        <Header />
        <Content />
        <Footer />
      </div>
    </>
  );
}
