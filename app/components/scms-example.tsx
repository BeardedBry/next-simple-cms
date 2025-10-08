'use client';

import { ScmsComponent } from '../lib/scms/scms';
import { AdminToggle } from './admin-toggle';

export default function SCMSExample() {
  // return (
  //   <div className="max-w-4xl mx-auto p-6">
  //     <h1 className="text-4xl font-bold mb-8">SCMS Example Page</h1>
      
  //     {/* Example editable content */}
  //     <div className="space-y-6">
  //       <section>
  //         <h2 className="text-2xl font-semibold mb-4">Hero Section</h2>
  //         <ScmsComponent 
  //           id="hero-title" 
  //           type="text"
  //           filePath="app/page.tsx"
  //           className="mb-4"
  //         >
  //           <h1 className="text-3xl font-bold text-blue-600">
  //             Welcome to Our Amazing Blog
  //           </h1>
  //         </ScmsComponent>
          
  //         <ScmsComponent 
  //           id="hero-description" 
  //           type="text"
  //           filePath="app/page.tsx"
  //           className="mb-6"
  //         >
  //           <p className="text-lg text-gray-600">
  //             Discover amazing content and insights about web development, 
  //             technology, and more. Our blog is your go-to resource for 
  //             staying updated with the latest trends.
  //           </p>
  //         </ScmsComponent>
  //       </section>

  //       <section>
  //         <h2 className="text-2xl font-semibold mb-4">About Section</h2>
  //         <ScmsComponent 
  //           id="about-content" 
  //           type="html"
  //           filePath="app/page.tsx"
  //           className="prose max-w-none"
  //         >
  //           <div>
  //             <p className="mb-4">
  //               We are passionate developers who love creating amazing web experiences. 
  //               Our team has years of experience in modern web technologies.
  //             </p>
  //             <ul className="list-disc list-inside mb-4">
  //               <li>React & Next.js expertise</li>
  //               <li>TypeScript development</li>
  //               <li>Modern CSS frameworks</li>
  //               <li>Database design</li>
  //             </ul>
  //             <p>
  //               Join us on this journey of continuous learning and innovation!
  //             </p>
  //           </div>
  //         </ScmsComponent>
  //       </section>

  //       <section>
  //         <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
  //         <ScmsComponent 
  //           id="contact-email" 
  //           type="text"
  //           filePath="app/page.tsx"
  //           className="mb-2"
  //         >
  //           <p><strong>Email:</strong> hello@example.com</p>
  //         </ScmsComponent>
          
  //         <ScmsComponent 
  //           id="contact-phone" 
  //           type="text"
  //           filePath="app/page.tsx"
  //           className="mb-2"
  //         >
  //           <p><strong>Phone:</strong> +1 (555) 123-4567</p>
  //         </ScmsComponent>
          
  //         <ScmsComponent 
  //           id="contact-address" 
  //           type="text"
  //           filePath="app/page.tsx"
  //         >
  //           <p><strong>Address:</strong> 123 Developer Street, Tech City, TC 12345</p>
  //         </ScmsComponent>
  //       </section>
  //     </div>

  //     {/* Admin toggle - always visible */}
  //     <AdminToggle />
  //   </div>
  // );
}
