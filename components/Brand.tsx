import Image from 'next/image';

export default function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Yukti Media home">
      <Image src="/favicon/yuktilogo.png" width={52} height={52} alt="" priority />
      <span>Yukti Media</span>
    </a>
  );
}

export function Spark() {
  return (
    <svg className="spark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M16 0v32" stroke="currentColor" strokeWidth="2.7" transform={`rotate(${i * 22.5} 16 16)`} />
      ))}
    </svg>
  );
}
