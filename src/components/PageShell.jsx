import { motion } from 'framer-motion'

export default function PageShell({ variant, title, description, eyebrow, children }) {
    return (
        <motion.main
            className={`page-shell page-${variant}`}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
        >
            <div className="page-shell__inner">
                <div className="page-shell__header">
                    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                    <h1>{title}</h1>
                    {description && <p className="page-description">{description}</p>}
                </div>
                <div className="page-shell__content">{children}</div>
            </div>
        </motion.main>
    )
}
