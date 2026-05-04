import Image from "next/image";

function Footer() {
  return (
    <footer className="w-full bg-red-200  border-t mt-12">


      <div className="w-full py-6 text-center text-sm text-gray-700">
        ©Copyright 2025. Todos los derechos reservados.
        <br />
        Lady Way SRL 30-65146422-2
      </div>


      <div className="w-full flex justify-center gap-6 py-4">
        <Image
          src="https://i.pinimg.com/736x/9c/d5/cd/9cd5cda23d6e1357c016ef8fec3ab7a8.jpg"
          alt="Sponsor 1"
          className="w-14 opacity-70"
          width={56}
          height={56}
          quality={100}
          style={{ width: 'auto', height: 'auto' }}
        />
        <Image
          src="https://i.pinimg.com/736x/02/cd/c5/02cdc52bfe549933a172b970258233b7.jpg"
          alt="Sponsor 2"
          className="w-20 opacity-70"
          width={56}
          height={56}
          quality={100}
          style={{ width: 'auto', height: 'auto' }}
        />
        <Image
          src="https://i.pinimg.com/1200x/5f/af/b8/5fafb84f3f825c6cc020ab6a6eee1ec5.jpg"
          alt="Sponsor 3"
          className="w-16 opacity-70"
          width={56}
          height={56}
          quality={100}
          style={{ width: 'auto', height: 'auto' }}
        />
      </div>

    </footer>
  );
}

export default Footer;
