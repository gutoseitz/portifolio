import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

const FloatingContact = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hiddenOver = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) hiddenOver.add(target);
        else hiddenOver.delete(target);
      }
      setVisible(hiddenOver.size === 0);
    });
    for (const id of ["inicio", "contato"]) {
      observer.observe(document.getElementById(id)!);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="#contato"
      aria-label="Ir para o contato"
      className={`bg-brand fixed right-5 bottom-5 z-10 grid size-14 place-items-center rounded-full text-white transition hover:scale-105 ${visible ? "" : "invisible translate-y-4 opacity-0"}`}
    >
      <MessageCircle size={24} />
    </a>
  );
};

export default FloatingContact;
