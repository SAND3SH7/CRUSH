import PageShell from '../components/PageShell'
import GlassCard from '../components/GlassCard'
import NavigationButtons from '../components/NavigationButtons'

const admireItems = [
    { title: 'Your smile', description: 'It feels warm and natural, the kind of smile I would like to see more often. म तिम्रो हाँसोको मात्र बयान गर्दै उपन्यास नै लेख्न सक्छु ❤️' },
    { title: 'Your confidence', description: 'There is calm strength in the way you show up, even in small moments.' },
    { title: 'The way you carry yourself', description: 'I always felt There is ease and grace in your presence that feels genuine.' },
    { title: 'Curiosity to know you better', description: 'I find myself wanting to learn more about you.' },
]

export default function Admire() {
    return (
        <PageShell
            variant="admire"
            eyebrow="What caught my attention"
            title="A few small things that felt meaningful."
            description="I noticed qualities that felt calm, thoughtful, and quietly bright."
        >
            <div className="cards-grid admire-grid">
                {admireItems.map((item, index) => (
                    <GlassCard key={item.title} title={item.title} description={item.description} index={index} direction={index} />
                ))}
            </div>
            <NavigationButtons currentIndex={3} pageCount={7} nextPath="/about" backPath="/note" nextLabel="Continue" />
        </PageShell>
    )
}
