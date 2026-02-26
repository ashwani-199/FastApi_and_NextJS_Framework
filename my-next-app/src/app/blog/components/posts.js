"use client";

import Link from "next/link";
import { use } from "react";

const Posts = ({ promise }) => {
    const posts = use(promise);
    console.log('Posts data received in Posts component:', posts);
  return (
    <div className="flex flex-col items-center mt-8">
        {posts.map(post => (
          <div key={post.patient_id} className="w-full max-w-2xl p-4 mb-4 border rounded shadow">
            
            <h2 className="text-xl text-indigo-600">{post.name}</h2>
            <p>{post.verdict}</p>
            <Link href={`/blog/${post.patient_id}`} className="text-blue-500 hover:underline">Read More</Link>
          </div>
        ))}
      </div>
    );
};

export default Posts;