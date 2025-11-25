"use client"
import myImage from "@/app/assets/image-product-desktop.jpg"
import Buttons from "@/components/Buttons";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [toggle, setToggle] =useState()
  return (
   <div>
    <p>Home page</p>
    <Buttons />
    <Link href="/contact">Contact</Link>
    <Image src={myImage} alt="" height={100} width={100} />
   </div>
  );
}
