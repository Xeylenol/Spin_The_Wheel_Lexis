'use client';

interface HeaderProps {
  title?: string;
}

export default function Header({ title = 'Hangman!' }: HeaderProps) {
  return (
    <header className="w-full py-6">
      <h1 className="text-5xl md:text-7xl font-bold text-center text-white">
        {title}
      </h1>
    </header>
  );
}
