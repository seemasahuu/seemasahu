import React from 'react'
import Header from './Header';
import Banner from './Banner';
import ProjectsGrid from './ProjectsGrid'
import  Experience from './Experience'
import Footer from './Footer'

function Home() {
  return (
    <div className='bg-zinc-900'>
        <Header />
        <Banner />
        <Experience/>
        <ProjectsGrid/>
        <Footer/>
        </div>
  )
}

export default Home