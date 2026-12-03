import AppleCounter from './components/AppleCounter'
import Counter from './components/Counter'
const App = ({root})=>{

    return (
        
        <div>
           { true && <Counter>
<AppleCounter  />
           </Counter> }
            
        </div>
    )
 }
 
export default App