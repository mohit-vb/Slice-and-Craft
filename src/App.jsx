import Footer from "./components/Footer";
import Header from "./components/Header";
import MenuList from "./components/MenuList";
import SectionHeader from "./components/SectionHeader";

export default function App() {
  return (
    <div className="app">
      <Header />
      <section className="section-menu">
        <SectionHeader />
        <div className="container">
          <MenuList />
        </div>
      </section>
      <div className="container">
        <Footer />
      </div>
    </div>
  );
}
