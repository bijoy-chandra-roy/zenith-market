const FAQ = () => {
  const faqs = [
    {
      question: "Is shipping free?",
      answer: "Yes, we offer free worldwide shipping on all orders over $50.",
    },
    {
      question: "What is your return policy?",
      answer: "We have a 30-day money-back guarantee for all unused items.",
    },
    {
      question: "How can I track my order?",
      answer: "Once shipped, you will receive a tracking number via email.",
    },
    {
      question: "Do you offer wholesale discounts?",
      answer: "Yes, please contact our support team for bulk order inquiries.",
    },
  ];

  return (
    <section className="container mx-auto px-4 max-w-2xl py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="flex flex-col gap-2">
        {faqs.map((faq, index) => (
          <div key={index} className="collapse collapse-arrow bg-base-200">
            <input type="radio" name="my-accordion-2" defaultChecked={index === 0} />
            <div className="collapse-title text-xl font-medium">{faq.question}</div>
            <div className="collapse-content">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;