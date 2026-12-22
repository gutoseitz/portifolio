import { profile, technologies } from "../data/profile";

const CodePanel = () => {
  return (
    <div className="border-line bg-panel overflow-hidden rounded-lg border font-mono text-sm">
      <p className="border-line text-muted border-b px-5 py-3">dev.ts</p>
      <pre className="overflow-x-auto p-5 leading-7">
        <code>
          <span className="text-accent">const</span> dev = {"{\n"}
          {"  nome: "}
          <span className="text-[#FFC98B]">"{profile.name}"</span>
          {",\n  cidade: "}
          <span className="text-[#FFC98B]">"{profile.location}"</span>
          {",\n  tecnologias: [\n"}
          {technologies.map((technology) => (
            <span key={technology}>
              {"    "}
              <span className="text-[#FFC98B]">"{technology}"</span>
              {",\n"}
            </span>
          ))}
          {"  ],\n  idiomas: [\n"}
          {profile.languages.map((language) => (
            <span key={language}>
              {"    "}
              <span className="text-[#FFC98B]">"{language}"</span>
              {",\n"}
            </span>
          ))}
          {"  ],\n};"}
        </code>
      </pre>
    </div>
  );
};

export default CodePanel;
