import { SHOPEE_STORE_URL } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta(
    'About Us — Celessential Jewellery | Small Malaysian Jewellery Brand',
    'Learn about Celessential Jewellery — a small Malaysian brand making beautiful, affordable jewellery for everyday dreamers. Founded with a passion for accessible beauty.'
  );

  return (
    <>
      <div className="about-hero">
        <div className="about-eyebrow">Our Story</div>
        <h1>
          Born from a love
          <br />
          of <em>little luxuries</em>
        </h1>
        <p>
          Celessential Jewellery is a small Malaysian brand that believes every person deserves to
          feel beautiful — without the luxury price tag.
        </p>
      </div>

      <div className="about-body">
        <div className="about-story">
          <h2>
            How it all
            <br />
            <em>began</em>
          </h2>
          <p>
            Celessential started as a simple idea: jewellery that feels celestial but costs
            down-to-earth. Founded by a young Malaysian with a passion for aesthetics and a tight
            budget, the brand was born from the belief that beauty should be within everyone&apos;s
            reach.
          </p>
          <p>
            What began as a small Shopee store has grown into a curated collection of dreamy,
            romantic, and delicate pieces — each chosen with care and intention.
          </p>
          <p>
            Every ring, necklace, bracelet, and earring in our collection is a small reminder to
            embrace the little luxuries that make everyday life more beautiful.
          </p>
        </div>

        <div className="about-values">
          <h2>
            What we
            <br />
            <em>stand for</em>
          </h2>
          <div className="value-list">
            <div className="value-item">
              <h4>✦ Accessible Beauty</h4>
              <p>
                We keep our prices under RM 40 so that everyone can afford to feel a little
                celestial.
              </p>
            </div>
            <div className="value-item">
              <h4>◇ Thoughtful Curation</h4>
              <p>
                Every piece is handpicked to match a soft, romantic, and timeless aesthetic that
                suits all styles.
              </p>
            </div>
            <div className="value-item">
              <h4>○ Customer First</h4>
              <p>
                We partner with Shopee to give you a secure, protected, and convenient shopping
                experience.
              </p>
            </div>
            <div className="value-item">
              <h4>✿ Community &amp; Love</h4>
              <p>
                Built for dreamers, romantics, and everyday wearers — people who find joy in the
                small things.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-shopee-cta">
        <div>
          <h3>
            Ready to find your
            <br />
            <em>new favourite piece?</em>
          </h3>
          <p style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '0.82rem' }}>
            Browse our full collection on Shopee — secure checkout &amp; buyer protection.
          </p>
        </div>
        <button
          className="btn-shopee"
          onClick={() => window.open(SHOPEE_STORE_URL, '_blank', 'noopener,noreferrer')}
        >
          Shop on Shopee
        </button>
      </div>
    </>
  );
}
