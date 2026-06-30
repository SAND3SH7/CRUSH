import { motion } from 'framer-motion'
import styles from './GlassCard.module.css'

export default function GlassCard({ title, description, index = 0, direction = 0 }) {
    const initialX = direction % 2 === 0 ? -26 : 26

    return (
        <motion.article
            className={styles.card}
            initial={{ opacity: 0, x: initialX, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.52, delay: index * 0.08, ease: 'easeOut' }}
        >
            <div className={styles.cardBadge} />
            <h3>{title}</h3>
            {description && <p>{description}</p>}
        </motion.article>
    )
}
