
const trenutnoVreme = new Date().getHours();
let bgSajta = "white";

console.log(trenutnoVreme);

if(trenutnoVreme >= 21 || trenutnoVreme <= 7) {
  bgSajta = "black";
}



function App() {
  return (
    <div style={{background: bgSajta}}>
      <p>Hello aiii</p>
    </div>
    
  );
  
  }

  export default App;
