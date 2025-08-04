// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <div className="flex h-screen">
//         {/* Left Section: Main Content */}
//         <div className="flex-[3] bg-white p-6 flex flex-col gap-6">
//           {/* Top Header: GUVI + Timer */}
//           <div className="flex justify-between items-center border-b pb-4">
//             <h2 className="text-xl font-semibold text-green-600">GUVI</h2>
//             <span className="text-sm text-gray-600">50m : 42s Left</span>
//           </div>

//           {/* Title and Question */}
//           <div>
//             <h3 className="text-lg font-semibold">NanoARC - Python</h3>
//             <h4 className="mt-2 font-medium">
//               10. Conditional and Control Flow
//             </h4>
//             <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
//               {`def pyfun(r):
//   for x in range(r):
//     print(""(x-1)+""(2*x+1))

// pyfun(3)`}
//             </pre>
//             <p className="mt-2">Find the output</p>
//           </div>

//           {/* Answer Options */}
//           <div className="grid grid-cols-2 gap-4">
//             <input
//               type="text"
//               className="border p-2 rounded"
//               value="12342"
//               readOnly
//             />
//             <input
//               type="text"
//               className="border p-2 rounded"
//               value="12342"
//               readOnly
//             />
//             <input
//               type="text"
//               className="border p-2 rounded"
//               value="12342"
//               readOnly
//             />
//             <input
//               type="text"
//               className="border p-2 rounded"
//               value="12342"
//               readOnly
//             />
//           </div>

//           {/* Navigation */}
//           <div className="flex justify-between mt-auto">
//             <button className="border px-4 py-2 rounded">
//               Previous question
//             </button>
//             <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
//               Next question
//             </button>
//           </div>
//         </div>

//         {/* Right Sidebar: Question Palette */}
//         <div className="flex-[1] bg-gray-100 p-6 border-l">
//           <h4 className="font-semibold mb-4">Questions (40)</h4>
//           <div className="grid grid-cols-5 gap-2 text-center">
//             {[...Array(30)].map((_, i) => {
//               const num = i + 1;
//               let color = "bg-gray-200";
//               if ([1].includes(num)) color = "bg-green-500 text-white"; // Attended
//               else if ([2, 3, 4].includes(num)) color = "bg-yellow-400 text-white"; // Skipped
//               else if (num === 10) color = "bg-gray-600 text-white"; // Current
//               return (
//                 <div key={num} className={`p-2 rounded ${color}`}>
//                   {num}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Legend */}
//           <div className="mt-6 text-sm">
//             <div className="flex items-center gap-2 mb-1">
//               <div className="w-4 h-4 bg-green-500 rounded"></div> Attended
//             </div>
//             <div className="flex items-center gap-2 mb-1">
//               <div className="w-4 h-4 bg-yellow-400 rounded"></div> Skipped
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-4 h-4 bg-gray-200 rounded"></div> Yet to attend
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;



import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [clickHistory, setHistory] = useState([]);

  function handleIncrement() {
    setCount(count + 1);
    setHistory([...clickHistory, "Increment"]);
  }

  function handleDecrement() {
    setCount(count - 1);
    setHistory([...clickHistory, "Decrement"]);
  }

  function handleReset() {
    setCount(0);
    setHistory([...clickHistory, "Reset"]);
  }

  function handleList(action)
  {
    return<li>{action}</li>
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Counter: {count}</h1>
        <div className="space-x-4">
          <button
            className="px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500"
            onClick={handleIncrement}
          >
            Increment
          </button>
          <button
            className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500"
            onClick={handleDecrement}
          >
            Decrement
          </button>
          <button
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            onClick={handleReset}
          >
            Reset
          </button>
          
          <div>
            <h2>click history</h2>
            <ul>
              {clickHistory.map(handleList)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
