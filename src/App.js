
import './App.css';
// import "./Button.css"
import Button from '././components/button/Button';
import Button1 from '././components/button/Button1';
import Image from './components/Image/Image';
import Image1 from './components/Image/Image1';
import Video from './components/videos/video';


//ctrl S - сохрвняет изменения
//ctrl c - обвонляет терминал
//ctrl v - 

function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <h2>Hello  </h2>
        <h2>Salam Kyrgyzstan</h2> 
        <h4>React</h4>
    
        <p>Ак мөңгүлүү аска зоолор, талаалар,
Элибиздин жаны менен барабар.
Сансыз кылым Ала-Тоосун мекендеп,
Сактап келди биздин ата-бабалар.</p>

<h1>Hello world</h1>
<h3>Salam gruppa1</h3> 


         <Button/>

         <Button1/>

         <div>
          <h1>My Image</h1>
          <Image/>
         </div>

         <div>
          <h1>My Image1</h1>
          <Image/>
         </div>

        
<div className='video-container'>
  <h1>My Video</h1>
  <Video/>
</div>

        
      </header> 
    </div>
  );
}

export default App;
 