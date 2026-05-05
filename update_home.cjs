const fs = require('fs');

let content = fs.readFileSync("client/src/pages/Home.tsx", "utf8");

// 1. Add video import
content = content.replace('import ingredientsImg from "@assets/generated_images/dark_marble_food_ingredients.png";', 
                          'import ingredientsImg from "@assets/generated_images/dark_marble_food_ingredients.png";\nimport adCampaignVideo from "@assets/AD_CAMPAIGN_1776329930482.MP4";');

// 2. Update Hero Section
const hero_old = `      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={chefHeroImg} 
            alt="Chef Plating" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center mt-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeInUp} className="font-serif text-6xl md:text-8xl lg:text-9xl font-medium text-white mb-6 tracking-tight">
              Savorra
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light mb-10 leading-relaxed mt-24">
              Private chef meal plans, <span className="text-primary font-medium italic">cooked in your home.</span><br />
              <span className="text-primary italic font-serif mt-2 block">By Kusineras — a women-led collective.</span>
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="mt-12 mb-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">
                  <Calendar size={20} />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">You Choose the Plan</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">
                  <div className="font-serif italic text-xl">S</div>
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">We Cook in Your Home</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary">
                  <Star size={20} />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">Fresh Meals All Week</p>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="mt-8">
              <a href="#about">
                <Button size="lg" className="bg-primary text-black hover:bg-white hover:text-black text-lg px-8 py-6 font-medium tracking-wide transition-all shadow-xl hover:shadow-primary/20">
                  Book Your Weekly Chef
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
          <ArrowRight className="rotate-90 w-6 h-6" />
        </div>
      </section>`;

const hero_new = `      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={chefHeroImg} 
            alt="Chef Plating" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center mt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeInUp} className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-white mb-8 tracking-tight max-w-5xl mx-auto leading-[1.1]">
              Custom Meals <span className="text-primary italic font-light whitespace-nowrap">Cooked in Your Home</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-white/80 max-w-2xl mx-auto font-light mb-12 leading-relaxed">
              We plan, shop, cook, and clean—so you come home to a fridge full of personalized, ready-to-eat meals.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="https://tally.so/r/GxpExL" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-primary text-black hover:bg-white hover:text-black hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(196,155,99,0.4)] text-base md:text-lg px-8 py-7 font-medium tracking-wide transition-all duration-300 rounded-xl">
                  Book Your First Cook Day
                </Button>
              </a>
              <a href="#video">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl text-base md:text-lg px-8 py-7 font-medium tracking-wide transition-all duration-300 rounded-xl backdrop-blur-sm">
                  See How It Works
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
          <ArrowRight className="rotate-90 w-6 h-6" />
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 bg-black border-y border-white/5 overflow-hidden" id="video">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">See How It <span className="text-primary italic">Works</span></h2>
            <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">Experience the luxury of coming home to a private chef and a fridge full of personalized, ready-to-eat meals.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_-20px_rgba(196,155,99,0.15)] group bg-muted"
          >
            <video 
              src={adCampaignVideo} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>`;

content = content.replace(hero_old, hero_new);

// 3. Update Process / How It Works
const process_old = `      {/* How It Works */}
      <section className="py-20 px-4" id="how-it-works">
        <div className="container mx-auto max-w-4xl">
           <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-center mb-20"
           >
             <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">The Process</h2>
             <Separator className="w-24 bg-primary mx-auto h-0.5" />
           </motion.div>

           <div className="space-y-12">
             {[
               { num: "01", title: "Choose Your Package", desc: "Select the plan that fits your household and lifestyle." },
               { num: "02", title: "Quick Call", desc: "We discuss your meal preferences and any dietary needs." },
               { num: "03", title: "Menu & Ingredients", desc: "We plan the menu and shop for fresh ingredients." },
               { num: "04", title: "Cooking in Your Home", desc: "Meals are cooked, portioned, and labeled in your kitchen. Full clean-up included." },
               { num: "05", title: "Enjoy Stress-Free Meals", desc: "Relish your week with fresh, delicious, and thoughtful meals without any hassle." }
             ].map((step, index) => (
               <motion.div 
                 key={index}
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: index * 0.1 }}
                 className="flex items-start md:items-center gap-6 group"
               >
                 <div className="text-5xl md:text-7xl font-serif text-white/5 group-hover:text-primary/20 transition-colors font-bold">
                   {step.num}
                 </div>
                 <div>
                   <h3 className="text-2xl font-serif text-white mb-2">{step.title}</h3>
                   <p className="text-muted-foreground">{step.desc}</p>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>`;

