import { notFound } from 'next/navigation'

import { Accordion } from '@/components/Accordion'

// Test fixture for the accordion. Not available in production.
export default function AccordionFixture() {
  if (process.env.NODE_ENV === 'production') notFound()

  const items = [
    {
      id: 'a',
      title: 'Question A',
      content: (
        <p>
          Answer A with a <a href="#in-a">link inside</a>.
        </p>
      ),
    },
    {
      id: 'b',
      title: 'Question B with a very long title that runs across several lines on a small phone screen to check wrapping',
      content: (
        <>
          {[1, 2, 3, 4, 5].map((n) => (
            <p key={n} data-long>
              Paragraph {n}. Placeholder text that is long enough to wrap over several lines at 360 pixels wide so the
              panel has to grow to fit all of it without clipping anything at the bottom of the answer.
            </p>
          ))}
          <p data-last>End of answer B</p>
        </>
      ),
    },
    { id: 'c', title: 'Question C', content: <p>Answer C.</p> },
  ]

  return (
    <div className="wrap" style={{ paddingTop: 24 }}>
      <h1>Accordion fixture</h1>
      <Accordion items={items} defaultOpenId="a" />
    </div>
  )
}
