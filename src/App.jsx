



Pasted text(2).txt
Document
i want to run this code in vsc 

This is a React + Tailwind component, so you’ll need a React project in Visual Studio Code to run it. 


Step 1 — Install Required Software
Install:

Node.js

Visual Studio Code

After installing, check versions in terminal:

node -v
npm -v
Step 2 — Create React App
Open terminal in VS Code:

npm create vite@latest bombay-oven
Choose:

React
JavaScript
Then:

cd bombay-oven
npm install
Step 3 — Install Tailwind CSS
Run:

npm install tailwindcss @tailwindcss/vite
Step 4 — Configure Vite
Open:

vite.config.js
Replace everything with:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
Step 5 — Add Tailwind Import
Open:

src/index.css
Remove everything and paste:

@import "tailwindcss";
Step 6 — Add Your Code
Open:

src/App.jsx
Delete everything inside and paste your full code from the file. 


Step 7 — Run the Website
In terminal:

npm run dev
You’ll get something like:

Local: http://localhost:5173/
Open it in browser.

Folder Structure
Your project should look like:

bombay-oven/
│
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── node_modules/
If You Get Errors
Error: React not found
Run:

npm install react react-dom
Error: Tailwind classes not working
Restart server:

npm run dev
Bonus Improvement
Replace the placeholder “Dessert Preview” box with real images:

<img
  src="IMAGE_URL"
  alt={item.title}
  className="h-52 w-full object-cover rounded-2xl mb-6"
/>
Your website design already looks premium and modern with dark luxury styling and café aesthetics.


image(27).png

After opening the bombay-oven folder in Visual Studio Code, look at the left sidebar Explorer.

You should see:

bombay-oven
 └─ src
     └─ App.jsx
If you don’t see it:
Click the small arrow beside:

src
Then click:

App.jsx
Quick shortcut
Press:

Ctrl + P
Then type:

App.jsx
and press Enter.

If the folder is still not visible
You probably haven’t opened the project folder yet.

Click:

Open Folder
Then select:

C:\Users\meeth\bombay-oven
After opening it, the src/App.jsx file will appear automatically.


not there 

That means the project folder was not opened correctly.

Do this exactly:

Step 1 — Stop the Running Server
In terminal press:

Ctrl + C
Step 2 — Open Correct Folder
Click:

File → Open Folder
Then go to:

C:\Users\meeth\
You should see a folder named:

bombay-oven
Select it and click:

Select Folder
Step 3 — Now You Will See This
Left sidebar should become:

bombay-oven
 ├─ node_modules
 ├─ public
 ├─ src
 │   ├─ App.jsx
 │   ├─ main.jsx
 │   └─ index.css
 ├─ package.json
 └─ vite.config.js
Step 4 — If src Exists but App.jsx Doesn't
Right click on:

src
Then:

New File
Name it:

App.jsx
Then paste your full code there. 



image(28).png

Perfect — you found App.jsx ✅

Now do this:

1. Select Everything in App.jsx
Press:

Ctrl + A
Then:

Backspace
2. Paste Your Full Website Code
Paste the complete code you shared earlier. 


Then save:

Ctrl + S
3. Open index.css
Click:

src → index.css
Delete everything and paste:

@import "tailwindcss";
Save it.

4. Install Tailwind
Open terminal:

Terminal → New Terminal
Run:

npm install tailwindcss @tailwindcss/vite
5. Open vite.config.js
Replace everything with:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
⚠️ IMPORTANT:

In your earlier setup I accidentally gave one wrong import.

Correct import is:

import tailwindcss from '@tailwindcss/vite'
So final correct file should be:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
Save it.

6. Run Project
In terminal:

npm run dev
Then open:

http://localhost:5173
Your premium café website should now work 🔥


