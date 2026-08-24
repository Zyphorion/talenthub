import { useState } from "react";
import { supabase } from "../lib/supabase";
import Nav from "../components/shared/Nav";
import Footer from "../components/shared/Footer";
import FormIntro from "../components/form/FormIntro";
import PersonalDetailsSection from "../components/form/PersonalDetailsSection";
import ExperienceSection from "../components/form/ExperienceSection";
import PhotoVideoUpload from "../components/form/PhotoVideoUpload";
import ConsentSection from "../components/form/ConsentSection";
import SubmitBlock from "../components/form/SubmitBlock";
import OtherLanguagesModal from "../components/form/OtherLanguagesModal";
import SuccessScreen from "../components/form/SuccessScreen";

const initialData = {
  fullName: "",
  gender: "",
  dateOfBirth: "",
  isMinor: null,
  guardianName: "",
  guardianContact: "",
  guardianConsent: false,
  phone: "",
  telegram: "",
  city: "",
  languages: [],
  otherLanguages: [],
  appearedBefore: "",
  instagram: "",
  tiktok: "",
  facebook: "",
  availability: [],
  facePhotoFile: null,
  facePhotoPreview: null,
  facePhotoUploading: false,
  bodyPhotoFile: null,
  bodyPhotoPreview: null,
  bodyPhotoUploading: false,
  videoFile: null,
  videoUploading: false,
  videoLink: "",
  agreedAccurate: false,
  agreedContact: false,
  agreedNoGuarantee: false,
};

