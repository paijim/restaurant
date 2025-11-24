// // import Image from "next/image";

// // export default function Rooms() {
// //     return( 
// //         <>
        
// //         <div className="features_room">
// //                 <div className="container">
// //                   <div className="row">
// //                     <div className="col-xl-12">
// //                       <div className="section_title text-center mb-100">
// //                         <span>Featured Rooms</span>
// //                         <h3>Choose a Better Room</h3>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //                 <div className="rooms_here">
// //                   {[1, 2, 3, 4].map((room) => (
// //                     <div key={room} className="single_rooms">
// //                       <div className="room_thumb">
// //                         <Image src={`/img/rooms/${room}.png`} alt={`Room ${room}`} width={600} height={400} />
// //                         <div className="room_heading d-flex justify-content-between align-items-center">
// //                           <div className="room_heading_inner">
// //                             <h3>
// //                               {room === 1
// //                                 ? ""
// //                                 : room === 2
// //                                 ? ""
// //                                 : room === 3
// //                                 ? ""
// //                                 : ""}
// //                             </h3>
// //                           </div>
                          
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
        
// //         </>
// //     )
// // }

// 'use client'

// import { useEffect, useState } from 'react'
// import Image from 'next/image'

// export default function Rooms() {
//   const [posts, setPosts] = useState([])

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const res = await fetch('/api/post/by-category/3') // catégorie pour Rooms
//         const data = await res.json()
//         setPosts(data)
//       } catch (error) {
//         console.error('Erreur fetch rooms:', error)
//       }
//     }

//     fetchPosts()
//   }, [])

//   return (
//     <>
//       <div className="features_room">
//         <div className="container">
//           <div className="row">
//             <div className="col-xl-12">
//               <div className="section_title text-center mb-100">
//                 <span>Featured Rooms</span>
//                 <h3>Choose a Better Room</h3>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="rooms_here">
//           {posts.map((post) => (
//             <div key={post.post_id} className="single_rooms">
//               <div className="room_thumb">
//                 {post.media.map((media) => (
//                   <Image
//                     key={media.media_id}
//                     src={media.url}
//                     alt={media.title || 'Room image'}
//                     width={600}
//                     height={400}
//                   />
//                 ))}
//                 <div className="room_heading d-flex justify-content-between align-items-center">
//                   <div className="room_heading_inner">
//                     {/* <h3>{post.title}</h3> */}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   )
// }
