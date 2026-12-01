import { useState } from 'react';
export default function Header() {
    const [count, setCount] = useState(0)

    return (
        <div className='bg-[#FFFFFF] flex flex-col'> {/* Header */}
            <div className='flex justify-between py-3 px-5'>

                <div> {/* Filosofrenia */}
                    <div className='flex gap-4'>
                        <img src="#" alt="Filosofrenia" />

                        <p className='text-[#2F4F8F] text-2xl font-semibold'> Filosofrenia </p>
                    </div>
                </div>

                <div className='min-w-3xl'> {/* Search */}
                    <input type="search" placeholder='Pesquisar filósofos' className='text-[#050505] border-[#AEB9CC] border rounded-md p-2.5 min-w-full outline-none' />
                </div>

                <div className='flex gap-3'> {/* Entrar & Criar */}
                    <button className='py-2.5 px-5 border-2 border-[#2F4F8F] rounded-lg cursor-pointer'> <a href="#" className='text-[#2F4F8F] font-semibold'> Entrar </a> </button>

                    <button className='py-2.5 px-5 bg-[#2F4F8F] rounded-lg cursor-pointer'> <a href="#" className='text-[#FFFFFF] font-semibold'> Criar conta </a> </button>
                </div>
            </div>

            <div className='min-h-0.5 bg-[#E2E7F0] flex-1'> </div>
        </div>
    )
}
