export default function SuccessScreen({ onBackHome }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linen px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-3xl text-paper">
        🎉
      </div>
      <h1 className="mt-7 font-serif text-[38px] font-[350] text-ink">You're In!</h1>
      <p className="mt-4 max-w-md text-[18px] text-stone leading-relaxed">
        Thanks for joining TalentHub. Your profile has been submitted successfully. We'll contact
        you on Telegram or phone when there's a relevant opportunity.
      </p>
      <button
        onClick={onBackHome}
        className="mt-9 rounded-button bg-ink px-7 py-4 text-[17px] font-medium text-paper hover:opacity-90 transition-opacity"
      >
        Back to Home
      </button>
    </div>
  );
}
