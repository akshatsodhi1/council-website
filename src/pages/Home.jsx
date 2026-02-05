import Layout from '../components/Layout';
import HeroCarousel from '../components/HeroCarousel';
import CouncilInfo from '../components/CouncilInfo';
import MemberGrid from '../components/MemberGrid';

const Home = () => {
    return (
        <Layout>
            <HeroCarousel />
            <div id="about">
                <CouncilInfo />
            </div>
            <MemberGrid />
        </Layout>
    );
};

export default Home;
