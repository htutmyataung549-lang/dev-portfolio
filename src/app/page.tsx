// "use client";

// import { useState, useEffect } from "react";
// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";
// import About from "@/components/About";
// import Skills from "@/components/Skills";
// import Projects from "@/components/Projects";
// import Certificates from "@/components/Certificates";
// import Contact from "@/components/Contact";
// import Footer from "@/components/Footer";
// import AlertToast, { AlertState } from "@/components/AlertToast";

// export default function HomePage() {
//   const [alert, setAlert] = useState<AlertState>({
//     show: false,
//     type: "success",
//     title: "",
//     message: "",
//   });

//   useEffect(() => {
//     if (!alert.show) return;
//     const timer = setTimeout(() => {
//       setAlert((prev) => ({ ...prev, show: false }));
//     }, 4000);
//     return () => clearTimeout(timer);
//   }, [alert.show]);

//   return (
//     <div className="min-h-screen bg-[#080510] text-white selection:bg-purple-500 selection:text-white">
//       <AlertToast
//         alert={alert}
//         onClose={() => setAlert((prev) => ({ ...prev, show: false }))}
//       />

//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//         <Projects />
//         <Skills />
//         <Certificates />
//         <Contact triggerAlert={setAlert} />
//       </main>
//       <Footer />
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AlertToast, { AlertState } from "@/components/AlertToast";
import Snowfall from "@/components/SnowFall";
import WhyHireMe from "@/components/WhyHireMe";

export default function HomePage() {
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    type: "success",
    title: "",
    message: "",
  });

  useEffect(() => {
    if (!alert.show) return;

    const timer = setTimeout(() => {
      setAlert((prev) => ({ ...prev, show: false }));
    }, 4000);

    return () => clearTimeout(timer);
  }, [alert.show]);

  return (
    <div className="relative isolate min-h-screen bg-[#080510] text-white selection:bg-purple-500 selection:text-white">

      {/* Global Snowfall Background */}
      <Snowfall />

      {/* Main Website Content */}
      <div className="relative z-10">
        <AlertToast
          alert={alert}
          onClose={() =>
            setAlert((prev) => ({ ...prev, show: false }))
          }
        />

        <Navbar />

        <main>
          <Hero />
          <About />
          <WhyHireMe/>
          <Projects />
          <Skills />
          <Certificates />
          <Contact triggerAlert={setAlert} />
        </main>

        <Footer />
      </div>
    </div>
  );
}
