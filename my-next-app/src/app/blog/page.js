"use server";
import { Suspense } from "react";
// Dynamically import the Posts component
import Posts from "./components/posts";
import api from "@/utils/axios";

export default async function Blog() {

  const fetchPosts = async () => {
    try {
      const response = await api.get('/api/view-all-patients');
      const posts = response?.data?.patients || []; // Assuming the API returns an array of posts

      return posts;
    } catch (error) {
      console.error('Error fetching patients:', error);
      return []; // Return empty array on error
    }
  };

  // Create a promise for the posts data
  const postsPromise = fetchPosts();

  return (
    <div>
      <h1 className="text-3xl font-bold text-center">Welcome to the Patient Management Blog</h1>
      <Suspense fallback={<div className="text-center mt-4">Loading posts...</div>}>
        {/* Pass the posts promise to the Posts component */}
        <Posts promise={postsPromise} />
      </Suspense>
    </div>
  );
}