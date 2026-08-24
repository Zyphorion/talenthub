export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10">
      <div className="mx-auto max-w-page px-4 py-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-serif text-[20px] font-medium text-ink">TalentHub</p>
          <p className="text-[15px] text-pebble mt-1">© 2026 TalentHub Ethiopia. All rights reserved.</p>
        </div>
        <div className="flex gap-7 text-[15px] text-stone">
          <a href="#" className="hover:text-ink transition-colors">Telegram</a>
          <a href="#" className="hover:text-ink transition-colors">Phone</a>
          <a href="#" className="hover:text-ink transition-colors">Terms</a>
          <a href="#" className="hover:text-ink transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
