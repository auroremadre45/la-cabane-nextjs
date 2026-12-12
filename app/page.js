import Image from "next/image";
import Effects from "./Effects";

// Edit the restaurant details here.
const PHONE_DISPLAY = "+230 5711 4817";
const PHONE_LINK = "tel:+23057114817";
const WHATSAPP_LINK = "https://wa.me/23057114817";
const MAPS_LINK = "https://maps.google.com/?cid=2044237961476878193";
const ADDRESS = "[Street name or landmark], Grand Baie, Mauritius";
const FACEBOOK = "https://www.facebook.com/p/La-Cabane-Mauricienne-61567230602335/";
const INSTAGRAM = "https://www.instagram.com/lacabanemauricienne/";

const dishes = [
  { img: "grilled-fish", alt: "Grilled fish with salad and rice", name: "Grilled fresh fish", text: "Catch of the day, perfectly seasoned, served with rice and a crisp salad." },
  { img: "fish-curry", alt: "Mauritian fish curry", name: "Fish curry", text: "Tender fish simmered slowly in a warm, golden Mauritian masala sauce." },
  { img: "mine-frit", alt: "Mine frit, Mauritian fried noodles", name: "Mine frit", text: "Wok-fried noodles with fresh vegetables, a Mauritian street-food favourite." },
  { img: "chicken-curry", alt: "Chicken curry with rice", name: "Chicken curry & rice", text: "Home-style chicken curry with fluffy rice, just like a family kitchen." },
];

const reviews = [
  { name: "Daniel D", text: "La Cabane Mauricienne is a great local restaurant in Grand Baie serving authentic Mauritian cuisine. The food is tasty, generous and very good value for money. Friendly service and a relaxed atmosphere make it a nice place for a casual meal, whether you’re dining in or taking away. Highly recommended!" },
  { name: "Jarno Vainio", text: "The place itself doesn’t look like much, but don’t let it fool you. The food is amazing. Highly recommend." },
  { name: "Enrico F", text: "Tania is a great host and a wonderful cook. We have been driven here by AI asking for true local food and have not been disappointed one bit. If you are looking for a great Mauritian food experience look no further. Lovely food, warm vibes, fair prices. Nothing to complain about in a down to earth location right in Grand Baie.", extra: "Food 5 · Service 5 · Atmosphere 5" },
  { name: "Mina Wina", text: "An excellent restaurant! Delicious food, quality ingredients, and impeccable service. The welcome was warm, the staff attentive, and the atmosphere very pleasant. Everything was perfect from beginning to end. A wonderful discovery. We’ll be back very soon!" },
];
// Repeated so the auto-scrolling row always fills the screen.
const loop = [0, 1].flatMap(() => reviews);

const reasons = [
  { title: "Cooked fresh, with care", text: "Our fish and curries are prepared to order, never rushed, and never overcooked." },
  { title: "Clean, calm and welcoming", text: "A tidy, airy place where you can relax, with a warm welcome from the first minute." },
  { title: "Fair prices, generous plates", text: "Authentic local food at honest prices, so everyone leaves happy and full." },
];

const PETALS = [0, 72, 144, 216, 288];

