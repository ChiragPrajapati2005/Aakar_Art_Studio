import { useState, useRef } from "react";

function GetQuote() {
  const [language, setLanguage] = useState("en");
  const [listeningField, setListeningField] = useState("");
  const recognitionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sculptureType: "",
    material: "",
    size: "",
    budget: "",
    deadline: "",
    description: "",
  });

  // TRANSLATIONS
  const translations = {
    en: {
      formLabel: "CUSTOM PROJECT ENQUIRY",
      formTitle: "PROJECT",
      formHighlight: "DETAILS",
      formSubtitle:
        "Fill in the details below to request your custom quotation.",

      personal: "01. PERSONAL INFORMATION",
      project: "02. PROJECT INFORMATION",
      description: "03. PROJECT DESCRIPTION",

      name: "Full Name *",
      namePlaceholder: "Enter your full name",

      email: "Email Address *",
      emailPlaceholder: "Enter your email",

      phone: "Phone Number *",
      phonePlaceholder: "Enter your phone number",

      sculptureType: "Sculpture Type *",
      selectSculpture: "Select Sculpture Type",

      material: "Preferred Material *",
      selectMaterial: "Select Material",

      size: "Approximate Size",
      selectSize: "Select Size",

      budget: "Estimated Budget",
      selectBudget: "Select Budget",

      deadline: "Expected Completion Date",

      projectDescription: "Tell Us About Your Project *",
      descriptionPlaceholder:
        "Describe your sculpture idea, design, requirements and any special details...",

      submit: "SUBMIT QUOTE REQUEST →",
      note: "Your enquiry will open in WhatsApp for sending.",

      micStart: "Start voice typing",
      micError: "Voice typing is not supported in this browser.",
      micPermission: "Please allow microphone permission.",
      listening: "Listening... Speak now",

      sculptureOptions: [
        "Custom Sculpture",
        "Portrait Sculpture",
        "Religious Idol",
        "Animal Sculpture",
        "Decorative Sculpture",
        "Monument Sculpture",
        "Other",
      ],

      materialOptions: ["Metal", "Fibre", "Clay", "Paper Mache", "Not Sure"],

      sizeOptions: [
        "Small (Below 2 Feet)",
        "Medium (2–5 Feet)",
        "Large (5–10 Feet)",
        "Extra Large (Above 10 Feet)",
        "Not Decided",
      ],

      budgetOptions: [
        "Below ₹10,000",
        "₹10,000 – ₹25,000",
        "₹25,000 – ₹50,000",
        "₹50,000 – ₹1,00,000",
        "Above ₹1,00,000",
        "Need Consultation",
      ],
    },

    hi: {
      formLabel: "कस्टम प्रोजेक्ट पूछताछ",
      formTitle: "प्रोजेक्ट",
      formHighlight: "की जानकारी",
      formSubtitle: "अपना कस्टम कोटेशन प्राप्त करने के लिए नीचे जानकारी भरें।",

      personal: "01. व्यक्तिगत जानकारी",
      project: "02. प्रोजेक्ट की जानकारी",
      description: "03. प्रोजेक्ट का विवरण",

      name: "पूरा नाम *",
      namePlaceholder: "अपना पूरा नाम लिखें",

      email: "ईमेल पता *",
      emailPlaceholder: "अपना ईमेल लिखें",

      phone: "मोबाइल नंबर *",
      phonePlaceholder: "अपना मोबाइल नंबर लिखें",

      sculptureType: "मूर्ति का प्रकार *",
      selectSculpture: "मूर्ति का प्रकार चुनें",

      material: "पसंदीदा सामग्री *",
      selectMaterial: "सामग्री चुनें",

      size: "मूर्ति का अनुमानित आकार",
      selectSize: "आकार चुनें",

      budget: "अनुमानित बजट",
      selectBudget: "बजट चुनें",

      deadline: "काम पूरा करने की अपेक्षित तारीख",

      projectDescription: "अपने प्रोजेक्ट के बारे में बताएं *",
      descriptionPlaceholder:
        "अपनी मूर्ति का विचार, डिजाइन और जरूरी जानकारी बताएं...",

      submit: "कोटेशन के लिए अनुरोध भेजें →",
      note: "आपकी पूछताछ भेजने के लिए WhatsApp खुलेगा।",

      micStart: "बोलकर लिखें",
      micError: "इस ब्राउज़र में Voice Typing सपोर्ट नहीं करता।",
      micPermission: "कृपया माइक्रोफोन की अनुमति दें।",
      listening: "सुन रहा है... अब बोलें",

      sculptureOptions: [
        "कस्टम मूर्ति",
        "पोर्ट्रेट मूर्ति",
        "धार्मिक मूर्ति",
        "जानवरों की मूर्ति",
        "सजावटी मूर्ति",
        "स्मारक मूर्ति",
        "अन्य",
      ],

      materialOptions: ["धातु", "फाइबर", "मिट्टी", "पेपर माशे", "अभी तय नहीं"],

      sizeOptions: [
        "छोटी (2 फीट से कम)",
        "मध्यम (2–5 फीट)",
        "बड़ी (5–10 फीट)",
        "बहुत बड़ी (10 फीट से अधिक)",
        "अभी तय नहीं",
      ],

      budgetOptions: [
        "₹10,000 से कम",
        "₹10,000 – ₹25,000",
        "₹25,000 – ₹50,000",
        "₹50,000 – ₹1,00,000",
        "₹1,00,000 से अधिक",
        "सलाह चाहिए",
      ],
    },
  };

  const t = translations[language];

  // HANDLE INPUT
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

    const message = `
Hello Aakar Art Studio!

I want to get a quotation for a custom sculpture.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Sculpture Type: ${formData.sculptureType}
Material: ${formData.material}
Size: ${formData.size}
Budget: ${formData.budget}
Expected Deadline: ${formData.deadline}

Project Description:
${formData.description}
`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank");
  };

  const inputStyle =
    "w-full min-w-0 mt-2 sm:mt-3 p-3 sm:p-4 bg-[#080B12] border border-gray-700 outline-none focus:border-yellow-500 transition text-white text-sm sm:text-base rounded-none";

  const labelStyle = "block text-sm text-gray-300";

  // MIC BUTTON

  return (
    <main className="w-full min-w-0 overflow-hidden bg-[#080B12] text-white pt-16 sm:pt-20">
      {/* HERO SECTION */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-6">
            LET'S BUILD SOMETHING UNIQUE
          </p>

          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            GET A <span className="text-yellow-500">QUOTE</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-6 sm:mt-8 leading-7 sm:leading-8">
            Tell us about your sculpture idea. Share your requirements and we
            will discuss the possibilities with you.
          </p>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-4">
              {t.formLabel}
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold">
              {t.formTitle}{" "}
              <span className="text-yellow-500">{t.formHighlight}</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-5">
              {t.formSubtitle}
            </p>

            {/* LANGUAGE TOGGLE */}
            <div className="flex justify-center mt-7">
              <div className="flex border border-gray-700">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-5 py-2 text-sm transition ${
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
                  className={`px-5 py-2 text-sm transition ${
                    language === "hi"
                      ? "bg-yellow-500 text-black font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full bg-[#0D111B] border border-gray-800 p-5 sm:p-7 md:p-10 lg:p-12"
          >
            {/* PERSONAL INFORMATION */}
            <h3 className="font-orbitron text-base sm:text-lg md:text-xl text-yellow-500 mb-7 sm:mb-8">
              {t.personal}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
              {/* NAME */}
              <div>
                <label className={labelStyle}>{t.name}</label>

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
                <label className={labelStyle}>{t.email}</label>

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
              <div className="md:col-span-2">
                <label className={labelStyle}>{t.phone}</label>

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
            </div>

            {/* PROJECT INFORMATION */}
            <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-8 sm:pt-10">
              <h3 className="font-orbitron text-base sm:text-lg md:text-xl text-yellow-500 mb-7 sm:mb-8">
                {t.project}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
                {/* SCULPTURE TYPE */}
                <div>
                  <label className={labelStyle}>{t.sculptureType}</label>

                  <select
                    name="sculptureType"
                    value={formData.sculptureType}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">{t.selectSculpture}</option>

                    {t.sculptureOptions.map((option, index) => (
                      <option
                        key={index}
                        value={translations.en.sculptureOptions[index]}
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* MATERIAL */}
                <div>
                  <label className={labelStyle}>{t.material}</label>

                  <select
                    name="material"
                    value={formData.material}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">{t.selectMaterial}</option>

                    {t.materialOptions.map((option, index) => (
                      <option
                        key={index}
                        value={translations.en.materialOptions[index]}
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* SIZE */}
                <div>
                  <label className={labelStyle}>{t.size}</label>

                  <select
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">{t.selectSize}</option>

                    {t.sizeOptions.map((option, index) => (
                      <option
                        key={index}
                        value={translations.en.sizeOptions[index]}
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* BUDGET */}
                <div>
                  <label className={labelStyle}>{t.budget}</label>

                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">{t.selectBudget}</option>

                    {t.budgetOptions.map((option, index) => (
                      <option
                        key={index}
                        value={translations.en.budgetOptions[index]}
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DEADLINE */}
                <div className="md:col-span-2">
                  <label className={labelStyle}>{t.deadline}</label>

                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* PROJECT DESCRIPTION */}
            <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-8 sm:pt-10">
              <h3 className="font-orbitron text-base sm:text-lg md:text-xl text-yellow-500 mb-7 sm:mb-8">
                {t.description}
              </h3>

              <label className={labelStyle}>{t.projectDescription}</label>

              <div className="relative">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="6"
                  required
                  placeholder={t.descriptionPlaceholder}
                  className={`${inputStyle} resize-none leading-7 pr-16`}
                />

                <div className="absolute right-3 top-5">
                  <button
                    type="button"
                    onClick={() => startListening("description")}
                    className={`w-10 h-10 flex items-center justify-center border transition ${
                      listeningField === "description"
                        ? "bg-red-500 border-red-500 text-white animate-pulse"
                        : "border-yellow-500/50 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                    }`}
                    title={t.micStart}
                  >
                    {listeningField === "description" ? "⏹" : "🎤"}
                  </button>
                </div>
              </div>

              {listeningField === "description" && (
                <p className="text-yellow-500 text-xs mt-2">{t.listening}</p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full mt-9 sm:mt-12 bg-yellow-500 text-black py-4 sm:py-5 px-4 font-semibold text-xs sm:text-sm tracking-wider hover:bg-yellow-400 transition"
            >
              {t.submit}
            </button>

            <p className="text-xs text-gray-500 text-center mt-5 leading-6">
              {t.note}
            </p>
          </form>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 md:px-12 bg-[#0D111B]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            LET'S TURN YOUR
            <span className="text-yellow-500"> IDEA INTO ART.</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-5 sm:mt-6">
            Have questions? Contact our studio directly.
          </p>

          <a
            href="https://wa.me/919009968099"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-7 sm:mt-8 border border-yellow-500 text-yellow-500 px-7 sm:px-8 py-3.5 sm:py-4 text-sm hover:bg-yellow-500 hover:text-black transition"
          >
            CHAT WITH US →
          </a>
        </div>
      </section>
    </main>
  );
}

export default GetQuote;
