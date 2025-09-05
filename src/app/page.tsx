import React from 'react'
import Image from 'next/image'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
      <Image
      src="/sara.jpg"
      alt="Picture of the author"
      width={500}
      height={500}
    />

  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    & quots; making my next.js project.& quots;
      
        
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      
    
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Samra manak
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Algolia
      </div>
    </figcaption>
  </div>
</figure>
</div>
  )
}

export default page