const process_new = `      {/* How It Works */}
      <section className="py-32 px-4 bg-background border-t border-white/5" id="how-it-works">
        <div className="container mx-auto max-w-6xl">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-24"
           >
             <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">How It <span className="text-primary italic">Works</span></h2>
             <Separator className="w-24 bg-primary mx-auto h-0.5 opacity-50" />
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { num: "01", title: "Tell us your preferences", desc: "Share your dietary goals, allergies, budget, and flavor profiles." },
               { num: "02", title: "We create your custom menu", desc: "Our chefs design a bespoke weekly menu specifically for your household." },
               { num: "03", title: "We shop & cook in your home", desc: "We source the freshest ingredients and cook right in your kitchen." },
               { num: "04", title: "We clean everything", desc: "We portion your meals, label them, and leave your kitchen spotless." }
             ].map((step, index) => (
               <motion.div 
                 key={index}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: index * 0.1 }}
                 className="bg-card p-10 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-all duration-500 group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
               >
                 <div className="text-5xl md:text-6xl font-serif text-white/10 group-hover:text-primary/30 transition-colors font-bold mb-8">
                   {step.num}
                 </div>
                 <h3 className="text-xl font-serif text-white mb-4 group-hover:text-primary transition-colors">{step.title}</h3>
                 <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
               </motion.div>
             ))}
           </div>
        </div>
      </section>`;

content = content.replace(process_old, process_new);

// 4. Update Sample Menus
const menus_old = `      {/* Sample Weekly Menu */}
      <section className="py-20 bg-black border-t border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Sample <span className="text-primary italic">Weekly Menu</span></h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">A glimpse of what your week could look like. Every menu is strictly customized to your dietary preferences and goals.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { day: "Monday", meals: ["Steak & Quinoa Bowl", "Roasted Tomato Basil Soup", "Chia Seed Pudding"] },
              { day: "Tuesday", meals: ["Miso Glazed Salmon", "Classic Caesar Salad with Farm Egg", "Matcha Green Tea"] },
              { day: "Wednesday", meals: ["Beef Salpicao", "Shrimp & Mango Ceviche", "Fresh Berries"] },
              { day: "Thursday", meals: ["Truffle Mushroom Pasta", "Mediterranean Hummus Plate", "Dark Chocolate Bites"] },
              { day: "Friday", meals: ["Herb-Crusted Chicken", "Balsamic Roasted Veggies", "Lemon Tartlet"] }
            ].map((dayMenu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 border border-white/5 bg-background/50 hover:border-primary/30 transition-all rounded-2xl group flex flex-col h-full"
              >
                <div className="text-primary font-serif italic text-2xl mb-6 group-hover:scale-105 transition-transform origin-left border-b border-white/5 pb-4">{dayMenu.day}</div>
                <ul className="space-y-4 flex-1">
                  {dayMenu.meals.map((meal, mIdx) => (
                    <li key={mIdx} className="text-white/80 font-light text-sm flex items-start gap-3">
                      <span className="text-primary mt-1 text-[8px] uppercase tracking-widest block shrink-0">0{mIdx + 1}</span>
                      <span className="leading-tight">{meal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>`;

