import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Schools from "./components/Schools.jsx";
import Team from "./components/Team.jsx";
import Program from "./components/Program.jsx";
import Traffic from "./components/Traffic.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const path = window.location.pathname.slice(basePath.length).replace(/\/+$/, "") || "/";
  const isSchoolsPage = path === "/schools";
  const isTeamPage = path === "/team";

  return (
    <div className="site-shell">
      <Header />
      <main>
        {isSchoolsPage ? <Schools /> : isTeamPage ? <Team /> : (
          <>
            <Home />
            <About />
            <Program />
            <Traffic />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
