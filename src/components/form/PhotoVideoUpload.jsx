import { useRef } from "react";
import { SectionHeading, ErrorText } from "./FormFields";

function UploadBox({ label, file, previewUrl, uploading, onFileSelect, error, accept, icon }) {
  const inputRef = useRef(null);

  return (
    <div>
      <p className="mb-3 text-[16px] font-medium uppercase tracking-wide text-stone">{label}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFileSelect(f);
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`flex w-full flex-col items-center justify-center gap-2 rounded-card border border-dashed px-6 py-12 text-center transition-colors ${
          error ? "border-ink" : "border-ink/20 hover:border-ink/40"
        }`}
      >
        {previewUrl ? (
          <img src={previewUrl} alt="" className="h-28 w-28 rounded-input object-cover" />
        ) : (
          <span className="text-3xl" aria-hidden>
            {icon}
          </span>
        )}
        {uploading ? (
          <span className="text-[16px] text-stone">Uploading…</span>
        ) : (
          <>
            <span className="text-[17px] text-ink">
              {file ? "Click to replace" : "Click to upload"}
            </span>
            <span className="text-[15px] text-pebble">JPG, PNG (Max 5MB)</span>
          </>
        )}
      </button>
      <ErrorText>{error}</ErrorText>
    </div>
  );
}

export default function PhotoVideoUpload({ data, errors, onFieldChange }) {
  const videoInputRef = useRef(null);

  const handleFaceSelect = (file) => {
    onFieldChange("facePhotoFile", file);
    onFieldChange("facePhotoPreview", URL.createObjectURL(file));
    onFieldChange("facePhotoUploading", true);
    setTimeout(() => onFieldChange("facePhotoUploading", false), 900);
  };

  const handleBodySelect = (file) => {
    onFieldChange("bodyPhotoFile", file);
    onFieldChange("bodyPhotoPreview", URL.createObjectURL(file));
    onFieldChange("bodyPhotoUploading", true);
    setTimeout(() => onFieldChange("bodyPhotoUploading", false), 900);
  };

  const handleVideoSelect = (file) => {
    onFieldChange("videoFile", file);
    onFieldChange("videoLink", "");
    onFieldChange("videoUploading", true);
    setTimeout(() => onFieldChange("videoUploading", false), 1200);
  };

  return (
    <div className="space-y-6">
      <SectionHeading>Photos &amp; Video</SectionHeading>

      <p className="text-[16px] text-stone leading-relaxed">
        📸 Please upload two clear photos of yourself. One clear face photo and one full or
        half-body photo are enough. Natural photos taken with your phone are completely fine — no
        professional photoshoot required.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 items-start">
        <div className="text-center">
          <img src="/images/selfi.jpg" alt="Example face photo" className="mx-auto h-36 w-36 rounded-md object-cover" loading="lazy" />
          <p className="mt-2 text-base font-medium text-ink">Face Photo</p>
        </div>
        <div className="text-center">
          <img src="/images/selfi-2.jpg" alt="Example full body photo" className="mx-auto h-36 w-36 rounded-md object-cover" loading="lazy" />
          <p className="mt-2 text-base font-medium text-ink">Full Body</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <UploadBox
          label="Clear Face Photo"
          icon="🙂"
          accept="image/*"
          file={data.facePhotoFile}
          previewUrl={data.facePhotoPreview}
          uploading={data.facePhotoUploading}
          onFileSelect={handleFaceSelect}
          error={errors.facePhotoFile}
        />
        <UploadBox
          label="Full Body Photo"
          icon="🚶"
          accept="image/*"
          file={data.bodyPhotoFile}
          previewUrl={data.bodyPhotoPreview}
          uploading={data.bodyPhotoUploading}
          onFileSelect={handleBodySelect}
          error={errors.bodyPhotoFile}
        />
      </div>

      <p className="text-[16px] text-stone leading-relaxed">
        🎥 No professional video? No problem. Please submit one short video (up to 60 seconds) of
        yourself talking about a topic you enjoy, or promoting/marketing a product. Already have a
        similar video online — talking about something you enjoy, or marketing a product or
        service? Just share the link instead. Your video doesn't need to be professionally
        produced — we just want to see your confidence, communication, personality, and presence
        on camera.
      </p>

      <div>
        <input
          ref={videoInputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleVideoSelect(f);
          }}
        />
        <button
          type="button"
          onClick={() => videoInputRef.current?.click()}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-card border border-dashed px-6 py-10 text-center transition-colors ${
            errors.video ? "border-ink" : "border-ink/20 hover:border-ink/40"
          }`}
        >
          <span className="text-3xl" aria-hidden>🎬</span>
          {data.videoUploading ? (
            <span className="text-[16px] text-stone">Uploading…</span>
          ) : (
            <span className="text-[19px] text-ink">
              {data.videoFile ? data.videoFile.name : "Upload short video"}
            </span>
          )}
        </button>

        <p className="my-4 text-center text-[16px] text-pebble">or</p>

        <input
          type="url"
          value={data.videoLink}
          onChange={(e) => {
            onFieldChange("videoLink", e.target.value);
            if (e.target.value) onFieldChange("videoFile", null);
          }}
          placeholder="Paste YouTube/Vimeo link"
          className="w-full rounded-input border border-ink/15 bg-paper px-5 py-4 text-[19px] text-ink placeholder:text-pebble focus:outline-none focus:ring-2 focus:ring-ink/20"
        />
        <ErrorText>{errors.video}</ErrorText>
      </div>
    </div>
  );
}
