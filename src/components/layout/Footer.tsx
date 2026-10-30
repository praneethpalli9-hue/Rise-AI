import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-primary py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-text-dark-muted">
            &copy; 2025 RISE AI Technology FZE LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="text-sm text-text-dark-muted transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" className="text-sm text-text-dark-muted transition-colors hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
