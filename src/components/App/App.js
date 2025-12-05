import './App.scss';
import Intro from '../Intro/intro';
import Main from '../Main/MainContent';
import Header from '../Header/HeaderMain';
import Block from '../ContentBlock/ContentBlock';
import Footer from '../Footer/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Intro />
      <Main />
      <Block header="Content Block"/>
      <Footer />
    </div>
  );
}

export default App;
