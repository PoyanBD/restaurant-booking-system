import { Leaf, Heart, Award, Users, ChefHat, Sprout } from 'lucide-react';

export default function About() {
  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-br from-brand-50 to-sage-50 dark:from-gray-900 dark:to-gray-950 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Founded in 2018, Harvest Table was born from a simple belief: great food starts with great ingredients, 
              and great meals create lasting memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-4">Farm to Table, Always</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                We partner with over 30 local farms and artisans within a 50-mile radius of Portland. Every ingredient 
                is carefully selected for quality, freshness, and sustainability. Our chefs work directly with farmers 
                to design menus that celebrate each season's bounty.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                From the first bite to the last, every dish at Harvest Table tells the story of the land, the farmer, 
                and the craft that brings it all together.
              </p>
            </div>
            <div className="bg-brand-100 dark:bg-brand-900/20 rounded-2xl p-8 flex items-center justify-center h-64 md:h-80">
              <div className="text-center">
                <Leaf className="w-16 h-16 text-brand-500 mx-auto mb-4" />
                <p className="font-serif text-2xl text-brand-700 dark:text-brand-400">100% Locally Sourced</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              { icon: ChefHat, title: 'Expert Chefs', desc: 'Our culinary team brings decades of fine dining experience from around the world.' },
              { icon: Sprout, title: 'Sustainable Practices', desc: 'Zero-waste kitchen, composting, and partnerships with eco-conscious suppliers.' },
              { icon: Heart, title: 'Community First', desc: 'We donate 5% of profits to local food banks and culinary education programs.' },
              { icon: Award, title: 'Award Winning', desc: 'Named Portland\'s Best Farm-to-Table Restaurant three years running.' },
              { icon: Users, title: 'Warm Hospitality', desc: 'Every guest is family. We create experiences, not just meals.' },
              { icon: Leaf, title: 'Seasonal Menus', desc: 'Our menu evolves with the seasons, ensuring peak freshness and flavor.' },
            ].map((item, i) => (
              <div key={i} className="card hover:shadow-md transition-shadow">
                <item.icon className="w-8 h-8 text-brand-500 mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-sage-600 dark:bg-sage-800 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-white mb-4">Join Our Table</h2>
            <p className="text-sage-100 max-w-2xl mx-auto mb-6">
              Whether it's a casual lunch, a romantic dinner, or a special celebration, 
              we'd love to welcome you to the Harvest Table family.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
