import { ThemeProvider } from "next-themes";
import { NavBar } from "./components/MavBar";
import { Hero } from "./Hero";

function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
    >
      <div className="flex flex-col gap-16 mx-20 my-8">
        <NavBar />
        <Hero />
      </div>
    </ThemeProvider>
  );
}

export default App;
