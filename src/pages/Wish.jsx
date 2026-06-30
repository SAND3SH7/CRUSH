import { motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import NavigationButtons from '../components/NavigationButtons'

export default function Wish() {
    return (
        <PageShell
            variant="wish"
            eyebrow="One small wish"
            title="If we ever get the chance to know each other better..."
            description="That would be nice, but there is no pressure at all."
        >
            <motion.div className="wish-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
                <p>I hope this feels like a gentle way to say hello. If someday the opportunity comes, I’d be grateful to learn more about you.</p>
                <p>No expectations, only a simple wish for a calm and genuine connection.</p>
            </motion.div>
            <NavigationButtons currentIndex={5} pageCount={7} nextPath="/thankyou" backPath="/about" nextLabel="Continue" />
        </PageShell>
    )
}
