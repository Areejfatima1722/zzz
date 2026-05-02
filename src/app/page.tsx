"use client";
import { useState } from "react";

type PageType = "home" | "jobs" | "companies" | "about" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType, string> ={
    home:"https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    jobs:"https://images.unsplash.com/photo-1556745757-8d76bdb6984b",
    companies:"https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    about:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-blue-100">
      <nav className="flex justify-between p-4 bg-blue-600 text-white">
        <h1>Jobs</h1>
        <div className="flex gap-6">
          {["home","jobs","companies","about","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p as PageType)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-blue-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}