import { Link } from "react-router-dom";
function Home() {
return (
          <div className="min-h-screen">
          <section className="flex min-h-[85vh] items-center justify-center bg-green-700 px-6 text-center">
          <div className="max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold text-white">
            Food Donation System!
          </h1>
          <h2 className="mb-5 text-3xl font-semibold text-green-100">
            Share Food, Spread Happiness
          </h2>
          <p className="mb-10 text-lg text-white">
            Don't waste food. Help needy people!
          </p>
          <Link
            to="/register"
            className="inline-block rounded-lg bg-white px-10 py-4 text-lg font-bold text-green-700 shadow-lg transition hover:bg-green-100"
          >
            Get Started
          </Link>
          </div>
          </section>
          </div>
          );
          }
export default Home;