function Hibiscus({ small }) {
  return (
    <svg className={small ? "flower small" : "flower"} viewBox="0 0 100 100" aria-hidden="true">
      {PETALS.map((a) => (
        <g className="petal" style={{ "--a": `${a}deg` }} key={a}>
          <path d="M50 52C26 44 22 14 38 8C44 5 47 9 50 6C53 9 56 5 62 8C78 14 74 44 50 52Z" fill="#e8333f" stroke="#8b1220" strokeWidth="1.2" />
          <path d="M50 52C40 46 38 34 50 28C62 34 60 46 50 52Z" fill="#a3121f" opacity=".55" />
          <path d="M50 48V16M50 48L40 20M50 48L60 20" stroke="#8b1220" strokeWidth="1.1" opacity=".5" fill="none" />
        </g>
      ))}
      <circle cx="50" cy="50" r="6" fill="#5c0a14" />
      <path d="M50 50L68 22" stroke="#f5c542" strokeWidth="2.6" strokeLinecap="round" />
      <g fill="#f5c542">
        <circle cx="68" cy="22" r="3.2" />
        <circle cx="72" cy="26" r="2.6" />
        <circle cx="64" cy="19" r="2.6" />
        {!small && <circle cx="70" cy="18" r="2.4" />}
      </g>
      <circle cx="60" cy="31" r="2" fill="#c8102e" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <p className="name" data-text="La Cabane Mauricienne · Grand Baie, Mauritius">La Cabane Mauricienne · Grand Baie, Mauritius</p>
          <h1>Real Mauritian home cooking, made with love.</h1>
          <p className="lead">
            Fresh fish, fragrant curries and generous plates, cooked by Tania in a clean, airy little hut in the heart of
            Grand Baie. Come as a guest, leave like family.
          </p>
          <div className="btns">
            <a className="btn call" href={PHONE_LINK}>Call to order: {PHONE_DISPLAY}</a>
            <a className="btn wa" href={WHATSAPP_LINK}>Order on WhatsApp</a>
          </div>
          <div className="facts">
            <span>Rated 5.0 on Google</span>
            <span>Open every day, 9am to 11pm</span>
            <span>Dine in or take away</span>
          </div>
        </div>
      </header>

      <main>
        <section id="menu">
          <div className="wrap">
            <h2>Our most-loved plates</h2>
            <p className="sub">
              Simple, honest dishes cooked fresh to order. Call us to ask about today’s catch and to place your order.
            </p>
            <div className="grid">
              {dishes.map((d) => (
                <article className="dish" key={d.img}>
                  <Image src={`/dishes/${d.img}.jpg`} alt={d.alt} width={560} height={560} />
                  <div>
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="note">
              Images for illustration. View prices at the menu. Ask about our infused rum tasting. Menu and availability
              may change, so please call to confirm.
            </p>
            <div className="flowers">
              <Hibiscus small />
              <Hibiscus />
            </div>
          </div>
        </section>

        <section className="why">
          <div className="wrap">
            <div className="rating">
              <div className="rhead">
                <span className="stars" aria-hidden="true">★★★★★</span> 5.0 stars
              </div>
              <div className="rbox">
                <div className="rview" aria-label="Guest reviews">
                  <div className="rtrack">
                    {[...loop, ...loop].map((r, idx) => (
                      <article className="rcard" key={idx} aria-hidden={idx >= reviews.length ? "true" : undefined}>
                        <div className="stars" aria-hidden="true">★★★★★</div>
                        <p>{r.text}</p>
                        {r.extra && <p className="extra">{r.extra}</p>}
                        <p className="who">{r.name}</p>
                      </article>
                    ))}
                  </div>
                </div>
                <a className="more" href={MAPS_LINK}>More reviews on Google <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <h2>Why La Cabane Mauricienne?</h2>
            <p className="sub">Guests keep coming back for the same few reasons.</p>
            <ul>
              {reasons.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <h2>Order or come visit</h2>
            <p className="sub">
              The fastest way to order is a quick phone call or a WhatsApp message. Takeaway is available. Delivery:
              [confirm with the restaurant].
            </p>
            <div className="contact">
              <div>
                <h3>Phone</h3>
                <a className="big" href={PHONE_LINK}>{PHONE_DISPLAY}</a>
              </div>
              <div>
                <h3>Address</h3>
                <p>La Cabane Mauricienne<br />{ADDRESS}<br />Plus code: XHMF+W7P</p>
                <p><a href={MAPS_LINK}>Open in Google Maps</a></p>
              </div>
              <div>
                <h3>Opening hours</h3>
                <p>Monday to Sunday<br />9:00 am to 11:00 pm</p>
              </div>
              <div>
                <h3>Follow us</h3>
                <p>
                  <a href={FACEBOOK}>Facebook</a><br />
                  <a href={INSTAGRAM}>Instagram</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© La Cabane Mauricienne, Grand Baie. Authentic Mauritian food, made with love.</div>
      </footer>
      <Effects />
    </>
  );
}
