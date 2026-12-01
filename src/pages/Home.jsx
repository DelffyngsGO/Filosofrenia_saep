import { useState } from 'react'
import Header from '../components/Header.jsx'
import FilosofoCard from '../components/FilosofoCard.jsx'
export default function Home() {
    const [count, setCount] = useState(0)

    const filosofos = [
        { id: 1, nome: 'Sócrates', foto: '' },
        { id: 2, nome: 'Platão', foto: '' },
        { id: 3, nome: 'Aristóteles', foto: '' },
    ]

    return (
        <div className='bg-[#F5F7FB] min-h-screen min-w-screen'>
            <Header />

            <div className='px-12 py-8 flex flex-col gap-7'>
                <div className='flex flex-col gap-3'>
                    <h1 className="text-3xl font-semibold text-[#1B2433]"> Filósofos </h1>

                    <p>Explore perfis por época, escola e origem.</p>
                </div>

                <div className='flex flex-col gap-7'>
                    <div className='flex gap-5'>
                        <button className='border-[#2F4F8F] border-2 py-2 px-4 rounded-lg text-[#2F4F8F] font-medium cursor-pointer hover:opacity-75 transition-opacity duration-150'>Filtro</button>

                        <button className='bg-[#E3EAF7] rounded-3xl py-2 px-4 cursor-pointer text-[#243F73] font-medium'> Época: 200-700 a.C. </button>

                        <button className='bg-[#E3EAF7] rounded-3xl py-2 px-4 cursor-pointer text-[#243F73] font-medium'> Tipo:[ESCOLA] </button>

                        <button className='bg-[#E3EAF7] rounded-3xl py-2 px-4 cursor-pointer text-[#243F73] font-medium'>Localidade: Grécia</button>
                    </div>

                    <div className="grid grid-cols-4 gap-6">
                        {filosofos.map((f) => (
                            <FilosofoCard key={f.id} nome={f.nome} foto={f.foto} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
