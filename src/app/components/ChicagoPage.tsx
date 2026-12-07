import { Heart, MapPin, Users, Calendar, Award, ExternalLink } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ContactSection } from "./ContactSection";
import psosLogo from '../../imports/58DE67EF-9F2A-4EBC-801D-9740E0F22DE5.JPG';
import chicagoHeroPhoto from '../../imports/Screenshot_2026-09-25_at_7.46.43_PM_2.png';

import { chicagoMembers } from "../chicagoMembers";

export function ChicagoPage() {
  const achievements = [
    {
      icon: Calendar,
      title: "Founded in 2022",
      description: "The original chapter that started it all"
    },
    {
      icon: Users,
      title: "1000+ Products Donated",
      description: "Making a real impact in our community"
    },
    {
      icon: Award,
      title: "Community Leadership",
      description: "Setting the standard for all future chapters"
    }
  ];

  return (
    <div className="pt-20">
      {/* Full-width Hero Photo */}
      <section className="relative w-full h-[70vh] min-h-[480px] overflow-hidden">
        <ImageWithFallback
          src={chicagoHeroPhoto}
          alt="Project Save Our Skin Chicago chapter event"
          className="w-full h-full object-cover object-top"
        />
        {/* Gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />

        {/* Overlay content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14 text-white">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
              <img src={psosLogo} alt="PSOS Logo" className="w-5 h-5 object-contain rounded-full" />
              <span className="text-white text-sm font-semibold tracking-wide">Founding Chapter</span>
            </div>
            <h1 className="text-5xl md:text-7xl text-white drop-shadow-lg mb-3">
              Chicago, Illinois
            </h1>
            <div className="flex items-center gap-2 text-white/90 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">Chicago, Illinois • Est. 2022</span>
            </div>
            <Button
              className="bg-primary hover:bg-[var(--pink-dark)] text-white px-8 py-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLScnIIefemONCTetjKFt7pnmcMLoK33TONZMcJunQogWtmRv_Q/viewform?usp=header", "_blank")}
            >
              Apply to Join This Chapter
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Chapter intro strip */}
      <section className="py-14 bg-gradient-to-br from-[var(--pink-light)] via-white to-[var(--matcha-light)]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              The birthplace of Project Save Our Skin, where Sophia's vision first became reality.
              Our Chicago chapter continues to lead by example, setting the standard for community
              engagement, skin health education, and meaningful impact.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl mb-6 text-gradient">Chapter Leadership</h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Meet the Chicago Medical Campus team.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {chicagoMembers.map((member) => (
                <Card key={member.name} className="border-pink-100 p-6">
                  <div className="mb-5 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-pink-100">
                    <span className="text-3xl font-bold text-primary" aria-hidden="true">
                      {member.name.split(" ").map((name) => name[0]).join("")}
                    </span>
                  </div>
                  <h3 className="mb-2 text-xl text-gray-800">{member.name}</h3>
                  <p className="mb-4 font-semibold text-primary">{member.role}</p>
                  <p className="leading-relaxed text-gray-600">{member.background}</p>
                  {"studies" in member && <p className="mt-2 text-gray-600">{member.studies}</p>}
                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    Favorite skincare product
                    <span className="mt-1 block text-gray-800">{member.favoriteProduct}</span>
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Achievements */}
      <section className="py-20 bg-gradient-to-br from-[var(--pink-light)] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl mb-6 text-gradient">Chapter Achievements</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Milestones and accomplishments that define our founding chapter.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {achievements.map((achievement, index) => (
                <Card key={index} className="p-6 text-center border-pink-100 hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-[var(--matcha-light)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="mb-3 text-gray-800">{achievement.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{achievement.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl mb-6 text-gradient">Our Programs</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Community-focused initiatives that make a real difference.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-[var(--pink-light)] to-[var(--matcha-light)] rounded-2xl p-8 md:p-12">
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-xl shadow-sm">
                  <h4 className="mb-3 text-gray-800">Community Outreach</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Regular visits to farmers markets, community centers, and public spaces to provide 
                    skin health education and sun safety awareness programs.
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-xl shadow-sm">
                  <h4 className="mb-3 text-gray-800">Product Donation Drives</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Organizing collection and distribution of essential skincare products to local 
                    shelters and community organizations serving marginalized populations. We've donated 
                    over 1000+ products to our community!
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-xl shadow-sm">
                  <h4 className="mb-3 text-gray-800">Educational Workshops</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Interactive sessions teaching proper skincare routines, sun protection, and 
                    early detection techniques for skin cancer prevention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}