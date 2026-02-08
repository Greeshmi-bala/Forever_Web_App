import hero from "../hero.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="hero-inner">

        {/* LEFT TEXT */}
        <div className="hero-left">
          <div className="hero-strip">
            <h1>Homes designed to delight.</h1>
            <p>INR 4.08 Cr* onwards</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="hero-right">
          <div className="hero-form">
            <h3>Get in Touch!</h3>
            <p className="subtitle">
              A Total Environment sales specialist will call you shortly.
            </p>

            <div className="row">
              <input placeholder="First Name*" />
              <input placeholder="Last Name*" />
            </div>

            <div className="row">
              <select>
                <option>India +91</option>
              </select>
              <input placeholder="Phone no*" />
            </div>

            <input placeholder="Email*" />

            <label className="checkbox">
              <input type="checkbox" defaultChecked />
              <span>
                Yes, I want to stay informed and receive newsletter and marketing updates.
              </span>
            </label>

            <p className="terms">
              I agree to the <span>T&C</span> and <span>Privacy Policy</span>
            </p>

            <button>Submit</button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
