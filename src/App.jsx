// import { useEffect, useState } from "react";
// import ModeButton from "./ModeButton";


// function App() {

// 	const MODES = ["normal", "warning", "danger"];
// 	const [mode, setMode] = useState("normal");

// 	const handleClick = () => {
// 		const currentIndex = MODES.indexOf(mode);
// 		const nextIndex = (currentIndex + 1) % MODES.length;
// 		setMode(MODES[nextIndex]);
// 	};

// 	const getColor = () => {
// 		switch (mode) {
// 			case "warning":
// 				return "gold";
// 			case "danger":
// 				return "red";
// 			default:
// 				return "white";
// 		}
// 	};



// 	// useEffect(() => {
// 	// 	console.log("поменялась переменная mode")
// 	// }, [mode])

// 	// useEffect(() => {
// 	// 	console.log('каждый рендер')
// 	// })

// 	useEffect(() => {
// 		console.log('один раз при маунте')
// 	}, [])

// 	return (
// 		<>
// 			<div>
// 				<p style={{ color: getColor() }}>
// 					Current mode: {mode}
// 				</p>

// 				<ModeButton text="Change mode" onClick={handleClick} />
// 			</div>
// 		</>
// 	);
// }

// export default App

import { useEffect, useState } from 'react'

function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    console.log('🟢 MOUNT: таймер запущен')

    const id = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    return () => {
      console.log('🔴 UNMOUNT: таймер остановлен')
      clearInterval(id)
    }
  }, [])

  useEffect(() => {
    console.log('🔁 UPDATE: seconds =', seconds)
  }, [seconds])

  return <h2>Seconds: {seconds}</h2>
}

export default function App() {
  const [show, setShow] = useState(true)

  return (
    <div>
      <button onClick={() => setShow(s => !s)}>
        toggle timer
      </button>

      {show && <Timer />}
    </div>
  )
}
