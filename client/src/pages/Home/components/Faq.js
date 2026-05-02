import { Accordion } from "./Accordion";

export const Faq = () => {
  const faqs = [
    {
      id: 1,
      question: "Why should I use PrimeBooks?",
      answer:
        "PrimeBooks helps you discover top-rated and high-quality books without wasting time. Every book is carefully selected so you always get the best reads.",
    },
    {
      id: 2,
      question: "Can I access books on mobile?",
      answer:
        "Yes, PrimeBooks is fully optimized for mobile, so you can browse and read anytime, anywhere on your phone, tablet, or desktop.",
    },
    {
      id: 3,
      question: "Do you offer refunds?",
      answer:
        "Yes, we offer a simple and transparent refund policy. If you face any issue with your purchase, our support team will help resolve it quickly.",
    },
    {
      id: 4,
      question: "Do you support international payments?",
      answer:
        "Absolutely. PrimeBooks supports secure international payments, so you can purchase books from anywhere in the world.",
    },
  ];

  return (
    <section className="my-10 p-7 border rounded dark:border-slate-700 shadow-sm">
      <h1 className="text-2xl text-center font-semibold dark:text-slate-100 mb-3 underline underline-offset-8">
        Question in mind?
      </h1>
      <div
        className=""
        id="accordion-flush"
        data-accordion="collapse"
        data-active-classes="bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
        data-inactive-classes="text-gray-500 dark:text-gray-400"
      >
        {faqs.map((faq) => (
          <Accordion key={faq.id} faq={faq} />
        ))}
      </div>
    </section>
  );
};
