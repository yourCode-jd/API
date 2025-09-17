"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

// Blog type
type Blog = {
    id: number;
    title: string;
    text: string;
    image: string;
    date: string;
};

export default function Blogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBlogs() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
                const data: { id: number; title: string; body: string }[] = await res.json();

                const formatted: Blog[] = data.map((item, index: number) => ({
                    id: item.id,
                    title: item.title,
                    text: item.body,
                    image: `https://picsum.photos/400/300?random=${index + 1}`,
                    date: new Date().toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                    }),
                }));

                setBlogs(formatted);
            } catch (err) {
                console.error("Error fetching blogs:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, []);

    return (
        <section className="sectionSpace bg-[#EDF1F3]">
            <div className="content-container">
                <h2 className="mainHeading">Our Blogs</h2>
                <p className="mainText max-w-2xl">
                    Explore our most popular blogs for ideas, insights, and stories.
                </p>

                {loading ? (
                    <p className="text-center py-10">Loading blogs...</p>
                ) : (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-[30px] md:my-[50px] lg:my-[90px]">
                        {blogs.map((item: Blog) => (
                            <li key={item.id} className="bg-white rounded-xl shadow hover:shadow-lg transition">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-48 object-cover rounded-t-xl"
                                />
                                <div className="p-5">
                                    <h5 className="capitalize text-lg md:text-xl font-semibold text-[#343636] line-clamp-2 mb-2">
                                        {item.title}
                                    </h5>
                                    <div className="text-sm text-gray-500 mb-3">{item.date}</div>
                                    <p className="text-gray-600 text-sm line-clamp-3">{item.text}</p>
                                    <Link
                                        href={`/blogs/${item.id}`}
                                        className="inline-block mt-4 text-[#73929B] font-semibold text-sm uppercase"
                                    >
                                        Read More →
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <button className="customBtn mx-auto block">View All Blogs</button>
            </div>
        </section>
    );
}
