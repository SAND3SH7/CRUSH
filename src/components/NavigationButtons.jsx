import { useNavigate } from 'react-router-dom'
import styles from './NavigationButtons.module.css'

export default function NavigationButtons({ currentIndex, pageCount, nextPath, backPath, nextLabel = 'Continue' }) {
    const navigate = useNavigate()

    return (
        <div className={styles.actions}>
            <button
                type="button"
                className={`${styles.actionButton} ${styles.secondary}`}
                onClick={() => navigate(backPath)}
                disabled={!backPath}
            >
                Back
            </button>
            <div className={styles.center}>
                <span className={styles.progress}>{`Page ${currentIndex + 1} / ${pageCount}`}</span>
            </div>
            <button type="button" className={styles.actionButton} onClick={() => navigate(nextPath)}>
                {nextLabel}
            </button>
        </div>
    )
}
