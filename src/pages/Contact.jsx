import { useState, useRef } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [language, setLanguage] = useState("en");
  const [listeningField, setListeningField] = useState("");

  const recognitionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // TRANSLATIONS
  const translations = {
    en: {
      formLabel: "SEND US A MESSAGE",
      formTitle: "CONTACT",
      formTitleHighlight: "FORM",

      name: "Your Name *",
      namePlaceholder: "Enter your name",

      email: "Email Address *",
      emailPlaceholder: "Enter your email",

      phone: "Phone Number *",
      phonePlaceholder: "Enter your phone number",

      subject: "Subject *",
      subjectPlaceholder: "What is your enquiry about?",

      message: "Your Message *",
      messagePlaceholder: "Tell us about your project...",

      submit: "SEND MESSAGE →",
      note: "Your message will open in WhatsApp for sending.",

      mic: "Speak now...",
      micStart: "Start voice typing",
      micError: "Voice typing is not supported in this browser.",
      micPermission: "Please allow microphone permission.",
    },

    hi: {
      formLabel: "हमें अपना संदेश भेजें",
      formTitle: "संपर्क",
      formTitleHighlight: "फॉर्म",

      name: "आपका नाम *",
      namePlaceholder: "अपना नाम लिखें",

      email: "ईमेल पता *",
      emailPlaceholder: "अपना ईमेल लिखें",

      phone: "मोबाइल नंबर *",
      phonePlaceholder: "अपना मोबाइल नंबर लिखें",

      subject: "विषय *",
      subjectPlaceholder: "आप किस बारे में पूछना चाहते हैं?",

      message: "आपका संदेश *",
      messagePlaceholder: "अपने प्रोजेक्ट के बारे में बताएं...",

      submit: "संदेश भेजें →",
      note: "आपका संदेश भेजने के लिए WhatsApp खुलेगा।",

      mic: "अब बोलें...",
      micStart: "बोलकर लिखें",
      micError: "इस ब्राउज़र में Voice Typing सपोर्ट नहीं करता।",
      micPermission: "कृपया माइक्रोफोन की अनुमति दें।",
    },
  };

  const t = translations[language];

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // VOICE TYPING
  const startListening = (field) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(t.micError);
      return;
    }

    // Stop previous recognition
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognitionRef.current = recognition;
    setListeningField(field);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      setFormData((prev) => ({
        ...prev,
        [field]: prev[field] ? prev[field] + " " + transcript : transcript,
      }));
    };

    recognition.onerror = (event) => {
      console.log("Speech recognition error:", event.error);

      if (event.error === "not-allowed") {
        alert(t.micPermission);
      }
    };

    recognition.onend = () => {
      setListeningField("");
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch (error) {
      console.log(error);
      setListeningField("");
    }
  };

  // WHATSAPP SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "919009968099";

    const whatsappMessage = `Hello Aakar Art Studio!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappURL, "_blank");
  };

  const contactDetails = [
    {
      number: "01",
      title: "Email Address",
      value: "cp920848@gmail.com",
    },
    {
      number: "02",
      title: "Phone Number",
      value: "+91 9009968099",
    },
    {
      number: "03",
      title: "Location",
      value: "Gwalior, India",
    },
  ];

  const inputStyle =
    "w-full min-w-0 mt-2 sm:mt-3 p-3 sm:p-4 bg-[#080B12] border border-gray-700 outline-none focus:border-yellow-500 transition text-white text-sm sm:text-base rounded-none";

  // REUSABLE MIC BUTTON

  return (
    <main className="w-full min-w-0 overflow-hidden bg-[#080B12] text-white pt-16 sm:pt-20">
      {/* HERO SECTION */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-6">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            GET IN <span className="text-yellow-500">TOUCH</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-6 sm:mt-8 leading-7 sm:leading-8">
            Have a creative idea or want to discuss a custom sculpture? Contact
            us and let's bring your imagination to life.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16">
          {/* CONTACT INFORMATION */}
          <div className="min-w-0">
            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-5">
              CONTACT INFORMATION
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              LET'S START A
              <br />
              <span className="text-yellow-500">CONVERSATION.</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-6 sm:mt-7 max-w-lg">
              Whether you need a custom sculpture, portrait or decorative
              artwork, we are ready to discuss your project.
            </p>

            <div className="mt-9 sm:mt-12 space-y-6 sm:space-y-8">
              {contactDetails.map((detail) => (
                <div
                  key={detail.number}
                  className="flex gap-4 sm:gap-6 border-b border-gray-800 pb-6 sm:pb-7 min-w-0"
                >
                  <span className="font-orbitron text-yellow-500 text-base sm:text-lg shrink-0">
                    {detail.number}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg">
                      {detail.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2 break-words">
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/919009968099"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 mt-8 sm:mt-10 px-5 sm:px-7 py-3.5 sm:py-4 border border-yellow-500 text-yellow-500 text-sm hover:bg-yellow-500 hover:text-black transition"
            >
              CHAT ON WHATSAPP →
            </a>
          </div>

          {/* CONTACT FORM */}
          <div className="w-full min-w-0 bg-[#0D111B] border border-gray-800 p-5 sm:p-7 md:p-10">
            {/* LANGUAGE TOGGLE */}
            <div className="flex justify-end mb-6">
              <div className="flex border border-gray-700">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-4 py-2 text-sm transition ${
                    language === "en"
                      ? "bg-yellow-500 text-black font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  English
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage("hi")}
                  className={`px-4 py-2 text-sm transition ${
                    language === "hi"
                      ? "bg-yellow-500 text-black font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-4">
              {t.formLabel}
            </p>

            <h2 className="font-orbitron text-xl sm:text-2xl font-bold">
              {t.formTitle}{" "}
              <span className="text-yellow-500">{t.formTitleHighlight}</span>
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-8 sm:mt-10 space-y-5 sm:space-y-6"
            >
              {/* NAME */}
              <div>
                <label className="block text-sm text-gray-300">{t.name}</label>

                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    required
                    className={`${inputStyle} pr-16`}
                  />

                  <button
                    type="button"
                    onClick={() => startListening("name")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-yellow-500/50 text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
                    title={t.micStart}
                  >
                    {listeningField === "name" ? "⏹" : "🎤"}
                  </button>
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm text-gray-300">{t.email}</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.emailPlaceholder}
                  required
                  className={inputStyle}
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm text-gray-300">{t.phone}</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.phonePlaceholder}
                  required
                  className={inputStyle}
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label className="block text-sm text-gray-300">
                  {t.subject}
                </label>

                <div className="relative">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t.subjectPlaceholder}
                    required
                    className={`${inputStyle} pr-16`}
                  />

                  <button
                    type="button"
                    onClick={() => startListening("name")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-yellow-500/50 text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
                    title={t.micStart}
                  >
                    {listeningField === "name" ? "⏹" : "🎤"}
                  </button>
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-sm text-gray-300">
                  {t.message}
                </label>

                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.messagePlaceholder}
                    rows="5"
                    required
                    className={`${inputStyle} resize-none leading-7 pr-16`}
                  />

                  <div className="absolute right-3 top-5">
                    <button
                      type="button"
                      onClick={() => startListening("message")}
                      className={`w-10 h-10 flex items-center justify-center border transition ${
                        listeningField === "message"
                          ? "bg-red-500 border-red-500 text-white animate-pulse"
                          : "border-yellow-500/50 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                      }`}
                      title={t.micStart}
                    >
                      {listeningField === "message" ? "⏹" : "🎤"}
                    </button>
                  </div>
                </div>

                {listeningField === "message" && (
                  <p className="text-yellow-500 text-xs mt-2">{t.mic}</p>
                )}
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-yellow-500 text-black py-4 px-4 font-semibold text-xs sm:text-sm tracking-wider hover:bg-yellow-400 transition"
              >
                {t.submit}
              </button>

              <p className="text-xs text-gray-500 text-center leading-6">
                {t.note}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 lg:px-20 bg-[#0D111B]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-9 sm:mb-12">
            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-5">
              FIND OUR STUDIO
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">LOCATION</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-5">
              Visit us to discuss your next creative project.
            </p>
          </div>

          <div className="min-h-[250px] sm:min-h-[300px] md:min-h-[350px] border border-yellow-500/20 bg-[#080B12] flex items-center justify-center p-5 sm:p-8">
            <div className="text-center max-w-xl">
              <span className="text-4xl sm:text-5xl text-yellow-500">⌖</span>

              <p className="font-orbitron text-xs sm:text-sm text-gray-500 mt-4">
                GOOGLE MAP LOCATION
              </p>

              <p className="text-gray-600 text-xs sm:text-sm mt-3 leading-6">
                Infront of Joshi Hospital Nai Sadak Lashkar, Gwalior, Madhya
                Pradesh 474001
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-5">
            READY TO CREATE SOMETHING?
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            YOUR IDEA
            <br />
            <span className="text-yellow-500">STARTS HERE.</span>
          </h2>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 px-7 sm:px-9 py-3.5 sm:py-4 bg-yellow-500 text-black font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            GET A CUSTOM QUOTE →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Contact;
