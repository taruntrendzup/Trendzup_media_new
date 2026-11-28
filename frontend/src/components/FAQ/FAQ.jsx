import { useState } from 'react';
import './FAQ.css';

const questions = [
  {
    question: 'Who do you typically partner with?',
    answer:
      'We partner with ambitious businesses, founders, and teams looking for thoughtful design, reliable technology, and a close creative collaboration.',
  },
  {
    question: 'How is partnering with TrendzUP different from hiring a freelancer?',
    answer:
      'You get a coordinated team across strategy, design, and development. We stay involved from the first conversation through delivery, so the work remains connected and consistent.',
  },
  {
    question: 'Can you work as a white-label partner?',
    answer:
      'Yes. We can work behind the scenes with agencies and in-house teams, following your workflow and communication preferences.',
  },
  {
    question: 'Can you work directly with our clients?',
    answer:
      'Absolutely. We can join client calls, present work, and collaborate directly, or work through your team—whichever suits the project best.',
  },
  {
    question: 'Do you work under NDA?',
    answer:
      'Yes. We are happy to sign a non-disclosure agreement before discussing confidential project details.',
  },
  {
    question: 'Who owns the code and the design files?',
    answer:
      'Once the project is complete and the agreed payment is made, the final deliverables are yours. We clarify any third-party tools or licensed assets along the way.',
  },
  {
    question: 'What kind of projects can you help with?',
    answer:
      'We support brand identity, websites, digital products, and the technology behind them. We can shape a focused engagement around your goals.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Get in touch with a short description of what you have in mind. We will arrange a conversation, understand the goals, and recommend a practical next step.',
  },
  {
    question: 'Can you support us after launch?',
    answer:
      'Yes. We can continue helping with maintenance, improvements, and new ideas after launch. The right support plan depends on your needs.',
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const displayedQuestions = showMore ? questions : questions.slice(0, 6);

  const toggleQuestion = (index) => {
    setOpenQuestion((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-panel">
        <h2 className="faq-heading" id="faq-heading">
          Questions?
          <span>We’ve got answers</span>
        </h2>

        <div className="faq-list">
          {displayedQuestions.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                <h3 className="faq-question-heading">
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleQuestion(index)}
                  >
                    <span>{question}</span>
                    <span className="faq-toggle-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={answerId}
                  role="region"
                  aria-label={question}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          className="faq-more-button"
          type="button"
          aria-expanded={showMore}
          onClick={() => {
            setShowMore((current) => !current);
            setOpenQuestion(null);
          }}
        >
          <span className="faq-more-icon" aria-hidden="true">{showMore ? '−' : '+'}</span>
          <span>{showMore ? 'Fewer answers' : 'More answers'}</span>
        </button>
      </div>
    </section>
  );
}

export default FAQ;
