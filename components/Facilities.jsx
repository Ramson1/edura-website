"use client";

import React from "react";
import { useSettings } from "../lib/useSettings";
import { settingFileUrl } from "../lib/supabaseClient";
import { RiBuildingLine } from "react-icons/ri";

// Facilities grid fed by edura_settings.facilitiesContent [{image, heading, content}].
export default function Facilities() {
  const { settings } = useSettings();
  const seededFacilities = [
    { image: "/site/images/Students_collaborating_on_engine…_08df6055.jpg", heading: "Innovation Workroom", content: "Cutting-edge STEM maker space with 3D printers, robotics and laser cutters." },
    { image: "/site/images/Students_researching_in_school_l…_4b625521.jpg", heading: "Library & Learning Commons", content: "Double-height atrium with designer study pods and acoustic wood paneling." },
    { image: "/site/images/Sports_complex_with_football_pitch_77be622d.jpg", heading: "Sports & Playground", content: "FIFA-standard turf pitch, Olympic track and shaded playground." },
    { image: "/site/images/Students_painting_in_art_studio_4ae7d7c8.jpg", heading: "Art & Creative Studio", content: "Professional drafting tables, pottery wheels and gallery-style displays." },
    { image: "/site/images/Students_learning_coding_in_labo…_01fc9b7e.jpg", heading: "ICT / Computer Lab", content: "Latest iMacs, smartboards and ergonomic workstations." },
    { image: "/site/images/Students_conducting_chemistry_ex…_0e3f558b.jpg", heading: "Science Laboratory", content: "University-grade chemistry lab with fume hoods and digital microscopes." },
  ];
  const facilities = (settings?.facilitiesContent && settings.facilitiesContent.length)
    ? settings.facilitiesContent
    : seededFacilities;

  return (
    <section id="facilities" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="section-title text-center">Our facilities</h2>
        <p className="section-sub mx-auto text-center">
          Empowering our students with the best resources for a holistic experience.
        </p>

        {facilities.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {facilities.map((f, i) => (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition bg-white"
              >
                <div className="h-44 overflow-hidden bg-brand-soft">
                  {f.image ? (
                    <img
                      src={settingFileUrl(f.image)}
                      alt={f.heading}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-light text-4xl">
                      <RiBuildingLine />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-extrabold text-gray-900">{f.heading}</h3>
                  <p className="text-sm text-gray-600 mt-1.5 line-clamp-3">{f.content}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 mt-10">Facility photos coming soon.</p>
        )}
      </div>
    </section>
  );
}
