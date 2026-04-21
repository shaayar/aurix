import React from 'react'

const Home = () => {
    return (
        <section className='pt-10 px-4 md:px-6'>
            {/* Greeting Section */}
            <div>
                <h1 className="text-2xl md:text-5xl">Good Evening, Shubham</h1>
                <p className="text-lg md:text-2xl">What are we humming to today?</p>
            </div>

            <hr className='my-4'/>

            {/* Continue Listenning */}
            <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 gap-3">
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
                <div className='border'>yo yo oy yo</div>
            </div>

            
        </section>
    )
}

export default Home