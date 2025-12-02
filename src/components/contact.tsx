import React, { useState } from "react";

// Assure-toi que ces fichiers existent bien dans /src/images
import beni from "../images/DGI.jpg";
import benis from "../images/logo.jpg";
import didier from "../images/dehors.jpg";
import lucie from "../images/env.jpg";
import glody from "../images/ddr.jpeg";

import {
  Target,
  Eye,
  Users,
  Award,
  Heart,
  CheckCircle,
  Star,
  Globe,
  X,
  Mail,
} from "lucide-react";

const APropos = () => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const values = [
    {
      icon: Star,
      title: "Hospitalité 5 Étoiles",
      description:
        "Nous offrons un service exceptionnel où chaque détail compte, pour garantir un séjour inoubliable.",
    },
    {
      icon: Heart,
      title: "Confort & Bien-être",
      description:
        "Nos chambres sont conçues pour offrir une expérience de repos absolu dans un cadre raffiné.",
    },
    {
      icon: Users,
      title: "Service Personnalisé",
      description:
        "Notre équipe anticipe vos besoins et vous accompagne pour rendre votre séjour unique.",
    },
    {
      icon: Globe,
      title: "Accessibilité",
      description:
        "Nous accueillons des voyageurs du monde entier avec des services adaptés à toutes les cultures.",
    },
  ];

  const teamMembers = [
    {
      name: "Prof. Guy Pascal NGOMA PHANZU",
      role: "Directeur Général",
      image: beni,
      bio: "",
    },
    {
      name: "Mr Yannick",
      role: "Gestionnaire du site",
      image: didier,
      bio: "",
    },
    {
      name: "Migabo",
      role: "Responsable Réservation",
      image: lucie,
      bio: "",
    },
    {
      name: "Didier Lushaka",
      role: "IT",
      image: glody,
      bio: "",
    },
  ];

  const achievements = [
    { number: "15,000+", label: "Clients satisfaits", icon: Users },
    { number: "250+", label: "Chambres & suites", icon: Award },
    { number: "150+", label: "Évènements organisés", icon: Star },
    { number: "99%", label: "Taux de satisfaction", icon: CheckCircle },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Message envoyé !\n\nNom : ${formData.nom}\nEmail : ${formData.email}\nSujet : ${formData.sujet}\nMessage : ${formData.message}`
    );
    setFormData({ nom: "", email: "", sujet: "", message: "" });
    setShowContactModal(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="space-y-6 text-center">
            <h1 className="text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
              À propos de
              <span className="text-blue-600"> KIMPOKO LODGE</span>
            </h1>
            <p className="max-w-3xl mx-auto text-xl leading-relaxed text-gray-600">
              Depuis plus de 1 ans, nous offrons un service hôtelier haut de
              gamme, alliant élégance, confort et hospitalité d’exception.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-blue-600" />
                  <h2 className="text-3xl font-bold text-gray-900">
                    Notre Mission
                  </h2>
                </div>
                <p className="text-lg leading-relaxed text-gray-600">
                  Offrir une expérience hôtelière luxueuse dans un cadre
                  chaleureux, raffiné et sécurisé.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Eye className="w-8 h-8 text-green-600" />
                  <h2 className="text-3xl font-bold text-gray-900">
                    Notre Vision
                  </h2>
                </div>
                <p className="text-lg leading-relaxed text-gray-600">
                  Devenir la référence des hôtels de luxe en RDC grâce à un
                  service premium et des infrastructures modernes.
                </p>
              </div>
            </div>

            <div className="relative">
              <img
                src={benis}
                className="object-cover w-full shadow-xl h-96 rounded-2xl"
              />
              <div className="absolute p-6 text-white bg-blue-600 shadow-lg -bottom-6 -left-6 rounded-xl">
                <div className="text-center">
                  <p className="text-2xl font-bold">5★</p>
                  <p className="text-sm opacity-90">Service Premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">
              Nos Valeurs
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="p-8 text-center transition-all duration-300 transform bg-white rounded-xl hover:shadow-lg hover:scale-105"
                >
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">
              Notre Équipe
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center cursor-pointer group">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="object-cover w-48 h-48 mx-auto transition-transform duration-300 rounded-full shadow-lg group-hover:scale-105"
                  />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="mb-3 font-semibold text-blue-600">
                  {member.role}
                </p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Contact Button */}
          <div className="mt-20 text-center">
            <button
              onClick={() => setShowContactModal(true)}
              className="px-8 py-4 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105"
            >
              <Mail className="inline-block w-5 h-5 mr-2" />
              Nous contacter
            </button>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative w-full max-w-lg p-8 bg-white shadow-xl rounded-2xl">
            <button
              onClick={() => setShowContactModal(false)}
              className="absolute text-gray-500 top-4 right-4 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
              Contactez-nous
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block mb-1 text-gray-700">Nom</label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Sujet</label>
                <input
                  type="text"
                  value={formData.sujet}
                  onChange={(e) =>
                    setFormData({ ...formData, sujet: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default APropos;
