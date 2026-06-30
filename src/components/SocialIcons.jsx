import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa'
// import { MdEmail } from 'react-icons/md'

const socialLinks = [
    {
        label: 'Instagram',
        Icon: FaInstagram,
        href: 'https://www.instagram.com/_7sandesh/',
    },
    {
        label: 'Facebook',
        Icon: FaFacebookF,
        href: 'https://www.facebook.com/sandesh.shrestha.612511',
    },

    {
        label: 'LinkedIn',
        Icon: FaLinkedinIn,
        href: 'https://www.linkedin.com/in/sandeshshrestha27',
    },
    {
        label: 'GitHub',
        Icon: FaGithub,
        href: 'https://github.com/SAND3SH7',
    },
    {     
    label: 'WhatsApp',
    Icon: FaWhatsapp,
    href: 'https://wa.me/9811269107',
    }
]

const container = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.35,
        },
    },
}

const item = {
    hidden: { opacity: 0, scale: 0.7, y: 18 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 280,
            damping: 18,
        },
    },
}

export default function SocialIcons() {
    return (
        <motion.div className="social-row" variants={container} initial="hidden" animate="visible">
            {socialLinks.map(({ label, Icon, href }) => (
                <motion.a
                    key={label}
                    className="social-icon"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    variants={item}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                >
                    <Icon />
                </motion.a>
            ))}
        </motion.div>
    )
}