const menus_new = `      {/* Sample Curated Menus */}
      <section className="py-32 bg-black border-t border-white/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Sample <span className="text-primary italic">Curated Menus</span></h2>
            <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">Every client is unique. Here are examples of how we tailor our meal plans to different lifestyles.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { type: "Busy Professional", desc: "Optimized for long workdays.", meals: ["Garlic Butter Salmon", "Chicken Teriyaki Bowls", "Roasted Vegetable Quinoa"] },
              { type: "Fitness Focused", desc: "Macro-calculated for performance.", meals: ["High-Protein Chicken Meals", "Low-Carb Beef Bowls", "Egg White Breakfast Wraps"] },
              { type: "Family Plan", desc: "Approachable, crowd-pleasing flavors.", meals: ["Kid-Friendly Pasta", "Grilled Chicken with Veggies", "Healthy Energy Snacks"] }
            ].map((menu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 border border-white/5 bg-background/30 hover:bg-background/80 hover:border-primary/30 transition-all duration-500 rounded-[2.5rem] group flex flex-col h-full hover:-translate-y-2 hover:shadow-[0_15px_40px_-10px_rgba(196,155,99,0.15)]"
              >
                <div className="mb-10 border-b border-white/5 pb-8">
                  <h3 className="text-primary font-serif italic text-3xl mb-3 group-hover:scale-105 transition-transform origin-left">{menu.type}</h3>
                  <p className="text-muted-foreground text-sm">{menu.desc}</p>
                </div>
                <ul className="space-y-6 flex-1">
                  {menu.meals.map((meal, mIdx) => (
                    <li key={mIdx} className="text-white/90 font-light text-base flex items-start gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0 group-hover:bg-primary transition-colors" />
                      <span className="leading-relaxed">{meal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>`;

content = content.replace(menus_old, menus_new);

// 5. Update Contact CTA
const cta_old = `      {/* Contact CTA */}
      <section className="py-20 bg-primary text-black text-center px-4" id="contact">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-medium mb-6">Ready to Eat Better?</h2>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto text-black/80">
            Message us today to book your meal plan. Limited monthly slots available.
          </p>
          <a href="https://tally.so/r/GxpExL" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-black text-white hover:bg-white hover:text-black border-2 border-black h-16 px-10 text-lg transition-all duration-300">
              Start In-Home Meal Plan
            </Button>
          </a>
        </div>
      </section>`;

const cta_new = `      {/* Final CTA Section */}
      <section className="py-32 bg-primary text-black text-center px-4 relative overflow-hidden" id="contact">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-serif font-medium mb-8 tracking-tight text-black">Ready to Stop Worrying <br className="hidden md:block"/>About Meals?</h2>
            <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto text-black/80 leading-relaxed">
              Let us handle everything—from planning to cleanup.
            </p>
            <a href="https://tally.so/r/GxpExL" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-black text-white hover:bg-white hover:text-black hover:scale-105 border-2 border-black hover:border-white shadow-2xl h-16 md:h-20 px-12 md:px-16 text-lg md:text-xl uppercase tracking-[0.2em] font-bold transition-all duration-500 rounded-2xl">
                Book Your First Cook Day
              </Button>
            </a>
          </motion.div>
        </div>
      </section>`;

content = content.replace(cta_old, cta_new);

// Add smooth hover effects to main links / Nav
const nav_old = `<Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-black transition-all px-6">`;
const nav_new = `<Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(196,155,99,0.3)] transition-all duration-300 px-6 rounded-xl">`;
content = content.replace(nav_old, nav_new);

// Add Sticky CTA Button for mobile
const sticky_cta = `      {/* Floating Book Now */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-xl border-t border-white/10 z-[90] md:hidden">
        <a href="https://tally.so/r/GxpExL" target="_blank" rel="noopener noreferrer">
          <Button className="w-full bg-primary text-black hover:bg-white text-sm uppercase tracking-widest font-bold h-14 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95">
            Book Now
          </Button>
        </a>
      </div>`;

// Remove old floating calendar to replace with Sticky CTA 
const calendar_old = `        {/* Floating Book Now */}
        <a href="https://tally.so/r/GxpExL" target="_blank" rel="noopener noreferrer">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 bg-primary text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-white transition-all group"
          >
            <Calendar size={24} className="group-hover:-rotate-12 transition-transform" />
          </motion.button>
        </a>`;

content = content.replace(calendar_old, sticky_cta);

fs.writeFileSync("client/src/pages/Home.tsx", content);
