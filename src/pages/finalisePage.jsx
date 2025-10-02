import React, { useEffect,useState } from 'react'

const FinalisePage = () => {
    const[party,setParty]=useState(null);
    useEffect(()=>{
        const storedPrty=localStorage.getItem('party');
        if(storedPrty){
            setParty(JSON.parse(storedPrty))
        }else{
            window.location.hash='#/kittyparty'
        }
        
    },[])
    if(!party){
        return <div className='p-6 text-center'>loading...</div>
    }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center p-6 bg-[#f8fafc]'>
        <div className='w-full bg-white p-8 rounded-lg shadow-xl'>
            <h2 className='text-2xl font-bold text-center bg-pink-500'>{party.name}</h2>
            <p className='text-gray-500 text-center'>
                created By:<strong>{party.createdBy}</strong> on {party.Date}
            </p>
            <h3 className='text-lg font-semibold mt-4'>Members</h3>
            <ul className='divide-y bg-gray-400'>
                {party.members.map((m,i)=>(
                    <li key={i} className='py-2 flex justify-center'>
                        <span>{m.name}</span>
                        <span>{m.number}</span>
                    </li>


                ))}
            </ul>
            <div className='flex justify-center'>
                <button
                onClick={()=>
                        window.history.back()
                    } className='px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl'>
                        Back
                    
                </button>
                 

            </div>


        </div>
      
    </div>
  )
}

export default FinalisePage
