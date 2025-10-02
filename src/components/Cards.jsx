import React from 'react'
import bg from '../assets/bg.jpg'
import balances from '../assets/balances.png'
import expances from '../assets/expances.png'
import pay from '../assets/pay.png'



const Cards = () => {
  return (
    <div className="relative w-full h-[calc(100vh-64px)]">
      {/* background image */}
      <img src={bg} alt="background" className="w-full h-full object-cover opacity-80" />

      {/* overlay: three stacked cards centered above the image */}
      <div className="absolute inset-x-0 top-8 flex justify-center pointer-events-none">
        <div className="w-full max-w-6xl px-4">
          <div className="flex flex-row gap-6 pointer-events-auto overflow-x-auto py-2 h-96">
            <article className="bg-white/30 backdrop-blur-sm rounded-2xl shadow-lg p-6 min-w-[260px] md:w-1/3 border border-white/20 text-center">
              <img src={balances} alt="balances" className="mx-auto h-55 w-auto object-contain mb-4" />
              <h3 className="text-lg font-semibold">Track Balances</h3>
              <p className="text-xl font-bold text-gray-600 mt-2">Quickly add expenses on the go before you forget who paid.</p>
            </article>

            <article className="bg-white/30 backdrop-blur-sm rounded-2xl shadow-lg p-6 min-w-[260px] md:w-1/3 border border-white/20 text-center">
              <img src={expances} alt="expances" className="mx-auto h-55 w-auto object-contain mb-4" />
              <h3 className="text-lg font-semibold">Organize Expances</h3>
              <p className="text-xl font-bold text-gray-600 mt-2">Split expenses with any group: trips, housemates, friends.



              </p>
            </article>

            <article className="bg-white/30 backdrop-blur-sm rounded-2xl shadow-lg p-6 min-w-[260px] md:w-1/3 border border-white/20 text-center">
              <img src={pay} alt="pay" className="mx-auto h-55 w-auto object-contain mb-4" />
              <h3 className="text-lg font-semibold">Pay Friends Back</h3>
              <p className="text-xl font-bold text-gray-600 mt-2">Settle up with a friend and record any cash or online.

              </p>
            </article>
          </div>
        </div>
      </div>
      
        
      
    </div>
  )
}

export default Cards
