import React from 'react';

const Home = () => {
  return (
    <div dangerouslySetInnerHTML={{ __html: `




<section data-component-name="HERO 1" class="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center min-h-[70vh]" data-sidebar-id="Hero-0">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col-reverse lg:flex-row items-center gap-12">
    <div class="flex-1 text-center lg:text-left animate-slide-in-left">
      <div class="inline-block px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold mb-6">
        🚀 Ready to build your next big idea
      </div>
      <h1 class="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white tracking-tight mb-8 leading-tight">
        Creative Designer <span class="block text-blue-600 dark:text-blue-400">&amp; Developer</span>
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0">
        Hi, I'm Dheeraj. I build modern, scalable web applications and intuitive user interfaces that help businesses grow. 
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        <a href="#contact" class="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          Get in Touch
        </a>
        <a href="#projects" class="px-8 py-4 bg-transparent border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-bold rounded-lg hover:border-gray-900 dark:hover:border-white hover:-translate-y-1 transition-all duration-300">
          View Projects
        </a>
      </div>
    </div>
    <div class="flex-1 relative animate-slide-in-right">
      <div class="absolute inset-0 bg-gradient-to-tr from-blue-100 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl transform rotate-3 scale-105 transition-transform duration-500 hover:rotate-6"></div>
      <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Profile showcase" class="relative rounded-3xl shadow-2xl object-cover h-[400px] sm:h-[500px] w-full">
    </div>
  </div>
</section>
<style>
@keyframes slide-in-left {
  0% { opacity: 0; transform: translateX(-50px); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes slide-in-right {
  0% { opacity: 0; transform: translateX(50px); }
  100% { opacity: 1; transform: translateX(0); }
}
.animate-slide-in-left {
  animation: slide-in-left 1s ease-out forwards;
}
.animate-slide-in-right {
  animation: slide-in-right 1s ease-out forwards;
}
</style>

<section data-component-name="PROJECTS 3" class="relative bg-[#0a0a0a] py-24 px-4 sm:px-6 lg:px-8 font-mono overflow-hidden" data-sidebar-id="Projects-2">
  <div class="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
  <div class="relative z-10 max-w-7xl mx-auto">
    <div class="flex items-center gap-4 mb-4">
      <span class="w-2 h-2 bg-[#22d3ee] shadow-[0_0_8px_#22d3ee] animate-pulse"></span>
      <span class="text-[#22d3ee] text-xs uppercase tracking-[0.3em]">// projects.db</span>
    </div>
    <h2 class="text-4xl sm:text-5xl font-black uppercase tracking-tighter text-white mb-16">SELECTED<br><span class="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">MISSIONS</span></h2>
    <div class="space-y-6">
      <!-- Project Row -->
      <div class="group flex flex-col md:flex-row items-start md:items-center gap-6 border border-[#22d3ee]/10 p-6 hover:border-[#22d3ee]/40 hover:bg-[#22d3ee]/5 transition-all duration-300 cursor-pointer">
        <div class="w-24 h-24 border border-[#22d3ee]/20 rounded overflow-hidden flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&amp;fit=crop&amp;w=200&amp;q=80" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="P1">
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-[#22d3ee] text-xs">01.</span>
            <span class="text-white font-bold text-xl">Analytics Command Center</span>
            <span class="text-xs bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20 px-2 py-0.5">SaaS</span>
          </div>
          <p class="text-zinc-500 text-sm">Real-time analytics platform with live dashboards, predictive modeling, and team workspace.</p>
          <div class="flex flex-wrap gap-2 mt-3">
            <span class="text-xs text-zinc-600 uppercase tracking-wider">React</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">Grafana</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">PostgreSQL</span>
          </div>
        </div>
        <div class="text-[#22d3ee] group-hover:translate-x-2 transition-transform">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </div>
      </div>
      <!-- Project Row 2 -->
      <div class="group flex flex-col md:flex-row items-start md:items-center gap-6 border border-[#a855f7]/10 p-6 hover:border-[#a855f7]/40 hover:bg-[#a855f7]/5 transition-all duration-300 cursor-pointer">
        <div class="w-24 h-24 border border-[#a855f7]/20 rounded overflow-hidden flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&amp;fit=crop&amp;w=200&amp;q=80" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="P2">
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-[#a855f7] text-xs">02.</span>
            <span class="text-white font-bold text-xl">Neural Commerce Engine</span>
            <span class="text-xs bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20 px-2 py-0.5">E-COM</span>
          </div>
          <p class="text-zinc-500 text-sm">AI-powered e-commerce platform with recommendation engine and predictive inventory management.</p>
          <div class="flex flex-wrap gap-2 mt-3">
            <span class="text-xs text-zinc-600 uppercase tracking-wider">Next.js</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">TensorFlow</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">Stripe</span>
          </div>
        </div>
        <div class="text-[#a855f7] group-hover:translate-x-2 transition-transform">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </div>
      </div>
      <!-- Project Row 3 -->
      <div class="group flex flex-col md:flex-row items-start md:items-center gap-6 border border-[#22d3ee]/10 p-6 hover:border-[#22d3ee]/40 hover:bg-[#22d3ee]/5 transition-all duration-300 cursor-pointer">
        <div class="w-24 h-24 border border-[#22d3ee]/20 rounded overflow-hidden flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1507238692062-5a0445d41fac?auto=format&amp;fit=crop&amp;w=200&amp;q=80" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="P3">
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-[#22d3ee] text-xs">03.</span>
            <span class="text-white font-bold text-xl">Cipher Finance Protocol</span>
            <span class="text-xs bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20 px-2 py-0.5">FINTECH</span>
          </div>
          <p class="text-zinc-500 text-sm">DeFi portfolio tracker with real-time chain data, yield optimization, and risk analysis.</p>
          <div class="flex flex-wrap gap-2 mt-3">
            <span class="text-xs text-zinc-600 uppercase tracking-wider">React</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">Web3.js</span>
            <span class="text-zinc-800">·</span>
            <span class="text-xs text-zinc-600 uppercase tracking-wider">Solidity</span>
          </div>
        </div>
        <div class="text-[#22d3ee] group-hover:translate-x-2 transition-transform">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </div>
      </div>
    </div>
  </div>
</section>
` }} />
  );
};

export default Home;