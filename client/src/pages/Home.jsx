import React from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Sprout, ShoppingCart, ShieldCheck, TrendingUp, ChevronRight, AlertTriangle, ChevronsDown, Clock, MonitorX, ScanLine, LineChart, MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Home = () => {
    const { user, role } = useAuth()

    if (user) {
        if (role === 'farmer') return <Navigate to="/farmer/dashboard" replace />
        if (role === 'buyer') return <Navigate to="/buyer/marketplace" replace />
    }

    return (
        <div className='flex flex-col w-full bg-white font-sans'>

            {/* --- HERO SECTION --- */}
            <section className='relative w-full h-screen min-h-[700px] bg-gradient-to-b from-green-50 to-white overflow-hidden flex flex-col items-center justify-center text-center px-4'>
                <div className='max-w-4xl mx-auto space-y-6 z-10 animate-fade-in'>
                    <div className='inline-flex items-center gap-2 bg-green-100 text-green-800 px-5 py-2 rounded-full text-base font-bold tracking-wide border border-green-200'>
                        <Sprout size={18} />
                        <span>AGRICULTURE 4.0 REIMAGINED</span>
                    </div>

                    <h1 className='text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight'>
                        Fixing the <span className='text-red-500 line-through decoration-4 decoration-black opacity-60'>Broken</span> <span className='text-green-600'>Trust Chain</span> in Agriculture.
                    </h1>

                    <p className='text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed'>
                        Moving beyond "Just a Marketplace". A local-first, trust-minimized infrastructure ensuring fair prices for farmers and quality certainty for buyers.
                    </p>

                    <div className='flex justify-center gap-4 pt-8'>
                        <Link to="/signup" className='bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-xl font-bold shadow-xl transition-transform hover:-translate-y-1 flex items-center gap-3 text-lg'>
                            Join the Revolution <ChevronRight />
                        </Link>
                    </div>
                </div>

                {/* Background Grid */}
                <div className="absolute inset-0 bg-[url('https://grain-ui.vercel.app/grid.svg')] opacity-20 z-0"></div>
            </section>


            {/* --- SLIDE 1: THE PROBLEM CONTEXT --- */}
            <section className='py-24 px-6 md:px-16 lg:px-24 bg-gray-50 border-t border-gray-100'>
                <div className='max-w-7xl mx-auto'>
                    <div className='flex items-center gap-3 mb-8'>
                        <span className='text-4xl font-bold text-gray-300'>01</span>
                        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Why Trade is Broken</h2>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                        {/* Farmer Pain */}
                        <div className='bg-white p-8 rounded-3xl shadow-sm border border-red-100 relative overflow-hidden'>
                            <div className='absolute top-0 right-0 p-4 opacity-10 text-red-500'>
                                <TrendingUp size={120} className="rotate-180" />
                            </div>
                            <h3 className='text-2xl font-bold text-red-600 mb-4 flex items-center gap-2'>
                                <span className='p-2 bg-red-100 rounded-lg'><ChevronsDown size={24} /></span>
                                For Farmers
                            </h3>
                            <ul className='space-y-4 text-gray-600 text-lg'>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-red-400 rounded-full shrink-0' />
                                    <span><strong>Price & Time Pressure:</strong> Selling perishables under distress to intermediaries who control access.</span>
                                </li>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-red-400 rounded-full shrink-0' />
                                    <span><strong>Zero Visibility:</strong> No real-time demand data, forcing acceptance of any offered price.</span>
                                </li>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-red-400 rounded-full shrink-0' />
                                    <span><strong>Power Asymmetry:</strong> Lack of alternatives against established contractor cartels.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Buyer Pain */}
                        <div className='bg-white p-8 rounded-3xl shadow-sm border border-orange-100 relative overflow-hidden'>
                            <div className='absolute top-0 right-0 p-4 opacity-10 text-orange-500'>
                                <AlertTriangle size={120} />
                            </div>
                            <h3 className='text-2xl font-bold text-orange-600 mb-4 flex items-center gap-2'>
                                <span className='p-2 bg-orange-100 rounded-lg'><AlertTriangle size={24} /></span>
                                For Buyers
                            </h3>
                            <ul className='space-y-4 text-gray-600 text-lg'>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-orange-400 rounded-full shrink-0' />
                                    <span><strong>Inflated Prices:</strong> Margins added by multiple opaque intermediaries without value.</span>
                                </li>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-orange-400 rounded-full shrink-0' />
                                    <span><strong>Quality Uncertainty:</strong> "Grade A" is subjective and often manipulated.</span>
                                </li>
                                <li className='flex items-start gap-3'>
                                    <span className='w-2 h-2 mt-2 bg-orange-400 rounded-full shrink-0' />
                                    <span><strong>Inconsistency:</strong> Supply is fragmented and unreliable.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>


            {/* --- SLIDE 2: THE "GENERIC MARKETPLACE" FALLACY --- */}
            <section className='py-24 px-6 md:px-16 lg:px-24 bg-white'>
                <div className='max-w-6xl mx-auto'>
                    <div className='flex items-center gap-3 mb-10'>
                        <span className='text-4xl font-bold text-gray-300'>02</span>
                        <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Why "Just Build an Amazon for Crops" Fails</h2>
                    </div>

                    <div className='relative bg-gray-900 text-white rounded-3xl p-10 md:p-14 overflow-hidden'>
                        {/* Decorative Blur */}
                        <div className='absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full blur-[100px] opacity-30'></div>
                        <div className='absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-30'></div>

                        <div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
                            <div>
                                <h3 className='text-2xl font-bold text-red-400 mb-6'>Physical Constraints Ignored</h3>
                                <div className='space-y-6'>
                                    <div className='flex gap-4'>
                                        <div className='p-3 bg-gray-800 rounded-xl h-fit'><Clock size={24} className='text-white' /></div>
                                        <div>
                                            <h4 className='font-bold text-lg'>Perishability Clock</h4>
                                            <p className='text-gray-400'>5-10 days shelf life kills long negotiation cycles.</p>
                                        </div>
                                    </div>
                                    <div className='flex gap-4'>
                                        <div className='p-3 bg-gray-800 rounded-xl h-fit'><MapPin size={24} className='text-white' /></div>
                                        <div>
                                            <h4 className='font-bold text-lg'>Logistics Reality</h4>
                                            <p className='text-gray-400'>Costs explode &gt;50km. National marketplaces fail for perishables.</p>
                                        </div>
                                    </div>
                                    <div className='flex gap-4'>
                                        <div className='p-3 bg-gray-800 rounded-xl h-fit'><MonitorX size={24} className='text-white' /></div>
                                        <div>
                                            <h4 className='font-bold text-lg'>Adoption Barrier</h4>
                                            <p className='text-gray-400'>Complex dashboards & high cognitive load alienate farmers.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 text-center'>
                                <p className='text-xl font-medium italic mb-4'>
                                    "A simple 'farmer sells, buyer buys' platform isn't innovation. It's a repetition of failed models."
                                </p>
                                <div className='h-1 w-20 bg-red-500 mx-auto rounded-full'></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* --- SLIDE 3: OUR SOLUTION --- */}
            <section className='py-24 px-6 md:px-16 lg:px-24 bg-green-50'>
                <div className='max-w-7xl mx-auto'>
                    <div className='text-center mb-16'>
                        <span className='text-green-600 font-bold tracking-wider uppercase'>The HackNova Difference</span>
                        <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mt-2'>What is Actually Different?</h2>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {/* Feat 1 */}
                        <div className='bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border-b-4 border-green-500 group'>
                            <div className='mb-6 p-4 bg-green-50 rounded-2xl w-fit group-hover:scale-110 transition'>
                                <ScanLine size={32} className='text-green-600' />
                            </div>
                            <h3 className='text-xl font-bold text-gray-900 mb-2'>1. AI-Auto Grading</h3>
                            <p className='text-gray-600 text-sm'>
                                Objective quality checks using Vision AI. analyzing size, color, & defects. Removes subjective middleman grading.
                            </p>
                        </div>

                        {/* Feat 2 */}
                        <div className='bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border-b-4 border-blue-500 group'>
                            <div className='mb-6 p-4 bg-blue-50 rounded-2xl w-fit group-hover:scale-110 transition'>
                                <MapPin size={32} className='text-blue-600' />
                            </div>
                            <h3 className='text-xl font-bold text-gray-900 mb-2'>2. Proximity-First</h3>
                            <p className='text-gray-600 text-sm'>
                                "NearBUY" logic matches farmers with buyers within an economically viable radius to minimize waste & cost.
                            </p>
                        </div>

                        {/* Feat 3 */}
                        <div className='bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border-b-4 border-purple-500 group'>
                            <div className='mb-6 p-4 bg-purple-50 rounded-2xl w-fit group-hover:scale-110 transition'>
                                <LineChart size={32} className='text-purple-600' />
                            </div>
                            <h3 className='text-xl font-bold text-gray-900 mb-2'>3. Active Intelligence</h3>
                            <p className='text-gray-600 text-sm'>
                                Farmers see demand signals & volume trends *before* planting/selling. Shifting from price-takers to decision-makers.
                            </p>
                        </div>

                        {/* Feat 4 */}
                        <div className='bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border-b-4 border-orange-500 group'>
                            <div className='mb-6 p-4 bg-orange-50 rounded-2xl w-fit group-hover:scale-110 transition'>
                                <ShieldCheck size={32} className='text-orange-600' />
                            </div>
                            <h3 className='text-xl font-bold text-gray-900 mb-2'>4. Anti-Manipulation</h3>
                            <p className='text-gray-600 text-sm'>
                                Tamper-resistant ledger for price history & grading prevents favoritism or monopolistic control.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SLIDE 4: TECH STACK --- */}
            <section className='py-20 bg-gray-900 text-white border-b border-gray-800'>
                <div className='max-w-6xl mx-auto px-6 text-center'>
                    <h2 className='text-3xl font-bold mb-12'>Built for Scale & Trust</h2>
                    <div className='flex flex-wrap justify-center gap-8 md:gap-16 opacity-80'>
                        <div className='text-center'>
                            <div className='text-4xl mb-2 font-mono font-bold text-blue-400'>React.js</div>
                            <p className='text-sm text-gray-400'>Low Cognitive Load UI</p>
                        </div>
                        <div className='text-center'>
                            <div className='text-4xl mb-2 font-mono font-bold text-green-400'>Node + Supabase</div>
                            <p className='text-sm text-gray-400'>Real-time Data & Auth</p>
                        </div>
                        <div className='text-center'>
                            <div className='text-4xl mb-2 font-mono font-bold text-purple-400'>OpenAI Vision</div>
                            <p className='text-sm text-gray-400'>Auto-Grading Models</p>
                        </div>
                        <div className='text-center'>
                            <div className='text-4xl mb-2 font-mono font-bold text-orange-400'>OpenStreetMap</div>
                            <p className='text-sm text-gray-400'>Location Intelligence</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className='py-8 bg-black text-center'>
                <p className='text-gray-400 flex items-center justify-center gap-2 text-lg'>
                    Made with <span className='text-red-500 animate-pulse'>♥</span> by <span className='text-white font-bold'>Team HackNova</span>
                </p>
            </footer>

        </div>
    )
}

export default Home