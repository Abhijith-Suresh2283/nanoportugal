import SEO from "./SEO";

const BOOKING_URL =
  "https://www.congressospco.abreu.pt/CongressHotel/Auth/Login/NzAw";
const REGISTRATION_URL = "https://www.congressospco.abreu.pt/ANM2027-41875.aspx";

const hotels = [
  { name: "Hotel Afonso V", single: "90.00€", double: "112.00€" },
  { name: "Mélia Ria Hotel & Spa", single: "132.00€", double: "153.00€" },
  { name: "Veneza Hotel Aveiro", single: "79.00€", double: "110.00€" },
  { name: "Hotel Moliceiro", single: "143.00€", double: "171.00€" },
  { name: "Hotel as Américas", single: "132.00€", double: "151.00€" },
];

const benefits = [
  "The best rates for a wide variety of hotels",
  "Easy and secure booking and payments",
  "Select your dates and see available units with dynamic prices",
];

const ExternalIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

export default function Accommodation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7e3ff] via-[#fef3ff] to-[#f0e7ff] text-gray-900">
      <SEO
        title="Accommodation"
        description="Book your hotel in Aveiro for ANM 2027 (21–23 July 2027). Best rates via Abreu Events or special-rate hotels through the registration form."
        keywords="ANM 2027 accommodation, hotels in Aveiro, Aveiro hotels, University of Aveiro conference hotel"
        path="/accommodation"
      />

      {/* ================= HERO ================= */}
      <section className="relative pt-10 pb-12 sm:pt-16 sm:pb-16 text-center px-6 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full mb-8 shadow-sm">
            <div className="w-2 h-2 bg-violet-600 rounded-full animate-pulse" />
            <span className="text-sm sm:text-base uppercase tracking-widest text-violet-700 font-semibold">
              Stay in Aveiro
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extralight mb-6 tracking-tight">
            Hotels in <span className="font-light">Aveiro</span>
          </h1>

          <div className="flex items-center gap-3 justify-center mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>

          <p className="text-lg sm:text-xl text-gray-700 font-light leading-relaxed max-w-3xl mx-auto">
            Please note that July is a very busy touristic season in Aveiro.
            We urge all participants to book their accommodation well in
            advance of the conference.
          </p>
        </div>
      </section>

      {/* ================= OPTION 1 ================= */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-violet-100/50 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-400" />
            <div className="p-10 sm:p-14">
              <div className="text-center mb-10">
                <span className="inline-block px-4 py-1.5 bg-violet-50 text-violet-700 text-sm font-semibold uppercase tracking-widest rounded-full mb-4">
                  1st Option
                </span>
                <h2 className="text-3xl sm:text-4xl font-light text-gray-900">
                  Book via Abreu Events
                </h2>
              </div>

              <p className="text-gray-800 font-light text-base sm:text-lg leading-relaxed mb-6 text-center max-w-3xl mx-auto">
                Book through our official hotel portal to benefit from:
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {benefits.map((b, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100 flex items-start gap-3"
                  >
                    <svg
                      className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-gray-800 font-light">{b}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-gray-700 font-light leading-relaxed text-center max-w-3xl mx-auto">
                <p>
                  Reservation and payment are made directly online. A
                  confirmation email with the payment receipt, plus a second
                  email with your voucher, will be sent to you.
                </p>
                <p>
                  Most of the selected hotels are within walking distance of
                  the Congress venue. Rates do not include city tax, which is
                  paid directly at the hotel during check-in.
                </p>
              </div>

              <div className="text-center mt-10">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
                >
                  Book Your Hotel
                  <ExternalIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OPTION 2 ================= */}
      <section className="py-16 px-6 bg-white/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-white text-violet-700 text-sm font-semibold uppercase tracking-widest rounded-full mb-4 shadow-sm">
              2nd Option
            </span>
            <h2 className="text-3xl sm:text-4xl font-light mb-4">
              Special Rate Hotels
            </h2>
            <p className="text-lg text-gray-700 font-light max-w-3xl mx-auto">
              Special rate hotels are also available and can be booked through
              the registration form using your credentials. Rates below are per
              room, per night.
            </p>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-violet-100/50 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                  <th className="px-6 py-4 font-medium">Hotel</th>
                  <th className="px-6 py-4 font-medium">
                    Single Room B&amp;B
                    <span className="block text-xs font-light opacity-80">
                      per room, per night
                    </span>
                  </th>
                  <th className="px-6 py-4 font-medium">
                    Double Room B&amp;B
                    <span className="block text-xs font-light opacity-80">
                      per room, per night
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h, i) => (
                  <tr
                    key={h.name}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-violet-50/50"
                    } hover:bg-violet-100/50 transition-colors`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {h.name}
                    </td>
                    <td className="px-6 py-4 font-light text-gray-800">
                      {h.single}
                    </td>
                    <td className="px-6 py-4 font-light text-gray-800">
                      {h.double}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-4">
            {hotels.map((h) => (
              <div
                key={h.name}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-violet-100/50"
              >
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  {h.name}
                </h3>
                <div className="flex justify-between text-gray-800 font-light py-2 border-t border-violet-100">
                  <span>Single Room B&amp;B</span>
                  <span className="font-medium">{h.single}</span>
                </div>
                <div className="flex justify-between text-gray-800 font-light py-2 border-t border-violet-100">
                  <span>Double Room B&amp;B</span>
                  <span className="font-medium">{h.double}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-600 font-light mt-6">
            City tax not included.
          </p>

          <div className="text-center mt-8">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-violet-300/50 transition-all duration-300 hover:scale-105"
            >
              Go to Registration Form
              <ExternalIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 text-center mt-auto border-t border-gray-700">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm opacity-90">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
            <span className="font-light tracking-widest">ANM Portugal</span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
          </div>
          <p className="text-xs font-light tracking-wide opacity-60">
            All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}