export default function TheBombayOvenWebsite() {
const menuItems = [
{
title: 'Bombay Chocolate Truffle',
desc: 'Rich dark chocolate layered with premium cream.',
price: '₹399',
},
{
title: 'Masala Chai Cheesecake',
desc: 'Fusion dessert inspired by authentic Indian chai flavors.',
price: '₹299',
},
{
title: 'Saffron Tres Leches',
desc: 'Creamy saffron milk cake with luxury presentation.',
price: '₹349',
},
];

const testimonials = [
{
name: 'Aarav Mehta',
text: 'The aesthetic, the desserts, the coffee — everything feels premium.',
},
{
name: 'Riya Kapoor',
text: 'Best café vibes in town. Their cheesecake is unforgettable.',
},
{
name: 'Neha Sharma',
text: 'Perfect place for celebrations and Instagram-worthy moments.',
},
];

return (

{/* Navbar */}



THE BOMBAY OVEN


      <div className="hidden md:flex gap-8 text-sm uppercase tracking-wide">
        <a href="#about" className="hover:text-[#C8A96B] transition">
          About
        </a>
        <a href="#menu" className="hover:text-[#C8A96B] transition">
          Menu
        </a>
        <a href="#experience" className="hover:text-[#C8A96B] transition">
          Experience
        </a>
        <a href="#contact" className="hover:text-[#C8A96B] transition">
          Contact
        </a>
      </div>
    </div>
  </nav>

  {/* Hero Section */}
  <section className="relative h-screen flex items-center justify-center text-center px-6">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>

    <div className="relative z-10 max-w-4xl">
      <p className="uppercase tracking-[8px] text-[#C8A96B] text-sm mb-4">
        Premium Bakery Café
      </p>

      <h1 className="text-5xl md:text-8xl font-black leading-tight mb-6">
        Warmth.
        <br />
        Taste.
        <br />
        Bombay.
      </h1>

      <p className="text-lg md:text-xl text-[#d9cdbf] max-w-2xl mx-auto leading-relaxed mb-8">
        A modern Indian bakery café blending handcrafted desserts,
        luxurious aesthetics, and unforgettable café experiences.
      </p>

      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button className="px-8 py-4 bg-[#C8A96B] text-black rounded-full font-semibold hover:scale-105 transition duration-300">
          Explore Menu
        </button>

        <button className="px-8 py-4 border border-[#C8A96B] rounded-full hover:bg-[#C8A96B] hover:text-black transition duration-300">
          Book a Table
        </button>
      </div>
    </div>
  </section>

  {/* About */}
  <section
    id="about"
    className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center"
  >
    <div>
      <p className="uppercase tracking-[5px] text-[#C8A96B] mb-4 text-sm">
        About Us
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
        Crafted with
        <span className="text-[#C8A96B]"> Soul & Style</span>
      </h2>

      <p className="text-[#d9cdbf] text-lg leading-relaxed mb-6">
        The Bombay Oven is designed to bring together premium desserts,
        modern café culture, and the emotional warmth of Indian
        hospitality.
      </p>

      <p className="text-[#d9cdbf] text-lg leading-relaxed">
        Every dessert is handcrafted with aesthetic presentation,
        high-quality ingredients, and flavors inspired by the vibrant
        culture of Bombay.
      </p>
    </div>

    <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#C8A96B]/20">
      <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
        alt="Cafe"
        className="w-full h-[600px] object-cover hover:scale-105 transition duration-700"
      />
    </div>
  </section>

  {/* Menu Section */}
  <section id="menu" className="bg-[#171717] py-28 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[5px] text-[#C8A96B] mb-4 text-sm">
          Signature Menu
        </p>

        <h2 className="text-4xl md:text-6xl font-bold">
          Freshly Baked Luxury
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-[#1f1f1f] rounded-3xl p-8 border border-[#C8A96B]/10 hover:border-[#C8A96B]/40 hover:-translate-y-2 transition duration-300"
          >
            <div className="h-52 rounded-2xl bg-[#2a2a2a] mb-6 flex items-center justify-center text-[#C8A96B] text-lg">
              Dessert Preview
            </div>

            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

            <p className="text-[#c7bbad] leading-relaxed mb-6">
              {item.desc}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-[#C8A96B] text-xl font-bold">
                {item.price}
              </span>

              <button className="px-5 py-2 rounded-full border border-[#C8A96B] hover:bg-[#C8A96B] hover:text-black transition">
                Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Experience */}
  <section
    id="experience"
    className="max-w-7xl mx-auto px-6 py-28"
  >
    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-[#171717] p-10 rounded-3xl border border-[#C8A96B]/10">
        <h3 className="text-3xl font-bold mb-4 text-[#C8A96B]">01</h3>
        <h4 className="text-2xl font-semibold mb-4">Premium Desserts</h4>
        <p className="text-[#c7bbad] leading-relaxed">
          Crafted with premium ingredients and luxurious presentation.
        </p>
      </div>

      <div className="bg-[#171717] p-10 rounded-3xl border border-[#C8A96B]/10">
        <h3 className="text-3xl font-bold mb-4 text-[#C8A96B]">02</h3>
        <h4 className="text-2xl font-semibold mb-4">Instagram Aesthetic</h4>
        <p className="text-[#c7bbad] leading-relaxed">
          Every corner designed for memorable café experiences.
        </p>
      </div>

      <div className="bg-[#171717] p-10 rounded-3xl border border-[#C8A96B]/10">
        <h3 className="text-3xl font-bold mb-4 text-[#C8A96B]">03</h3>
        <h4 className="text-2xl font-semibold mb-4">Bombay Culture</h4>
        <p className="text-[#c7bbad] leading-relaxed">
          Inspired by the warmth, flavor, and spirit of modern India.
        </p>
      </div>
    </div>
  </section>

  {/* Testimonials */}
  <section className="bg-[#171717] py-28 px-6">
    <div className="max-w-7xl mx-auto text-center">
      <p className="uppercase tracking-[5px] text-[#C8A96B] mb-4 text-sm">
        Testimonials
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mb-16">
        Loved by Everyone
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-[#1f1f1f] p-8 rounded-3xl border border-[#C8A96B]/10"
          >
            <p className="text-[#d9cdbf] leading-relaxed mb-6 italic">
              “{item.text}”
            </p>

            <h4 className="text-[#C8A96B] font-semibold">
              {item.name}
            </h4>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA */}
  <section className="py-32 px-6 text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
        Every Celebration
        <br />
        Deserves Something Sweet.
      </h2>

      <p className="text-[#d9cdbf] text-lg mb-10 leading-relaxed">
        Order handcrafted cakes, desserts, and café specials designed to
        make moments unforgettable.
      </p>

      <button className="px-10 py-5 bg-[#C8A96B] text-black rounded-full font-bold hover:scale-105 transition duration-300">
        Order Now
      </button>
    </div>
  </section>

  {/* Contact */}
  <section
    id="contact"
    className="bg-[#171717] py-28 px-6 border-t border-[#C8A96B]/10"
  >
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
      <div>
        <p className="uppercase tracking-[5px] text-[#C8A96B] mb-4 text-sm">
          Visit Us
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mb-8">
          Let’s Bake
          <span className="text-[#C8A96B]"> Memories</span>
        </h2>

        <div className="space-y-4 text-[#d9cdbf] text-lg">
          <p>📍 Mumbai, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉ hello@thebombayoven.com</p>
          <p>⏰ Open Daily — 9AM to 11PM</p>
        </div>
      </div>

      <div className="bg-[#1f1f1f] p-8 rounded-3xl border border-[#C8A96B]/10">
        <input
          placeholder="Your Name"
          className="w-full bg-[#111111] border border-[#333] rounded-2xl px-5 py-4 mb-5 outline-none focus:border-[#C8A96B]"
        />

        <input
          placeholder="Your Email"
          className="w-full bg-[#111111] border border-[#333] rounded-2xl px-5 py-4 mb-5 outline-none focus:border-[#C8A96B]"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full bg-[#111111] border border-[#333] rounded-2xl px-5 py-4 mb-5 outline-none focus:border-[#C8A96B]"
        ></textarea>

        <button className="w-full py-4 rounded-2xl bg-[#C8A96B] text-black font-bold hover:scale-[1.02] transition duration-300">
          Send Message
        </button>
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="py-8 text-center border-t border-[#C8A96B]/10 text-[#a89c8e] text-sm">
    © 2026 The Bombay Oven — Crafted with warmth & premium taste.
  </footer>
</div>
);
}


Close
