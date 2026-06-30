import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import PageShell from '../components/PageShell'
import NavigationButtons from '../components/NavigationButtons'

const heroVariants = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Home() {
    const navigate = useNavigate()

    return (
        <PageShell
            variant="home"
            title="Hi, I’m glad you’re here."
            description="This is a small, thoughtful space I made to introduce myself in a gentle way."
        >
            <motion.div className="hero-panel hero-home" initial="hidden" animate="visible" variants={heroVariants}>
                <p className="hero-intro">Hi, Beautiful! <br />A girl from the Mechanical Department, Batch 82,I’ve noticed you for a while. From the beginning, I felt something different, so I kept it to myself, thinking it might be just a passing feeling. But over time, I realized it’s not. So I just wanted to be honest and say that I like you. </p>
                <motion.h2 className="hero-strap" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
                    I made something special for you.
                </motion.h2>
                <motion.p className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.65 }}>
                    Instead of a usual message, I wanted to share who I am through a calm, creative story. If you’re curious, let’s continue together.
                </motion.p>
                <motion.button
                    className="hero-button"
                    type="button"
                    onClick={() => navigate('/why')}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.55, duration: 0.45, ease: 'easeOut' }}
                    whileHover={{ scale: 1.03 }}
                >
                    Begin
                </motion.button>
            </motion.div>
            <NavigationButtons currentIndex={0} pageCount={7} nextPath="/why" backPath={null} nextLabel="Continue" />
        </PageShell>
    )
}
