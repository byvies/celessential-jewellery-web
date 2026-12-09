import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';

const FAQS = [
  {
    q: 'Where can I purchase the products?',
    a: 'All our pieces are available on our official Shopee store. Simply click any "Buy on Shopee" button on our website and you\'ll be directed straight to the product listing.',
  },
  {
    q: 'What is the price range of your jewellery?',
    a: "Our pieces are priced under RM 40, making beautiful jewellery accessible for everyone. We believe style shouldn't come with a hefty price tag.",
  },
  {
    q: 'Do you offer free shipping?',
    a: 'Yes! We occasionally run free shipping promotions on Shopee. You can check the current shipping rates and any active vouchers directly on our Shopee store page.',
  },
  {
    q: 'Do you accept custom orders?',
    a: "We do! Contact us on Instagram and we'll get back to you as soon as possible.",
  },
  {
    q: 'How long does delivery take?',
    a: 'Delivery times depend on your location and the selected courier. Within Peninsular Malaysia, most orders arrive within 3–7 working days. East Malaysia may take slightly longer.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: "Returns and exchanges are handled through Shopee's buyer protection policy. If you receive a damaged or incorrect item, you can open a return request directly via the Shopee app within the allowed return window.",
  },
  {
    q: 'How do I care for my jewellery?',
    a: 'To keep your pieces looking their best, avoid contact with water, perfume, and lotions. Store them in a dry, cool place — ideally in a pouch or jewellery box. Remove jewellery before bathing, swimming, or exercising.',
  },
  {
    q: 'Do you restock sold-out items?',
    a: 'We do restock popular items periodically! Follow our Shopee store and turn on notifications to be the first to know when your favourite pieces are back in stock.',
  },
];

export default function Faqs() {
  usePageMeta(
    'FAQs — Shipping, Returns & Jewellery Care | Celessential Jewellery Malaysia',
    'Frequently asked questions about Celessential Jewellery — shipping times, returns policy, custom orders, price range, jewellery care tips and more.'
  );

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      <div className="faqs-hero">
        <h1>
          Frequently Asked <em>Questions</em>
        </h1>
        <p>Everything you need to know before you shop</p>
      </div>

      <div className="faqs-container">
        {FAQS.map((item, idx) => (
          <div className={`faq-item${openIndex === idx ? ' open' : ''}`} key={item.q}>
            <div className="faq-q" onClick={() => toggleFaq(idx)}>
              {item.q}
              <div className="icon">
                <svg className="icon-plus" viewBox="0 0 12 12">
                  <line x1="6" y1="1" x2="6" y2="11" />
                  <line x1="1" y1="6" x2="11" y2="6" />
                </svg>
                <svg className="icon-close" viewBox="0 0 12 12">
                  <line x1="1" y1="1" x2="11" y2="11" />
                  <line x1="11" y1="1" x2="1" y2="11" />
                </svg>
              </div>
            </div>
            <div className="faq-a">{item.a}</div>
          </div>
        ))}
      </div>
    </>
  );
}
