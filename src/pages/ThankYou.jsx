// import { Link } from 'react-router-dom'
// import PageShell from '../components/PageShell'
// import SocialIcons from '../components/SocialIcons'

// export default function ThankYou() {
//     return (
//         <PageShell
//             variant="thankyou"
//             eyebrow="Thank you"
//             title="Thank you for taking a moment."
//             description="I appreciate your time and curiosity more than I can say."
//         >
//             <div className="hero-panel thankyou-panel">
//                 <p className="hero-copy">If you’d like, you can go back and read anything again, or return to the beginning to start fresh. <br /> If you wanna connect with me in social media, you can click the icons below!!! </p>
//                 <div className="hero-actions">
//                     <Link to="/" className="hero-button">Begin</Link>
//                 </div>
//             </div>
//             <SocialIcons />
//         </PageShell>
//     )
// }

import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import SocialIcons from '../components/SocialIcons'

export default function ThankYou() {
    return (
        <PageShell
            variant="thankyou"
            eyebrow="Thank you"
            title="Thank you for taking a moment."
            description="I appreciate your time and curiosity more than I can say."
        >
            <div className="hero-panel thankyou-panel">
                <p className="hero-copy">
                    If you had like, you can go back and read anything again, or return to the beginning to start fresh.
                    <br />
                    If you wanna connect with me on social media, you can click the icons below!!! <br />
                    Ive also created an Android app that you can install on your device. If a warning appears, tap Install Anyway to continue. There are no security issues, and it does not affect your privacy.
                </p>

                <div className="hero-actions">
                    <Link to="/" className="hero-button">
                        Begin
                    </Link>

                    {/* 👇 APK Download Button */}
                    <a
                        href="/app-release.apk"
                        className="hero-button"
                        download
                    >
                        Download App
                    </a>
                </div>
            </div>

            <SocialIcons />
        </PageShell>
    )
}