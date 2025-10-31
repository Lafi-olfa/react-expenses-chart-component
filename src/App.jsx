import './App.css'
import logo from '../src/assets/images/logo.svg';
import data from '../src/data/data.json'
import { useState } from 'react';
function App() {
const [hoveredIndex, setIsHoveredIndex] = useState(null);

const handleMouseEnter=(index)=> setIsHoveredIndex(index);
const handleMouseLeave=()=> setIsHoveredIndex(null);

  return (
    <>
      <div className="chart-container">
        <div className="balance">
          <div className="title">
            My balance <br /><span>$921.48</span>
          </div>
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>
        </div>
        <div className="bar-chart">
          <h5>Spending - Last 7 days</h5>
          <div className="bar-container">
            {
              data.map((chart, index) => (
                <div className="bar-item" key={index}>
                  {
                    hoveredIndex === index && (
                      <div className="tooltip">
                        ${chart.amount}
                      </div>
                    )
                  }
                  <div
                  className='bar'
                  style={{ height: `${chart.amount}px` ,
                     backgroundColor: hoveredIndex === index ? 'hsl(186, 34%, 65%)' : 'hsl(10, 79%, 65%)'
                }}
                  onMouseEnter={()=> handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  >

                  </div>
                  <span className="label">{chart.day}</span>
                </div>

              ))
            }
          </div>
          <hr />
          <div className="month">
            <div className="title">
              Total this month <br /><span>$478.33</span>
            </div>
            <div className="last-month">
              <span>+2.4%</span>  <br />from last month
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