export default function ApplicationFormPage({ onNavigateHome, onHowItWorksClick }) {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [showLanguagesModal, setShowLanguagesModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleLanguageToggle = (opt) => {
    if (opt === "Others") {
      setShowLanguagesModal(true);
      return;
    }
    setData((prev) => {
      const has = prev.languages.includes(opt);
      return {
        ...prev,
        languages: has ? prev.languages.filter((l) => l !== opt) : [...prev.languages, opt],
      };
    });
  };

  const handleAvailabilityToggle = (opt) => {
    setData((prev) => {
      const has = prev.availability.includes(opt);
      return {
        ...prev,
        availability: has
          ? prev.availability.filter((a) => a !== opt)
          : [...prev.availability, opt],
      };
    });
  };

  const validate = () => {
    const e = {};
    if (!data.fullName.trim()) e.fullName = "Full name is required.";
    if (!data.gender) e.gender = "Please select a gender.";
    if (!data.dateOfBirth.trim()) e.dateOfBirth = "Date of birth is required.";
    if (data.isMinor === null) e.isMinor = "Please answer whether you are under 18.";
    if (!data.phone.trim()) e.phone = "Phone number is required.";
    if (!data.telegram.trim()) e.telegram = "Telegram username is required.";
    if (!data.city.trim()) e.city = "City is required.";
    if (data.languages.length === 0) e.languages = "Select at least one language.";
    if (!data.appearedBefore) e.appearedBefore = "Please select Yes or No.";
    if (data.availability.length === 0) e.availability = "Select at least one option.";
    if (!data.facePhotoFile) e.facePhotoFile = "A clear face photo is required.";
    if (!data.bodyPhotoFile) e.bodyPhotoFile = "A full/half-body photo is required.";
    if (!data.videoFile && !data.videoLink.trim()) e.video = "Upload a video or paste a link.";
    if (!(data.agreedAccurate && data.agreedContact && data.agreedNoGuarantee)) {
      e.consent = "Please agree to all three statements to continue.";
    }
    if (data.isMinor) {
      if (!data.guardianName.trim()) e.guardianName = "Guardian name is required.";
      if (!data.guardianContact.trim()) e.guardianContact = "Guardian contact is required.";
      if (!data.guardianConsent) e.guardianConsent = "Guardian consent is required.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setSubmitError("");
    if (!validate()) {
      setSubmitError("Some required fields are missing or invalid. Please check the form above.");
      return;
    }
    setSubmitting(true);

    try {
      // 1. Upload face photo
      const faceExt = data.facePhotoFile.name.split(".").pop();
      const facePath = `${Date.now()}_face.${faceExt}`;
      const { error: faceErr } = await supabase.storage
        .from("Photos")
        .upload(facePath, data.facePhotoFile);
      if (faceErr) throw new Error(`Face photo upload failed: ${faceErr.message}`);

      // 2. Upload body photo
      const bodyExt = data.bodyPhotoFile.name.split(".").pop();
      const bodyPath = `${Date.now()}_body.${bodyExt}`;
      const { error: bodyErr } = await supabase.storage
        .from("Photos")
        .upload(bodyPath, data.bodyPhotoFile);
      if (bodyErr) throw new Error(`Body photo upload failed: ${bodyErr.message}`);

      // 3. Upload video file, if one was provided instead of a link
      let videoPath = null;
      if (data.videoFile) {
        const videoExt = data.videoFile.name.split(".").pop();
        videoPath = `${Date.now()}_video.${videoExt}`;
        const { error: videoErr } = await supabase.storage
          .from("Videos")
          .upload(videoPath, data.videoFile);
        if (videoErr) throw new Error(`Video upload failed: ${videoErr.message}`);
      }

      // 4. Insert the application row.
      // Languages column combines the checkbox picks with any custom
      // languages added through the "Others" modal into one array.
      const allLanguages = [...data.languages.filter((l) => l !== "Others"), ...data.otherLanguages];

      const { error: insertErr } = await supabase.from("applications").insert({
        full_name: data.fullName,
        gender: data.gender,
        date_of_birth: data.dateOfBirth,
        is_minor: data.isMinor,
        guardian_name: data.isMinor ? data.guardianName : null,
        guardian_contact: data.isMinor ? data.guardianContact : null,
        guardian_consent: data.isMinor ? data.guardianConsent : null,
        phone_number: data.phone,
        telegram_username: data.telegram,
        city: data.city,
        languages: allLanguages,
        appeared_before: data.appearedBefore === "Yes",
        instagram_username: data.instagram || null,
        tiktok_username: data.tiktok || null,
        facebook_username: data.facebook || null,
        availability: data.availability,
        face_photo_path: facePath,
        body_photo_path: bodyPath,
        video_path: videoPath,
        video_link: data.videoFile ? null : data.videoLink || null,
        agreed_accurate: data.agreedAccurate,
        agreed_contact: data.agreedContact,
        agreed_no_guarantee: data.agreedNoGuarantee,
      });
      if (insertErr) throw new Error(`Saving application failed: ${insertErr.message}`);

      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error("TalentHub submission error:", err);
      setSubmitting(false);
      setSubmitError(
        err.message || "Something went wrong submitting your application. Please try again."
      );
    }
  };

  if (submitted) {
    return <SuccessScreen onBackHome={onNavigateHome} />;
  }

  return (
    <div className="min-h-screen bg-linen">
      <Nav onApplyClick={() => {}} onHowItWorksClick={onHowItWorksClick} />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <FormIntro />
        <form className="space-y-12" onSubmit={handleSubmit}>
          <PersonalDetailsSection
            data={data}
            errors={errors}
            onChange={handleChange}
            onLanguageToggle={handleLanguageToggle}
          />
          <ExperienceSection
            data={data}
            errors={errors}
            onChange={handleChange}
            onAvailabilityToggle={handleAvailabilityToggle}
          />
          <PhotoVideoUpload data={data} errors={errors} onFieldChange={handleChange} />
          <ConsentSection data={data} errors={errors} onChange={handleChange} />
          <SubmitBlock submitting={submitting} onSubmit={handleSubmit} submitError={submitError} />
        </form>
      </main>
      <Footer />

      {showLanguagesModal && (
        <OtherLanguagesModal
          onCancel={() => setShowLanguagesModal(false)}
          onAdd={(text) => {
            setData((prev) => ({
              ...prev,
              otherLanguages: prev.otherLanguages.includes(text)
                ? prev.otherLanguages
                : [...prev.otherLanguages, text],
              languages: prev.languages.includes("Others")
                ? prev.languages
                : [...prev.languages, "Others"],
            }));
          }}
        />
      )}
    </div>
  );
}
