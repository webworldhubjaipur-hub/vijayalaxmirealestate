import TopBar from "./components/common/Topbar";
import Header from "./components/common/Header";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/common/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <TopBar />
      <Header />

      {/* Main Content */}
      <main className="flex-grow">
        <AppRoutes />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
