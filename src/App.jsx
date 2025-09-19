
import HeroVideo from './HeroVideo';
import './App.css';
import React, { useState, useEffect } from "react";


const data = [10, 30, 50, 20, 40];
function App(){
  const width = 300;
  const height = 150;
  const max = Math.max(...data);

  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (val / max) * height;
      return `${x},${y}`;
    })
    .join(" ");
 

    const [isOpen, setIsOpen] = useState(false);
    return <>
     <HeroVideo />
    <div className='body'>
    
    <nav className='nav'>
      <div className='logo'>⚡</div>

      <div className={`menu ${isOpen ? 'open' : ''}`}>
        <div>Home</div>
        <div>How it works</div>
        <div>Tech & Devices</div>
        <div>Token Info</div>
        <div>Roadmap</div>
      </div>

      <div className='right-section'>
        <div className='burger' onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>
        <div className='conn'>
          <div className='connt'>⚡</div>
          Connecter
        </div>
      </div>
    </nav>
    <div className='section'>
        <div className='sectionx'>
          <div className='text'>
            <div className='texth3'> 
                <h3> join +10000 alrady earning from green energy </h3>
            
                <h1> CLEAN  ENERGY 
                <br />THAT  PAYS  YOU  BACK
                </h1>

                <p> We turn wind power into real rewards using blockchain helping you earn while supporting a greener planet.</p>
            </div>
            <div className='buttonx'>
                <div className='buttonx1'> get the sep wallet</div>
                <div className='buttonx2'> ⚡ buy SEP Tokens</div>
            </div>
          </div>
          <div className='sat'>
            <div className='satlogo'>⚡</div>
            <div className='sat1'>
                <h5>user worlwide</h5>
                <h1> 15,000+</h1>
            </div>
          </div>
        </div>
        <div  className='sectiony'>

            
            <div className='cub3'>

              <div className='cub31'>
                <div className='set1'>
                    <div className='setlogo'>⚡</div>
                    <div className='setecri'>
                      <h2>Smart enery pay</h2>
                      <h2>SEP/USD</h2>
                    </div>
                </div>
                <div className='setstat'>
                    <h2>$0.0000005624</h2>
                    <h5>+$1287 3.4%</h5>
                </div>
                <div className='setchart'>
                <svg width={width} height={height} style={{ borderRadius: '8px' }}>
                <defs>
                             <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#1e3a8a" /> {/* Bleu foncé */}
                                      <stop offset="100%" stopColor="#000000" /> {/* Noir */}
                                     </linearGradient>
                               </defs>
                 <polyline
                      fill= "url(#blueGradient)"
                          stroke="#4f46e5"
                           strokeWidth="3"
                       points={points}
                        />
                  </svg>
                </div>
             </div>
           </div>

            <div  className='cub11'>
            <div className='cub1'>
                <h2>18% APY</h2>
                <h4>earnn passive by staking your SEP tokenss</h4>
                <div className='cub11logo'>
                <div className='cub1logo'>
                ⚡
                </div>
                </div>
            </div>

            <div className='cub2'>
                <div className='cub2a'  >
                  <div className='item'>❤️ XXXXX</div>
                  <div  className='item'>☘️ XXXXX</div>
                  <div  className='item'>🪴 XXXXX </div>
                  <div  className='item'>🎗️ XXXXX</div>
                  <div  className='item'>🧜‍♂️ XXXXX</div>
                </div>
                <div className='cub21'>
                 <div  className='item'>🍕 XXXXX</div>
                  <div  className='item'>🍔 XXXXX</div>
                  <div  className='item'>🍟 XXXXX</div>
                  <div  className='item'>🧀 XXXXX</div>
                  <div  className='item'>🍞 XXXXX</div>
                </div>
               
            </div>

            </div>
         </div>
     </div>
    </div>
    </>
}
export default App;