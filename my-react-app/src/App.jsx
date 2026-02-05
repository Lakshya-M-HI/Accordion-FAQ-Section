import React from 'react'
import { useState } from 'react'

const App = () => {

  const [openFAQ, setOpenFAQ] = useState(null)
  const faq = [
    {
      "Question": "What is reactjs?",
      "Answer": "ReactJS is a JavaScript library used to build user interfaces, mainly for single-page applications (SPAs). It helps developers create reusable UI components and update the UI efficiently using a virtual DOM."
    },

    {
      "Question": "Why react is used.",
      "Answer": "React is used because it:Makes UI fast and responsive Uses component- based architecture Updates UI efficiently with Virtual DOM Is easy to learn and widely used Has a large community and ecosystem"
    },

    { "Question": "Can react is less powerfull than Nextjs.", "Answer": "Yes, React alone is less powerful than Next.js for full-scale applications because React is only a UI library, while Next.js provides routing, SSR, SEO, and performance optimizations out of the box." },

    { "Question": "Difference between React and Nextjs.", "Answer": "React: JavaScript library, Client-side rendering, Manual routing, SEO is harder, Needs extra setup.Nextjs: React framework, Server-side + client-side, File-based routing, , Better SEO, Built-in features." },

    {
      "Question": "what is App router in Nextjs? and why it is used.",
      "Answer": "The App Router is a modern routing system in Next.js that uses the app/ folder. It is used to: Enable server components Improve performance Simplify layouts and nested routing Reduce JavaScript sent to the browser"
    },

    { "Question": "Is Nextjs a framework of Reactjs.", "Answer": "Yes, Next.js is a framework built on top of ReactJS. It extends React by adding features like routing, server-side rendering, API routes, and SEO support." }
  ]


  const handleFAQ = (item) => {
    setOpenFAQ(item)
  }

  const handleClose = () => {
    setOpenFAQ(null)
  }

  return (
    <div>
      {openFAQ && (<div className='flex flex-col justify-center items-center gap-2 text-lg text-black w-100 m-3 bg-blue-100 p-3 rounded-xl'>
        <h2 className='text-xl font-semibold'>{openFAQ.Question}</h2>
        <p className='text-lg p-1'>{openFAQ.Answer}</p>
        <button onClick={handleClose}>Close</button>
      </div>)
      }

      <div className='flex flex-wrap w-[40vw] gap-3 m-3'>

        {faq.map((item) => (
          <div
            key={item.Question}
            
            className={`p-2 px-3 text-black rounded-full border hover:bg-amber-50 active:bg-blue-300 cursor-pointer 
            ${openFAQ && item.Question === openFAQ.Question ? 'bg-purple-400' : 'bg-blue-300'}`}

            onClick={() => handleFAQ(item)} >
            {item.Question}
          </div>
        ))}

      </div>
    </div>

  )
}

export default App
