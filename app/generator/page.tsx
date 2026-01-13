"use client";
import { useState } from "react";
import Image from "next/image";

/* Helper Functions */
function onClickAddBlock() {
    console.log("Add Block Clicked");
}

export default function Generator() {
    return (
        <div className="container">
            <div className="pb-8 pt-16 lg:pb-16 lg:pt-24">
                <h1 className="text-[#1B1B1B] text-4xl md:text-6xl font-normal">
                    Start Generate Your Blogs With Clicks
                </h1>
            </div>
            <section>
                <div className="mb-8">
                    <h2 className="text-3xl font-normal">Blog Generator</h2>
                    <p className="text-[#45546A] text-lg font-normal leading-7">
                        Use the controls below to add different types of content blocks to your blog post. You can add titles, images, text, and links to create a rich and engaging article.
                    </p>
                </div>
                <div>
                    <button className="border border-gray-400 rounded-2xl p-2 w-full bg-[#0D111D]" onClick={onClickAddBlock}>
                        <Image src="/add-button.svg" alt="Add Button" width={50} height={50} className="inline-block text-black"/>
                    </button>
                    <div className="mt-2 px-5 py-2 border border-[#0D111D] rounded-2xl w-full">
                        <div>
                            <h1 className="text-lg font-normal text-[#45546A] mb-2">Required Option for Blog</h1>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-1">
                            <button className="p-5 bg-[#0D111D] rounded-2xl text-xl text-white hover:bg-blue-100 hover:text-[#0D111D]">Image</button>
                            <button className="p-5 bg-[#0D111D] rounded-2xl text-xl text-white hover:bg-blue-100 hover:text-[#0D111D]">Title</button>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="grid grid-cols-1 md:grid-cols-3 pb-16 lg:pb-28 mt-16">
                    <div className="col-span-2">
                        <p className="text-[#45546A] text-2xl font-normal leading-7">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, quae quidem ducimus id ab voluptatum odit architecto tempore, inventore amet harum nesciunt minus eos reprehenderit quaerat veritatis obcaecati doloribus! Velit amet, minus perferendis veniam animi ullam non voluptates soluta maiores pariatur vero consequatur vitae. Explicabo, aspernatur ipsam. Esse inventore necessitatibus beatae ipsa, totam quidem id voluptatum impedit mollitia autem porro voluptates a distinctio nisi tempore. Optio, dolor id? Enim consequuntur quo, illo earum beatae quam et deserunt saepe eligendi aut alias ut rerum consequatur perferendis molestiae vitae! Sapiente ducimus cumque mollitia, reprehenderit consequuntur quibusdam dolorum. A aliquam quas molestias, placeat corrupti sed omnis veniam veritatis libero ratione nesciunt cupiditate magnam hic vitae! Dignissimos dolorum iure eos dolorem impedit ullam odit similique necessitat
                        </p>
                    </div>
                    <div className="max-md:hidden">
                        <p className="text-[#131313] text-lg font-normal leading-7 mt-8 md:mt-0">
                            Table of Contents
                            <br />
                            1. Introduction
                            <br />
                            2. Setting Up the Project
                            <br />
                            3. Creating the TypeSafe SDK
                            <br />
                            4. Integrating with Astro
                            <br />
                            5. Conclusion
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}