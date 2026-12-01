import { heart, twitter, language, soft_sparkle, twoballons, camera, ribbon_creamy, letter, wish } from '@/assets/images/images'
import { Mail, ArrowRight, CircleArrowDown, SendHorizonal } from 'lucide-react'
import Separator from '@components/UI/Separator'
import useWindowSize from '@hooks/useWindowSize'

import { useEffect, useState } from 'react'
import { Letter } from '@components/Letter'
import Confetti from 'react-confetti'
// import ConfettiSideCannons from '@/components/UI/ConfettiCannons'
import { AuroraText } from '@/components/UI/AuroraText'
import { ClayCard } from '@/components/UI/ClayCard'
import { Button } from '@/components/UI/Button'
import { Card } from '@/components/UI/Card'
import { Link } from 'react-router-dom'
import Input from '@/components/UI/Input'
import { useI18n } from '@/hooks/useI18n'

const Home = () => {
    const { t, lang, setLang } = useI18n()
    const [showConfetti, setShowConfetti] = useState(false)
    const [isLetterOpen, setIsLetterOpen] = useState(false)
    const [isMounted, setIsMounted] = useState(false)
    const { width, height } = useWindowSize()

    useEffect(() => {
        isMounted && setShowConfetti(false)
        setIsMounted(true)
        setShowConfetti(true)
    }, [])

    return (  
        <>
            {showConfetti && 
                <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                    <Confetti width={width} height={height} recycle={false} />
                </div>
            } 
            {/* <ConfettiSideCannons /> */}

            <ClayCard className="relative m-4 mb-28 md:mb-28 lg:mb-28"> 
                {/* Header Icon Section */}
                <div className="mb-12">
                    <Button
                        variant="icon"  
                        size="sm"
                        iconLeft={<img src={language} alt="language_icon" className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" />}
                        className="float-right font-bold pr-3 cursor-pointer"
                        onClick={() => setLang(lang === 'en' ? 'es' : 'en')} 
                    >   
                    <span className={`${lang === 'en' ? 'underline decoration-2 underline-offset-4' : ''}`}>EN</span> 
                    / 
                    <span className={`${lang === 'es' ? 'underline decoration-2 underline-offset-4' : ''}`}>ES</span>
                    </Button>
                </div>

                {/* <img src={twoballons} alt="twoballons" className="absolute -top-8 -left-8 z-20 w-[clamp(6.8rem,10vw,13rem)] h-auto object-contain pointer-events-none select-none pointer-events-none select-none z-20 animate-[float_4s_ease-in-out_infinite]" /> */}
                <img 
                    src={twoballons} 
                    alt="twoballons" 
                    className="absolute -top-8 -left-8 sm:-top-8 sm:-left-8 md:-top-[80px] md:-left-12 lg:-top-16 lg:-left-10 z-20 w-28 sm:w-36 md:w-56 lg:w-64 h-auto object-contain pointer-events-none select-none animate-[float_4s_ease-in-out_infinite]" 
                />

                <br />
                <br />

                {/* -- Hero Section -- */}
                <h1 className="flex flex-col items-center text-4xl font-bold tracking-tighter md:text-5xl lg:text-7xl font-[Poppins] text-balance text-center">
                    <span className="pb-2">{t("home.title")}</span>
                    <span className="flex flex-column flex-nowrap"><AuroraText>{t("home.personName")}</AuroraText>!</span>
                </h1>

                <br />
                <img 
                    src={ribbon_creamy} 
                    alt="ribbon_creamy" 
                    className="absolute top-[199px] left-10 sm:left-16 md:top-[200px] lg:top-[250px] lg:left-40 z-20 w-14 md:left-24 md:w-32 sm:w-16 lg:w-48 h-auto object-contain pointer-events-none select-none animate-[sway_4s_ease-in-out_infinite]" 
                />

                <h3 className="text-xl font-bold text-center">{t("home.date")}</h3>

                {/* <img src={soft_sparkle} alt="sparkle" className="absolute top-21 right-5 lg:top-17 lg:right-12 z-20 w-[clamp(2rem,10vw,13rem)] h-auto object-contain pointer-events-none select-none pointer-events-none select-none rotate-[65deg] animate-[float_4s_ease-in-out_infinite]" /> */}
                {/* <img 
                    src={soft_sparkle} 
                    alt="sparkle" 
                    className="absolute top-[177px] right-8 sm:right-16 lg:top-[240px] lg:right-[140px] z-20 w-10 sm:w-12 lg:w-14 h-auto object-contain pointer-events-none select-none rotate-[65deg] animate-[float_4s_ease-in-out_infinite]" 
                /> */}
                <img 
                    src={soft_sparkle} 
                    alt="sparkle" 
                    className="absolute top-[177px] right-8 sm:right-16 lg:top-[210px] lg:right-[100px] z-20 w-10 sm:w-12 md:w-28 lg:w-44 h-auto object-contain pointer-events-none select-none animate-[sway_4s_ease-in-out_infinite]" 
                />

                <br />

                <div className="flex flex-col items-center pb-12">
                    <Button className="btn btn-gradient rounded-full text-center text-white font-medium whitespace-normal" variant="icon" color="#e17171"
                        onClick={() => setIsLetterOpen(true)} >
                        {t("home.letterBtn")}
                    </Button>
                    <Letter isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />

                    <a href="#cards" className="cursor-pointer pt-9">
                        <Button variant="icon">
                            <CircleArrowDown /> {/* <DownArrow /> */}
                        </Button>
                    </a>
                </div>

                {/* Cards Section */}
                <div className="flex flex-col min-[1010px]:flex-row w-full gap-7 pb-7" id="cards">
                    <Card
                        title={t("home.ourMoments")}
                        description={t("home.ourMomentsDesc")}
                        variant="default"
                        color="#F5F1F0"
                        image={camera}
                        id="section-card"
                        className="w-full min-[1010px]:w-1/2 select-none transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] active:duration-100 active:origin-center active:scale-[0.989]"
                    >
                        <Link to="/our-moments">
                            <Button
                                variant="primary"
                                size="sm"
                                iconRight={<ArrowRight className="h-4 w-4" />}
                            >
                                {t("home.viewStories")}
                            </Button>
                        </Link>
                    </Card>   

                    <Card
                        title={t("home.letterCardTitle")}
                        description={t("home.letterCardDesc")}
                        variant="default"
                        color="#F5F1F0"
                        image={letter}  
                        className="w-full min-[1010px]:w-1/2 select-none transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] active:duration-100 active:origin-center active:scale-[0.989]"
                    >       
                        <Button
                            variant="secondary"
                            size="sm"
                            iconRight={<Mail className="h-4 w-4" />}
                            onClick={() => setIsLetterOpen(true)}
                        >
                            {t("home.readLetter")}
                        </Button>
                    </Card>
                </div>
                
                <Link to="/send-message">
                    <Card 
                        title={t("home.leaveWish")}
                        description={t("home.leaveWishDesc")}
                        className="active:scale-[0.989] select-none active:origin-center text-left min-[1010px]:text-center flex flex-col min-[1010px]:items-center"    
                        image={wish}    
                        hideImageOnDesktop={true}    
                    >   
                        <Input type="text" icon={<SendHorizonal className="h-4 w-4" />} readOnly={true} placeholder={t("home.messagePlaceholder")} className="w-full sm:w-[400px] md:w-[500px] flex items-center mx-auto pointer-events-none" />
                    </Card>
                </Link>
                
                {/* <div className="mt-12 my-6 w-full h-1.5 rounded-[100px] bg-gradient-to-t from-[#2D264B]/[0.14] to-transparent shadow-[0_1px_1px_rgba(0,0,0,0.03)]" /> */}
                
                <Separator />

                {/* Footer Section */}
                <footer className="flex flex-col items-center mt-10">
                    <a href="https://www.twitter.com/Omega_Hopkin" target="_blank" rel="noopener noreferrer" className="flex flex-nowrap gap-1 pb-6">
                        <Button variant="white"
                        color="#fbf3f3e0"
                        size="sm">
                            <img src={twitter} alt="twitter_img" height={20} width={25} />
                            <span className="font-semibold">: @Omega_Hopkin</span>
                        </Button>
                    </a>

                    <div className="flex flex-nowrap gap-1 font-bold pb-6">
                        {t("common.madeWith")} 
                        <img src={heart} alt="heart_img" height={20} width={25} />
                        {t("common.by")} {t("common.author")}
                    </div>
                </footer>
            </ClayCard>
        </>
    );
}

export default Home;