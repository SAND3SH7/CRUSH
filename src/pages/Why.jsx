import { motion } from 'framer-motion'
import NavigationButtons from '../components/NavigationButtons'
import PageShell from '../components/PageShell'

const paragraphVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.55, ease: 'easeOut' } }),
}

export default function Why() {
    const lines = [
        'अरूबाट तिम्रो ID खोजेर request पठाउनु भन्दा मलाई यो better लाग्यो so, I did this.This is a simple',' moment to share a bit about me without any rush.'
        , 'This website is my way of saying hello and letting you know I value authenticity more than a usual greeting.',
    ]

    return (
        <PageShell
            variant="why"
            eyebrow="Why this website"
            title="A message, shaped more thoughtfully."
            description="I chose this format because I enjoy building something calm and personal."
        >
            <div className="copy-block why-copy">
                {lines.map((line, index) => (
                    <motion.p
                        className={`why-line ${index === 0 ? 'typewriter' : ''}`}
                        key={index}
                        custom={0.25 + index * 0.16}
                        initial="hidden"
                        animate="visible"
                        variants={paragraphVariants}
                    >
                        {line}
                    </motion.p>
                ))}
            </div>
            <NavigationButtons currentIndex={1} pageCount={7} nextPath="/note" backPath="/" nextLabel="Continue" />
        </PageShell>
    )
}
