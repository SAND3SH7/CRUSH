import { motion } from 'framer-motion'
import NavigationButtons from '../components/NavigationButtons'
import PageShell from '../components/PageShell'

const lineVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.55, ease: 'easeOut' } }),
}

export default function Note() {
    const lines = [
        'I wanted to share a quiet corner of my world with you, something shaped gently with care and feeling. Not loud, not rushed----just a soft expression of what words alone could not hold. Maybe it arrive unexpectedly, like a thought that lingers a little too long, but it comes from a place of honesty. I am not asking for anything in return--only offering this as a simple hello, carried in soft colors, silent hope, and unspoken warmth.',
    ]

    return (
        <PageShell
            variant="note"
            eyebrow="A note for you"
            title="I don’t know you very well yet."
            description="Still, there was something that quietly stood out."
        >
            <motion.div className="letter-card" initial={{ opacity: 0, rotateX: 18, scale: 0.97 }} animate={{ opacity: 1, rotateX: 0, scale: 1 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
                {lines.map((line, index) => (
                    <motion.p
                        key={index}
                        className="letter-line"
                        custom={index * 0.12}
                        initial="hidden"
                        animate="visible"
                        variants={lineVariants}
                    >
                        {line}
                    </motion.p>
                ))}
            </motion.div>
            <NavigationButtons currentIndex={2} pageCount={7} nextPath="/admire" backPath="/why" nextLabel="Continue" />
        </PageShell>
    )
}
