import PageShell from '../components/PageShell'
import GlassCard from '../components/GlassCard'
import NavigationButtons from '../components/NavigationButtons'

const aboutItems = [
    { title: 'My name', description: 'I’m Sandesh Shrestha, a student who enjoys everything.' },

    { title: 'Student', description: 'I spend my days doing everything—sometimes productively, like spending time with friends, going out, and observing the world around me(You) ALi Ali guff dina ni auxa, and sometimes unproductively, like studying, doing internships, and trying to build and develop things in tech. Life feels like a mix of both chaos and purpose, and I’m just moving through it step by step.' },

    { title: 'Poetry', description: 'I write poetry to give shape to my feelings—when words in my mind feel too heavy, I let them flow into verses. It’s my way of turning silence into something meaningful. हो म समय यात्रा गर्छु। म मेरो ओछ्यानमा सुत्छु अनि तिम्रो संसारमा हराउँछु।😄❤️' },
    
    { title: 'Always learning', description: 'I stay curious and keep discovering new things every day.' },
]

export default function About() {
    return (
        <PageShell
            variant="about"
            eyebrow="About me"
            title="A little more about who I am."
            description="Some honest pieces that feel true to me."
        >
            <div className="cards-grid about-grid">
                {aboutItems.map((item, index) => (
                    <GlassCard key={item.title} title={item.title} description={item.description} index={index} direction={index} />
                ))}
            </div>
            <NavigationButtons currentIndex={4} pageCount={7} nextPath="/wish" backPath="/admire" nextLabel="Continue" />
        </PageShell>
    )
}
