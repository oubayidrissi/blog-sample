import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

export default function Generator() {
    return (
        <div className="container">
            <div className="pb-8 pt-16 lg:pb-16 lg:pt-24">
                <h1 className="text-[#1B1B1B] text-4xl md:text-6xl font-normal">
                    Building a TypeSafe SDK with TypeScript for a Headless Statamic website using Astro
                </h1>
            </div>
            <section id="blogTitle" className="bg-lines-pattern">
                <div className="flex flex-row items-center space-x-3">
                    <Avatar className="relative size-14 shrink-0">
                        <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
                        <AvatarFallback>OB</AvatarFallback>
                    </Avatar>
                    <div>
                        <span className="text-[#131313] text-lg font-base font-normal block border-b border-transparent hover:underline hover:text-[#2652E3] transition-color duration-300 ease-in-out mb-1">Oubay El Idrissi</span>
                        <span className="text-[#737E9C] text-sm md:text-lg ">August 25, 2025 · 7 min read · 305 views</span>
                    </div>
                </div>
                <div className="relative z-10 my-8 overflow-hidden lg:my-16">
                    <Image src="/blog-image.png" alt="Hero Image" width={2400} height={1000} loading="lazy"/>
                </div>
            </section>
            <section>
                <div className="grid grid-cols-1 md:grid-cols-3 md:gap-16 pb-16 lg:pb-28">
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