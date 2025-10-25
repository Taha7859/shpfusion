// "use client"

// import { ArrowRight } from 'lucide-react';
// import Link from 'next/link';
// import React, { useState } from 'react';

// export default function Home() {
//   const [file, setFile] = useState<File | null>(null);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setFile(e.target.files[0]);
//     }
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     alert('Form submitted!');
//     // Yahan tum form data ko backend bhej sakte ho
//   };

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
//       <h1 className="text-2xl font-bold mb-2">Request Custom Package</h1>
//       <p className="text-gray-600 mb-6">
//         Please provide details about your requirements and preferences
//       </p>
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div>
//           <label htmlFor="requirement" className="block font-medium mb-1">
//             1. Requirement in details
//           </label>
//           <textarea
//             id="requirement"
//             rows={4}
//             required
//             className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
//             placeholder="Write your requirements here..."
//           />
//         </div>

//         <div>
//           <label htmlFor="additional" className="block font-medium mb-1">
//             2. Any additional requirements
//           </label>
//           <textarea
//             id="additional"
//             rows={3}
//             className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
//             placeholder="Optional"
//           />
//         </div>

//         <div>
//           <label htmlFor="fileUpload" className="block font-medium mb-1">
//             3. Upload reference
//           </label>
//           <input
//             id="fileUpload"
//             type="file"
//             onChange={handleFileChange}
//             className="block w-full border border-gray-300 p-2 rounded-md"
//           />
//           {file && (
//             <p className="mt-2 text-sm text-gray-600">Selected file: {file.name}</p>
//           )}
//         </div>

                  
//           <Link
//                   href="/pricing"
//                   className="flex overflow-hidden items-center text-sm font-medium ml-32
//                             focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
//                             disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
//                             hover:bg-black/90 h-9 px-4 py-3 max-w-60 whitespace-pre md:flex group relative w-full
//                             justify-center gap-2 rounded-full transition-all duration-300 ease-out
//                             hover:ring-2 hover:ring-black hover:ring-offset-2"
//                 >
//                   <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
//                   <span className="ml-1 font-semibold">Submit your order</span>
//                   <div className='ml-4 bg-white rounded-full h-6 flex justify-center items-center'>
//                     <ArrowRight  className='text-black h-5 '/>
//                   </div>
//             </Link>
       
//         <p className="text-center text-sm text-gray-500 mt-2">
//           We’ll review your requirements and get back within 24 hours with a custom proposal.
//         </p>
        
//       </form>
//     </div>
//   );
// }







"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Form submitted!");
    // Yahan tum form data ko backend bhej sakte ho
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow-md mx-4">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Request Custom Package
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Please provide details about your requirements and preferences0
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="requirement" className="block font-medium text-lg mb-1">
              1. Requirement in details <span className="text-gray-800 text-base">(like: Colour, theme etc. )</span>
            </label>
            <textarea
              id="requirement"
              rows={4}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Write your requirements here..."
            />
          </div>

          <div>
            <label htmlFor="additional" className="block font-medium mb-1 text-lg">
              2. Any additional expectations
            </label>
            <textarea
              id="additional"
              rows={3}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Optional"
            />
          </div>

          <div>
            <label htmlFor="fileUpload" className="block font-medium mb-1 text-lg">
              3. Upload reference
            </label>
            <input
              id="fileUpload"
              type="file"
              onChange={handleFileChange}
              className="block w-full border border-gray-300 p-2 rounded-md"
            />
            {file && (
              <p className="mt-2 text-sm text-gray-600">
                Selected file: {file.name}
              </p>
            )}
          </div>

          <Link
            href="/pricing"
            className="relative flex items-center justify-center text-sm font-medium
                       bg-black text-white shadow hover:bg-black/90 h-10 px-4 py-3 w-full rounded-full
                       transition-all duration-300 ease-out hover:ring-2 hover:ring-black hover:ring-offset-2"
          >
            <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
            <span className="ml-1 font-semibold">Submit your order</span>
            <div className="ml-4 bg-white rounded-full h-6 flex justify-center items-center">
              <ArrowRight className="text-black h-5" />
            </div>
          </Link>

          <p className="text-center text-sm text-gray-500 mt-2">
            We’ll review your requirements and get back within 24 hours with a
            custom proposal.
          </p>
        </form>
      </div>
    </div>
  );
}



