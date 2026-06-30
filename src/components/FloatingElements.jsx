import styles from './FloatingElements.module.css'

export default function FloatingElements() {
    return (
        <div className={styles.scene}>
            <span className={`${styles.shape} ${styles.petal} ${styles.one}`} />
            <span className={`${styles.shape} ${styles.petal} ${styles.two}`} />
            <span className={`${styles.shape} ${styles.heart} ${styles.three}`} />
            <span className={`${styles.shape} ${styles.heart} ${styles.four}`} />
            <span className={`${styles.shape} ${styles.petal} ${styles.five}`} />
        </div>
    )
}
