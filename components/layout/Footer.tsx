export function Footer() {
  return (
    <footer className="bg-[#151515] border-t border-[rgba(255,255,255,.08)]">
      <div className="container-custom py-8">
        <div className="text-center">
          <p className="text-[#A0A0A0] text-sm">
            &copy; {new Date().getFullYear()} DANIYAL&apos;S GALLERY. All rights
            reserved.
          </p>
          <p className="text-xs text-[#A0A0A0]/70 mt-2">
            Built by{" "}
            <a
              href="https://www.anasqadri-dev.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="gold-text hover:underline"
            >
              anasqadri-dev.me
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
